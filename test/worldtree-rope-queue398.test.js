import {test} from 'node:test';
import assert from 'node:assert/strict';
import {loadCampaign,progress,tick,pressAttack,pressDirection,quickBow,use,equip} from '../worldtree-journey.js';
import {dodge} from '../worldtree-dodge.js';

const reed={v:1,scene:'reedgate',p:{x:8,y:11},face:'left',intro:3,owned:['staff','bow','sword','rope'],equipped:'rope',previous:'sword'};
function road(dt=.025,raw=reed){
 const s=loadCampaign(raw),events=new Set();
 function to(t,hold=false){
  while(t-s.clock>1e-8){
   tick(s,Math.min(dt,t-s.clock),null,hold,hold);
   for(const e of s.events)events.add(e);
  }
 }
 to(.325);
 return {s,to,all:type=>[...events].filter(e=>e.type===type)};
}

test('one early rope input takes the first free hand after a whiff without touching the patrol early',()=>{
 for(const dt of [.1,.05,1/30,.025,1/60,1/120])for(const delay of [.05,.119,.155,.27,.42]){
  const {s,to,all}=road(dt),hp=s.hp;
  pressAttack(s);const free=s.attackReady;
  to(.325+delay);use(s);use(s);
  assert.ok(s.buffer?.coil);assert.equal(s.attackReady,free);
  to(free-.001);
  assert.ok(!s.hook);assert.equal(all('swing').length,1);
  assert.equal(all('throwRope').length,0);assert.ok(!s.foes.some(e=>e.hook));
  to(free+.001);
  assert.equal(all('throwRope').length,1);
  assert.ok(Math.abs(s.hook.start-free)<1e-8);
  assert.equal(s.hook.lines.length,2);
  assert.equal(s.hp,hp);
 }
});

test('Attack can stay down or return after X, with one optional V between them',()=>{
 for(const mode of ['hold','stroke','drive']){
  const {s,to,all}=road(),hp=s.hp;
  pressAttack(s);to(.4);use(s);
  to(.475,mode==='hold');
  if(mode==='drive')quickBow(s);
  to(.55,mode==='hold');if(mode!=='hold')pressAttack(s);
  to(2.8,true);
  assert.equal(all('hookLand').length,1);assert.equal(all('hookLand')[0].count,2);
  assert.equal(all('ropeDrive').length,mode==='drive'?1:0);
  assert.equal(all('dash').length,mode==='drive'?1:0);
  assert.deepEqual(s.p,{x:mode==='drive'?6:8,y:11});
  assert.equal(s.hp,hp);assert.equal(all('foeDown').length,2);
  assert.equal(s.purse.gold,3);
 }
});

test('a protected target or a departing group never gets reserved by a waiting lasso',()=>{
 const {s,to,all}=road();
 pressAttack(s);to(.46);use(s);
 assert.ok(s.buffer?.coil);
 for(const e of s.foes)e.warden=true;
 to(.86);
 assert.equal(all('throwRope').length,1);
 assert.equal(all('throwRope')[0].hit,false);assert.ok(!s.hook);
 assert.ok(!s.foes.some(e=>e.hook));assert.ok(!s.tether);
 assert.ok(!s.buffer);
});

test('stepping out, a new dodge, changing equipment, harm and reload cancel the whole pending pull',()=>{
 for(const action of ['turn','dodge','stow','hit','reload']){
  const {s,to,all}=road();
  pressAttack(s);to(.45);use(s);
  quickBow(s);pressAttack(s);
  assert.ok(s.buffer.coil&&s.buffer.thenDash&&s.buffer.follow);
  if(action==='reload'){
   const restored=loadCampaign(progress(s));
   assert.ok(!restored.buffer&&!restored.hook);
   for(let i=0;i<16;i++)tick(restored,.05);
   assert.ok(!restored.events.some(e=>e.type==='throwRope'||e.type==='dash'));
   continue;
  }
  if(action==='turn')pressDirection(s,'up');
  if(action==='dodge')assert.ok(dodge(s));
  if(action==='stow'){equip(s,'sword');equip(s,'rope');}
  if(action==='hit'){s.hp--;s.immuneUntil=s.clock+1.35;}
  to(1.25);
  assert.equal(all('throwRope').length,0);assert.equal(all('dash').length,0);
  assert.equal(all('swordWind').length,1);
  if(action==='turn')assert.deepEqual(s.p,{x:8,y:10});
 }
});

test('dash can still break away on an eye warning until the cast actually starts',()=>{
 for(const before of [true,false]){
  const {s,to,all}=road();
  pressAttack(s);to(.475);use(s);
  assert.ok(s.buffer.coil);s.warnedGaze=before;
  quickBow(s);to(.55);s.warnedGaze=true;
  to(.9);
  assert.equal(all('throwRope').length,0);
  assert.equal(all('dash').length,1);
 }
});
