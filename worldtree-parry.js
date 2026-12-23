import {battingRound,faults} from './worldtree-rally.js?v=rally393';
import {canBat,catchAt} from './worldtree-acorn.js?v=sling399';
import {rushWithin} from './worldtree-journey-combat.js?v=sling399';
import {DODGE,counterReady,dodgeState} from './worldtree-dodge.js?v=tempo385';
import {position,slingOpeningNow} from './worldtree-journey.js?v=sling399';

// Only stop on a real opportunity. A held sling is already an input so it
// does not need the two manual catch stops. 실전 never pauses.
export function parryLesson(l){
 const round=battingRound(l);
 let waiting=false,seen=-1;
 return {
  round,
  get waiting(){return waiting;},
  start(s,command){
   waiting=false;
   if(command)round.input(s,command,0);
  },
  update(s,down,sustained=false,assist=false){
   round.update(s,down);
   const {hits,started,ended}=round;
   const turn=l.cross&&hits.length===1;
   const rolling=turn&&s.dodge?.start>=s.acorn?.start;
   const step=!started?0:turn?(rolling?3:2):l.cross&&hits.length===2?4:1+hits.length;
   const evade=turn&&!ended&&dodgeState(s).enabled&&rushWithin(s,l.cross,position(s),DODGE.window);
   const answer=turn&&!ended&&counterReady(s);
   const cut=!ended&&!started&&slingOpeningNow(s,assist);
   const ready=!turn&&!ended&&started&&canBat(s);
   const release=!!(!turn&&!sustained&&down&&started&&!ended&&!s.acorn?.flight&&s.acorn?.press==null&&s.melee?.returnTap==null&&s.buffer?.returnTap==null);
   // In the optional two-sided drill let the player move their thumb
   // from Sling to Dodge. Never interrupt a counter already swiped in.
   const helpTurn=assist&&turn&&(evade||answer&&!s.buffer?.combat);
   if(seen<step&&(helpTurn||l.guided&&(cut||!sustained&&ready&&s.clock>=catchAt(s.acorn)-.04))){
    seen=step;waiting=true;
   }
   if(ended)waiting=false;
   const settled=round.settled(s);
   return {step,cut,ready,release,waiting,settled,evade,answer};
  }
 };
}

export function parryBoard($,l,art={}){
 const lesson=parryLesson(l),box=$('linkDrill'),pips=$('linkSteps');
 let stamp='',followup='',usedGrip=false;
 box.setAttribute('aria-label',l.title);
 $('linkCount').setAttribute('aria-label','드론에 맞힌 도토리');
 const nextLane=l.guided?'실전':l.cross?'연습':'협공';
 $('linkNext').textContent=nextLane;
 $('linkNext').title=(l.guided?'멈춤 없이 도전':l.cross?'타이밍을 보며 연습':'양쪽 적에게 반격')+' · N';
 return {
  get waiting(){return lesson.waiting;},get followup(){return followup;},
  start:lesson.start,
  get finished(){return lesson.round.ended;},
  show(s,keys,down,canHold,receiving=false){
   const {step,cut,ready,release,waiting,settled,evade,answer}=lesson.update(s,down,receiving||canHold&&down,canHold);
   // The flank drill can freeze on a swept contact slightly ahead of
   // the conservative field forecast. Its wings and button must agree.
   if(waiting&&evade)art.dodgeTell={now:true,phase:1};
   const {started,ended,won,reason,hits,clean}=lesson.round;
   const active=ready||cut||evade||answer;
   if(settled)followup=won&&!l.cross?nextLane:'다시';
   // Keep the successful input on the card through impact and payout.
   // A tap, or releasing early, still teaches the manual catch.
   if(receiving)usedGrip=true;
   else if(started&&!ended&&step===1&&!s.acorn?.flight&&s.acorn?.press==null)usedGrip=false;
   const holding=receiving||canHold&&down&&started;
   const compact=canHold&&(!started||usedGrip);
   const retryHold=canHold&&['late','hold','early','missed','shot'].includes(reason);
   let title=canHold?'새총 준비':l.guided?'금빛을 기다려요':l.cross?'양쪽에서 온다!':'실전 · 새총 반격';
   if(ended){
    title=!won?faults[reason][0]:l.cross?'양쪽 명중!':clean===2&&!l.guided?'두 번 다 정타!':'반격 성공!';
    if(retryHold)title=reason==='missed'?'발사 전에 꾹!':reason==='shot'?'금빛을 기다려요':'조금 더 길게!';
   }else if(cut)title=canHold?l.cross?'드론 끊기!':keys[0]+' 꾹!':'지금 끊기!';
   else if(evade)title='지금 회피!';
   else if(answer)title='이제 반격!';
   else if(l.cross&&step===2)title='왼쪽을 봐요!';
   else if(l.cross&&step===3)title=s.dodge?.spent?'반격 중':s.dodge?.hit!=null?'회피 성공':'회피 중';
   else if(release)title='떼고 다시 톡!';
   else if(holding)title='그대로 꾹!';
   else if(ready)title=canHold?keys[1]+' 꾹!':'지금 받아쳐요!';
   else if(started&&s.acorn&&(s.acorn.flight||s.acorn.press!=null))title=l.cross?'왼쪽을 봐요!':'받아치기!';
   else if(started)title=hits.length?'한 번 더!':'끊기 성공!';
   else if(s.shotAt>=0)title='발사!';
   const focus=ended?'':cut?'shoot':evade?'evade':answer?'counter':holding?'hold':ready?'catch':'';
   const next=[title,step,waiting,active,settled,keys[0],compact,holding,focus,hits.length].join('/');
   if(stamp===next)return;
   stamp=next;
   box.dataset.rally=ended?won?'won':'miss':'live';
   box.dataset.started='true';
   box.dataset.won=String(won);box.dataset.settled=String(settled);
   box.dataset.guide=waiting?cut?'shoot':evade?'evade':'attack':'';
   box.dataset.evade=evade?'now':'';
   box.dataset.focus=focus;
   // A single held input is already named in the headline. Use the
   // second line for actual contacts instead of repeating the same key.
   if(compact&&!l.cross)box.dataset.returns=String(hits.length);
   else delete box.dataset.returns;
   $('linkName').textContent=title;
   $('linkCount').textContent=hits.length+' / 2';
   $('linkTip').textContent=settled?won?l.guided?'이번엔 멈춤 없이! 실전을 눌러 보세요.':
    l.cross?'반격 한 번으로 적 둘을 잡았어요!':canHold&&clean===0?'협공은 한 번 튕긴 뒤 회피하고 반격해요.':'정타 '+clean+' / 2 · 협공에선 한 번 튕긴 뒤 회피하고 반격해요.':
    retryHold?'느낌표 옆에 금빛이 보이면 '+keys[0]+' 꾹! '+(l.cross?'한 번 받아친 뒤 회피해요.':'두 번 다 받아칠 때까지 눌러요.'):faults[reason][1]:'';
   const sequence=compact?[keys[0]+' 꾹',...(l.cross?keys.slice(2):[])]:keys;
   const current=compact?(ended&&won?sequence.length:l.cross&&step>=2?step-1:0):step;
   pips.replaceChildren(...sequence.map((key,i)=>{
    const b=document.createElement('kbd');
    const thumb=keys[0]==='새총';
    b.textContent=thumb&&i===current&&(!compact||i>0)&&(active||release)?(cut?'끊기':release?'떼기':evade?'회피':answer?'반격':'튕겨'):key;
    b.dataset.step=i<current?'done':i===current&&(active||holding&&!ended)?'now':'later';
    return b;
   }));
  }
 };
}
