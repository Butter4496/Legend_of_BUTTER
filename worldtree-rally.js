import {canBat,canWindBat,LAST_RETURN} from './worldtree-acorn.js?v=rally393';
import {nut} from './worldtree-acorn-art.js?v=rally393';
import {glint} from './worldtree-effect-ink.js?v=ink368';

// A course observes the same combat as the field. It never advances time,
// moves targets, writes a campaign record or grades a button press as a hit.
export function battingRound(lesson){
 let opening=null,end=null,won=false,reason='',missedSetup=null;
 let current=null,early=false,held=false;
 const hits=[],timing=[];
 return {
  get hits(){return hits;},get won(){return won;},get started(){return opening!==null;},
  get ended(){return end!==null;},
  get clean(){return hits.filter(Boolean).length;},
  get timing(){return timing;},get reason(){return reason;},
  // Only a real, fresh press counts. An auto-repeat cannot disguise
  // a hold as an early tap. Keep the reason local to this return.
  input(s,command,stage){
   if(end!==null)return;
   if(opening===null){
    if(command==='attack'&&!stage)missedSetup??=s.clock;
    else if(command==='use'||command==='dash')missedSetup=null;
   }else if(command==='attack'&&s.acorn&&!s.acorn.flight&&s.acorn.press==null&&!canWindBat(s))early=true;
  },
  update(s,down=false){
   if(end!==null)return;
   if(s.scene!==lesson.scene){reason='exit';end=s.clock;return;}
   if(opening===null){
    if(s.acorn&&s.events.some(e=>e.combo===lesson.move&&e.t===s.acorn.start))opening=s.acorn.start;
    else{
     if(s.clock>=4.5||missedSetup!==null&&s.clock-missedSetup>=1.1){
      end=s.clock;reason='setup';
     }
     return;
    }
   }
   for(const e of s.events){
    if(e.type!=='acornHit'||e.t<=opening||e.beat!==hits.length+1)continue;
    hits.push(!!e.crisp);
    timing.push(e.timing??(e.crisp?'clean':'hit'));
   }
   won=hits.length===LAST_RETURN;
   const r=s.acorn;
   if(won||!r||r.beat===0&&r.start!==opening){
    end=s.clock;
    if(!won)reason=s.events.some(e=>e.type==='hurt'&&e.t>=opening)?'hurt':
     current?.flight||current?.press!=null?'blocked':held?'hold':early?'early':'late';
    return;
   }
   if(r!==current){current=r;held=early=false;}
   if(!r.flight&&r.press==null&&s.clock>=r.opens)held=down;
  },
  settled(s){return end!==null&&s.clock-end>=.56;}
 };
}

const faults={
 setup:['먼저 띄워요'],
 exit:['장소 이탈','연습 중에는 이곳에서 도토리를 받아쳐요.'],
 hurt:['피격으로 중단','적이 닿기 전에 조금 더 일찍 쳐도 돼요.'],
 blocked:['길이 막혔어요','적이 사정거리 안에 있을 때 받아쳐요.'],
 hold:['떼고 다시 톡!','꾹 누르면 연속 공격이에요. 손을 떼고 한 번씩 톡!'],
 early:['조금 천천히','도토리가 둥근 테 안에 들어올 때 한 번 눌러요.'],
 late:['한 번 더 톡!','도토리가 돌아올 때마다 공격을 새로 눌러요.']
};
function openingHint(move,keys,attack){
 if(attack==='공격'){
  if(move==='silk')return '수의를 톡! 교체에서 밧줄을 거쳐 공격까지 쓸고 떼요.';
  return (move==='wind'?'돌진':'밧줄')+'부터 공격까지 쓸고 떼요. 금빛에 톡!';
 }
 return keys.join(' → ')+'로 띄우고, 금빛이 돌 때마다 '+attack+' 한 번!';
}

