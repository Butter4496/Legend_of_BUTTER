import {SCENES} from './worldtree-journey-world.js?v=gather341';
import {dodgeState} from './worldtree-dodge.js?v=tempo385';

// Eshur's stand is a disposable field. The only data that can come home are
// completed lessons, a personal best and a once-only payment for each lesson.
const POST={x:7,y:6};
const shifts=[
 ['left',2],['up',2],['right',2],
 ['down',1],['left',3],['right',1],
 ['up',2],['right',2],['down',3]
];
export const lessons=['제자리 새총','회피와 반격','빵수레 지키기','아홉 마리 도전'];
export function watchRecord(data){
 const completed=Number.isInteger(data?.completed)&&data.completed>=1&&data.completed<=3?data.completed:0;
 const best=completed===3&&Number.isInteger(data.best)&&data.best>=0&&data.best<=9?data.best:0;
 const perfect=best===9&&data.perfect===true;
 return {completed,best,perfect};
}
export const packWatch=s=>s.watchRecord?.completed?{breadWatch:{...s.watchRecord}}:{};

function newRaider(s,dir,n){
 const e=s.watch.template;
 const offset=dir==='up'?[0,-n,'down']:dir==='down'?[0,n,'up']:dir==='right'?[n,0,'left']:[-n,0,'right'];
 const p={x:s.p.x+offset[0],y:s.p.y+offset[1]};
 const rest=s.watch.lesson===0?Infinity:s.watch.score>=6?.32:s.watch.score?.53:.8;
 s.foes=[{...e,p,ends:[p,p],face:offset[2],targets:[],since:s.clock,until:s.clock+rest}];
 s.immuneUntil=s.clock;
}
// First two lessons isolate an input, then the wave uses real contact time.
// The character stands on the cloth while guarding the bread; directions
// turn the weapon in place. No temporary hero, gold or drops are serialized.
export function startWatch(make,lesson,retries=0){
 const s=make({v:1,scene:'southwall',p:{...POST},face:lesson?'down':'right',owned:['staff'],equipped:'staff',purse:{stones:6}},{campaign:true});
 for(const o of SCENES[s.scene].props){
  if(o.kind!=='grass'||Math.hypot(o.x-POST.x,o.y-POST.y)>3)continue;
  s.purse.cut.add(o.id);s.purse.emptyGrass.add(o.id);
 }
 const template=s.foes.find(e=>e.id==='orchard-lookout');
 s.watch={lesson,template,retries,score:0,goal:lesson===3?9:lesson===2?3:1,result:null,clearedAt:null,next:null};
 s.purse.stones=lesson===0?6:lesson===1?0:lesson===3?4:3;
 if(lesson<2)newRaider(s,'down',lesson?1:2);
 else newRaider(s,...shifts[0]);
 return s;
}
export function turnWatch(s,face){
 if(s.watch.lesson>=2&&!s.watch.result)s.face=face;
}
export function watchTempo(s){
 const w=s.watch,e=s.foes[0];
 if(w.lesson!==1||w.result||!e.hp)return 1;
 if(s.dodge?.hit!=null&&!s.dodge.spent)return .56;
 if(e.phase==='wind'&&e.until-s.clock<.38||e.phase==='strike')return w.retries>=2?.25:.38;
 return 1;
}
export function watchCue(s){
 if(s.watch.lesson!==1||s.watch.result)return '';
 if(s.dodge?.hit!=null&&!s.dodge.spent)return 'attack';
 const e=s.foes[0];
 // At one tile a charging raccoon reaches the hero just after the tell,
 // so the end of the dodge window must still cover its first overlap.
 if(e.phase==='wind'&&e.until-s.clock<=.104&&dodgeState(s).enabled)return 'dodge';
 return '';
}
const result=(s,reason)=>{
 s.watch.clearedAt=s.clock;s.watch.result=reason;
 s.purse.drops.clear();s.purse.treats.clear();
 return reason;
};
export function advanceWatch(s){
 const w=s.watch;
 if(w.result)return w.result;
 const e=s.foes[0];
 if(w.lesson===0){
  if(e.hp<e.spec.hp)return result(s,'win');
  if(s.purse.stones===0&&!s.inFlight)return result(s,'empty');
  return;
 }
 if(w.lesson===1){
  if(s.hp<5)return result(s,s.dodge?.start<=s.clock-.2?'early':'late');
  if(e.hp<e.spec.hp)return result(s,s.dodge?.hit!=null&&s.dodge?.spent&&!e.hp?'win':'swing');
  if(s.dodge?.hit!=null&&s.clock-s.dodge.hit>.7)return result(s,'miss');
  if(s.clock>=4)return result(s,'late');
  return;
 }
 if(s.hp<=2)return result(s,'lost');
 if(e.hp)return;
 if(w.next===null){
  // The carcass can still animate, but these practice drops have no value.
  s.purse.drops.clear();s.purse.treats.clear();
  w.score++;
  if(w.score===w.goal)return result(s,'win');
  w.next=s.clock+.64;
 }
 if(s.clock>=w.next){
  newRaider(s,...shifts[w.score]);w.next=null;
 }
}
export function finishWatch(campaign,s){
 const w=s.watch,r=campaign.watchRecord;
 if(!w?.result||w.paid||!campaign.owned.includes('staff'))return 0;
 w.paid=true;
 let tip=0;
 if(w.result==='win'&&r.completed===w.lesson&&r.completed<3){
  r.completed++;
  campaign.purse.huntGold++;campaign.purse.gold++;tip=1;
 }
 if(w.lesson===3&&r.completed===3&&w.score>r.best){
  r.best=w.score;
  if(w.score===9&&s.hp===5)r.perfect=true;
  campaign.revision++;
 }else if(w.lesson===3&&w.score===9&&s.hp===5&&r.best===9&&!r.perfect){
  r.perfect=true;campaign.revision++;
 }
 if(tip)campaign.revision++;
 return tip;
}
