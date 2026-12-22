import test from 'node:test';
import assert from 'node:assert/strict';
import {replies,linkTrial,linkRun} from '../worldtree-link-practice.js';
import {replyLesson} from '../worldtree-reply-lesson.js';
import {progress,loadCampaign,tick,pressAttack,dodgeTell} from '../worldtree-journey.js';
import {dodge,DODGE} from '../worldtree-dodge.js';
import {canBat} from '../worldtree-acorn.js';

function lesson(l,dt=.025){
 const s=linkRun(l),drill=replyLesson(l);
 let down=false;
 function read(){return drill.update(s,dodgeTell(s,undefined,dt),down);}
 function pass(time,stop=()=>false){
  let state=read();
  for(let left=time;left>1e-8&&!state.settled&&!stop(state);left-=dt){
   if(!drill.waiting)tick(s,Math.min(dt,left),null,down&&!drill.finished,true);
   state=read();
  }
  return state;
 }
 function evade(){drill.start();assert.ok(dodge(s));}
 function strike(hold=false){drill.start();down=hold;pressAttack(s,true);}
 return {s,read,pass,evade,strike};
}
test('the first encounter waits on the actual star and the actual dodge, then lets contact decide',()=>{
 const r=lesson(replies[0]);
 assert.equal(r.pass(4).waiting,'evade');
 assert.ok(dodgeTell(r.s).now);
 const first=r.s.clock;
 assert.equal(r.pass(6).waiting,'evade');assert.equal(r.s.clock,first);
 r.evade();
 assert.equal(r.pass(3).waiting,'attack');assert.ok(r.s.dodge.hit);
 const second=r.s.clock;
 assert.ok(!r.pass(6).won);assert.equal(r.s.clock,second);
 r.strike();
 assert.ok(!r.pass(.1).won);
 assert.ok(r.pass(.05).won);assert.ok(r.s.dodge.answer);
 assert.ok(r.pass(1).settled);assert.ok(r.s.cleared.has('orchard-lookout'));
});
test('the first gold cue survives a delayed launch immediately after leaving the guided pause',()=>{
 // A 60 ms step can finish just shy of the release. The next update
 // can commit it a full display frame late. The blue lead must stay put.
 for(const steps of [[.060,.100,.060],[.040,.025,.095],[.032,.016,.099]]){
  const r=lesson(replies[0],.025),{s}=r;
  const lead=r.pass(3,()=>!!dodgeTell(s));
  assert.equal(lead.danger,false);
  assert.ok(Math.abs(s.clock-1.3)<1e-8);
  assert.equal(r.pass(2,sign=>sign.danger).waiting,'evade');
  r.evade();
  for(let i=0;i<8;i++){
   tick(s,steps[i%steps.length]);
   if(r.read().waiting)break;
  }
  assert.equal(r.read().waiting,'attack');
  assert.ok(s.dodge.hit-s.dodge.start<=DODGE.window+1e-8);
  assert.equal(s.events.some(e=>e.type==='hurt'),false);
  r.strike();assert.ok(r.pass(1).won);
 }
});

test('three real rooms accept a short swipe at the sign across display rates and sustain the optional return',()=>{
 for(const dt of [1/144,1/60,.025,.04,.05,.1])for(const l of replies)for(const hold of [true,false]){
  assert.equal(linkTrial('link-'+l.id),l);
  const r=lesson(l,dt),s=r.s,hp=s.hp;
  assert.equal(loadCampaign(progress(s)).scene,l.scene);
  const sign=r.pass(4,a=>a.danger);
  assert.ok(sign.danger);assert.equal(!!sign.waiting,!!l.guided);
  r.evade();r.pass(.075);r.strike(hold);
  const result=r.pass(4);
  assert.ok(result.settled&&result.won,l.id+' at '+dt+' '+result.outcome);
  assert.equal(s.hp,hp);assert.ok(s.dodge.answer);
  if(l.reply==='pulse')assert.equal(result.bonus,hold);
  if(l.reply==='book')assert.equal(s.archive.clasps,3);
 }
});
test('Attack stays available until both deliberate returns have landed, including time with the button up',()=>{
 for(const dt of [.1,.04,.025,1/60])for(const lag of [.12,.2,.32]){
  const r=lesson(replies[1],dt);
  r.pass(4,state=>state.danger);r.evade();r.pass(.08);r.strike();
  for(const beat of [1,2]){
   const step=r.pass(2,()=>r.s.acorn?.beat===beat&&canBat(r.s));
   assert.ok(step.won&&!step.settled&&canBat(r.s),'catch '+beat+' at '+dt+', lag '+lag);
   assert.equal(r.pass(lag).settled,false);
   r.strike();
  }
  const landed=r.pass(1,state=>state.bonus);
  assert.ok(landed.bonus&&!landed.settled);
  assert.equal(r.pass(.18).settled,false);
  assert.ok(r.pass(2).settled);
 }
});

test('an early press, no defence, or a dodge without a hit do not award a stage',()=>{
 for(const l of replies){
  const early=lesson(l);
  early.pass(4,a=>a.danger||!!dodgeTell(early.s));early.evade();
  assert.equal(early.pass(4).outcome,'early');
  if(!l.guided){
   const none=lesson(l);assert.equal(none.pass(5).outcome,'late');
   const slip=lesson(l);
   slip.pass(4,a=>a.danger);slip.evade();
   assert.equal(slip.pass(3).outcome,'miss');
  }
 }
 const without=lesson(replies[0]);
 without.pass(1.4);without.strike(true);
 assert.equal(without.pass(3).won,false);
});

test('a committed drop or drone pulse leaves a slow display frame to respond without firing the star outside the window',()=>{
 for(const l of replies.slice(1))for(const rate of [10,12,15,20,24,30,40,60,90,120,144]){
  const dt=1/rate;
  const idle=lesson(l,dt);assert.ok(idle.pass(4,a=>a.danger).danger);
  const at=idle.s.clock;
  assert.equal(idle.pass(.35).outcome,'late');
  const contact=idle.s.events.find(e=>e.type==='hurt');
  assert.ok(contact.t-at<=DODGE.window+1e-8,l.id+' at '+rate);
  const live=lesson(l,dt);live.pass(4,a=>a.danger);
  assert.equal(live.s.clock,at);
  live.pass(.1);live.evade();live.pass(.075);live.strike();
  assert.ok(live.pass(2).won,l.id+' at '+rate);
  assert.ok(live.s.dodge.hit-live.s.dodge.start<=DODGE.window+1e-8);
 }
});
