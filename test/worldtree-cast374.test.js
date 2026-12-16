import test from 'node:test';
import assert from 'node:assert/strict';
import {nativeCast} from '../worldtree-native-cast.js?v=cast382';
import {readFile,readdir} from 'node:fs/promises';
import {createHash} from 'node:crypto';
import {createArtLibrary} from '../worldtree-art-library.js';
import {game} from '../worldtree-journey.js';
import {NPC_ROWS,npcFrame} from '../worldtree-npc-art.js';
import {NATIVE_NPC} from '../worldtree-actor-density.js';
import {facingColumn} from '../worldtree-facing.js';
import {frontierFrame,frontierRow} from '../worldtree-frontier-art.js';
import {fieldFoe} from '../worldtree-river-art.js';
import {relicChargeAir} from '../worldtree-relic-telegraph-art.js';
import {chargeBud} from '../worldtree-danger-art.js';
import {reliefCart} from '../worldtree-apothecary-art.js';
import {AID_ROUTE} from '../worldtree-relief.js';
import {FOE_COLUMNS,creatureKey} from '../worldtree-monster-frame.js';
import {packBody,packEffects} from '../worldtree-highpass-art.js';
import {vigorFixtures,recordingCanvas} from '../tools/worldtree-vigor-fixtures.mjs';

const folder=new URL('../assets/worldtree-plush/cast374/',import.meta.url);
const {sheets,sources}=JSON.parse(await readFile(new URL('atlas.json',folder)));
function image(traceName,key=traceName){
 const {cell,cols,rows}=sheets[key];
 return {traceName,naturalWidth:cols*cell,naturalHeight:rows*cell};
}
const art={npcs:image('npcs'),npcLayout:NATIVE_NPC,uros:image('uros'),
 small:image('small','field'),patrols:image('patrols','patrol'),companions:image('companions','pass')};

test('the G374 archive retains all 496 original lossless body cells',async()=>{
 const paths=(await readdir(folder)).filter(file=>file.endsWith('.webp'));
 assert.deepEqual(paths.sort(),Object.keys(sheets).map(k=>k+'.webp').sort());
 assert.equal(paths.length,14);assert.equal(Object.keys(sources).length,28);
 let cells=0;
 for(const [name,{cell,foot,cols,rows,sha256}] of Object.entries(sheets)){
  const bytes=await readFile(new URL(name+'.webp',folder));
  assert.equal(createHash('sha256').update(bytes).digest('hex'),sha256,name);
  assert.equal(bytes.toString('ascii',8,16),'WEBPVP8L');
  assert.equal(bytes[20],0x2f);
  const header=bytes.readUInt32LE(21);
  assert.deepEqual([(header&16383)+1,((header>>>14)&16383)+1],[cell*cols,cell*rows],name);
  assert.ok(foot>0&&foot<cell);cells+=cols*rows;
 }
 assert.equal(cells,496);
});

test('home, duel, opening and notebook requests share decoded sheets, including simultaneous warmups',async t=>{
 const downloads=[];
 class Sheet{
  decode(){
   const path=new URL(this.src).pathname;
   const match=Object.entries(nativeCast).find(([,spec])=>path.endsWith('/'+spec[0]));
   if(match){
    const [key,[,width,height]]=match;
    downloads.push(key);this.naturalWidth=width;this.naturalHeight=height;
   }else if(path.includes('/boss-walk306/')){
    downloads.push('walk-'+path.split('/').pop());this.naturalWidth=this.naturalHeight=640;
   }else this.naturalWidth=this.naturalHeight=1;
   return Promise.resolve();
  }
 }
 const original=globalThis.Image;
 globalThis.Image=Sheet;
 t.after(()=>{if(original===undefined)delete globalThis.Image;else globalThis.Image=original;});
 const library=createArtLibrary('G'),s=game({v:1,scene:'witch',intro:3});
 for(const scene of ['relic-rope-boss','relic-crown-boss','relic-sword-boss','heartwell'])library.warm(s,scene);
 await library.ensureUros();
 await new Promise(resolve=>setImmediate(resolve));
 for(const [alias,key] of [['duelQueen','queenHome'],['duelNpcs','npcs'],['walkErpin','queenHome'],['walkBelita','npcs']]){
  assert.ok(library[key],key);assert.equal(library[alias],library[key]);
 }
 assert.ok(library.walkUros);assert.notEqual(library.walkUros,library.uros);
 for(const key of ['npcs','queenHome','uros','walk-uros.webp'])assert.equal(downloads.filter(d=>d===key).length,1,key);
});

