import {canBat,LAST_RETURN} from './worldtree-acorn.js?v=rally393';
import {nut} from './worldtree-acorn-art.js?v=rally393';
import {glint} from './worldtree-effect-ink.js?v=ink368';

// A course observes the same combat as the field. It never advances time,
// moves targets, writes a campaign record or grades a button press as a hit.
export function battingRound(lesson){
 let opening=null,end=null,won=false;
 const hits=[];
 return {
  get hits(){return hits;},get won(){return won;},get started(){return opening!==null;},
  get ended(){return end!==null;},
  get clean(){return hits.filter(Boolean).length;},
  update(s){
   if(end!==null)return;
   if(s.scene!==lesson.scene){end=s.clock;return;}
   if(opening===null){
    if(s.acorn&&s.events.some(e=>e.combo===lesson.move&&e.t===s.acorn.start))opening=s.acorn.start;
    else{
     if(s.clock>=4.5)end=s.clock;
     return;
    }
   }
   for(const e of s.events){
    if(e.type!=='acornHit'||e.t<=opening||e.beat!==hits.length+1)continue;
    hits.push(!!e.crisp);
   }
   won=hits.length===LAST_RETURN;
   if(won||!s.acorn||s.acorn.beat===0&&s.acorn.start!==opening)end=s.clock;
  },
  settled(s){return end!==null&&s.clock-end>=.56;}
 };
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
 function show(s,l,choices,waiting,keys,stage,attack){
  round.update(s);
  const {started,ended,won,hits,clean}=round,index=choices.indexOf(l);
  const settled=round.settled(s),lastCourse=index===choices.length-1;
  if(settled)followup=!won||choices.length===1?'다시':lastCourse?'처음':'다음';
  const hot=started&&!ended&&canBat(s);
  const stamp=[waiting,started,ended,hits.length,stage,attack,hot,followup].join('/');
  if(stamp===last)return;
  last=stamp;
  if(won)best.set(l.id,Math.max(clean,best.get(l.id)??0));
  const total=choices.reduce((n,a)=>n+(best.get(a.id)??0),0),max=LAST_RETURN*choices.length;
  box.dataset.rally=ended?won?'won':'miss':started?'live':'pitch';
  box.dataset.started=String(!waiting);box.dataset.won=String(won);box.dataset.settled=String(settled);
  box.dataset.combined='false';
  $('linkName').textContent=won?clean===LAST_RETURN?'완벽한 홈런!':'홈런!':
   ended?started?'놓쳤다!':'다시 한 번!':started?hits.length===2?'홈런 찬스!':'받아쳐!':l.title;
  $('linkCount').textContent=(index+1)+' / '+choices.length;
  $('linkNext').textContent=lastCourse?'처음':'다음';
  const tip=$('linkTip');
  if(!started&&!ended){
   tip.textContent=attack==='공격'&&l.move==='wind'?'돌진에서 공격까지 쓸고 떼세요. 반짝일 때마다 공격!':
    attack==='공격'&&l.move==='silk'?'수의를 누르고 교체부터 공격까지 쓸어 보세요.':l.hint;
   pips.replaceChildren(...keys.map((k,i)=>{
    const b=document.createElement('kbd');b.textContent=k;
    b.dataset.step=i<stage?'done':i===stage?'now':'later';return b;
   }));
   return;
  }
  const label=document.createElement('kbd');
  label.textContent=ended?won?'정타 '+clean:hits.length+' / 3':attack;
  label.dataset.step=won?'done':hot?'now':'later';
  pips.replaceChildren(label,...Array.from({length:LAST_RETURN},(_,i)=>
   pip(i>=hits.length?'empty':hits[i]?'clean':'hit')));
  tip.textContent=won?total===max?'모든 판 정타! 도토리 '+max+'개를 다 모았어요.':
   '정타 합계　'+total+' / '+max+'　·　각 판 최고 기록':
   started?'공격에서 손을 떼고, 반짝일 때 한 번씩 눌러 보세요.':l.hint;
 }
 return {reset,show,get followup(){return followup;}};
}
