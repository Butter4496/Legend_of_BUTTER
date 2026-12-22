import test from 'node:test';
import assert from 'node:assert/strict';
import {game,progress,tick,pressAttack,pressDirection,pressSling,blocked,position} from '../worldtree-journey.js';
import {eyeReturn,eyeReturnTiming} from '../worldtree-eye-return.js';

function bank(scene='dyeYard',x=11,y=8){
 return game({v:1,scene,p:{x,y},face:'left',owned:['staff','bow','sword','rope','shroud'],
  dungeons:{earned:['bow','sword','rope','shroud']},equipped:'sword',worn:false,veil:{stitches:3,hemmed:true,reached:x>=19,latch:x>=19},
  witch:{ring:true,ties:['reeds']},drying:{x:15,to:15},hp:5,purse:{gold:4,stones:8,caches:['dye-ledge']}});
}
function caught(s,dt=.025,held=null,repeat=false){
 for(let i=0;i<Math.ceil(10/dt);i++){
  tick(s,dt,held,repeat);
  const sight=s.events.find(e=>e.type==='spotted');
  if(sight)return sight;
 }
 assert.fail('the unprotected tile must remain visible to the tree');
}
test('the three returns use real cover after grace, including a reload at the old east checkpoint',()=>{
 for(const [field,x,home] of [['watchmere',20,{x:22,y:8}],['watchmere',11,{x:7,y:10}],['dyeYard',11,{x:6,y:4}]]){
  const s=bank(field,x),before=progress(s);
  caught(s);
  assert.deepEqual(s.p,home);
  assert.equal(blocked(s,home),false);
  const saved=progress(s);
  assert.deepEqual(saved,{...before,p:home});
  for(const state of [s,game(saved)]){
   for(let i=0;i<240;i++){
    tick(state,.05);
    assert.equal(state.exposure,0);
    assert.equal(state.warnedGaze,false);
    assert.deepEqual(state.p,home);
   }
   assert.ok(state.clock>state.watchGrace);
   assert.deepEqual(progress(state),saved);
  }
 }
});
test('a wind-up cannot hit or repeat from the landing; a fresh step works immediately',()=>{
 for(const dt of [.01,.025,.05,.1]){
  const s=bank();
  while(s.exposure<.85)tick(s,.025);
  assert.ok(pressAttack(s));
  const debt=s.attackReady;
  caught(s,dt,null,true);
  assert.equal(s.melee,null);assert.equal(s.lastMelee,null);
  assert.equal(s.buffer,null);assert.equal(s.turn,null);
  assert.equal(s.attackReady,debt);
  pressDirection(s,'left');
  for(let i=0;i<8;i++)tick(s,.025);
  assert.deepEqual(s.p,{x:5,y:4});
 }
});
test('the last pellet stays on its original path across a sight return',()=>{
 const s=bank();
 while(s.exposure<.91)tick(s,.025);
 const count=s.purse.stones;
 pressSling(s);
 const pellet=s.inFlight;
 assert.ok(pellet);
 caught(s);
 assert.equal(s.inFlight,pellet);
 for(let i=0;i<20;i++)tick(s,.025);
 assert.equal(s.inFlight,null);
 const hits=s.events.filter(e=>e.type==='slingImpact');
 assert.equal(hits.length,1);
 assert.deepEqual(hits[0].at,pellet.to);
 assert.equal(s.purse.stones,count-1);
});
test('the eye catches the actual moving foot; the marker and landing agree in reduced motion',()=>{
 const s=bank();
 while(s.exposure<.92)tick(s,.025);
 pressDirection(s,'left');
 const e=caught(s);
 assert.ok(e.from.x>10&&e.from.x<11);
 assert.deepEqual(e.at,{x:11,y:8});
 assert.deepEqual(e.home,{x:6,y:4});
 assert.equal(e.eye.x,12);assert.equal(e.eye.y,8);
 const saved=progress(s);
 assert.deepEqual(saved.p,e.home);assert.equal(eyeReturnTiming(game(saved)),null);
 let d=Infinity,apex=0;
 for(let i=0;i<75;i++){
  const a=eyeReturn(s,position(s)),b=eyeReturn(s,position(s),true);
  assert.deepEqual(a.point,b.point);
  assert.equal(b.tilt,0);assert.ok(b.lift<=a.lift);
  const remaining=Math.hypot(a.point.x-e.home.x,a.point.y-e.home.y);
  assert.ok(remaining<=d+1e-8);d=remaining;apex=Math.max(apex,a.lift);
  if(i===0)assert.deepEqual(a.point,e.from);
  if(a.after>=0)assert.deepEqual(a.point,e.home);
  tick(s,.01);
 }
 assert.ok(apex>20);assert.equal(d,0);
 assert.deepEqual(saved,progress(s));
});
test('fresh commands shorten a bank toss and use the actual planted foot without presentation lag',()=>{
 for(const dt of [.01,.025,1/30,.05,.1]){
  const s=bank(),e=caught(s,dt);
  const natural=eyeReturnTiming(s).land;
  tick(s,.075);e.resume=s.clock;
  const t=eyeReturnTiming(s);
  assert.ok(t.land<natural&&t.land-t.resume<=.22);
  while(eyeReturnTiming(s).after<0)tick(s,dt);
  pressDirection(s,'left');
  tick(s,dt);
  assert.equal(eyeReturn(s,position(s)),null);
  assert.ok(position(s).x<6);
 }
});
