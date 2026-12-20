import {canBat,canWindBat,LAST_RETURN} from './worldtree-acorn.js?v=rally393';
import {streak,countClean,looks} from './worldtree-rally-card.js?v=cup394';
import {nut} from './worldtree-acorn-art.js?v=rally393';
import {glint,oval,wash} from './worldtree-effect-ink.js?v=ink368';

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
    if(lesson.interrupt){
     // Only interrupting this patrol starts its exercise. An ordinary
     // pellet, another combo or simply pressing the button cannot score.
     const e=s.foes.find(e=>e.id===lesson.interrupt);
     if(s.acorn?.interrupt!=null&&s.acorn.last===lesson.interrupt)opening=s.acorn.start;
     else{
      if(!e?.hp||e.phase==='strike'||s.clock>lesson.delay+1.65){reason='missed';end=s.clock;}
      else if(s.shotAt>=0&&!s.inFlight){reason='shot';end=s.clock;}
      return;
     }
    }else if(s.acorn&&s.events.some(e=>e.combo===lesson.move&&e.t===s.acorn.start))opening=s.acorn.start;
    else{
     if(s.clock>=4.5||missedSetup!==null&&s.clock-missedSetup>=1.1){
      end=s.clock;reason='setup';
     }
     return;
    }
   }
   for(const e of s.events){
    if(e.type!=='acornHit'||e.t<=opening||e.beat!==hits.length+1)continue;
    if(lesson.interrupt&&!s.events.some(v=>v.t===e.t&&v.cause==='acorn'&&v.id===lesson.interrupt))continue;
    if(lesson.cross&&e.beat===2&&!e.cross){reason='cross';end=s.clock;return;}
    hits.push(!!e.crisp);
    timing.push(e.timing??(e.crisp?'clean':'hit'));
   }
   won=hits.length===(lesson.interrupt?2:LAST_RETURN);
   const r=s.acorn;
   if(won||!r||r.beat===0&&r.start!==opening){
    end=s.clock;
    if(!won&&lesson.cross&&hits.length===1&&!held){reason='cross';return;}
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

export const faults={
 cross:['회피하고 반격!','첫 도토리를 친 뒤 왼쪽을 봐요. 적이 달려들 때 회피 후 공격!'],
 missed:['발사 전에 톡!','드론 아래에 두 불이 켜져요. 주황색이 되면 바로 쏴요.'],
 shot:['조준을 기다려요','드론을 보고 새총이 금빛일 때 한 발만 쏴요.'],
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

// A little enamel brooch, drawn from the same acorn as the actual item.
export function acornPin(look){
 const icon=document.createElement('canvas');icon.className='acornPin';
 icon.width=icon.height=144;icon.setAttribute('aria-hidden','true');
 const c=icon.getContext('2d');c.scale(3,3);
 for(const side of [-1,1]){
  c.save();c.translate(24,25);c.scale(side,1);
  c.beginPath();c.moveTo(1,6);c.lineTo(9,20);c.lineTo(12,14.5);
  c.lineTo(18,15);c.lineTo(13,2);c.closePath();wash(c,'#db6e68','#864353',1.2);
  c.restore();
 }
 oval(c,24,20,19,19,'#ffbd5b','#824953',1.45);
 oval(c,24,19.4,16.5,16.5,'#fff3c7','#fffbd9',1.55);
 oval(c,24,20,14.35,14.35,'#ffd88a','#b07044',1.06);
 nut(c,24,22,.17,1.52,0,look);
 glint(c,10,12,5.5);glint(c,38,28,3.6);
 return icon;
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

function ticket(tip,trace,caption){
 const row=document.createElement('span');row.className='stamps';
 row.setAttribute('role','img');
 row.setAttribute('aria-label',trace.length+'연타 중 정타 '+countClean(trace)+'개');
 for(let i=0;i<9;i++){
  const stamp=pip(trace[i]==='1'?'clean':trace[i]==='0'?'hit':'empty');
  stamp.setAttribute('aria-hidden','true');row.append(stamp);
 }
 tip.replaceChildren(row,caption);
}
const challengeHint=[
 '한 번에 9연타! 높이 뜨면 기다렸다가 금빛에 톡!',
 '낮고 빠른 두 번, 마지막은 높이 떠요.',
 '높게 뜬 뒤엔 빠른 공 두 번. 마지막까지 톡!'
];
export function rallyBoard($,card){
 const box=$('linkDrill'),pips=$('linkSteps'),tip=$('linkTip');
 let round,last='',followup='',run,award;
 function reset(l){
  round=l?.move?battingRound(l):null;last=followup='';award=null;
  if(!l?.pitch)run=null;
  else{
   if(!l.lane)run=streak();
   if(!run?.enter(l.lane))return false;
  }
  box.dataset.rally=round?'pitch':'';delete box.dataset.settled;
  box.dataset.cup=String(!!run);
  box.setAttribute('aria-label',run?'황금 랠리':round?'도토리 랠리':'보물 연계 연습');
  $('linkCount').setAttribute('aria-label',run?'이번 연속 명중':round?'현재 판':'성공한 연계 수');
  $('linkRetry').textContent=l?.lane?'처음':'다시';
  $('linkRetry').title=(run?'첫 판부터 다시 하기':'같은 연계 다시 하기')+' · R';
  $('linkNext').textContent=run?'연습':'다음';
  $('linkNext').disabled=false;
  tip.replaceChildren();
  return true;
 }
 function show(s,l,choices,waiting,keys,stage,attack,down){
  round.update(s,down);
  const {started,ended,won,hits,clean}=round,index=choices.indexOf(l);
  const settled=round.settled(s),lastCourse=index===choices.length-1;
  if(settled)followup=!won||choices.length===1?'다시':lastCourse?run?'다시':'처음':'다음';
  const hot=started&&!ended&&canBat(s);
  const release=started&&!ended&&down&&s.acorn?.press==null&&!s.acorn?.flight;
  const stamp=[waiting,started,ended,hits.length,stage,attack,hot,release,followup].join('/');
  if(stamp===last)return;
  last=stamp;
  if(ended&&!award){
   if(run){
    run.settle(hits);
    award=card.score(run.trace);
   }else if(won)award=card.home(index,clean);
  }
  const n=run?run.trace.length+(ended?0:hits.length):index+1;
  const champion=run&&n===9;
  box.dataset.rally=ended?won?'won':'miss':started?'live':'pitch';
  box.dataset.started=String(!waiting);box.dataset.won=String(won);box.dataset.settled=String(settled);
  box.dataset.combined='false';
  $('linkName').textContent=champion?countClean(run.trace)===9?'황금 9정타!':'9연타 완주!':
   won?clean===LAST_RETURN?'완벽한 홈런!':'홈런!':
   ended?faults[round.reason][0]:release?'손을 떼요!':started?hits.length===2?'홈런 찬스!':'받아쳐!':l.title;
  $('linkCount').textContent=n+' / '+(run?9:choices.length);
  const next=$('linkNext');
  if(run){
   next.textContent=followup==='다음'?'다음':'연습';
   next.title=(followup==='다음'?'다음 판':'일반 랠리로')+' · N';
   next.disabled=!waiting&&!settled;
  }else{
   const invite=won&&settled&&index===2;
   next.textContent=invite?'황금':lastCourse?'처음':'다음';
   if(invite)next.title='황금 랠리 도전 · N';
  }
  if(!started){
   if(ended)stage=0;
   tip.textContent=run&&!ended?challengeHint[index]:openingHint(l.move,keys,attack);
   pips.replaceChildren(...keys.map((k,i)=>{
    const b=document.createElement('kbd');b.textContent=k;
    b.dataset.step=i<stage?'done':i===stage?'now':'later';return b;
   }));
  }else{
   const label=document.createElement('kbd');
   const lastHit=({early:'빨라요',clean:'정타!',late:'늦어요'})[round.timing.at(-1)];
   label.textContent=ended?won?'정타 '+clean:hits.length+' / 3':release?'떼기':lastHit??attack;
   label.dataset.step=won?'done':hot?'now':'later';
   pips.replaceChildren(label,...Array.from({length:LAST_RETURN},(_,i)=>
    pip(i>=hits.length?'empty':hits[i]?'clean':'hit')));
   if(ended&&!won)tip.textContent=faults[round.reason][1];
  }
  if(!ended)return;
  const memory=card.local?'':' · 이번 접속만';
  const prize=award?.prize?looks[award.prize]+' 돌진 획득!':'';
  if(run){
   const clean=countClean(run.trace);
   const best='최고 '+card.trail.length+'연타 · 정타 '+countClean(card.trail);
   const score=prize||(!won?tip.textContent:champion?
    (award.improved?'신기록! ':'')+'정타 '+clean+'개 · '+best:
    '정타 '+clean+'개 · '+(index?'다음은 결승!':'다음은 정비교!'));
   if(settled)ticket(tip,run.trace,score+memory);
   else tip.textContent='';
  }else if(won){
   const total=choices.reduce((n,_,i)=>n+Math.max(0,card.best(i)),0),max=LAST_RETURN*choices.length;
   const summary=total===max?'모든 판 정타 '+max+'개!':'정타 최고 합계 '+total+' / '+max;
   tip.textContent=summary+(prize?' · '+prize:'')+memory;
  }
  if(settled&&award?.prize)tip.prepend(acornPin(award.prize));
 }
 return {reset,show,input(s,command,stage){round?.input(s,command,stage);},get followup(){return followup;}};
}
