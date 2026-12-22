import {chainTarget} from './worldtree-journey.js?v=vault360';
import {canBat} from './worldtree-acorn.js?v=rally393';
import {CHAIN} from './worldtree-follow-through.js?v=hold396';

// Observe real contacts, including both landings of the acorn. Never score
// a held button, an animation frame or a swing into an empty tile.
export function chainLesson(l){
 let step=0,waiting=false,seen=0,end=null,reason='',since=0;
 const events=new WeakSet();
 function score(e,s){
  if(l.bat){
   if(step===0)return e.type==='foeDown'&&e.id==='alder-drop'&&e.cause==='sword';
   if(step===1)return e.type==='chainHit'&&e.id==='alder-axe';
   return e.type==='acornHit'&&e.beat===step-1&&s.events.some(hit=>hit.t===e.t&&
    hit.cause==='acorn'&&hit.id==='alder-axe'&&hit.type===(step===2?'foeHit':'foeDown'));
  }
  if(step<2)return e.type===(step?'foeDown':'foeHit')&&e.id==='fruit-fork'&&e.cause==='staff';
  return e.type==='chainHit'&&e.beat===step-1&&s.events.some(hit=>hit.type==='foeDown'&&hit.id===e.id&&hit.t===e.t);
 }
 return {
  get waiting(){return waiting;},
  start(){waiting=false;},
  get finished(){return end!=null;},
  update(s,sustained=false){
   const paw=chainTarget(s,sustained),bat=l.bat&&canBat(s);
   if(end==null){
    for(const e of s.events){
     if(events.has(e))continue;
     events.add(e);
     if(e.type==='hurt'){reason='피격!';break;}
     if(score(e,s)){step++;since=e.t;if(step===4)break;}
    }
    if(s.scene!==l.scene)reason='연습장 밖';
    else if(step<4&&!reason){
     const nextPaw=l.bat?step===1:step>=2;
     const committed=s.buffer?.chain||s.melee?.chain&&!s.melee.hit||s.acorn?.chain;
     if(nextPaw&&!committed&&s.clock>since+CHAIN.until)reason='놓쳤어요!';
     else if(l.bat&&step>=2&&!s.acorn&&s.clock>since+.32)reason='도토리 놓침';
     else if(s.clock>since+2.5)reason='다시 해 볼까요?';
    }
    if(step===4||reason){end=s.clock;waiting=false;}
    // The first hit and each paw get a single pause. Respect a second
    // physical tap that already queued the other half of the opener.
    else if(!sustained&&l.guided&&seen<step&&(paw||step===1&&s.clock>=since+.19)){
     seen=step;waiting=!!paw||!s.lastMelee?.follow;
    }
   }
   return {step,reason,waiting,paw,bat,won:step===4,settled:end!=null&&s.clock-end>=.47};
  }
 };
}

export function chainBoard($,l,next){
 const lesson=chainLesson(l),box=$('linkDrill');
 let stamp='',followup='';
 box.setAttribute('aria-label',l.title);
 $('linkCount').setAttribute('aria-label','명중 횟수');
 $('linkNext').textContent=next;
 return {
  start:lesson.start,get waiting(){return lesson.waiting;},get followup(){return followup;},
  get finished(){return lesson.finished;},
  show(s,keys,down,canHold){
   const sustained=down&&canHold;
   const {step,reason,paw,bat,won,waiting,settled}=lesson.update(s,sustained);
   const mark=paw?(paw.beat===1?'잇기':'끝타'):bat?'튕겨':'';
   if(settled)followup=won&&!l.bat?next:'다시';
   const title=won?(l.bat?'광전사 격파!':'세 마리 성공!'):reason||
    (canHold&&(!step||sustained||waiting)?sustained&&step?(l.bat&&step>=2?'걸어도 돼요!':'누른 채로!'):keys[0]+' 꾹!':'')||
    ((waiting||mark)&&down?'떼고 다시 톡!':mark?(bat?'도토리 톡!':paw.beat===1?'노란 발바닥!':'마무리!'):
     l.bat?['루파루 먼저','광전사에게','도토리 두 번','마지막 한 번'][step]:
     [l.guided?'공격 두 번':'실전 · 두 번!', '한 번 더!', '이어치기', '끝타'][step]);
   const state=[title,mark,step,waiting,settled,keys[0],s.clock>0,canHold,sustained].join('/');
   if(stamp===state)return;
   stamp=state;
   box.dataset.rally=won?'won':reason?'miss':'live';
   box.dataset.guide=waiting?'attack':'';
   box.dataset.started=String(s.clock>0);
   box.dataset.won=String(won);box.dataset.settled=String(settled);
   $('linkName').textContent=title;$('linkCount').textContent=step+' / 4';
   $('linkTip').textContent=won?l.guided?'이번엔 쉬지 않고 이어쳐요.':l.bat?'검과 도토리를 이어서 맞혔어요.':'지팡이로 세 마리를 연달아 잡았어요.':
    canHold?(l.bat?'공격을 꾹! 도토리를 쏜 뒤엔 걸으면서 받아쳐요.':'방향을 놓고 공격을 계속 눌러 보세요.'):reason?l.bat&&step>=2?'도토리가 돌아올 때마다 한 번씩 쳐요.':'방향을 놓고 발바닥이 뜰 때마다 공격을 한 번씩 눌러요.':l.hint;
   const touch=keys[0]==='공격';
   const beats=l.bat?['베기','연사','튕겨','튕겨']:['첫타','처치','연사','끝타'];
   if(!canHold||!sustained&&step>0&&!won)beats[l.bat?1:2]='잇기';
   $('linkSteps').replaceChildren(...keys.map((k,i)=>{
    const el=document.createElement('kbd');
    el.textContent=canHold||touch?beats[i]:k;
    el.setAttribute('aria-label',touch?beats[i]:beats[i]+' · '+k);
    if(i===step&&mark)el.dataset.mark=mark;
    el.dataset.step=i<step?'done':i===step?'now':'later';
    return el;
   }));
  }
 };
}
