import test from 'node:test';
import assert from 'node:assert/strict';
import {replies,linkTrial,linkRun} from '../worldtree-link-practice.js';
import {replyLesson} from '../worldtree-reply-lesson.js';
import {progress,loadCampaign,tick,pressAttack,dodgeTell} from '../worldtree-journey.js';
import {dodge} from '../worldtree-dodge.js';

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
