import test from 'node:test';
import assert from 'node:assert/strict';
import {screenDensity,worldSize,worldSurface,uiSurface,WORLD_CACHE_BUDGET,SCREEN_PIXEL_BUDGET} from '../worldtree-render-density.js';
import {drawArmedButter} from '../worldtree-held-staff.js';
import {NATIVE_BUTTER} from '../worldtree-actor-density.js';
import {drawWorldObject} from '../worldtree-object-ink.js';

test('a3x phone receives3x backing pixels, while large displays cap added resolution rather than changing CSS size',()=>{
 for(const [w,h]of [[360,640],[390,844],[568,320]]){
  assert.equal(screenDensity(w,h,3),3);assert.equal(screenDensity(w,h,2),2);assert.equal(screenDensity(w,h,1),1);
 }
 const density=screenDensity(2560,1440,3);
 assert.ok(density>=1&&density<2);assert.ok(2560*1440*density*density<=SCREEN_PIXEL_BUDGET+.001);
 assert.equal(screenDensity(360,640,NaN),1);assert.equal(screenDensity(360,640,0),1);assert.equal(screenDensity(360,640,4),3);
});
function surfaceDocument(failFirst=false){
 const canvases=[];
 return {canvases,createElement(){
  const context={scale(x,y){this.scaled=[x,y];},setTransform(...a){this.transform=a;},clearRect(...a){this.cleared=a;}};
  const canvas={width:0,height:0,getContext(){if(failFirst&&canvases[0]===canvas)return null;return context;}};
  context.canvas=canvas;canvases.push(canvas);return canvas;
 }};
}
test('dense terrain keeps the original800x544 logical coordinates and fits three cached rooms inside its budget',t=>{
 const previous=globalThis.document,doc=surfaceDocument();globalThis.document=doc;t.after(()=>{if(previous)globalThis.document=previous;else delete globalThis.document;});
 const canvas=worldSurface(800,544),c=canvas.getContext('2d');
 assert.deepEqual([canvas.width,canvas.height],[1600,1088]);assert.deepEqual(worldSize(c),{width:800,height:544});
 assert.deepEqual(c.scaled,[2,2]);assert.equal(c.imageSmoothingQuality,'high');
 assert.ok(3*canvas.width*canvas.height*4<=WORLD_CACHE_BUDGET);assert.ok(4*canvas.width*canvas.height*4>WORLD_CACHE_BUDGET);
 assert.deepEqual(worldSize({canvas:{width:32,height:24}}),{width:32,height:24});
});
test('a failed dense canvas is released and falls back to the same logical terrain at1x',t=>{
 const previous=globalThis.document,doc=surfaceDocument(true);globalThis.document=doc;t.after(()=>{if(previous)globalThis.document=previous;else delete globalThis.document;});
 const canvas=worldSurface(800,544);assert.deepEqual([canvas.width,canvas.height],[800,544]);assert.equal(canvas.worldDensity,1);
 assert.deepEqual(doc.canvases.map(c=>[c.width,c.height]),[[0,0],[800,544]]);
});
test('repainting a HUD icon uses the same authored box and never multiplies its backing repeatedly',()=>{
 const c={setTransform(...a){this.transform=a;},clearRect(...a){this.cleared=a;}},canvas={width:40,height:40,clientWidth:32,clientHeight:32,getContext(){return c;}};
 for(let i=0;i<8;i++){
  const result=uiSurface(canvas);assert.equal(result.width,40);assert.equal(result.height,40);
  assert.deepEqual([canvas.width,canvas.height],[120,120]);assert.deepEqual([canvas.clientWidth,canvas.clientHeight],[32,32]);
  assert.deepEqual(c.transform,[3,0,0,3,0,0]);assert.deepEqual(c.cleared,[0,0,40,40]);
 }
});
test('moving and cached scenery use the same fine sampling without leaking it into later canvas operations',()=>{
 const calls=[],sheet={width:96},c={imageSmoothingEnabled:false,imageSmoothingQuality:'low',drawImage(...a){calls.push({args:a,smooth:this.imageSmoothingEnabled,quality:this.imageSmoothingQuality});}};
 drawWorldObject(c,sheet,0,0,96,96,20,30,65,65);
 assert.deepEqual(calls,[{args:[sheet,0,0,96,96,20,30,65,65],smooth:true,quality:'high'}]);
 assert.equal(c.imageSmoothingEnabled,false);assert.equal(c.imageSmoothingQuality,'low');
});
function weaponContext(){
 const draws=[],transforms=[];
 return {draws,transforms,imageSmoothingEnabled:false,save(){transforms.push(['save']);},restore(){transforms.push(['restore']);},translate(...a){transforms.push(['translate',...a]);},rotate(...a){transforms.push(['rotate',...a]);},scale(...a){transforms.push(['scale',...a]);},drawImage(...a){draws.push(a);}};
}
test('larger existing weapon pictures keep all four hand anchors, whole-body cells and gait transforms exactly',()=>{
 const butter={naturalWidth:1512},treasures={},staff={},studies={naturalWidth:768};
 for(const face of ['up','down','left','right'])for(const weapon of ['staff','sword'])for(const phase of [0,1,2,3]){
  const options={size:52,moving:true,walkPhase:phase,quiet:true},a=weaponContext(),b=weaponContext(),art={butter,treasures,staff,butterLayout:NATIVE_BUTTER};
  drawArmedButter(a,art,120,180,face,.2,options,weapon);
  drawArmedButter(b,{...art,studies},120,180,face,.2,options,weapon);
  assert.deepEqual(b.transforms,a.transforms);assert.deepEqual(b.draws.map(d=>d.slice(-4)),a.draws.map(d=>d.slice(-4)));
  assert.deepEqual(b.draws.filter(d=>d[0]===butter),a.draws.filter(d=>d[0]===butter));
  assert.equal(b.draws.filter(d=>d[0]===studies).length,1);
 }
});
