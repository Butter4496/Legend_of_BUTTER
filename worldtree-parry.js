import {battingRound,faults} from './worldtree-rally.js?v=rally393';
import {canBat,catchAt} from './worldtree-acorn.js?v=rally393';
import {rushWithin} from './worldtree-journey-combat.js?v=gather341';
import {DODGE,counterReady,dodgeState} from './worldtree-dodge.js?v=tempo385';
import {position,slingOpeningNow} from './worldtree-journey.js?v=vault360';

// A guided first try pauses at three real opportunities. It never fires,
// awards a hit, corrects the aim or changes the windows in the simulation.
// Choosing 실전 runs the very same yard encounter at full speed.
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
  update(s,down,sustained=false){
   round.update(s,down);
   const {hits,started,ended}=round;
   const turn=l.cross&&hits.length===1;
   const rolling=turn&&s.dodge?.start>=s.acorn?.start;
   const step=!started?0:turn?(rolling?3:2):l.cross&&hits.length===2?4:1+hits.length;
   const evade=turn&&!ended&&dodgeState(s).enabled&&rushWithin(s,l.cross,position(s),DODGE.window);
   const answer=turn&&!ended&&counterReady(s);
   const cut=!ended&&!started&&slingOpeningNow(s);
   const ready=!turn&&!ended&&started&&canBat(s);
   const release=!!(!sustained&&down&&started&&!ended&&!s.acorn?.flight&&s.acorn?.press==null&&s.melee?.returnTap==null&&s.buffer?.returnTap==null);
   if(l.guided&&seen<step&&(cut||!sustained&&ready&&s.clock>=catchAt(s.acorn)-.04)){
    seen=step;waiting=true;
   }
   if(ended)waiting=false;
   const settled=round.settled(s);
   return {step,cut,ready,release,waiting,settled,evade,answer};
  }
 };
}

export function parryBoard($,l){
 const lesson=parryLesson(l),box=$('linkDrill'),pips=$('linkSteps');
 let stamp='',followup='';
 box.setAttribute('aria-label',l.title);
 $('linkCount').setAttribute('aria-label','드론에 맞힌 도토리');
 const nextLane=l.guided?'실전':l.cross?'연습':'협공';
 $('linkNext').textContent=nextLane;
 $('linkNext').title=(l.guided?'멈춤 없이 도전':l.cross?'타이밍을 보며 연습':'양쪽 적에게 반격')+' · N';
 return {
  get waiting(){return lesson.waiting;},get followup(){return followup;},
  start:lesson.start,
  get finished(){return lesson.round.ended;},
  show(s,keys,down,canHold){
   const {step,cut,ready,release,waiting,settled,evade,answer}=lesson.update(s,down,canHold&&down);
   const {started,ended,won,reason,hits,clean}=lesson.round;
   const active=ready||cut||evade||answer;
   if(settled)followup=won&&!l.cross?nextLane:'다시';
   let title=l.guided?'주황빛을 기다려요':l.cross?'양쪽에서 온다!':'실전 · 새총 반격';
   if(ended){
    title=!won?faults[reason][0]:l.cross?'양쪽 명중!':clean===2&&!l.guided?'두 번 다 정타!':'반격 성공!';
   }else if(cut)title='지금 끊기!';
   else if(release)title='떼고 다시 톡!';
   else if(evade)title='지금 회피!';
   else if(answer)title='이제 반격!';
   else if(ready)title=canHold?keys[1]+' 꾹!':'지금 받아쳐요!';
   else if(l.cross&&step===2)title='왼쪽을 봐요!';
   else if(l.cross&&step===3)title='반격!';
   else if(started&&s.acorn&&(s.acorn.flight||s.acorn.press!=null))title=l.cross?'왼쪽을 봐요!':'받아치기!';
   else if(started)title=hits.length?'한 번 더!':'끊기 성공!';
   else if(s.shotAt>=0)title='발사!';
   const next=[title,step,waiting,active,settled,keys[0]].join('/');
   if(stamp===next)return;
   stamp=next;
   box.dataset.rally=ended?won?'won':'miss':'live';
   box.dataset.started='true';
   box.dataset.won=String(won);box.dataset.settled=String(settled);
   box.dataset.guide=waiting?cut?'shoot':'attack':'';
   box.dataset.evade=evade?'now':'';
   $('linkName').textContent=title;
   $('linkCount').textContent=hits.length+' / 2';
   $('linkTip').textContent=settled?won?l.guided?'이번엔 멈춤 없이! 실전을 눌러 보세요.':
    l.cross?'반격 한 번으로 적 둘을 잡았어요!':'정타 '+clean+' / 2 · 협공에선 한 번 튕긴 뒤 회피하고 반격해요.':faults[reason][1]:'';
   pips.replaceChildren(...keys.map((key,i)=>{
    const b=document.createElement('kbd');
    const thumb=keys[0]==='새총';
    b.textContent=thumb&&i===step&&(active||release)?(cut?'끊기':release?'떼기':evade?'회피':answer?'반격':'튕겨'):key;
    b.dataset.step=i<step?'done':i===step&&active?'now':'later';
    return b;
   }));
  }
 };
}
