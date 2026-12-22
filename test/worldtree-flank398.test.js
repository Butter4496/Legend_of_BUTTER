import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {loadCampaign,pressAttack,pressDirection,progress,tick} from '../worldtree-journey.js';
import {STAFF} from '../worldtree-strikes.js';

const {first}=JSON.parse(readFileSync(new URL('fixtures/worldtree-g367-effects.json',import.meta.url)));
const start=.575,next=start+STAFF.recovery;
function field({blade=false,dt=.02}={}){
 const s=loadCampaign({...first,face:'right',...blade&&{owned:['staff','bow','sword'],equipped:'sword'}});
 const foe=s.foes.find(e=>e.id==='orchard-lookout');
 function until(end,repeat=true,assist=true,held=null){
  while(s.clock<end-1e-8)tick(s,Math.min(dt,end-s.clock),held,repeat,assist);
 }
 until(start,false);
 assert.ok(pressAttack(s,true));
 until(next-.01);
 assert.equal(foe.phase,'wind');
 assert.equal(foe.hp,2);
 assert.equal(s.face,'right');
 return {s,foe,until};
}

test('a newly threatened flank turns only the next neutral repeat, with the original timing and reach',()=>{
 for(const dt of [.016,.02,.04,.084,.12])for(const blade of [false,true]){
  const {s,foe,until}=field({blade,dt});
  const saved=progress(s);
  until(next+.001);
  assert.deepEqual(progress(s),{...saved,face:'down'});
  assert.equal(s.melee.face,'down');
  assert.ok(s.lastMelee.pivot);
  assert.ok(Math.abs(s.melee.start-next)<1e-7);
  assert.ok(Math.abs(s.attackReady-next-STAFF.recovery)<1e-7);
  until(next+STAFF.wind-.001);
  assert.equal(foe.hp,2);
  until(next+STAFF.wind);
  assert.equal(foe.hp,blade?0:1);
  assert.deepEqual(s.p,first.p);
 }
 const {s,foe,until}=field();
 until(next+.01);
 foe.p={x:12,y:7};
 until(next+STAFF.active+.01);
 assert.equal(foe.hp,2);assert.equal(s.face,'down');
});

test('releasing, aiming, missing an existing telegraph or turning off assist never spends this turn',()=>{
 const dropped=field();
 dropped.until(next+.05,false);
 assert.equal(dropped.s.face,'right');assert.equal(dropped.s.melee,null);
 const plain=field();
 plain.until(next+.05,true,false);
 assert.equal(plain.s.melee.face,'right');
 const directed=field();
 directed.until(next+.05,true,true,'right');
 assert.equal(directed.s.melee.face,'right');
 const moved=field();
 pressDirection(moved.s,'left','ArrowLeft');
 moved.until(next+.05);
 assert.equal(moved.s.melee.face,'left');
 for(const change of [
  (s,f)=>{f.since=start-.01;},
  (s,f)=>{f.targets=[{x:12,y:6}];},
  (s,f)=>{f.kind='guard';},
  (s,f)=>{f.guardian=true;},
  (s,f)=>{f.hurtUntil=2;},
  (s,f)=>{f.p.y++;},
  (s,f)=>{s.foes.push({...f,id:'cross',p:{x:11,y:4}});},
  (s,f)=>{s.foes.push({...f,id:'ahead',p:{x:13,y:4}});},
  (s,f)=>{s.lastMelee.contacts.add(f.id);},
  s=>{s.lastMelee.counter=true;},
  s=>{s.lastMelee.linked=true;},
  s=>{s.lastMelee.pivot=true;},
  s=>{s.walkEnded=next-.1;},
  (s,f)=>{s.p={x:11,y:4};s.face='left';s.lastMelee.origin={...s.p};s.lastMelee.face='left';
   f.p={x:11,y:5};f.targets=[s.p];}, // Facing the sign
 ]){
  const {s,foe,until}=field();change(s,foe);
  const angle=s.face;until(next+.001);assert.equal(s.face,angle,String(change));
 }
});

test('one planted hold may right an empty swing once, without lock-on or saved targeting state',()=>{
 const {s,foe,until}=field();
 until(next+.01);
 foe.p={x:11,y:4};foe.since=s.clock;foe.until=s.clock+.8;foe.targets=[s.p];
 until(next+STAFF.recovery+.02);
 assert.equal(s.melee.face,'down');assert.ok(s.lastMelee.pivot);
 assert.equal(foe.hp,2);
 const restored=loadCampaign(progress(s));
 assert.equal(restored.face,'down');assert.ok(!restored.lastMelee);
 assert.equal(restored.foes.find(f=>f.id===foe.id).hp,2);
});

test('a repeat on the canal bend turns on the same simulation beat inside or at the end of a frame',()=>{
 for(const frame of [1/120,1/90,1/60,.02,.025,.04,.05])for(const split of [1.355,1.38,1.405,1.48]){
  const s=loadCampaign({...first,scene:'freightCut',p:{x:1,y:12},face:'right'});
  let direction=null;
  function to(t,held=false){
   while(s.clock<t-1e-8)tick(s,Math.min(t-s.clock,frame),direction,held,true);
  }
  for(const [when,aim] of [[.15,'right'],[.65,null],[.75,'up'],[.8,null],[.9,'right'],[.95,null]]){
   to(when);direction=aim;if(aim)pressDirection(s,aim,1);
  }
  to(1.075);
  assert.ok(pressAttack(s,true));
  const ready=s.attackReady;
  to(split,true);to(1.58,true);
  assert.equal(s.face,'up');
  assert.ok(Math.abs(s.melee.start-ready)<1e-8);
  to(3.5,true);
  assert.equal(s.hp,first.hp);
  assert.ok(s.cleared.has('ticket-thief'));
 }
});
