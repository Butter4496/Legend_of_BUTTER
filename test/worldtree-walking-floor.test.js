import test from 'node:test';
import assert from 'node:assert/strict';
import {walkingView,walkFloor} from '../worldtree-floor-strip.js';
import {WORLD_CACHE_BUDGET} from '../worldtree-render-density.js';

test('a moving floor never needs a second view or shrinks the world pixels',()=>{
 for(const [w,h] of [[1290,2796],[2796,1290],[1920,1080],[3024,1964],[3344,1881]]){
  const available=WORLD_CACHE_BUDGET-1600*1088*4;
  const view=walkingView(5.25,w,h,available);
  assert.ok(view.h>=h&&view.w>0&&view.w*view.h*4<=available);
  if(w*h*4<=available){
   assert.equal(view.w-w,view.h-h);
   assert.ok(view.pad>0&&view.pad<=168);
  }else{
   assert.equal(view.pad,0);
   assert.equal(view.h,h);
   assert.ok((view.w+1)*h*4>available);
  }
 }
 assert.equal(walkingView(2,200,0,100).w,0);
});

// The pixel at world coordinate (x,y) is unique. Simulate rectangular
// clips, then compare every displayed pixel with a direct render, even
// when two edges wrap at once or part of the screen does not fit.
function checkWalk(view){
 const {width,height,w,h,pad}=view;
 const surface=new Int32Array(w*h),frame=new Int32Array(width*height);
 const at=(x,y)=>1048576+4096*y+x;
 let clips=null,draws=0,writes=0;
 const buffer={
  canvas:surface,
  save(){clips=[];},beginPath(){},clip(){},setTransform(){},
  rect(x,y,width,height){clips.push([x,y,width,height]);},restore(){clips=null;}
 };
 const paint=(tx,ty)=>{
  for(const [x,y,a,b] of clips??[[0,0,w,h]]){
   assert.ok(x>=0&&y>=0&&x+a<=w&&y+b<=h&&a>0&&b>0);
   for(let j=y;j<y+b;j++)for(let i=x;i<x+a;i++)surface[j*w+i]=at(i-tx,j-ty);
   writes+=a*b;
  }
 };
 const field={drawImage(src,x,y,a,b,u,v,p,q){
  ++draws;
  assert.equal(src,surface);assert.equal(a,p);assert.equal(b,q);
  assert.ok(x>=0&&y>=0&&x+a<=w&&y+b<=h&&a>0&&b>0);
  assert.ok(u>=0&&v>=0&&u+a<=Math.min(width,w)&&v+b<=height);
  for(let j=0;j<b;j++)frame.set(src.subarray((y+j)*w+x,(y+j)*w+x+a),(v+j)*width+u);
 }};
 let index=0;
 const step=(tx,ty,reset=false)=>{
  frame.fill(-1);draws=0;writes=0;
  const first=!index++||reset;
  walkFloor(view,field,buffer,tx,ty,paint,first);
  assert.equal(clips,null);
  assert.ok(draws>=1&&draws<=4);
  if(first)assert.equal(writes,w*h);
  for(let j=0;j<height;j++)for(let i=0;i<width;i++){
   const expected=i<w?at(i-tx,j-ty):-1;
   if(frame[j*width+i]!==expected)assert.fail('incorrect pixel at '+[i,j]+' during step '+index);
  }
  return writes;
 };
 step(0,0);
 assert.equal(step(0,0),0);
 if(pad>=2)assert.equal(step(1,-1),0);
 else assert.equal(step(1,0),(1+pad)*h);
 for(let n=0;n<75;n++)step(-n,1-Math.floor(n/2));
 for(let n=75;n>=0;n--)step(-n,2+Math.floor(n/3));
 step(17,9,true);
 step(-100,120);step(-100,120);step(143,-202);
 step(142,-203);step(142,-202);step(145,-202);
}

test('stops, diagonals, reversals, large jumps and surface restores keep all edges aligned',()=>{
 for(const pixels of [330,527,600,1024]){
  checkWalk(walkingView(.25,31,17,4*pixels));
  checkWalk(walkingView(.25,17,31,4*pixels));
 }
});
