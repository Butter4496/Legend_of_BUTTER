import test from 'node:test';
import assert from 'node:assert/strict';
import {fieldCues} from '../worldtree-field-cues.js';
import {scoreFor} from '../worldtree-score.js';
import {SCENES} from '../worldtree-journey-world.js';

function listen(){
 const notes=[],play=fieldCues(Object.fromEntries(['combat','boss','device'].map(source=>[source,k=>notes.push(source+' '+k)])));
 return {notes,play};
}
test('a held strike sounds once through the command and next frame, including after unmuting',()=>{
 const {notes,play}=listen(),s={events:[{type:'staffWind'}]};
 play(s,null,true);play(s,null,true);
 s.events.push({type:'staffWind'});play(s,null,true);
 s.events.push({type:'swordWind'});play(s,null,false);play(s,null,true);
 s.events=s.events.slice(1);s.events.push({type:'swordWind'});play(s,null,true);
 assert.deepEqual(notes,['combat swing','combat swing','combat drawSword']);
});
test('all six receiver sounds follow their targets. One latch for simultaneous seals and a jingle for a key',()=>{
 const tested=new Set();
 for(const {relicDungeon:room} of Object.values(SCENES)){
  if(!room)continue;
  for(const item of [room.relay,room.device,room.passage]){
   if(!item?.target)continue;
   const {notes,play}=listen();
   const spark={type:'relicSpark',at:{...item.target},t:.5},s={events:[spark,{...spark}]};
   play(s,room,true);
   s.events.push({...spark,at:{...item.target,kind:'relicMasterChest'}});
   play(s,room,true);play(s,room,true);
   assert.deepEqual(notes,['device '+item.tool,'combat chest'],room.id+' '+room.part);
   tested.add(item.tool);
  }
 }
 assert.deepEqual([...tested].sort(),['bow','crown','rope','shroud','staff','sword']);
});
test('duel music lasts through an encounter, with one audible wind per real plan and distinct contact',()=>{
 const {notes,play}=listen();
 for(const id of ['bow','sword','rope','shroud','crown']){
  const b={id,hp:3,phase:'wind',plan:{}},s={relicBoss:b,events:[],root:{}};
  assert.equal(scoreFor(s,'lake'),'duel');
  play(s,null,true);play(s,null,true);
  b.phase='release';play(s,null,true);
  b.plan={};b.phase='wind';s.events.push({type:'guardHit'});
  play(s,null,true);play(s,null,true);
  b.hp=0;play(s,null,true);
  assert.equal(scoreFor(s,'lake'),'springs');
  assert.deepEqual(notes.splice(0),['boss wind','boss wind','boss chip']);
 }
});
test('the gesture that wakes a suspended audio device can already start a sound',async t=>{
 const old=globalThis.window;
 t.after(()=>{if(old)globalThis.window=old;else delete globalThis.window;});
 const starts=[],param={setValueAtTime(){},exponentialRampToValueAtTime(){}};
 class AudioContext{
  state='suspended';sampleRate=44100;currentTime=.4;
  async resume(){}
  createBuffer(_,n){return {getChannelData:()=>new Float32Array(n)};}
  createGain(){return {gain:param,connect(){}};}
  createOscillator(){return {frequency:param,start(time){starts.push(time);},stop(){},connect(){}};}
 }
 globalThis.window={AudioContext};
 const {prepareSound,unlockSound,deviceSound}=await import('../worldtree-sound.js?gesture373');
 prepareSound();deviceSound('crown');assert.deepEqual(starts,[]);
 unlockSound();deviceSound('crown');assert.deepEqual(starts,[.4,.4+.065]);
});
