import test from 'node:test';
import assert from 'node:assert/strict';
import {execFileSync} from 'node:child_process';
import {fileURLToPath} from 'node:url';
import {SWING_MASK} from '../worldtree-swing-mask241.js';

import {commonSwingCell} from '../worldtree-swing-weapon.js';
import {NATIVE_BUTTER as layout} from '../worldtree-actor-density.js';

const source=fileURLToPath(new URL('../'+SWING_MASK.source,import.meta.url));
const rgba=execFileSync('convert',[source,'-depth','8','rgba:-'],{maxBuffer:8*1024*1024});

test('the visible mallet fragments beside the sword are removed from the actual existing source pixels',()=>{
 // Independently inspected mallet pixels, not empty space or inferred poses.
 for(const[face,pose,x,y]of [['left',7,30,195],['right',7,125,195],['right',8,98,205],['up',7,88,200],['up',8,99,206]]){
  const row=['down','left','right','up'].indexOf(face),offset=((row*256+y)*1512+pose*168+x)*4;
  assert.ok(rgba[offset+3]>160,`${face}:${pose} sample is visible in the unchanged original`);
  assert.ok(SWING_MASK.cells[face+':'+pose].runs.some(([yy,start,width])=>yy===y&&x>=start&&x<start+width),`${face}:${pose} must not leave its baked Staff beside the Sword`);
 }
});

test('live sword contours keep the inner silhouette and remove detached staff pieces in every pose',()=>{
 // Each lift/contact/recovery has a previously lost interior point followed
 // by a point on the projecting staff that must still be transparent.
 const probes={
  down:[[71,131,53,84],[76,187,65,207],[77,181,65,207]],
  left:[[46,124,62,78],[67,175,30,195],[64,176,76,202]],
  right:[[114,125,82,74],[109,173,125,195],[121,170,98,205]],
  up:[[75,106,53,80],[97,190,88,200],[110,173,99,206]]
 };
 for(const [face,poses] of Object.entries(probes))for(const [stage,[x,y,tx,ty]] of poses.entries()){
  const {sx,sy,width,height,cut}=commonSwingCell(face,stage,layout);
  const label=face+':'+stage,mask=new Uint8Array(width*height);
  for(const [u,v,w,h] of cut){
   assert.ok(u>=0&&v>=0&&w>0&&h>0&&u+w<=width&&v+h<=height,label);
   for(let row=v;row<v+h;row++)for(let col=u;col<u+w;col++){
    assert.equal(mask[row*width+col],0,'even-odd clips must not overlap');
    mask[row*width+col]=1;
   }
  }
  const alpha=(u,v)=>rgba[((sy+v)*layout.columns*width+sx+u)*4+3];
  assert.ok(alpha(x,y)>200&&alpha(tx,ty)>160,label+' samples must be on the source art');
  assert.equal(mask[y*width+x],0,label+' lost a body pixel');
  assert.equal(mask[ty*width+tx],1,label+' left part of the staff');
  // A clipped mallet head can leave a small floating shard near a boot.
  const pixels=new Set();
  for(let i=0;i<mask.length;i++)if(!mask[i]&&alpha(i%width,Math.floor(i/width))>35)pixels.add(i);
  const queue=[pixels.values().next().value];pixels.delete(queue[0]);
  for(const i of queue)for(const dy of [-width,0,width])for(const dx of [-1,0,1]){
   const neighbour=i+dy+dx;
   if(pixels.delete(neighbour))queue.push(neighbour);
  }
  assert.equal(pixels.size,0,label+' has detached fragments');
 }
});
