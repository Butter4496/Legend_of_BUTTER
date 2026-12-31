import test from 'node:test';
import assert from 'node:assert/strict';
import {drawFront} from '../worldtree-street.js';
import {woodland} from '../worldtree-woodland.js';
import {expeditionFloor} from '../worldtree-expedition-art.js';

function ink(t){
 const old=globalThis.Path2D,paths=[],allocations=[],doc=globalThis.document;
 const c={roundRect(){},createLinearGradient(){return {addColorStop(){}};},fillRect(){},beginPath(){},ellipse(){},fill(){},stroke(p){if(p?.d)paths.push(p.d);},rotate(){},translate(){},scale(){},transform(){},save(){},restore(){}};
 globalThis.Path2D=class{constructor(d){this.d=d;}};
 globalThis.document={createElement(){const cv={getContext:()=>c};allocations.push(cv);return cv;}};
 t.after(()=>{globalThis.Path2D=old;globalThis.document=doc;});
 return {c,paths,allocations};
}
test('the orchard reuses its canopy during shakes, without moving the root or growing the cache on scroll',t=>{
 const {allocations,c}=ink(t),draws=[];
 const screen={...c,imageSmoothingEnabled:false,drawImage(...args){draws.push(args);}};
 const families='oak oakLean orchard youngOak orchardLow alder fir firLean ashfir ashLean hedge hedgeBloom heath snag splitSnag'.split(' ');
 for(const scale of [.61,1,1.33]){
  for(const family of families){
   assert.ok(woodland(screen,family,87,142,65*scale,77*scale));
   const [stamp,left,top,width,height]=draws.at(-1);
   assert.equal(left+width/2,87);
   assert.ok(Math.abs(top+height*(1-4/stamp.height)-142)<1e-6);
   assert.equal(screen.imageSmoothingEnabled,false);
  }
 }
 assert.equal(woodland(screen,'sling',0,0,21,35),false);
 assert.ok(allocations.reduce((bytes,sheet)=>bytes+sheet.width*sheet.height*4,0)<1024**2);
 for(let i=0;i<families.length;i++)assert.equal(draws[i][0],draws[i+families.length][0]);
});
test('the gate has no flattened thorns after it blooms, including on a quiet or reloaded field',t=>{
 const {paths,c}=ink(t),s={scene:'witch',expedition:{bloom:false},clock:5,events:[]};
 const vines=quiet=>{
  paths.length=0;expeditionFloor(c,s,quiet);
  return paths.filter(d=>d.includes('C-18 -2 13 -2')).length;
 };
 c.createRadialGradient=()=>({addColorStop(){}});
 assert.ok(vines(false)>0);
 s.expedition.bloom=true;
 assert.equal(vines(false),0);
 assert.equal(vines(true),0);
});

test('the street and the map anchor each illustrated doorway to the original threshold',t=>{
 const {c,allocations}=ink(t),draws=[];
 const screen={...c,imageSmoothingEnabled:false,drawImage(...args){draws.push(args);}};
 const facades=['palace','chapel','bakery','tower'];
 for(const scale of [1,.13,.93]){
  for(const key of facades){
   assert.ok(drawFront(screen,key,212,150,scale));
   const [stamp,x,y,w,h]=draws.at(-1);
   assert.equal(stamp.width*scale/2,w);assert.equal(stamp.height*scale/2,h);
   assert.ok(Math.abs(x+w/2-212)<1e-5);
   assert.ok(Math.abs(y+h-7*scale-150)<1e-5);
   assert.equal(screen.imageSmoothingEnabled,false);
   assert.equal(stamp,draws[facades.indexOf(key)][0]);
  }
 }
 assert.equal(allocations.length,facades.length);
 assert.equal(drawFront(screen,'unlisted',0,0),false);
});
