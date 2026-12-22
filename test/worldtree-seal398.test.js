import test from 'node:test';
import assert from 'node:assert/strict';
import {game,pressAttack,progress,loadCampaign,tick} from '../worldtree-journey.js';
import {openBossDuel,bossFloor} from '../worldtree-boss-cycles.js';
import {STAFF} from '../worldtree-strikes.js';
import {dodge} from '../worldtree-dodge.js';

const ids=['bow','sword','rope','shroud','crown','uros'];
function exposed(id='crown'){
 const s=game({v:1,scene:id==='uros'?'heartwell':'relic-'+id+'-boss',intro:3,owned:['staff',...ids.slice(0,5)],
  witch:{ties:['rootspan']},court:{inside:true,glass:true,procession:true},root:{altar:true,shown:true,cooled:true,crossed:true}},{campaign:true});
 const b=s.relicBoss??s.uros;
 s.p={x:b.p.x,y:b.p.y+1};s.face='up';
 b.hp=bossFloor(b)+1;
 assert.ok(openBossDuel(s,b));
 return s;
}
function run(s,time,dt,repeat=false){
 const events=new Set();
 while(time>s.clock+1e-8){
  tick(s,Math.min(time-s.clock,dt),null,repeat);
  for(const e of s.events)events.add(e);
 }
 return [...events];
}
test('a tap into a hold as a seal breaks does not restart two protected swings',()=>{
 for(const id of ids)for(const dt of [1/120,1/30,.05,.113])for(const taper of [.06,.21,.41]){
  const s=exposed(id),b=s.relicBoss??s.uros,hp=b.hp;
  pressAttack(s);run(s,taper,dt);
  assert.ok(pressAttack(s));
  const log=run(s,1.21,dt,true);
  assert.equal(b.hp,hp-1);assert.equal(b.phase,'reform');
  assert.equal(log.some(e=>['relicDeflect','urosShield','recoverContact'].includes(e.type)),false);
  assert.equal(s.lastMelee.start,0);assert.equal(s.attackReady,STAFF.recovery);
  const next=b.until;
  run(s,next+.07,dt,true);
  assert.ok(Math.abs(s.lastMelee.start-next)<1e-8);
 }
});
test('a seal never stores a released button and does not block a turn, dodge or fresh attack',()=>{
 for(const kind of ['release','turn','dodge','fresh']){
  const s=exposed();pressAttack(s);run(s,.19,.025);
  assert.ok(pressAttack(s));
  if(kind==='turn'){s.face='right';assert.ok(pressAttack(s));}
  if(kind==='dodge')assert.ok(dodge(s));
  run(s,.48,.025);
  if(kind==='fresh')assert.ok(pressAttack(s));
  if(kind==='release'){
   const copy=loadCampaign(progress(s));
   assert.equal(copy.relicBoss.phase,'reform');
   run(copy,1.7,.05);assert.ok(!copy.lastMelee);
  }
  run(s,1.7,.05);
  if(kind==='dodge')assert.ok(!s.lastMelee);
  if(kind==='release')assert.equal(s.lastMelee.start,0);
  if(kind==='turn')assert.equal(s.lastMelee.face,'right');
  if(kind==='fresh')assert.equal(s.lastMelee.start,.48);
 }
});
