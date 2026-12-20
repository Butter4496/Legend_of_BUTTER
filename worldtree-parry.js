import {battingRound,faults} from './worldtree-rally.js?v=rally393';
import {canBat,catchAt} from './worldtree-acorn.js?v=rally393';
import {slingOpeningNow} from './worldtree-journey.js?v=vault360';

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
  update(s,down){
   round.update(s,down);
   const {hits,started,ended}=round,step=started?1+hits.length:0;
   const cut=!ended&&!started&&slingOpeningNow(s);
   const ready=!ended&&started&&canBat(s),release=!!(down&&started&&!ended&&!s.acorn?.flight&&s.acorn?.press==null);
   if(l.guided&&seen<step&&(cut||ready&&s.clock>=catchAt(s.acorn)-.04)){
    seen=step;waiting=true;
   }
   if(ended)waiting=false;
   const settled=round.settled(s);
   return {step,cut,ready,release,waiting,settled};
  }
 };
}

export function parryBoard($,l){
 const lesson=parryLesson(l),box=$('linkDrill'),pips=$('linkSteps');
 let stamp='',followup='';
 box.setAttribute('aria-label',l.title);
 $('linkCount').setAttribute('aria-label','드론에 맞힌 도토리');
 $('linkNext').textContent=l.guided?'실전':'연습';
 $('linkNext').title=(l.guided?'멈춤 없이 도전':'타이밍을 보며 연습')+' · N';
 return {
  get waiting(){return lesson.waiting;},get followup(){return followup;},
  start:lesson.start,
  show(s,keys,down){
   const {step,cut,ready,release,waiting,settled}=lesson.update(s,down);
   const {started,ended,won,reason,hits,clean}=lesson.round;
   const active=ready||cut;
   if(settled)followup=won&&l.guided?'실전':'다시';
   const title=ended?won?l.guided?'반격 성공!':clean===2?'두 번 다 정타!':'반격 성공!':faults[reason][0]:
    release?'떼고 다시 톡!':cut?'지금 끊기!':ready?'지금 받아쳐요!':
    started?'끊기 성공!':s.shotAt>=0?'발사!':l.guided?'주황빛을 기다려요':'실전 · 새총 반격';
   const next=[title,step,waiting,active,settled,keys[0]].join('/');
   if(stamp===next)return;
   stamp=next;
   box.dataset.rally=ended?won?'won':'miss':'live';
   box.dataset.started='true';
   box.dataset.won=String(won);box.dataset.settled=String(settled);
   box.dataset.guide=waiting?cut?'shoot':'attack':'';
   $('linkName').textContent=title;
   $('linkCount').textContent=hits.length+' / 2';
   $('linkTip').textContent=settled?won?l.guided?'이번엔 멈춤 없이! 실전을 눌러 보세요.':
    '도토리 정타 '+clean+' / 2 · 모험에서도 같은 타이밍에 받아쳐요.':faults[reason][1]:'';
   pips.replaceChildren(...keys.map((key,i)=>{
    const b=document.createElement('kbd');
    const thumb=keys[0]==='새총';
    b.textContent=thumb&&i===step&&active?(cut?'끊기':release?'떼기':'튕겨'):key;
    b.dataset.step=i<step?'done':i===step&&active?'now':'later';
    return b;
   }));
  }
 };
}
