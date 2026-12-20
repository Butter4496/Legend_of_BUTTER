import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {loadCampaign,pressAttack,pressDirection,progress,tick,walk} from '../worldtree-journey.js';

const {first}=JSON.parse(readFileSync(new URL('fixtures/worldtree-g367-effects.json',import.meta.url)));
function to(s,at,repeat=false,dt=.025){
 while(s.clock<at-1e-8)tick(s,Math.min(dt,at-s.clock),null,repeat);
}
function ready(blade=false){
 const s=loadCampaign({...first,face:'right',...blade&&{owned:['staff','bow','sword'],equipped:'sword'}});
 to(s,1.33);
 return s;
}
const guard=s=>s.foes.find(e=>e.id==='orchard-lookout');
test('neutral assist uses the live windup, without moving Butter, extending reach or widening the parry window',()=>{
 for(const enabled of [false,true])for(const blade of [false,true])for(const dt of [.016,.032,.11]){
  const s=ready(blade),old=progress(s);
  assert.ok(pressAttack(s,enabled));
  assert.deepEqual(progress(s),{...old,face:enabled?'down':'right'});
  to(s,1.449,false,dt);assert.equal(guard(s).hp,2);assert.equal(guard(s).phase,'wind');
  to(s,1.45,false,dt);assert.equal(guard(s).phase,enabled?blade?'gone':'tumble':'wind');
  to(s,1.99,false,dt);
  assert.equal(guard(s).hp,enabled?0:2);assert.equal(s.hp,enabled?5:4);
  assert.equal(s.events.filter(e=>e.type==='hurt').length,enabled?0:1);
 }
 const early=loadCampaign({...first,face:'right'});
 to(early,1.1);pressAttack(early,true);to(early,2);
 assert.equal(guard(early).hp,1);assert.equal(early.hp,4);
});
test('turn once toward an unambiguous opponent on any side, never follow a target after the windup starts',()=>{
 for(const [x,y,face] of [[0,-1,'up'],[0,1,'down'],[-1,0,'left'],[1,0,'right']]){
  const s=ready();s.face=face==='up'?'left':'up';
  const f=guard(s);f.p={x:s.p.x+x,y:s.p.y+y};
  pressAttack(s,true);assert.equal(s.face,face);
  f.p={x:16,y:4};to(s,1.55);
  assert.equal(s.face,face);assert.equal(f.hp,2);
 }
});
test('holds, a recent turn, a second foe, covered targets and special encounters never steal the chosen direction',()=>{
 const held=ready();
 pressAttack(held,false);to(held,1.86,true);assert.equal(held.face,'right');
 for(const setup of [
  (s,f)=>{s.walkEnded=s.clock-.12;},
  (s,f)=>{f.guardian=true;},
  (s,f)=>{f.warden=true;},
  (s,f)=>{f.hurtUntil=2;},
  (s,f)=>{f.phase='rest';},
  (s,f)=>{s.worn=true;},
  (s,f)=>{s.foes.push({...f,id:'in-front',p:{x:13,y:4}});},
  (s,f)=>{s.foes.push({...f,id:'behind',p:{x:11,y:4}});},
  (s,f)=>{s.watch={lesson:1};},
  (s,f)=>{f.p.y=6;},
  (s,f)=>{s.p={x:11,y:4};s.face='left';f.p={x:11,y:5};}, // Reading the road sign
  (s,f)=>{s.p={x:13,y:4};f.p={x:13,y:3};}, // Facing the river
 ]){
  const s=ready();setup(s,guard(s));const face=s.face;
  pressAttack(s,true);assert.equal(s.face,face,String(setup));
 }
 const moving=ready();assert.ok(pressDirection(moving,'left','ArrowLeft'));pressAttack(moving,true);assert.equal(moving.face,'left');
 const step=ready();walk(step,'right');pressAttack(step,true);assert.equal(step.face,'right');
});