test('resident blinks and gestures stay in their own row and keep a common ground line in all four directions',()=>{
 assert.equal(Object.keys(NPC_ROWS).length,10);
 const rows=new Set();
 for(const [name,base] of Object.entries(NPC_ROWS))for(const [face,col] of Object.entries(facingColumn)){
  for(const pose of [0,1,2]){
   const c=recordingCanvas();npcFrame(c.context,art,name,91,144,face,pose,46);
   assert.equal(c.images.length,1);
   const [sheet,sx,sy,w,h,,y,,height]=c.images[0].args;
   assert.deepEqual([sheet,sx,sy,w,h],['npcs',col*128,(base+pose)*128,128,128]);
   assert.ok(Math.abs(y+height*118/128-144)<=.5);
   rows.add(sy/128);
  }
 }
 assert.deepEqual([...rows].sort((a,b)=>a-b),Array.from({length:30},(_,i)=>i));
});

test('all ordinary actors pick exactly one 128px cel for each facing, combat phase and reduced-motion setting',()=>{
 const row={fork:0,raccoon:1,stone:2,pumpkin:3,bear:4,drop:5,drone:0,guard:1,wizard:0,raider:1};
 const keys=new Set();
 for(const pose of [0,2,4,6,7,10])for(const face of Object.keys(facingColumn)){
  keys.add(creatureKey(pose,face));
 }
 assert.deepEqual([...keys].sort((a,b)=>a-b),Array.from({length:FOE_COLUMNS},(_,i)=>i));
 let count=0;
 for(const {name,s,e,quiet} of vigorFixtures()){
  const before=structuredClone(s),c=recordingCanvas();
  const top=fieldFoe(c.context,s,art,e,quiet);
  assert.ok(Number.isFinite(top),name);
  assert.equal(c.images.length,1,name);
  const [sheet,sx,sy,w,h]=c.images[0].args;
  assert.deepEqual([sheet,sy,w,h],[e.spec.sheet??'small',128*row[e.kind],128,128],name);
  assert.ok(sx>=0&&sx+w<=art[sheet].naturalWidth&&sx%128===0,name);
  assert.equal(sx/128%3,e.face==='down'?0:e.face==='up'?2:1,name);
  assert.deepEqual(s,before,name);count++;
 }
 assert.equal(count,1280);
});

test('a wizard moves one bead from the crook to the launch point and cannot keep a second charge',()=>{
 const {s,e}=Array.from(vigorFixtures()).find(v=>v.e.kind==='wizard'&&v.e.phase==='rest');
 const ally=s.foes.find(a=>a.kind==='raider');e.hitAt=-10;
 for(const face of Object.keys(facingColumn))for(const quiet of [true,false]){
  e.face=face;e.healing=ally.id;
  for(const [phase,spent] of [['rest',false],['weave',false],['resting',true]]){
   e.phase=phase;e.spent=spent;
   const before=structuredClone(s),c=recordingCanvas();
   packBody(c.context,s,art,e,quiet);packEffects(c.context,s,quiet);
   const color=value=>c.calls.filter(([op,property,ink])=>op==='set'&&property==='fillStyle'&&ink===value).length;
   assert.equal(color('#79cabc'),phase==='rest'?1:0);
   assert.equal(color('#79cb9c'),phase==='weave'?1:0);
   assert.deepEqual(s,before);
  }
 }
});

