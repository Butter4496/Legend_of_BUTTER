import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {createHash} from 'node:crypto';
import {recordingCanvas} from '../tools/worldtree-vigor-fixtures.mjs';
import {gArtPaths} from '../worldtree-art-library.js';
import {NATIVE_NPC} from '../worldtree-actor-density.js';
import {facingColumn} from '../worldtree-facing.js';
import {markNative,nativeCast,nativeName} from '../worldtree-native-cast.js?v=cast382';
import {NPC_ROWS,npcFrame,residentStride} from '../worldtree-npc-art.js';
import {erpin,mistletoe} from '../worldtree-journey-scenery.js';
import {paintSpeaker,speakerCell} from '../worldtree-speaker-portrait.js';
import {frontierFrame} from '../worldtree-frontier-art.js';
import {relicCastFrame} from '../worldtree-relic-cast-art.js';
import {ifritCombatFrame} from '../worldtree-ifrit-art.js';
import {relicBossArt} from '../worldtree-relic-dungeon-art.js';

// Digests from the original game tree at 80460df (V373). The cold-start
// copy contains just Mistletoe's first three front cells, packed losslessly.
const original={
 'worldtree-plush/residents363/npcs.webp':'4d832e26804803ca70d65884c49cce7019cde651c555d192f8134a772476a31a',
 'worldtree-plush/residents363/erpin.webp':'ec5d76eb24efdc04c67e8819720c3997870ce265608e32018ec48d03c17ee95c',
 'worldtree-plush/cast300/atlas.webp':'8d70cc0dcb2b3aa74d9b07d944246c78a820642c099c2b8a4ea6047fa511eff5',
 'worldtree-plush/ifrit305/atlas.webp':'ba87dfc300b7c4764dd6e6b7a4635cdc3ae13ed8b323214e7fe340760b029543',
 'worldtree-elias/journey-uros.webp':'55010753ba30396003915048630e07059eb344a3c6b811a606cfc0e01810ef2a',
 'worldtree-plush/boss-walk306/opal.webp':'e250c5ec62a6e6fd8192e10aafa38045bfd3f12affa9759040253c97ebad6102',
 'worldtree-plush/boss-walk306/neti.webp':'0a893cf40f6ec25f5f0a9a581fb07e4b648eec6e32bacb83a5a9d3f0afb33be9',
 'worldtree-plush/boss-walk306/ifrit.webp':'8a5725aaa4f554ae4f6f250681713fd65450f2aac808d5687b45d34f4dc714fd',
 'worldtree-plush/boss-walk306/shady.webp':'0245d3d07e83bb19a585d568fe9036e31f94ed82830ee99bb33b400787defbd8',
 'worldtree-plush/boss-walk306/uros.webp':'e258f206076bf29b38fa317be7c58b784f96745aaca72fe9900a144519f0c173',
 'worldtree-plush/voice382.webp':'dd21af7721b403c94d800b636d7d2cd4d9182334ed4092d6cc4857f21feff675'
};
const hash=bytes=>createHash('sha256').update(bytes).digest('hex');
function artAt(clock=0){
 const art={npcLayout:NATIVE_NPC,actorQuiet:false,actorClock:clock};
 for(const [name,[,naturalWidth,naturalHeight]] of Object.entries(nativeCast)){
  art[name]=markNative({traceName:name,naturalWidth,naturalHeight},name);
 }
 return art;
}
test('G keeps the entire V373 archive intact and replaces only the four designated residents and their poses',async()=>{
 const live=gArtPaths().filter(f=>/\/(residents\d+|cast\d+|ifrit\d+|boss-walk\d+)\/|\/(journey-uros|voice\d+)\.webp$/.test(f));
 const retained=Object.keys(original).filter(p=>!/(residents363|ifrit305|boss-walk306\/ifrit)/.test(p));
 const revisions=['npcs','erpin','ifrit-offer','ifrit-duel','ifrit-walk'].map(k=>'worldtree-plush/residents383/'+k+'.webp');
 assert.deepEqual(live.sort(),[...retained,...revisions,...['field','pass','patrol'].map(k=>'worldtree-plush/cast378/'+k+'.webp')].sort());
 for(const [path,digest] of Object.entries(original)){
  assert.equal(hash(await readFile(new URL('../assets/'+path,import.meta.url))),digest,path);
 }
 for(const [name,[,naturalWidth,naturalHeight]] of Object.entries(nativeCast)){
  const copy={naturalWidth,naturalHeight};
  assert.equal(nativeName(copy),undefined);
  assert.throws(()=>markNative({...copy,naturalHeight:naturalHeight-1},name),/Invalid character sheet/);
 }
});
test('eleven greetings use a whole V373-layout cel for the body and the matching front cel for the portrait',()=>{
 for(const name of [...Object.keys(NPC_ROWS),'erpin']){
  const art=artAt(),queen=name==='erpin',unit=queen?160:128,sheet=queen?art.queenHome:art.npcs;
  const seen=new Set();
  art.conversation={id:name,at:2};
  for(let tick=0;tick<=20;tick++){
   const time=tick/10;
   const clock=2+time,cell=speakerCell(name,{scene:'hub',clock},art);
   const [x,y,width]=cell.box,base=queen?0:NPC_ROWS[name];
   assert.equal(cell.sheet,sheet);assert.equal(cell.col,0);assert.equal(cell.unit,unit);
   assert.ok(x>=0&&y>=0&&x+width<=unit&&y+width<=unit);
   assert.ok((queen?[0,1,4]:[0,1,2]).includes(cell.row-base));seen.add(cell.row);
   const portrait=recordingCanvas();
   assert.equal(paintSpeaker({getContext:()=>portrait.context,width:100,height:100},cell),true);
   assert.deepEqual(portrait.images[0].args.slice(0,5),[sheet.traceName,0,cell.row*unit,unit,unit]);
   for(const [face,col] of Object.entries(facingColumn)){
    const {context,images}=recordingCanvas();
    if(queen)erpin(context,art,50,70,46,face,clock);
    else npcFrame(context,art,name,50,70,face,null,46,clock);
    assert.equal(images.length,1,name);
    const [id,sx,sy,w,h,,,dw,dh]=images[0].args;
    assert.deepEqual([id,sx,sy,w,h],[sheet.traceName,col*unit,cell.row*unit,unit,unit]);
    assert.equal(dw,dh);
    assert.equal(context.imageSmoothingEnabled,false);
   }
  }
  assert.equal(seen.size,3,name);
 }
});
test('a winter call before visiting town has the same gesture, blink and idle as a warm game',()=>{
 const warm=artAt(),cold=artAt();delete cold.npcs;
 warm.conversation=cold.conversation={id:'mistletoe',at:0};
 for(const clock of [.34,1.33,2.4]){
  const first=speakerCell('mistletoe',{clock},cold),later=speakerCell('mistletoe',{clock},warm);
  assert.equal(first.sheet,cold.winterVoice);
  assert.deepEqual(first.box,later.box);assert.equal(first.row,later.row-NPC_ROWS.mistletoe);
  assert.equal(first.col,0);assert.ok((first.row+1)*128<=first.sheet.naturalHeight);
 }
});

