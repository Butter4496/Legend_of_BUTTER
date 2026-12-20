import test from 'node:test';
import assert from 'node:assert/strict';
import {hoodedArt,prepareHood} from '../worldtree-hood.js';
import {drawButter} from '../worldtree-sprites.js';
import {model01,stepFrames,passCount,passStart,extraCount} from '../worldtree-butter-model.js';

const {cell,height,columns}=model01;
const sheet=(count,rows=4)=>({naturalWidth:count*cell,naturalHeight:rows*height});
function studio(t){
 const created=[],copies=[],saved={document:globalThis.document,Path2D:globalThis.Path2D};
 t.after(()=>{
  for(const [key,value] of Object.entries(saved)){
   if(value===undefined)delete globalThis[key];else globalThis[key]=value;
  }
 });
 const mock=data=>new Proxy(data,{get(o,k){return o[k]??(()=>{});}});
 globalThis.Path2D=class{constructor(){return mock({});}};
 globalThis.document={createElement(tag){
  assert.equal(tag,'canvas');
  const canvas={getContext(){return ctx;}};
  const ctx=mock({canvas,globalAlpha:1,drawImage(image,...args){
   if(image.naturalWidth)copies.push([image,...args]);
  }});
  created.push(canvas);return canvas;
 }};
 const art={butterLayout:{...model01,design:'G'},butter:sheet(columns),steps:sheet(stepFrames.length),
  stroke:sheet(extraCount),passing:sheet(passCount,5)};
 return {art,created,copies};
}

test('a first shroud cast prepares one complete drawing, preserving the shared source and both hands',t=>{
 const {art,created,copies}=studio(t);
 prepareHood(art,'up');
 const wrapped=hoodedArt(art),layout=wrapped.butterLayout;
 assert.equal(wrapped.butter,art.butter);
 assert.equal(art.butterLayout.dress,undefined);
 assert.equal(created.length,2);
 const c=document.createElement('canvas').getContext('2d');
 prepareHood(art,'right');
 drawButter(c,wrapped.butter,64,64,'up',0,{sourceLayout:layout});
 assert.deepEqual(copies,[[art.butter,0,3*height,cell,height,0,0,cell,height]]);
 // A decoded moving swing has already been dressed against its planted pose.
 drawButter(c,created[1],64,64,'up',0,{sourceLayout:layout},
  {pose:6,swingStep:0,left:0,top:0,width:cell,height});
 assert.equal(copies.length,1);
 const high={...layout,columns:passCount,frames:null,poseBase:passStart,sourceRow:4};
 drawButter(c,art.passing,64,64,'up',0,{sourceLayout:high},
  {pose:3,left:0,top:0,width:cell,height});
 assert.deepEqual(copies.at(-1),[art.passing,3*cell,4*height,cell,height,0,0,cell,height]);
});

test('the hood reuses a bounded set of walk cels and invalidates blink or replacement sources',t=>{
 const {art,created,copies}=studio(t);
 const layout=hoodedArt(art).butterLayout;
 const step=(row,sample,src=art.steps)=>layout.dress(src,sample.index,row,
  ['down','left','right','up'][row],{pose:sample.pose,sample},layout);
 const first=step(0,stepFrames[0]);
 assert.equal(step(0,stepFrames[0]),first);
 for(let row=0;row<4;row++)for(const sample of stepFrames)step(row,sample);
 assert.equal(copies.length,4*stepFrames.length);
 assert.equal(created.filter(c=>c.width===cell&&c.height===height).length,32);
 assert.equal(first.width,0);
 const last=stepFrames.at(-1),open=step(3,last);
 assert.notEqual(step(3,last,sheet(stepFrames.length)),open);
 const closed=step(1,last,sheet(stepFrames.length));
 assert.notEqual(step(1,last),closed);
 art.butter=sheet(columns);
 assert.notEqual(hoodedArt(art).butterLayout,layout);
});
