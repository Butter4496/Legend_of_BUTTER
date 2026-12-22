import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {loadCampaign,progress,pressAttack,tick,walk} from '../worldtree-journey.js';
import {dodge} from '../worldtree-dodge.js';
import {canBat,prizeArc} from '../worldtree-acorn.js';

const fixture=id=>JSON.parse(readFileSync(new URL('./fixtures/worldtree-'+id+'.json',import.meta.url)));
const {first}=fixture('g367-effects'),{sword}=fixture('g369-swing');
const lookout='orchard-lookout';
const frames=[1/120,1/60,1/30,.05,.075,.12];
function advance(s,seconds,dt=.01){
 while(seconds>1e-8){
  const n=Math.min(seconds,dt);tick(s,n);seconds-=n;
 }
}
function atCharge(dt=.01,blade=false){
 const s=loadCampaign(blade?{...first,owned:sword.owned,equipped:'sword'}:first);
 const e=s.foes.find(e=>e.id===lookout);
 while(e.phase!=='wind'&&s.clock<1.4)tick(s,dt);
 assert.equal(e.phase,'wind');
 advance(s,e.until-s.clock-.06,dt);
 assert.ok(dodge(s));
 return s;
}

test('one real reply brings back its own prize, after a flight, without a second attack prompt',()=>{
 for(const dt of frames)for(const blade of [false,true]){
  const s=atCharge(dt,blade),home={...s.p};
  assert.ok(pressAttack(s,true));
  assert.ok(!s.dodge.answer);
  advance(s,.345,dt);
  const ko=s.events.find(e=>e.type==='foeDown');
  assert.equal(ko?.cause,blade?'sword':'staff');
  assert.equal(s.dodge.answer.t,ko.t);
  assert.equal(s.purse.gold,0);
  assert.ok(!s.acorn);assert.ok(!canBat(s));
  const drop=s.purse.drops.get(lookout),p=s.acornPull.get(lookout);
  assert.equal(p.at,drop);assert.equal(p.start,ko.t);
  const at=prizeArc(s,lookout,drop,s.p,false);
  assert.ok(at.y>=home.y&&at.y<=drop.y);
  advance(s,.32,dt);
  assert.equal(s.purse.gold,1);assert.equal(s.purse.stones,first.purse.stones+2);
  assert.ok(!s.acornPull);assert.ok(!s.purse.drops.has(lookout));
  assert.equal(s.events.filter(e=>e.type==='coin').length,1);
  assert.ok(!s.events.some(e=>e.type==='acornReady'||e.type==='acornBat'));
  assert.equal(s.hp,first.hp);assert.deepEqual(s.p,home);
 }
});

test('loading mid-return leaves a recoverable coin, collecting on foot cannot pay twice',()=>{
 const s=atCharge();pressAttack(s);
 advance(s,.35);
 const saved=progress(s),copy=loadCampaign(saved);
 assert.deepEqual(progress(copy),saved);
 assert.ok(!copy.acornPull&&!copy.dodge&&!copy.acorn);
 advance(copy,.6);assert.equal(copy.purse.gold,0);
 for(const state of [s,copy]){
  assert.ok(walk(state,'down'));
  advance(state,.5);
  assert.equal(state.purse.gold,1);assert.equal(state.purse.stones,first.purse.stones+2);
  assert.deepEqual([...state.purse.paid],[lookout]);
  assert.ok(!state.acornPull&&!state.purse.drops.size);
  assert.deepEqual(progress(loadCampaign(progress(state))),progress(state));
 }
});

test('dodging alone, missing, and a normal two-hit kill do not earn a return',()=>{
 const noReply=atCharge();
 advance(noReply,.5);assert.ok(noReply.dodge.hit);assert.ok(!noReply.dodge.answer);
 const miss=atCharge();miss.face='up';miss.dodge.steered=true;pressAttack(miss);
 advance(miss,.35);assert.ok(miss.melee.sequence.counter);
 assert.ok(!miss.dodge.answer&&!miss.acornPull);
 const plain=loadCampaign(first);
 pressAttack(plain);advance(plain,.45);pressAttack(plain);advance(plain,.71);
 assert.ok(plain.purse.drops.has(lookout));assert.equal(plain.purse.gold,0);assert.ok(!plain.acornPull);
});

test('a second target still earns a volley, while an unrelated drop stays on the ground',()=>{
 const s=atCharge(),others=s.foes.filter(e=>e.id!==lookout);
 const [next,far]=others;
 Object.assign(next,{p:{x:s.p.x,y:s.p.y-2},phase:'resting',until:5});
 s.purse.drops.set(far.id,{x:s.p.x+1,y:s.p.y-1});
 pressAttack(s);advance(s,.5);
 assert.ok(canBat(s));assert.equal(s.acorn.target,next.id);
 assert.deepEqual([...s.acornPull.keys()],[lookout]);
 advance(s,.3);
 assert.equal(s.purse.gold,1);assert.ok(s.purse.drops.has(far.id));assert.ok(canBat(s));
});
