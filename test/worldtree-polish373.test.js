import test from 'node:test';
import assert from 'node:assert/strict';
import {drawExpression} from '../worldtree-butter-expression.js';
import {model01,stepFrames} from '../worldtree-butter-model.js';

test('G uses her own open eyes through both steps and stops, without covering a blink, reaction or weapon pose',t=>{
 const prior=globalThis.Path2D;
 globalThis.Path2D=class{};
 t.after(()=>{if(prior)globalThis.Path2D=prior;else delete globalThis.Path2D;});
 const noop=()=>{},gradient=()=>({addColorStop:noop});
 const atlas={},calls=[],layout={...model01,design:'G'};
 const c={save:noop,restore:noop,translate:noop,scale:noop,rotate:noop,beginPath:noop,ellipse:noop,stroke:noop,fill:noop,
  createLinearGradient:gradient,createRadialGradient:gradient,drawImage(img,...crop){if(img===atlas)calls.push(crop);}};
 function read(pose,row,mood=null,blink=false,sample,source=layout){
  calls.length=0;
  drawExpression(c,mood,source,{pose,sample,left:0,top:0,width:168,height:256},row,blink,atlas);
  return calls.slice();
 }
 for(let row=0;row<4;row++){
  for(const sample of [...stepFrames,undefined])for(const pose of sample?[sample.pose]:[2,3,4,5]){
   const crops=read(pose,row,null,false,sample);
   assert.deepEqual(crops,row===3?[]:row===0?[[67,114,35,16,67,114,35,16]]:[[71,371,14,16,71,115,14,16]]);
   assert.deepEqual(read(pose,row,null,true,sample),[]);
   for(const mood of ['happy','ouch','focus','chew','sparkle'])assert.deepEqual(read(pose,row,mood,false,sample),[]);
  }
  for(const pose of [0,1,6,7,8,9,13,15])assert.deepEqual(read(pose,row),[]);
  assert.deepEqual(read(4,row,null,false,undefined,{...layout,frames:null}),[]);
  assert.deepEqual(read(4,row,null,false,undefined,{...layout,design:'K'}),[]);
 }
});