test('Posher, Belita and Erpin keep their own bodies and scale for the entire step',()=>{
 const art=artAt();
 for(const [name,pushing] of [['posher',false],['posher',true],['belita',false],['erpin',false]]){
  const queen=name==='erpin',unit=queen?160:128,sheet=queen?art.queenHome:art.npcs;
  const row=queen?0:NPC_ROWS[name]+(pushing?2:0);
  for(const [face,col] of Object.entries(facingColumn))for(const quiet of [false,true]){
   art.actorQuiet=quiet;
   const contact=[];
   for(const step of [0,1,2,3,null]){
    const {context,images,calls}=recordingCanvas();
    residentStride(context,art,sheet,50,78,face,step,46,pushing,name);
    assert.equal(images.length,1);
    const [key,sx,sy,w,h,x,y,dw,dh]=images[0].args;
    assert.deepEqual([key,sx,sy,w,h,x,dw,dh],[sheet.traceName,unit*col,unit*row,unit,unit,24,46*NATIVE_NPC.scale,46*NATIVE_NPC.scale]);
    assert.ok(Math.abs(y+(queen?146:118)*dh/unit-78)<1.4);
    contact.push(calls.some(([op])=>op==='quadraticCurveTo'));
   }
   assert.deepEqual(contact,[true,false,true,false,false]);
  }
 }
});
test('only the one held staff is painted, at the active hand, behind the hair on a back view',()=>{
 const art=artAt();
 art.staff={traceName:'staff'};art.studies={naturalWidth:768,traceName:'studies'};
 for(const face of Object.keys(facingColumn))for(const [clock,pose] of [[0,0],[3,2],[5.3,1]]){
  const {context,images,calls}=recordingCanvas();
  mistletoe(context,art,64,118,128/NATIVE_NPC.scale,face,clock,true);
  assert.deepEqual(images.map(i=>i.name),face==='up'?['studies','npcs']:['npcs','studies']);
  const [_,x,y]=calls.find(([op])=>op==='translate');
  const out=pose===2;
  assert.equal(y,out?90:99);
  assert.equal(x,face==='down'?(out?59:66):64+(face==='left'?-1:1)*(out?23:21));
  assert.equal(calls.some(([op])=>op==='clip'),face!=='up');
 }
});
test('every battle pose and all queen handoffs stay within the actual native sheet',t=>{
 const path=globalThis.Path2D;
 globalThis.Path2D=class {};
 t.after(()=>{if(path===undefined)delete globalThis.Path2D;else globalThis.Path2D=path;});
 const art=artAt();
 art.duelQueen=art.queenHome;
 function paint(name,action){
  const {context,images}=recordingCanvas();
  action(context);
  const frames=images.filter(i=>i.name===name);
  assert.equal(frames.length,1,name);
  const [,sx,sy,w,h]=frames[0].args;
  assert.ok(sx>=0&&sy>=0&&sx+w<=art[name].naturalWidth&&sy+h<=art[name].naturalHeight,name);
  return [sx,sy,w,h];
 }
 for(const [face,col] of Object.entries(facingColumn)){
  for(let pose=0;pose<12;pose++){
   assert.deepEqual(paint('uros',c=>frontierFrame(c,art,50,90,83,face,pose)),[pose*96,col*96,96,96]);
  }
  for(const role of ['worn','offer','home'])for(const clock of [.2,2.4,4.26]){
   const cell=speakerCell('erpin',{scene:'throneHall',clock,owned:role==='home'?['crown']:[],calm:role==='offer'?.75:0},
    {...art,conversation:{id:'erpin',at:clock}});
   const frame=paint('queenHome',c=>erpin(c,{...art,conversation:{id:'erpin',at:clock}},50,90,47,face,clock,role,.75));
   assert.deepEqual(frame,[col*160,cell.row*160,160,160]);
  }
  const b={id:'crown',face,phase:'wind',attack:'gold',hp:3,p:{x:8,y:7},since:3,until:4};
  const s={clock:3.8,events:[],relicBoss:b};
  const frame=paint('queenHome',c=>relicBossArt(c,s,{relicDungeon:{id:'crown'}},art,null,true));
  assert.deepEqual(frame,[col*160,4*160,160,160]);
  for(const [pose,phase] of ['hunt','wind','leap','recover'].entries()){
   const clock=phase==='leap'?3.99:s.clock;
   const frame=paint('ifritCombat',c=>ifritCombatFrame(c,{...s,clock},{...b,id:'sword',phase},art,50,90,true));
   assert.deepEqual(frame,[col*128,pose*128,128,128]);
  }
  for(const who of ['neti','shady'])for(const pose of [0,1,2]){
   const frame=paint('relicCast',c=>relicCastFrame(c,art,who,50,90,face,pose));
   assert.deepEqual(frame,[col*128,(pose+(who==='shady'?3:0))*128,128,128]);
  }
 }
});
