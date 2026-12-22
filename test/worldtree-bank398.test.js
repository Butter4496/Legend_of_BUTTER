import assert from 'node:assert/strict';
import test from 'node:test';
import {readFileSync} from 'node:fs';
import {loadCampaign,progress,tick,pressDirection,pressAttack,chainTarget} from '../worldtree-journey.js';
import {dodge} from '../worldtree-dodge.js';
import {STAFF} from '../worldtree-strikes.js';
import {CHAIN} from '../worldtree-follow-through.js';

const {first}=JSON.parse(readFileSync(new URL('fixtures/worldtree-g367-effects.json',import.meta.url)));
const runner='orchard-run',stone='fruit-pit',fork='fruit-fork';
const seed={...first,p:{x:6,y:10},face:'right',hp:4};

function orchard(frame=.025){
 const s=loadCampaign(seed),events=new Set();
 const count=kind=>[...events].filter(e=>e.type===kind).length;
 const foe=id=>s.foes.find(f=>f.id===id);
 function to(t,holding=false,assist=true){
  while(s.clock<t-1e-8){
   tick(s,Math.min(frame,t-s.clock),null,holding,assist);
   s.events.forEach(e=>events.add(e));
  }
 }
 to(1.36);
 assert.ok(pressAttack(s,true));
 to(1.49);
 assert.equal(foe(runner).phase,'tumble');
 assert.equal(s.purse.gold,0);
 return {s,to,foe,count,events};
}

test('a staff parry returns only actual impact KOs and honours the landing, sweets and save ledger',()=>{
 for(const dt of [1/120,1/40,1/20,.12]){
  const {s,to,foe,count}=orchard(dt);
  const stray={x:5,y:10};
  s.purse.drops.set('wall-track',stray);s.cleared.add('wall-track');
  assert.ok(!s.lastMelee.down);
  to(foe(runner).until+.001);
  assert.equal(foe(stone).hp,1);
  assert.equal(s.purse.gold,0);assert.equal(s.hp,4);
  assert.equal(s.purse.treats.has(runner),true);
  assert.deepEqual([...s.acornPull.keys()],[runner]);
  const home=loadCampaign(progress(s));
  assert.equal(home.purse.gold,0);assert.ok(!home.acornPull);
  assert.ok(home.purse.drops.has(runner)&&home.purse.treats.has(runner));
  to(2.25);
  assert.equal(s.purse.gold,1);assert.equal(s.hp,5);
  assert.equal(count('candyHeal'),1);assert.equal(count('coin'),1);
  assert.equal(s.purse.treats.size,0);
  assert.deepEqual([...s.purse.drops],[['wall-track',stray]]);
  const paid=loadCampaign(progress(s));
  assert.equal(paid.purse.gold,1);assert.ok(!paid.purse.drops.has(runner));
  assert.ok(paid.purse.paid.has(runner));
 }
});

test('a second body hit en route pays once without credit for a survivor',()=>{
 const {s,foe,to,count}=orchard();
 foe(stone).hp=2;
 to(1.66);assert.equal(foe(stone).hp,0);
 assert.ok(s.acornPull.has(stone));assert.ok(!s.acornPull.has(runner));
 to(2.32);assert.equal(s.purse.gold,3);assert.equal(s.purse.stones,first.purse.stones+4);
 assert.equal(count('coin'),2);assert.equal(s.purse.drops.size,0);
 assert.ok(!s.purse.paid.has(fork));
});

test('holding through the landing skips a dry repeat and links two physical shots after impact',()=>{
 for(const dt of [1/120,1/90,1/60,1/40,1/30,1/24,1/20,.08,.12]){
  const {s,to,events,count}=orchard(dt);
  to(3.35,true);
  const [firstKill,secondKill,thirdKill]=[...events].filter(e=>e.type==='foeDown');
  const [a,b]=[...events].filter(e=>e.type==='seedShot');
  assert.equal(firstKill.id,runner);assert.equal(firstKill.cause,'collision');
  assert.ok(a.t>=firstKill.t+CHAIN.opens-1e-8&&b.t>=a.t+STAFF.recovery-1e-8);
  assert.equal(secondKill.cause,'acorn');assert.equal(thirdKill.cause,'acorn');
  assert.equal(count('chainHit'),2);assert.equal(count('hurt'),0);
  assert.equal(count('shot'),0);
  assert.deepEqual(s.p,seed.p);assert.equal(s.purse.gold,4);assert.equal(s.hp,5);
  assert.equal(s.purse.stones,first.purse.stones+6);
  assert.equal(s.purse.drops.size,0);
 }
});

test('a tap still closes on foot and a release never stores an automatic attack',()=>{
 const {s,to,count}=orchard();
 to(2.04);
 assert.equal(chainTarget(s).id,stone);
 assert.ok(pressAttack(s,true));
 to(2.59);
 assert.equal(count('chainHit'),1);assert.equal(count('seedShot'),0);
 assert.deepEqual(s.p,{x:7,y:10});assert.equal(s.purse.gold,3);
 const stopped=orchard();
 stopped.to(1.80,true);stopped.to(3);
 assert.equal(stopped.count('seedShot'),0);
 assert.equal(stopped.count('staffWind'),1);
 const plain=orchard();
 plain.to(2.32,true,false);
 assert.equal(plain.count('seedShot'),0);assert.equal(plain.count('staffWind'),3);
});

test('a deliberate action during flight breaks the chain, not the eventual prize',()=>{
 for(const action of ['walk','turn','dodge','tap','hurt']){
  const {s,to,count}=orchard();
  to(1.795,true);
  if(action==='walk')pressDirection(s,'left',1);
  if(action==='turn')s.face='up';
  if(action==='dodge')assert.ok(dodge(s));
  if(action==='tap'){
   assert.ok(pressAttack(s,true));assert.equal(s.melee.start,s.clock);
  }
  if(action==='hurt')s.events.push({type:'hurt',kind:'bear',t:s.clock});
  to(2.05);
  assert.equal(chainTarget(s),null,action);assert.equal(count('seedShot'),0);
  to(2.39);
  assert.equal(s.purse.gold,1,action);
 }
});
