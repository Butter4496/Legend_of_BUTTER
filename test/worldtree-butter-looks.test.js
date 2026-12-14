import test from 'node:test';
import assert from 'node:assert/strict';
import {execFileSync} from 'node:child_process';
import {fileURLToPath} from 'node:url';
import {createArtLibrary} from '../worldtree-art-library.js';
import {hands,model01} from '../worldtree-butter-model.js';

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
 const path=fileURLToPath(new URL('../assets/worldtree-plush/look348/'+design+'.png',import.meta.url));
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
