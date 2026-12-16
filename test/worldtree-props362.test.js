import test from 'node:test';
import assert from 'node:assert/strict';
import {ELIAS_CELLS} from '../worldtree-elias-cells.js';
import {illustratedProps,propStamp} from '../worldtree-prop-art.js?v=props362';
import {environmentSprite} from '../worldtree-environment-art.js';

const cells=`
 stoneIdol cellarShut crownCover ropeCover shroudCover staffCover swordCover stove oreCrate phialCase basin
 brake ferryGlow mountainSpring breadCart oven turnoutBody fordGauge medicine ghostBell indigo madder
 clamp shears pedal font seedWindow socket leafWindow fountain teaTable altar seat valve spring grip
 winch vent bud lampOff cleatIdle prismIdle archLocked gate lift gearbox oreBox pressBox orchardBox
 barredPlanks hangingLamp gauge gateMass plate hopper bucket mooring grateShut eyeIdle glassCart
 cellarOpen crownPassage ropePassage shroudPassage staffPassage swordPassage ferryShade breadServed
 liveBud lampOn cleatLit prismLit archOpen bowLit grateOpen eyeLit
`.trim().split(/\s+/);

test('all 59 prop cells and their companion states have a drawing, without replacing terrain',()=>{
 assert.deepEqual([...illustratedProps].sort(),cells.sort());
 assert.equal(propStamp('oak',39,42),null);
});

test('illustrations reuse one surface per cell and retain the original atlas pivot and smoothing',t=>{
 const doc=globalThis.document,path=globalThis.Path2D;
 t.after(()=>{globalThis.document=doc;globalThis.Path2D=path;});
 let paints=0;
 const noop=()=>{},ctx={save:noop,restore:noop,translate:noop,scale:noop,rotate:noop,beginPath:noop,
  roundRect:noop,ellipse:noop,stroke:noop,fill(){paints++;},createLinearGradient:()=>({addColorStop:noop})};
 globalThis.document={createElement:()=>({getContext:()=>ctx})};
 globalThis.Path2D=class {};
 const seen=new Set();
 for(const name of cells){
  const [,,w,h,x,y]=ELIAS_CELLS[name],before=paints;
  const stamp=propStamp(name,w,h);
  assert.ok(paints>before,name);assert.ok(!seen.has(stamp));seen.add(stamp);
  assert.deepEqual([stamp.width,stamp.height],[4*w,4*h]);
  const after=paints;
  for(const scale of [.63,1.2]){
   const calls=[],c={...ctx,imageSmoothingEnabled:false,drawImage(...args){assert.ok(this.imageSmoothingEnabled);calls.push(args);}};
   environmentSprite(c,{eliasAtlas:{naturalWidth:1024}},'props',name,110,89,scale,[w,h]);
   assert.deepEqual(calls,[[stamp,Math.round(110-x*scale),Math.round(89-y*scale),Math.round(w*scale),Math.round(h*scale)]],name);
   assert.equal(c.imageSmoothingEnabled,false);
   assert.equal(propStamp(name,w,h),stamp);
  }
  // Ground shadows can still be painted per instance.
  assert.ok(paints-after<=4,name);
 }
});
