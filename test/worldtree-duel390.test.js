import test from 'node:test';
import assert from 'node:assert/strict';
import {game,progress,pressAttack,tick} from '../worldtree-journey.js';
import {openBossDuel,bossFloor,remainingBossHealth} from '../worldtree-boss-cycles.js';
import {sealState} from '../worldtree-boss-feedback.js';
import {dodge} from '../worldtree-dodge.js';
import {STAFF} from '../worldtree-strikes.js';
import {meleeReady,repeatReady} from '../worldtree-melee-links.js';

const ids=['bow','sword','rope','shroud','crown','uros'];
function duel(id='bow'){
 const s=game({v:1,scene:id==='uros'?'heartwell':'relic-'+id+'-boss',owned:['staff',...ids.slice(0,5)],
  witch:{ties:['rootspan']},court:{inside:true,glass:true,procession:true},root:{altar:true,shown:true,cooled:true,crossed:true}},{campaign:true});
 const b=s.relicBoss??s.uros;s.p={x:b.p.x,y:b.p.y+1};s.face='up';
 openBossDuel(s,b);
 return {s,b};
}
function run(s,time,dt=.05,hold=false){
 const log=new Set(s.events),emitted=[];
 while(s.clock<time-1e-8){
  tick(s,Math.min(dt,time-s.clock),null,hold);
  for(const e of s.events)if(!log.has(e)){log.add(e);emitted.push(e);}
 }
 return emitted;
}
const ms=e=>Math.round(e.t*1000);

test('held attacks lose the protected swings, preserving all real hit times and seal boundaries',()=>{
 for(const id of ids)for(const dt of [1/120,1/60,1/30,.05,.117]){
  const {s,b}=duel(id),floor=bossFloor(b),count=b.hp-floor;
  assert.ok(pressAttack(s));
  const log=run(s,2,dt,true);
  const expected=Array.from({length:count},(_,i)=>120+i*(id==='uros'?430:860));
  assert.deepEqual(log.filter(e=>e.type==='relicHit'||e.type==='urosHit').map(ms),expected,id+' '+dt);
  assert.equal(log.filter(e=>['relicDeflect','urosShield','recoverContact'].includes(e.type)).length,0);
  assert.equal(b.hp,floor);assert.equal(b.phase,'reform');
 }
});
test('separate taps can meet a fresh opening without breaking protection, shortening other cooldowns or holding the button',()=>{
 for(const dt of [1/120,1/30,.1])for(const at of [.08,.26,.43,.48,.519]){
  const {s,b}=duel();
  pressAttack(s);run(s,at,dt);assert.ok(pressAttack(s));
  const hits=run(s,1.2,dt).filter(e=>e.type==='relicHit');
  assert.equal(ms(hits.at(-1)),760);assert.equal(b.hp,3);
  assert.equal(b.duel.openUntil,0);
 }
 const {s}=duel();pressAttack(s);run(s,.27);
 assert.equal(s.attackReady,STAFF.recovery);
 assert.equal(meleeReady(s,'staff','right'),s.attackReady);
 assert.equal(meleeReady(s,'sword','up'),s.attackReady);
 assert.ok(repeatReady(s)>s.attackReady);
 assert.ok(dodge(s));assert.equal(repeatReady(s),s.attackReady);
});
test('a released button, a changed aim and a reloaded opening do not add another attack',()=>{
 const {s,b}=duel();pressAttack(s);run(s,.22);
 const copy=game(progress(s),{campaign:true});
 assert.equal(copy.relicBoss.hp,b.hp);assert.ok(copy.relicBoss.hurtUntil>0);
 run(copy,1);assert.equal(copy.relicBoss.hp,4);
 run(s,.47,.03,true);run(s,1.5);assert.equal(b.hp,4);
 const other=duel();pressAttack(other.s);run(other.s,.47);other.s.face='right';
 assert.ok(pressAttack(other.s));assert.equal(other.s.melee.face,'right');
 run(other.s,1.2);assert.equal(other.b.hp,4);
});
test('the last legal stroke in a short opening stays available, and a closed guard never signals a break',()=>{
 for(const id of ids){
  const {s,b}=duel(id);assert.equal(sealState(b,0),'open');
  b.duel.openUntil=b.until=.81;
  pressAttack(s);run(s,.79,.03,true);
  assert.equal(b.hp,id==='uros'?6:['bow','rope'].includes(id)?3:6);
  b.phase='hunt';b.duel.openUntil=0;b.hp=bossFloor(b)+1;b.duel.quarters=3;
  assert.equal(remainingBossHealth(b),bossFloor(b)+.25);
  assert.equal(sealState(b,1),'sealed');
  b.duel.quarters=2;assert.equal(sealState(b,1),'guard');
  b.phase='reform';assert.equal(sealState(b,1),'reform');
  b.hp=0;assert.equal(sealState(b,1),'');
 }
});
