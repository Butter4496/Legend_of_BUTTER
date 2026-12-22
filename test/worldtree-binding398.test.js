import test from 'node:test';
import assert from 'node:assert/strict';
import {loadCampaign,progress,tick,attack} from '../worldtree-journey.js';
import {dodge,DODGE} from '../worldtree-dodge.js';
import {STAFF} from '../worldtree-strikes.js';

function wait(s,time,dt=.025){
 for(let left=time;left>1e-8;left-=dt)tick(s,Math.min(left,dt));
}
function press(x=8,face='left',clasps=0,dt=.025){
 const owned=['staff','bow','sword'];
 const s=loadCampaign({v:1,scene:'firstLeaf',p:{x,y:8},face,intro:3,owned,equipped:'sword',
  dungeons:{earned:owned.slice(1)},water:{rubble:true},archive:{water:true,print:true,clasps}});
 for(let t=0;t<3&&s.compositor.phase!=='poise';t+=dt)tick(s,dt);
 assert.equal(s.compositor.phase,'poise');
 wait(s,s.compositor.until-s.clock-.13,dt);
 return s;
}

test('a sword riposte directly over a caught clasp cuts at contact on either side and in all headings',()=>{
 for(const dt of [1/120,1/30,.05,.1])for(const x of [8,16])for(const second of [false,true])for(const face of ['up','down','left','right']){
  const bit=x===8?1:2,initial=second?3-bit:0;
  const s=press(x,face,initial,dt),hp=s.hp;
  s.charms.owned.add('feather');s.charms.worn='feather';
  assert.ok(dodge(s));wait(s,.17,dt);assert.ok(s.dodge.hit);
  assert.equal(s.compositor.phase,'open');assert.equal(s.archive.clasps,initial);
  assert.ok(attack(s));const start=s.clock;
  wait(s,STAFF.wind-.002,dt);
  assert.equal(s.dodge.answer,undefined);assert.equal(s.archive.clasps,initial);
  assert.equal(loadCampaign(progress(s)).archive.clasps,initial);
  wait(s,.04,dt);
  const cuts=s.events.filter(e=>e.type==='cutBinding');
  assert.equal(cuts.length,1);assert.deepEqual(cuts[0].at,s.p);
  assert.ok(Math.abs(cuts[0].t-start-STAFF.wind)<1e-7);
  assert.equal(s.dodge.answer.t,cuts[0].t);assert.equal(s.dodge.returnedAt,cuts[0].t);
  assert.equal(s.archive.clasps,initial|bit);assert.ok(s.hp>=hp);
  assert.equal(s.compositor?.phase,second?undefined:'rise');
  assert.equal(s.events.some(e=>e.type==='bookShut'),second);
  assert.equal(s.events.some(e=>e.type==='archiveHit'),false);
  const saved=progress(s),back=loadCampaign(saved);
  assert.equal(back.archive.clasps,initial|bit);assert.ok(!back.dodge);
 }
});

test('a dodge by itself, a regular swing, a late reply, a staff or dodging away from the clasp cannot cut underfoot',()=>{
 for(const kind of ['dodge','swing','late','staff','miss']){
  const s=press(kind==='miss'?11:8);
  if(kind!=='swing')assert.ok(dodge(s));
  wait(s,.18);
  if(kind==='late')wait(s,DODGE.counter);
  if(kind!=='dodge')attack(s,kind==='staff'?'staff':'sword');
  wait(s,.44);
  assert.equal(s.archive.clasps,0);assert.ok(!s.dodge?.answer);
  assert.equal(s.events.some(e=>e.type==='cutBinding'),false);
 }
});
