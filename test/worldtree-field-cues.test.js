import test from 'node:test';
import assert from 'node:assert/strict';
import {fieldCues,dodgeBreath,blowCue} from '../worldtree-field-cues.js';
import {scoreFor} from '../worldtree-score.js';
import {SCENES} from '../worldtree-journey-world.js';
import {loadCampaign,tick,use,equip} from '../worldtree-journey.js';
import {cancelHook} from '../worldtree-rope-combat.js';

test('the resolving note follows only the contact under the gold mark',()=>{
 const e={type:'foeHit',cause:'sword',at:{x:11,y:6},t:1.65};
 const s={dodge:{hit:1.5,spent:true}};
 assert.equal(blowCue(s,e),'hit');
 s.dodge.answer={t:e.t,from:{...e.at}};
 assert.equal(blowCue(s,e),'replyHit');
 assert.equal(blowCue(s,{...e,cause:'staff',type:'foeDown'}),'replyDown');
 assert.equal(blowCue(s,{...e,at:{x:11,y:7}}),'hit');
 assert.equal(blowCue(s,{...e,t:1.68,type:'foeDown'}),'defeat');
 assert.equal(blowCue(s,{...e,cause:'collision'}),'hit');
 assert.equal(blowCue(s,{...e,cause:'finisher',type:'foeDown'}),'finish');
});

test('rope tension follows the visible cast, including a dropped frame, a mute or an early release',()=>{
 const owned=['staff','bow','sword','rope'];
 for(const loot of [true,false])for(const mode of ['smooth','slow','silent','stop']){
  const start=loot?{scene:'works',p:{x:10,y:3},face:'right',upgrades:['rope']}:
   {scene:'reedgate',p:{x:8,y:11},face:'left'};
  const s=loadCampaign({v:1,owned,intro:3,equipped:'rope',...start});
  if(loot){
   s.foes=[];s.cleared.add('yard');s.purse.drops.set('yard',{x:13,y:3});
  }
  for(let i=0;i<13;i++)tick(s,.025);
  const cues=[],play=fieldCues({combat:()=>{},boss:()=>{},rope:k=>cues.push(k)});
  assert.ok(use(s));
  const pull=loot?s.lootRope:s.hook;
  assert.ok(pull);
  play(s,null,true);
  tick(s,pull.castTime-.005);play(s,null,true);
  assert.deepEqual(cues,[]);
  if(mode==='stop'){
   if(loot)assert.ok(equip(s,'sword'));
   else cancelHook(s);
   assert.ok(loot?pull.cancelled:!s.hook);
  }
  tick(s,mode==='slow'?.075:.005);play(s,null,mode!=='silent');
  play(s,null,true);tick(s,.025);play(s,null,true);
  assert.deepEqual(cues,mode==='smooth'||mode==='slow'?['tension']:[]);
 }
});

test('only one soft lead per volley, no late alert after a mute, a pause or a missed wind-up',()=>{
 const notes=[],cue=dodgeBreath(kind=>notes.push(kind)),s={scene:'works',clock:5};
 const wing={now:false,phase:.25},star={now:true,phase:1};
 cue(s,wing,true);cue(s,wing,true);cue(s,star,true);
 s.clock+=.09;cue(s,null,true);cue(s,wing,true);
 assert.deepEqual(notes,['prepareDodge']);
 s.clock++;cue(s,null,true);cue(s,wing,false);cue(s,wing,true);cue(s,star,true);
 s.clock++;cue(s,null,true);cue(s,star,true);
 s.clock++;cue(s,null,true);cue(s,{now:false,phase:.82},true);cue(s,wing,true);
 assert.equal(notes.length,1);
 s.clock++;cue(s,null,true);cue(s,wing,true);
 s.scene='firstLeaf';cue(s,wing,true);
 cue({...s,clock:0},wing,true);
 assert.equal(notes.length,4);
});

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
