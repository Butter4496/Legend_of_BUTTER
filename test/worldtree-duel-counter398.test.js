import test from 'node:test';
import assert from 'node:assert/strict';
import {game,progress,dodgeTell,pressAttack,pressDirection,tick} from '../worldtree-journey.js';
import {dodge,DODGE} from '../worldtree-dodge.js';
import {remainingBossHealth} from '../worldtree-boss-cycles.js';

function duel(id='shroud',face='down',p={x:12,y:10}){
 const s=game({v:1,scene:'relic-'+id+'-boss',owned:['staff','bow','sword','rope','shroud','crown'],
  p,face,intro:3},{campaign:true});
 assert.equal(s.relicBoss.id,id);
 if(id==='bow')s.relicBoss.broken=3;
 return s;
}
function until(s,to,frame=.025,held){
 while(s.clock<to-1e-8)tick(s,Math.min(frame,to-s.clock),held);
}
function slip(s,dt=.025,early=true,steer=false){
 const face=s.face;
 while(s.clock<5&&!dodgeTell(s,undefined,dt))tick(s,dt);
 assert.ok(s.clock<5);
 until(s,s.clock+.2,dt);
 assert.ok(dodge(s,steer));
 if(early){
  until(s,s.clock+.05,dt);
  assert.ok(pressAttack(s));
 }
 while(!s.dodge.hit&&s.clock<5)tick(s,dt);
 assert.ok(s.dodge.hit);
 if(!early)assert.equal(s.face,face);
}
test('a close lunge or sword slash lets an unaimed reply face the actual attacker',()=>{
 for(const [kind,p] of [['shroud',{x:13,y:10}],['bow',{x:12,y:10}],['sword',{x:10,y:8}]]){
  for(const facing of ['right','down','up','left'])for(const dt of [.05,.025,1/60])for(const early of [true,false]){
   const s=duel(kind,facing,p),b=s.relicBoss,hp=s.hp,start=b.hp;
   slip(s,dt,early);
   assert.equal(s.dodge.attacker,kind);
   assert.equal(b.hp,start);assert.equal(s.dodge.answer,undefined);
   if(!early)assert.ok(pressAttack(s));
   until(s,s.clock+.3,dt);
   assert.ok(s.dodge.answer,kind+' '+facing+' '+dt);
   assert.equal(remainingBossHealth(b),start-1);
   assert.deepEqual(s.p,p);assert.equal(s.hp,hp);
   assert.equal(b.duel.openUntil,0);assert.ok(!('dodge' in progress(s)));
  }
 }
});

test('slipping without an attack never turns, nor does a late or explicitly steered response',()=>{
 for(const mode of ['none','late','steered','move']){
  const s=duel(),hp=s.relicBoss.hp;
  slip(s,.025,false,mode==='steered');
  if(mode==='late')until(s,s.dodge.hit+DODGE.counter+.01);
  if(mode==='move')pressDirection(s,'right');
  if(mode!=='none')pressAttack(s);
  until(s,s.clock+.3);
  assert.equal(s.face,mode==='move'?'right':'down');
  assert.equal(s.dodge.answer,undefined);
  assert.equal(remainingBossHealth(s.relicBoss),hp);
 }
});

test('dodging a floor mark, projectile, or sweep away from the caster never nominates a boss',()=>{
 for(const [kind,p]of [['sword',{x:12,y:13}],['crown',{x:12,y:10}],['rope',{x:14,y:9}]]){
  const s=duel(kind,'down',p);
  slip(s,.025,false);
  assert.equal(s.dodge.attacker,undefined);
  assert.ok(pressAttack(s));until(s,s.clock+.2);
  assert.equal(s.face,'down');assert.equal(s.dodge.answer,undefined);
 }
});

test('a new phase or an out of reach body does not redirect the attack',()=>{
 for(const lost of ['leap','reform','gone','far']){
  const s=duel();slip(s,.025,false);
  const b=s.relicBoss;
  if(lost==='gone')b.hp=0;
  if(lost==='far')b.p={x:9,y:8};
  if(lost==='reform')b.phase='reform';
  if(lost==='leap')b.move={from:b.p,to:{x:9,y:8},start:s.clock,duration:.8,leap:true};
  assert.ok(pressAttack(s));assert.equal(s.face,'down');
 }
});
