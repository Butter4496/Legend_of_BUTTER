import test from 'node:test';
import assert from 'node:assert/strict';
import {drawActorFrame,inkOffset,INK_HZ,actorInkCacheInfo,INK_BUDGET,INK_LIMIT} from '../worldtree-actor-ink.js';
import {drawButter} from '../worldtree-sprites.js';
import {TWO_HAND_BODY} from '../worldtree-held-staff.js';
import {PATROL_SIZE,droneFrame,droneImpactPoint} from '../worldtree-patrol-geometry.js';
import {FIELD_SIZE,COMPANION_SIZE} from '../worldtree-monster-style.js';

test('ink is a deterministic paused-clock four-beat cycle without moving the body',()=>{
 const original=Math.random;Math.random=()=>{throw Error('rendering must not consume RNG');};
 try{
  const frames=Array.from({length:4},(_,i)=>inkOffset(i/INK_HZ+.001));assert.equal(new Set(frames.map(f=>f.phase)).size,4);
  for(const f of frames)assert.ok(Math.hypot(f.x,f.y)<=.76);
  assert.deepEqual(inkOffset(1.234,7),inkOffset(1.234,7));assert.deepEqual(inkOffset(0),inkOffset(4/INK_HZ));
 }finally{Math.random=original;}
 const before=actorInkCacheInfo();assert.ok(before.bytes<=INK_BUDGET&&before.entries<=INK_LIMIT);
});
test('without an available ink surface the unchanged full cell still draws at the same anchor and restores sampling',()=>{
 const calls=[],c={imageSmoothingEnabled:true,drawImage(...args){calls.push({args,smooth:this.imageSmoothingEnabled});}},sheet={naturalWidth:1152};
 drawActorFrame(c,sheet,128,256,128,128,150,220,92,92,{clock:.25,quiet:false});
 assert.deepEqual(calls,[{args:[sheet,128,256,128,128,150,220,92,92],smooth:false}]);assert.equal(c.imageSmoothingEnabled,true);
});
test('large static poses reuse full native cells within the ink budget, with original sampling at half scale',t=>{
 const doc=globalThis.document,blits=[],copies=[];
 t.after(()=>{if(doc)globalThis.document=doc;else delete globalThis.document;});
 let scale=2,lost=false;
 globalThis.document={createElement:()=>({
  addEventListener(type,fn){if(type==='contextlost')this.lose=fn;},
  getContext:()=>lost?null:{drawImage(...args){copies.push(args);},fillRect(){}}
 })};
 const sheet={naturalWidth:3864,naturalHeight:1024,complete:true,currentSrc:'G'};
 let time=0,delay=0;
 t.mock.method(performance,'now',()=>time);
 const field={getTransform:()=>({a:scale,d:scale}),save(){},restore(){time+=delay;},drawImage(...args){blits.push(args);}};
 function draw(col=2,row=1,page=sheet){
  drawActorFrame(field,page,col*168,row*256,168,256,37.5,49,84,128,{quiet:true,smooth:true});
  return blits.at(-1)[0];
 }
 for(const ms of [0,5,4,0,3,3,3]){delay=ms;assert.equal(draw(),sheet);}
 delay=0;const original=draw();
 assert.deepEqual(copies,[[sheet,336,256,168,256,0,0,168,256]]);
 assert.deepEqual(blits.at(-1),[original,37.5,49,84,128]);
 assert.equal(draw(),original);assert.equal(copies.length,1);
 original.lose();assert.notEqual(draw(),original);
 const next=draw();sheet.currentSrc='K';assert.notEqual(draw(),next);
 scale=1;assert.equal(draw(),sheet);
 scale=2;const moving={width:3864,height:1024};assert.equal(draw(4,2,moving),moving);
 lost=true;assert.equal(draw(4,2),sheet);lost=false;
 for(let i=0;i<92;i++)draw(i%23,Math.floor(i/23));
 const info=actorInkCacheInfo();
 assert.ok(info.entries<=INK_LIMIT&&info.bytes>0&&info.bytes<=INK_BUDGET);
 assert.equal(next.width,0);
 delay=4;for(let i=0;i<3;i++)assert.notEqual(draw(),sheet);
 assert.equal(draw(),sheet);
});
test('all four whole Butter wind/contact/recover cells use the same crisp sampling as 64px residents',()=>{
 const calls=[],c={globalAlpha:1,imageSmoothingEnabled:true,save(){},restore(){},drawImage(...args){calls.push({args,smooth:this.imageSmoothingEnabled});}},sheet={naturalWidth:1152};
 for(const face of ['down','left','right','up'])for(const frame of [6,7,8]){
  drawButter(c,sheet,200,300,face,1,{size:46,sourceLayout:TWO_HAND_BODY,attack:.1,attackFrames:[frame,frame,frame]});
 }
 assert.equal(calls.length,12);assert.ok(calls.every(c=>c.smooth===false&&c.args[3]===128&&c.args[7]===92));
});
test('larger field creatures stay near twenty percent and drone impact points follow the larger actual hull',()=>{
 for(const [kind,old]of Object.entries({fork:44,raccoon:45,stone:48,pumpkin:44,bear:49,drop:42}))assert.ok(FIELD_SIZE[kind]/old>1.18&&FIELD_SIZE[kind]/old<1.22);
 assert.equal(COMPANION_SIZE.raider,65);assert.equal(PATROL_SIZE.drone,61);assert.equal(PATROL_SIZE.guard,58);
 const p={x:12.17,y:7.33},pixel={x:(p.x+.5)*32,y:(p.y+.88)*32};
 for(const quiet of [true,false])for(const t of [0,.34,1.07]){const f=droneFrame(pixel,t,quiet),at=droneImpactPoint(p,t,quiet);assert.deepEqual(at,{x:f.x+f.size/2,y:f.y+f.size/2});}
});
