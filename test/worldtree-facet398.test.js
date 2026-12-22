import test from 'node:test';
import assert from 'node:assert/strict';
import {game,progress,walk,tick,use,equip} from '../worldtree-journey.js';

const owned=['staff','bow','sword','rope','shroud','crown'];
function mirror(scene,p,face='right'){
 return game({v:1,scene,p,face,owned,equipped:'crown',
  court:{glass:scene!=='sunPorch',carriage:20},secrets:{found:['crown']}});
}
const pass=(s,duration,dt=.02)=>{
 for(let t=duration;t>1e-8;t-=dt)tick(s,Math.min(dt,t));
};
const ray=s=>s.ray??s.secretRay;
const returns=s=>s.events.filter(e=>e.type==='returnLight');
const porch=(face='right')=>mirror('sunPorch',{x:13,y:8},face);

test('a pulse arriving between raising the crown and turning can leave through the first aimed facet',()=>{
 for(const dt of [1/144,1/60,.05,.1]){
  for(const [scene,p,face,t,aim,lit] of [
   ['sunPorch',{x:13,y:8},'right',2.46,'up',s=>s.court.glass],
   ['palaceGarden',{x:17,y:10},'left',1.54,'right',s=>s.court.north&&s.court.east&&s.court.procession],
   ['secretCrown',{x:12,y:8},'up',1.2,'left',s=>s.secrets.gems===4]
  ]){
   const s=mirror(scene,p,face);
   pass(s,t,dt);assert.ok(use(s));pass(s,.28,dt);
   assert.equal(ray(s)?.caught,true,scene+' '+dt);assert.equal(ray(s).turned,false);
   assert.equal(returns(s).length,0);assert.ok(!lit(s));
   const saved=progress(s),reload=game(saved);
   assert.ok(!lit(reload));assert.ok(!reload.focus&&!ray(reload));
   assert.equal(walk(s,aim),false);pass(s,dt,dt);
   assert.deepEqual(s.p,p);assert.equal(ray(s).face,aim);
   assert.ok(ray(s).turned&&!ray(s).caught);assert.equal(returns(s).length,1);
   assert.ok(!lit(s),'the light still has to reach the glass');
   pass(s,1.6,dt);assert.ok(lit(s),scene+' '+dt);assert.ok(lit(game(progress(s))));
  }
 }
});

test('a settled or explicitly aimed mirror reflects immediately, even when the aimed heading is unchanged',()=>{
 for(const when of [.2,2.46]){
  const s=porch('up');pass(s,when);use(s);
  if(when>2)walk(s,'up');
  pass(s,2.62-when);assert.ok(s.ray.turned);assert.equal(returns(s).length,1);
  walk(s,'down');assert.equal(s.ray.face,'up','a released pulse cannot be steered');
  pass(s,.86);assert.ok(s.court.glass);
 }
});

test('no guessed direction, extended catch on a late turn, or stored light when lowering or changing treasure',()=>{
 for(const action of ['late','lower','swap']){
  const s=porch('down');pass(s,2.46);use(s);pass(s,.32);
  assert.ok(s.ray.caught);
  if(action==='late'){
   pass(s,.12);assert.ok(s.ray.turned);walk(s,'up');
   assert.equal(s.ray.face,'down');assert.equal(returns(s).length,1);
  }else{
   if(action==='lower')assert.ok(use(s));else equip(s,'sword');
   pass(s,.08);
   assert.ok(!s.focus&&!s.ray.caught&&!s.ray.turned);
   assert.ok(s.ray.x>13);assert.equal(returns(s).length,0);
  }
  pass(s,1.2);assert.ok(!s.court.glass);
 }
 const missed=porch('up');pass(missed,2.85);use(missed);pass(missed,.7);
 assert.equal(returns(missed).length,0);assert.ok(!missed.court.glass);
});
