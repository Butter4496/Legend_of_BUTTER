import test from 'node:test';
import assert from 'node:assert/strict';
import {loadCampaign,pressSling,slingOpeningNow,tick,progress} from '../worldtree-journey.js';
import fixture from './fixtures/worldtree-g367-effects.json' with {type:'json'};

function patrol(){
 const s=loadCampaign({...fixture.first,p:{x:12,y:4}});
 function pass(seconds,grip,dt=.025){
  while(seconds>1e-8){
   const time=Math.min(dt,seconds);tick(s,time,null,false,false,grip);seconds-=time;
  }
 }
 return {s,pass,foe:s.foes.find(e=>e.id==='orchard-lookout')};
}
test('a live hold catches the first patrol up to a tenth early with exactly one stone',()=>{
 for(const dt of [.008,.025,.05,.12])for(const lead of [.025,.05,.1]){
  const {s,pass,foe}=patrol(),grip={id:5};
  pass(1.125-lead);
  assert.ok(!slingOpeningNow(s,true));
  assert.equal(pressSling(s,grip),false);assert.equal(s.buffer.draw.id,foe.id);
  assert.equal(s.purse.stones,6);
  pass(.16,grip,dt);
  assert.equal(s.events.filter(e=>e.type==='shot').length,1);
  assert.equal(s.purse.stones,5);
  pass(2,grip,dt);
  assert.equal(foe.hp,0);assert.equal(s.hp,5);
  assert.equal(s.purse.gold,1);assert.equal(s.purse.stones,7);
 }
});
test('manual shots, taps, missed cues and new presses never borrow a hold',()=>{
 for(const mode of ['manual','tap','repress','away','early','late','during','reload']){
  const {s,pass,foe}=patrol(),grip=mode==='manual'?null:{id:8};
  pass(({early:1,late:1.55,during:1.2})[mode]??1.025);
  if(mode==='away')s.face='up';
  const immediate=pressSling(s,grip);
  const queued=['tap','repress','reload'].includes(mode);
  assert.equal(immediate,!queued,mode);
  if(mode==='reload'){
   const copy=loadCampaign(progress(s));
   assert.ok(!copy.buffer&&!copy.pellet&&copy.purse.stones===6);continue;
  }
  pass(.01,mode==='tap'?null:mode==='repress'?{id:8}:grip);
  assert.equal(s.purse.stones,5);
  pass(2,grip);
  assert.equal(!foe.hp,mode==='during',mode);
 }
});
