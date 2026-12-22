import test from 'node:test';
import assert from 'node:assert/strict';
import {createArtLibrary} from '../worldtree-art-library.js';
import {stepFrames,extraCount,passCount,model01,swingSteps} from '../worldtree-butter-model.js';
import {blinkingSteps} from '../worldtree-butter-blink.js';
import {game} from '../worldtree-journey.js';

function use(t,values){
 for(const [key,value] of Object.entries(values)){
  const old=Object.getOwnPropertyDescriptor(globalThis,key);
  Object.defineProperty(globalThis,key,{configurable:true,value});
  t.after(()=>{if(old)Object.defineProperty(globalThis,key,old);else delete globalThis[key];});
 }
}
test('preparing audio cannot play the score or a contact before a gesture, even with autoplay allowed',async t=>{
 const log=[];
 class AudioContext{
  constructor(){this.sampleRate=48000;this.state='running';log.push('create');}
  async suspend(){log.push('suspend');this.state='suspended';}
  async resume(){log.push('resume');this.state='running';}
  createBuffer(_,n){log.push('noise');return {getChannelData:()=>new Float32Array(n)};}
 }
 use(t,{window:{AudioContext}});
 const {prepareSound,unlockSound,musicFrame,foeSound}=await import('../worldtree-sound.js?warm');
 prepareSound();prepareSound();musicFrame('home');foeSound(0);
 assert.deepEqual(log,['create','suspend']);
 unlockSound();unlockSound();prepareSound();
 assert.deepEqual(log,['create','suspend','noise','resume']);
});
test('a browser denying construction outside gestures gets a second chance on input',async t=>{
 let gesture=false,resumed=false;
 class AudioContext{
  constructor(){if(!gesture)throw Error('gesture required');this.state='suspended';this.sampleRate=48000;}
  async resume(){resumed=true;}
  createBuffer(_,n){return {getChannelData:()=>new Float32Array(n)};}
 }
 use(t,{window:{webkitAudioContext:AudioContext}});
 const {prepareSound,unlockSound}=await import('../worldtree-sound.js?gesture');
 prepareSound();assert.equal(resumed,false);
 gesture=true;unlockSound();assert.equal(resumed,true);
});

