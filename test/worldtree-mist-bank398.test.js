import test from 'node:test';
import assert from 'node:assert/strict';
import {game,progress,tick,pressAttack,pressDirection,pressSling,blocked} from '../worldtree-journey.js';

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
