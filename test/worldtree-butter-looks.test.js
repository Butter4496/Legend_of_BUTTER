import test from 'node:test';
import assert from 'node:assert/strict';
import {execFileSync} from 'node:child_process';
import {fileURLToPath} from 'node:url';
import {paintPose} from '../tools/look348/poses.mjs';
import {createArtLibrary} from '../worldtree-art-library.js';
import {hands,model01,strokeBody,extraCount} from '../worldtree-butter-model.js';

test('the G and K sheets are opt-in per library and never change the default layout',()=>{
 for(const design of ['G','K']){
  assert.deepEqual(createArtLibrary(design).butterLayout,{...model01,design});
 }
 for(const other of [undefined,'','A','../K','default']){
  assert.deepEqual(createArtLibrary(other).butterLayout,model01);
 }
 assert.equal(model01.design,undefined);
});

for(const design of ['G','K'])test(design+' keeps the four steps, planted feet and shared two-hand grip in every direction',()=>{
 const {cell,height,foot,columns}=model01;
 const path=fileURLToPath(new URL('../assets/worldtree-plush/grip352/'+design+'.png',import.meta.url));
 const pixels=execFileSync('convert',[path,'-alpha','extract','-depth','8','gray:-'],{maxBuffer:8*1024*1024});
 assert.equal(pixels.length,cell*columns*height*4);
 for(const [row,face] of ['down','left','right','up'].entries()){
  const steps=new Set();
  for(let i=0;i<columns;i++){
   const label=face+' '+i;
   const at=(x,y)=>pixels[(row*height+y)*cell*columns+i*cell+x];
   let bottom=0,left=cell,right=0,sole='';
   for(let y=0;y<height;y++)for(let x=0;x<cell;x++){
    if(at(x,y)<128)continue;
    bottom=y;left=Math.min(x,left);right=Math.max(x,right);
    if(y>=foot-10)sole+=x+',';
   }
   assert.ok(left>6&&right<cell-7&&Math.abs(bottom-foot)<=2,label);
   if(i>=2&&i<=5)steps.add(sole);
   if(i>=17)continue;
   const {x,y,d,angle}=hands(face,i,design);
   assert.ok(at(x,y)>220,label);
   if(d&&face!=='up')assert.ok(at(Math.round(x-d*Math.sin(angle)),Math.round(y+d*Math.cos(angle)))>220,label);
  }
  assert.equal(steps.size,4,face);
 }
});

// Run the real cel author (including its shoulder-to-palm reach limit).
// The two painted arms must be the only arms while walking. Any new stroke
// or fill after the source body would put an extra limb on the silhouette.
for(const design of ['G','K'])test(design+' leaves walking arms intact and stays within sleeve reach for every action',t=>{
 const {center,columns}=model01;
 const old=globalThis.Path2D;
 globalThis.Path2D=class{rect(){}};
 t.after(()=>{if(old)globalThis.Path2D=old;else delete globalThis.Path2D});
 for(let i=0;i<columns+extraCount;i++){
  const {x,y,d,angle}=hands('left',i,design);
  assert.deepEqual(hands('right',i,design),{x:2*center-x,y,d,angle:-angle});
  for(const [row,face] of ['down','left','right','up'].entries()){
   let painted=false,overlay=false;
   const noop=()=>{},mark=()=>{if(painted)overlay=true};
   const c={save:noop,restore:noop,translate:noop,rotate:noop,scale:noop,beginPath:noop,
    ellipse:noop,clip:noop,fillRect:noop,drawImage(){painted=true},stroke:mark,fill:mark};
   const body=strokeBody(i);
   paintPose(c,design==='K',{},row,body?8:i,{...hands(face,i,design),body});
   assert.ok(painted);
   if(i>=2&&i<=5)assert.equal(overlay,false,face+' '+i);
  }
 }
});