// Three pockets fill only on contact. A gold glint marks the faster return.
function pip(grade){
 const icon=document.createElement('canvas');
 icon.width=icon.height=60;icon.dataset.grade=grade;
 icon.setAttribute('aria-label',({clean:'정타',hit:'명중',empty:'빈 자리'})[grade]);
 const c=icon.getContext('2d');c.scale(3,3);
 if(grade==='empty'){
  c.beginPath();c.arc(10,10,7,0,2*Math.PI);c.fillStyle='#58495f';c.fill();
  c.lineWidth=.95;c.strokeStyle='#917687';c.stroke();
 }else{
  nut(c,10,11,-.2,1);
  if(grade==='clean')glint(c,4,5,4.9);
 }
 return icon;
}
export function rallyBoard($){
 const box=$('linkDrill'),pips=$('linkSteps'),best=new Map();
 let round,last='',followup='';
 function reset(l){
  round=l?.move?battingRound(l):null;last=followup='';
  if(!l)best.clear();
  box.dataset.rally=round?'pitch':'';delete box.dataset.settled;
  box.setAttribute('aria-label',round?'도토리 랠리':'보물 연계 연습');
  $('linkCount').setAttribute('aria-label',round?'현재 판':'성공한 연계 수');
  $('linkNext').textContent='다음';
 }
 function show(s,l,choices,waiting,keys,stage,attack,down){
  round.update(s,down);
  const {started,ended,won,hits,clean}=round,index=choices.indexOf(l);
  const settled=round.settled(s),lastCourse=index===choices.length-1;
  if(settled)followup=!won||choices.length===1?'다시':lastCourse?'처음':'다음';
  const hot=started&&!ended&&canBat(s);
  const release=started&&!ended&&down&&s.acorn?.press==null&&!s.acorn?.flight;
  const stamp=[waiting,started,ended,hits.length,stage,attack,hot,release,followup].join('/');
  if(stamp===last)return;
  last=stamp;
  if(won)best.set(l.id,Math.max(clean,best.get(l.id)??0));
  const total=choices.reduce((n,a)=>n+(best.get(a.id)??0),0),max=LAST_RETURN*choices.length;
  box.dataset.rally=ended?won?'won':'miss':started?'live':'pitch';
  box.dataset.started=String(!waiting);box.dataset.won=String(won);box.dataset.settled=String(settled);
  box.dataset.combined='false';
  $('linkName').textContent=won?clean===LAST_RETURN?'완벽한 홈런!':'홈런!':
   ended?faults[round.reason][0]:release?'손을 떼요!':started?hits.length===2?'홈런 찬스!':'받아쳐!':l.title;
  $('linkCount').textContent=(index+1)+' / '+choices.length;
  $('linkNext').textContent=lastCourse?'처음':'다음';
  const tip=$('linkTip');
  if(!started){
   if(ended)stage=0;
   tip.textContent=openingHint(l.move,keys,attack);
   pips.replaceChildren(...keys.map((k,i)=>{
    const b=document.createElement('kbd');b.textContent=k;
    b.dataset.step=i<stage?'done':i===stage?'now':'later';return b;
   }));
   return;
  }
  const label=document.createElement('kbd');
  const lastHit=({early:'빨라요',clean:'정타!',late:'늦어요'})[round.timing.at(-1)];
  label.textContent=ended?won?'정타 '+clean:hits.length+' / 3':release?'떼기':lastHit??attack;
  label.dataset.step=won?'done':hot?'now':'later';
  pips.replaceChildren(label,...Array.from({length:LAST_RETURN},(_,i)=>
   pip(i>=hits.length?'empty':hits[i]?'clean':'hit')));
  tip.textContent=won?total===max?'모든 판 정타! 도토리 '+max+'개를 다 모았어요.':
   '정타 합계　'+total+' / '+max+'　·　각 판 최고 기록':
   ended?faults[round.reason][1]:'금빛이 돌 때마다 '+attack+' 한 번!';
 }
 return {reset,show,input(s,command,stage){round?.input(s,command,stage);},get followup(){return followup;}};
}