test('Uros uses complete bodies in float, attack and recovery, and the thrown branch disappears from her hand',t=>{
 const original=globalThis.Path2D;
 globalThis.Path2D=class {};
 t.after(()=>{if(original===undefined)delete globalThis.Path2D;else globalThis.Path2D=original;});
 assert.deepEqual([0,1,2,3].map(frame=>frontierRow(0,frame)),[4,0,5,1]);
 for(const [face,col] of Object.entries(facingColumn))for(const [pose,row] of [[0,0],[6,1],[7,2],[10,3]]){
  for(const armed of [false,true]){
   const c=recordingCanvas();
   frontierFrame(c.context,art,96,140,72,face,pose,{armed});
   assert.equal(c.images.length,1);
   assert.deepEqual(c.images[0].args.slice(0,5),['uros',160*col,160*row,160,160]);
   assert.equal(c.calls.some(([op])=>op==='fill'),armed);
   assert.ok(c.calls.flat().every(v=>typeof v!=='number'||Number.isFinite(v)));
  }
 }
});

test('Neti charges in her gloves and Erpin at the staff gem, leaving the eyes and headgear clear',()=>{
 const s={clock:3.9,events:[]};
 for(const [id,attack] of [['bow','rail'],['crown','gold'],['crown','fan']]){
  for(const face of Object.keys(facingColumn))for(const quiet of [false,true]){
   const b={id,attack,face,phase:'wind',hp:3,p:{x:8,y:7},since:3,until:4};
   const before=structuredClone(b),c=recordingCanvas();
   relicChargeAir(c.context,s,b,quiet);
   const [,x,y]=c.calls.find(([op])=>op==='translate');
   const queen=id==='crown',k=queen?53*NATIVE_NPC.scale/160:52/128;
   const gem={down:[36,38],left:[55,38],right:[105,38],up:[124,38]};
   const palm={down:[64,83],left:[36,83],right:[92,83],up:[91,94]};
   const [gx,gy]=(queen?gem:palm)[face];
   assert.ok(Math.abs(x-272-(Math.round(272-(queen?80:64)*k)+gx*k-272)*1.5)<1e-6);
   assert.ok(Math.abs(y-251-(Math.round(251-(queen?146:118)*k)+gy*k-251)*1.5)<1e-6);
   assert.deepEqual(b,before);
   const ended=recordingCanvas();
   relicChargeAir(ended.context,s,{...b,phase:'hunt'},quiet);
   assert.deepEqual(ended.calls,[]);
   const bud=recordingCanvas();
   chargeBud(bud.context,b.p,.1,quiet);
   const [,x0,y0]=bud.calls.find(([op])=>op==='translate');
   assert.equal(x0,272);assert.ok(y0+8<251-78);
  }
 }
});

test('the medicine cart parks side-on at the first tie and rounds both bends without changing route state',t=>{
 const original=globalThis.Path2D;
 globalThis.Path2D=class {};
 t.after(()=>{if(original===undefined)delete globalThis.Path2D;else globalThis.Path2D=original;});
 const sheets={...art,walkPosher:image('walk-posher')};
 for(const quiet of [false,true]){
  let last;
  for(let at=0;at<AID_ROUTE.length-1;at++)for(let step=0;step<30;step++){
   const s={scene:'ashmarket',relief:{at,u:step/30},clock:5};
   const before=structuredClone(s),c=recordingCanvas();
   reliefCart(c.context,s,sheets,quiet);assert.deepEqual(s,before);
   assert.equal(c.images.length,1);
   const [key,sx,sy,w,h,x,y]=c.images[0].args;
   assert.equal(key,'walk-posher');assert.deepEqual([w,h],[160,160]);
   assert.ok(sy>=0&&sy<640);
   if(at===3&&!step)assert.equal(sx,facingColumn.right*160);
   if(at===12&&!step)assert.equal(sx,facingColumn.down*160);
   if(last)assert.ok(Math.hypot(x-last.x,y-last.y)<4,'heel jump at '+at+'+'+step);
   last={x,y};
   if(at===20){
    const [,axleX,axleY]=c.calls.find(([op])=>op==='translate');
    assert.equal(sx,facingColumn.up*160);
    assert.ok(axleY-23<y-5,'bottles clear the back of the hat');
    assert.ok(Math.abs(axleX-x-80*46/128)<10);
   }
  }
 }
});