function assets(t,make,extra,paint=()=>{}){
 class Img{
  async decode(){
   const path=new URL(this.src).pathname;
   const size=extra&&await extra(path);
   if(size){[this.naturalWidth,this.naturalHeight]=size;return;}
   const n=path.includes('/steps/')?stepFrames.length:path.includes('/swing/')?extraCount:model01.columns;
   [this.naturalWidth,this.naturalHeight]=path.endsWith('/npcs.webp')?[512,3840]:
    path.endsWith('/elias333.png')?[1024,1512]:
    path.endsWith('/swing369/G-steps.webp')?[swingSteps.width*swingSteps.poses.length,swingSteps.height*4*swingSteps.phases]:
    path.includes('/swing369/')?[passCount*model01.cell,5*model01.height]:[n*model01.cell,model01.height*4];
  }
 }
 use(t,{Image:Img,document:{createElement:()=>({getContext:()=>({drawImage:paint})})},createImageBitmap:make});
 return createArtLibrary('G');
}
test('the book shares the large front-facing Uros with the field without fetching the small sheet',async t=>{
 const paths=[];
 const art=assets(t,null,path=>{paths.push(path);return [640,640];});
 assert.equal(await art.ensurePortrait('unrelated'),false);
 const results=await Promise.all([art.ensurePortrait('walkUros'),art.ensurePortrait('walkUros')]);
 assert.deepEqual(results,[true,true]);
 assert.equal(paths.length,1);
 assert.ok(paths[0].endsWith('/boss-walk306/uros.webp'));
 assert.equal(art.walkUros.naturalWidth,640);
 assert.equal(art.uros,null);
});
test('a damaged walking portrait falls back to the validated Uros face',async t=>{
 const art=assets(t,null,path=>path.endsWith('/journey-uros.webp')?[1152,480]:[1,1]);
 assert.equal(await art.ensurePortrait('walkUros'),true);
 assert.ok(!art.walkUros);
 assert.equal(art.uros.naturalWidth,1152);
});
test('the G prologue starts motion sheets first and waits for the room and every pose before play',async t=>{
 const started=[];
 let release;
 const lastPose=new Promise(resolve=>{release=resolve;});
 const art=assets(t,async img=>({width:img.naturalWidth,height:img.naturalHeight}),async path=>{
  started.push(path);
  if(path.endsWith('/journey-uros.webp'))return [1152,480];
  if(path.endsWith('/action386/G.webp'))return [2520,2048];
  if(path.endsWith('/action386/G-steps.webp')){await lastPose;return [2460,1696];}
 });
 const s=game();
 let ready=false;
 const opening=art.prepare(s,true).then(()=>{ready=true;});
 const index=file=>started.findIndex(p=>p.endsWith(file));
 assert.ok(index('/action386/G-steps.webp')>=0);
 assert.ok(index('/action386/G-steps.webp')<index('/journey-story-plates.webp'));
 await new Promise(resolve=>setImmediate(resolve));
 assert.ok(art.opening&&art.npcs&&art.steps&&art.action);
 assert.equal(ready,false);
 release();await opening;
 assert.equal(art.actionSteps.width,2460);
 assert.equal(art.prepare(s,true),null);
});
test('only the four G action atlases are retained, at native dimensions, including concurrent loads',async t=>{
 const calls=[];
 const art=assets(t,async img=>{
  const decoded={width:img.naturalWidth,height:img.naturalHeight};calls.push(decoded);return decoded;
 });
 const s=game();await Promise.all([art.prepare(s),art.prepare(s)]);
 assert.equal(calls.length,4);
 for(const sheet of [art.steps,art.stroke,art.passing,art.swingSteps])assert.ok(calls.includes(sheet));
 assert.equal(art.steps.width,stepFrames.length*model01.cell);
 assert.equal(art.stroke.height,model01.height*4);
 assert.equal(art.passing.height,model01.height*5);
 assert.equal(art.prepare(s),null);
});
for(const [name,delay,original] of [
 ['long initial upload',[92,1],true],
 ['persistent full-atlas upload',[28,24,1],true],
 ['first upload only',[28,1],false],
 ['similar source cost',[28,24,23],false],
 ['cheap first sample',[1],false]
])test('native G movement keeps the cheaper decoded sheet on '+name,async t=>{
 let now=0,probes=0,made=0,closed=0;
 use(t,{performance:{now:()=>now}});
 const art=assets(t,async img=>{
  made++;
  return {width:img.naturalWidth,height:img.naturalHeight,close(){closed++;}};
 },null,(sheet,x,y,w,h,left,top,dw,dh)=>{
  if(w===model01.cell&&h===model01.height){
   assert.deepEqual([dw,dh],[w/2,h/2]);
   assert.equal(!!sheet.naturalWidth,probes===(delay[0]>=50?1:2));
   now+=delay[probes++];
  }
 });
 const s=game();
 await Promise.all([art.prepare(s),art.prepare(s)]);
 assert.equal(probes,delay.length);assert.ok(made>0);
 assert.equal(closed,original?made:0);
 for(const sheet of [art.steps,art.stroke,art.passing,art.swingSteps])
  assert.equal(!!sheet.naturalWidth,original);
 assert.equal(art.prepare(s),null);
});
test('faulty bitmap decoders keep both the original animation and the weapon sheets playable',async t=>{
 let closed=0;
 const art=assets(t,async img=>{
  if(img.src.includes('/steps/'))throw Error('unavailable');
  return {width:1,height:1,close(){closed++;}};
 });
 await art.prepare(game());assert.equal(closed,3);
 assert.equal(art.passing.naturalWidth,passCount*model01.cell);
 assert.equal(art.steps.naturalWidth,stepFrames.length*model01.cell);
 assert.equal(art.stroke.naturalWidth,extraCount*model01.cell);
});
test('a mid-step blink only composites the visible cel and reuses that exact facing and posture',t=>{
 const draws=[];
 const ctx={save(){},restore(){},translate(){},rotate(){},drawImage(...args){draws.push(args);}};
 use(t,{document:{createElement:()=>({getContext:()=>ctx})}});
 const steps={},idle={},layout={...model01,design:'G'};
 const cell=(i,row,base=idle)=>blinkingSteps(steps,layout,base,i,row);
 const right=cell(13,2);
 assert.deepEqual([right.width,right.height],[168,256]);
 assert.equal(draws.length,2);
 assert.deepEqual(draws[0],[steps,13*168,2*256,168,256,0,0,168,256]);
 assert.equal(draws[1][0],idle);
 assert.equal(cell(13,2),right);
 assert.equal(cell(13,3),null);
 assert.equal(cell(stepFrames.length,2),null);
 assert.equal(draws.length,2);
 assert.notEqual(cell(13,1),right);
 assert.notEqual(cell(14,2),right);
 assert.equal(cell(13,2),right);
 assert.equal(draws.length,6);
 right.width=0;
 const recovered=cell(13,2);
 assert.notEqual(recovered,right);
 assert.notEqual(cell(13,2,{}),recovered);
 assert.equal(draws.length,10);
});
