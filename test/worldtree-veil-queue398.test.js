import test from 'node:test';
import assert from 'node:assert/strict';
import {equip,loadCampaign,pressAttack,pressDirection,progress,tick,use} from '../worldtree-journey.js';
import {dodge} from '../worldtree-dodge.js';

const road={v:1,scene:'southwall',p:{x:12,y:3},face:'down',intro:3,
 owned:['staff','bow','sword','rope','shroud'],equipped:'shroud'};
const seal={...road,scene:'relic-shroud-boss',p:{x:12,y:13},face:'up',
 relicBossState:{v:1,id:'shroud',p:{x:12,y:7},hp:5,face:'down'}};
function until(s,to,dt=.025,held){
 while(s.clock<to-1e-8)tick(s,Math.min(dt,to-s.clock),held);
}

test('the cloth can follow a queued reply or a raised staff without interrupting either',()=>{
 for(const dt of [.05,.025,1/60,1/90,1/120])for(const tap of [2.175,2.225,2.325,2.425]){
  const s=loadCampaign(seal),hp=s.hp;
  const at=(t,held)=>until(s,.15+t,dt,held);
  at(0);pressDirection(s,'up');at(.35,'up');at(2.075);
  assert.ok(dodge(s));at(2.15);assert.ok(pressAttack(s));
  at(tap);use(s);at(tap+.05);pressDirection(s,'right');
  at(tap+.375,'right');at(3.8);
  assert.equal(s.hp,hp);assert.equal(s.relicBoss.hp,4);
  assert.ok(s.worn&&s.p.x>=14);assert.equal(s.relicBoss.phase,'stun');
 }
});

test('X on either side of a walking sword strike preserves its one hit, turn and actual step',()=>{
 for(const moving of [false,true]){
  const s=loadCampaign(road);
  if(moving)pressDirection(s,'right');
  assert.ok(pressAttack(s));until(s,.03);use(s);use(s);
  if(!moving)pressDirection(s,'right');
  assert.equal(s.worn,false);
  until(s,.4);
  const swings=s.events.filter(e=>e.type==='swing'),folds=s.events.filter(e=>e.type==='veil');
  assert.equal(swings.length,1);assert.equal(folds.length,1);
  assert.ok(folds[0].t>=swings[0].t&&folds[0].on);
  assert.ok(s.worn);assert.equal(s.face,'right');assert.deepEqual(s.p,{x:13,y:3});
  assert.equal(loadCampaign(progress(s)).worn,true);
 }
});

test('uncommitted cloth input cannot survive a dodge, a hit, stowing the tool or a save',()=>{
 for(const cancel of ['dodge','hurt','swap','reload']){
  let s=loadCampaign(road);
  pressAttack(s);tick(s,.04);use(s);
  assert.ok(s.buffer?.afterStrike);assert.equal(s.worn,false);
  if(cancel==='reload'){
   const saved=progress(s);
   assert.ok(!('buffer' in saved));s=loadCampaign(saved);
  }else if(cancel==='dodge')assert.ok(dodge(s));
  else if(cancel==='hurt'){s.hp--;s.immuneUntil=s.clock+1.35;}
  else{equip(s,'rope');equip(s,'shroud');}
  until(s,.55);
  assert.equal(s.worn,false);assert.equal(s.lining??null,null);
  assert.ok(!s.events.some(e=>e.type==='veil'));assert.ok(!s.buffer);
 }
});

test('a held weapon alone never activates the cloth and a quiet room gets no new tool request',()=>{
 const s=loadCampaign(road);
 pressAttack(s);for(let i=0;i<25;i++)tick(s,.02,null,true,true);
 assert.equal(s.worn,false);assert.ok(!s.events.some(e=>e.type==='veil'));
 const safe=loadCampaign({...road,scene:'witch',p:{x:10,y:8}});
 assert.equal(safe.foes.length,0);
 pressAttack(safe);tick(safe,.04);use(safe);until(safe,.55);
 assert.equal(safe.worn,false);assert.ok(!safe.buffer);
});
