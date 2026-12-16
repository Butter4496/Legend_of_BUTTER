import test from 'node:test';
import assert from 'node:assert/strict';
import {execFileSync} from 'node:child_process';
import {readFileSync} from 'node:fs';
import {fileURLToPath} from 'node:url';
import {recordingCanvas} from '../tools/worldtree-vigor-fixtures.mjs';
import {nativeCast,markNative} from '../worldtree-native-cast.js?v=cast382';
import {NATIVE_NPC} from '../worldtree-actor-density.js';
import {game} from '../worldtree-journey.js';
import {sceneSheets} from '../worldtree-art-library.js';
import {facingColumn} from '../worldtree-facing.js';
import {riverProp} from '../worldtree-river-art.js';
import {erpin} from '../worldtree-journey-scenery.js';
import {speakerCell} from '../worldtree-speaker-portrait.js';
import {bossWalkFrame} from '../worldtree-boss-walk.js';
import {bossScale} from '../worldtree-boss-feedback.js';
import {relicChargeAir} from '../worldtree-relic-telegraph-art.js';

const poses={npcs:[128,118,30],queenHome:[160,146,9],ifritOffer:[128,118,3],ifritCombat:[128,118,4],walkIfrit:[160,134,4]};
const assets=new URL('../assets/',import.meta.url);
const rgba=path=>execFileSync('convert',[fileURLToPath(new URL(path,assets)),'-depth','8','rgba:-'],{maxBuffer:9*1024*1024});

test('V383 replaces just the first nine rows of the V373 village and keeps every visible pixel below them',()=>{
 const prior=rgba('worldtree-plush/residents363/npcs.webp'),current=rgba(nativeCast.npcs[0]);
 const row=128*512*4;
 // WebP can encode arbitrary RGB under fully transparent pixels.
 for(const image of [prior,current])for(let p=3;p<image.length;p+=4)if(!image[p])image.writeUInt32LE(0,p-3);
 for(let i=0;i<30;i++)assert.equal(prior.subarray(i*row,(i+1)*row).equals(current.subarray(i*row,(i+1)*row)),i>=9,'row '+i);
});

test('every V383 pose has a clear margin and planted feet, including all 36 royal poses',()=>{
 for(const [key,[unit,foot,rows]] of Object.entries(poses)){
  const [file,w,h]=nativeCast[key],bytes=readFileSync(new URL(file,assets));
  assert.equal(bytes.toString('ascii',12,16),'VP8L');
  const wh=bytes.readUInt32LE(21);
  assert.deepEqual([(wh&16383)+1,((wh>>>14)&16383)+1],[w,h]);
  assert.deepEqual([w,h],[4*unit,rows*unit]);
  const pixels=rgba(file);
  for(let r=0;r<rows;r++)for(let col=0;col<4;col++){
   let bottom=0,top=unit,inset=unit;
   for(let y=0;y<unit;y++)for(let x=0;x<unit;x++){
    if(pixels[((r*unit+y)*w+col*unit+x)*4+3]<128)continue;
    bottom=y+1;top=Math.min(top,y);inset=Math.min(inset,x,unit-1-x);
   }
   assert.ok(inset>0&&top>0&&top<unit*.23&&Math.abs(foot-bottom)<=1,[key,r,col,top,bottom,inset].join('/'));
  }
 }
});

function artAt(clock,id){
 const art={npcLayout:NATIVE_NPC,actorQuiet:false,actorClock:clock,conversation:{id,at:0}};
 for(const key of Object.keys(poses)){
  const [,naturalWidth,naturalHeight]=nativeCast[key];
  art[key]=markNative({traceName:key,naturalWidth,naturalHeight},key);
 }
 return art;
}
test('Ifrit only carries the sword at the hearth until handover, with the same complete cel in the portrait',()=>{
 const s=game({v:1,scene:'hearth',owned:['staff','bow'],p:{x:16,y:6},intro:3,water:{spring:true}});
 assert.equal(s.scene,'hearth');
 assert.ok(sceneSheets(s).includes('ifritOffer'));
 assert.ok(!sceneSheets(s,'lake').includes('ifritOffer'));
 assert.ok(!sceneSheets(s).includes('ifritCombat'));
 for(const [face,col] of Object.entries(facingColumn))for(const [clock,pose] of [[.1,2],[.92,0],[1.12,1]]){
  const art=artAt(clock,'ifrit');
  for(const given of [false,true]){
   s.clock=clock;s.owned=given?['staff','bow','sword']:['staff','bow'];
   const {context,images}=recordingCanvas(),name=given?'npcs':'ifritOffer',row=(given?6:0)+pose;
   assert.equal(sceneSheets(s).includes('ifritOffer'),!given);
   riverProp(context,s,art,{kind:'ifrit'},55,91,face);
   assert.equal(images.length,1);
   assert.deepEqual(images[0].args.slice(0,5),[name,col*128,row*128,128,128]);
   const cell=speakerCell('ifrit',s,art);
   assert.equal(cell.sheet,art[name]);assert.equal(cell.row,row);
  }
 }
});
test('Erpin keeps the tiara on her head, in her hand or gone through all three facial expressions',()=>{
 for(const [face,col] of Object.entries(facingColumn))for(const [role,owned,calm,rows] of [
  ['worn',[],.3,[0,1,4]],['offer',[],.85,[3,7,8]],['home',['crown'],1,[2,5,6]]
 ])for(const [i,clock] of [1,1.2,.1].entries()){
  const art=artAt(clock,'erpin'),{context,images}=recordingCanvas();
  erpin(context,art,0,0,47,face,clock,role,calm);
  assert.deepEqual(images[0].args.slice(0,5),['queenHome',col*160,rows[i]*160,160,160]);
  const cell=speakerCell('erpin',{clock,scene:'throneHall',owned,calm},art);
  assert.equal(cell.row,rows[i]);assert.equal(cell.sheet,art.queenHome);
 }
});
test('Erpin’s charge lands on the blue stone of the rendered staff in all four directions',()=>{
 const [file,width]=nativeCast.queenHome,pixels=rgba(file);
 const x=272,feet=251,size=53*NATIVE_NPC.scale;
 for(const [face,col] of Object.entries(facingColumn)){
  const b={id:'crown',attack:'gold',face,phase:'wind',hp:3,p:{x:8,y:7},since:3,until:4};
  const {context,calls}=recordingCanvas();
  relicChargeAir(context,{clock:3.8,events:[]},b,true);
  const [,cx,cy]=calls.find(([op])=>op==='translate');
  // Undo the boss scale and the rounded draw origin to sample the
  // actual casting cel, independently of the coordinate table.
  const u=Math.round((x+(cx-x)/bossScale(b.id)-Math.round(x-size/2))*160/size);
  const v=Math.round((feet+(cy-feet)/bossScale(b.id)-Math.round(feet-146*size/160))*160/size);
  const at=((4*160+v)*width+col*160+u)*4;
  const [r,g,blue,a]=pixels.subarray(at,at+4);
  assert.ok(a>230&&blue>195&&blue>g&&g>r,face+' '+[u,v,r,g,blue,a]);
 }
});
test('Ifrit uses a four-step full-body walk in all directions, including reduced motion',()=>{
 for(const [face,col] of Object.entries(facingColumn))for(const quiet of [false,true]){
  const b={phase:'hunt',face,move:{start:0,duration:1,from:{x:5,y:5},to:{x:5,y:7}}};
  const art=artAt(0);art.actorQuiet=quiet;
  for(let step=0;step<4;step++){
   const {context,images}=recordingCanvas();
   assert.ok(bossWalkFrame(context,{clock:(step+.1)/5},b,art,'sword',60,90,quiet));
   assert.equal(images.length,1);
   const [name,x,y,w,h,,top,,height]=images[0].args;
   assert.deepEqual([name,x,y,w,h],['walkIfrit',col*160,step*160,160,160]);
   assert.ok(Math.abs(top+134*height/160-90)<=.5);
  }
 }
});
