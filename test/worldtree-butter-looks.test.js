import test from 'node:test';
import assert from 'node:assert/strict';
import {execFileSync} from 'node:child_process';
import {fileURLToPath} from 'node:url';
import {poses} from '../tools/butter-pose-page.mjs';
import {paintPose} from '../tools/look348/poses.mjs';
import {createArtLibrary} from '../worldtree-art-library.js';
import {hands,model01,strokeBody,extraCount,stepFrames,stepSample,walkingPosture,walkingArms} from '../worldtree-butter-model.js';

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
 const path=fileURLToPath(new URL('../assets/worldtree-plush/swish357/'+design+'.png',import.meta.url));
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

// Use the same complete pose descriptions as the offline packer. Each
// walking view must contain exactly two sleeve drawings, including the
// far one which disappears under the hair on the return swing.
for(const design of ['G','K'])test(design+' paints two short sleeves and stays within reach for every action',t=>{
 const {center,columns}=model01;
 const old=globalThis.Path2D;
 globalThis.Path2D=class{rect(){}};
 t.after(()=>{if(old)globalThis.Path2D=old;else delete globalThis.Path2D});
 for(const [row,face] of ['down','left','right','up'].entries()){
  const sheet=poses(face,design);
  for(let i=0;i<columns+extraCount;i++){
   const {x,y,d,angle}=hands('left',i,design);
   assert.deepEqual(hands('right',i,design),{x:2*center-x,y,d,angle:-angle});
   let painted=0,sleeves=0;
   const noop=()=>{};
   const c={save:noop,restore:noop,translate:noop,rotate:noop,scale:noop,beginPath:noop,
    ellipse:noop,clip:noop,fillRect:noop,drawImage(){painted++},stroke:noop,
    fill(){if(['#fceae1','#fff9f3'].includes(this.fillStyle))sleeves++}};
   const frame=sheet[i]??{...hands(face,i,design),body:strokeBody(i)};
   paintPose(c,design==='K',{},row,frame.body?8:i,frame);
   assert.equal(painted,1);
   if(i>=2&&i<=5)assert.equal(sleeves,2,face+' '+i);
  }
 }
});

for(const design of ['G','K'])test(design+' alternates shoulders and wrists against the planted foot without stretching',()=>{
 const steps=[2,3,4,5];
 for(const side of [true,false]){
  const load=steps.map(i=>walkingPosture(side,i,design));
  assert.ok(load[0].y>load[1].y&&load[2].y>load[3].y);
  assert.equal(new Set(load.map(p=>p.tilt)).size,4);
  const arms=steps.map(i=>walkingArms(side,false,i,design));
  for(const [j,pair] of arms.entries()){
   const {x,y}=hands(side?'left':'down',steps[j],design);
   assert.deepEqual([x,y],[pair[0].x,pair[0].y]);
   for(const a of pair){
    const span=Math.hypot(a.sx-a.x,a.sy-a.y);
    assert.ok(side?Math.abs(span-17)<1:span<=20);
   }
  }
  if(side){
   assert.ok(arms[0][1].x-arms[2][1].x>20);
   assert.ok(arms[2][0].x-arms[0][0].x>12);
  }else{
   assert.ok(arms[0][0].x-arms[2][0].x>7);
   assert.ok(arms[0][1].x-arms[2][1].x>7);
  }
 }
});

test('the fine stride retains all four contacts, loops evenly and gathers the correct foot',()=>{
 const cycle=Array.from({length:16},(_,n)=>stepSample(n/4));
 assert.deepEqual(cycle.map(s=>s.n),Array.from({length:16},(_,n)=>n));
 assert.deepEqual(cycle.filter(s=>s.index<0).map(s=>s.pose),[2,3,4,5]);
 assert.equal(stepSample(4),cycle[0]);
 const sequence=hz=>Array.from({length:Math.round(.3*hz)},(_,i)=>stepSample(4*i/(.3*hz)).n);
 for(const hz of [30,60,120]){
  const frames=sequence(hz);
  if(hz>=60)assert.equal(new Set(frames).size,16);
  for(let i=1;i<frames.length;i++)assert.ok(frames[i]-frames[i-1]<=2);
 }
 for(const phase of [0,2,4]){
  const stops=[.1,.5,.9].map(t=>stepSample(phase,t));
  assert.deepEqual(stops.map(s=>s.n),Array(3).fill(phase%4*4));
  assert.ok(stops[0].weight>stops[1].weight&&stops[1].weight>stops[2].weight);
 }
});

for(const design of ['G','K'])test(design+' intermediate steps and stops stay on the floor and meet the mirrored hand',()=>{
 const {cell,height,foot}=model01;
 const file=fileURLToPath(new URL('../assets/worldtree-plush/swish357/steps/'+design+'.png',import.meta.url));
 const alpha=execFileSync('convert',[file,'-alpha','extract','-depth','8','gray:-'],{maxBuffer:4*1024*1024});
 const width=cell*stepFrames.length;
 assert.equal(alpha.length,width*height*4);
 for(const [row,face] of ['down','left','right','up'].entries()){
  for(const sample of stepFrames){
   const {index,pose}=sample;
   assert.equal(stepFrames[index],sample);
   const at=(x,y)=>alpha[(row*height+y)*width+index*cell+x];
   const hand=hands(face,pose,design,sample);
   assert.ok(at(hand.x,hand.y)>220,face+' wrist '+index);
   if(face==='right')assert.equal(hand.x,cell-hands('left',pose,design,sample).x);
   let bottom=0;
   for(let y=foot-3;y<height;y++)for(let x=0;x<cell;x++)if(at(x,y)>127)bottom=y;
   assert.ok(Math.abs(bottom-foot)<=2,face+' sole '+index+' at '+bottom);
  }
 }
});

test('the happy skip has two cushioned rises, short outstretched arms and a gentle stop',()=>{
 for(const design of ['G','K']){
  const stride=Array.from({length:16},(_,n)=>stepSample(n/4));
  const height=stride.map(s=>walkingPosture(false,s.pose,design,s).y);
  assert.deepEqual(height.slice(0,8),height.slice(8));
  assert.ok(Math.max(...height)-Math.min(...height)>=8);
  for(const [n,s] of stride.entries()){
   assert.ok(Math.abs(height[n]-height[(n+1)%16])<4);
   const arms=walkingArms(false,false,s.pose,design,s);
   assert.ok(arms[1].x-arms[0].x>=54);
   for(const side of [true,false])for(const a of walkingArms(side,false,s.pose,design,s)){
    assert.ok(Math.hypot(a.x-a.sx,a.y-a.sy)<=20);
   }
  }
  for(const phase of [0,2]){
   const widths=[.1,.5,.9].map(t=>{
    const s=stepSample(phase,t),pair=walkingArms(false,false,s.pose,design,s);
    return pair[1].x-pair[0].x;
   });
   assert.ok(widths[0]>widths[1]&&widths[1]>widths[2]);
  }
 }
});

test('wrists follow the shoulder roll and travel through a continuous arc across the loop',()=>{
 const stride=Array.from({length:16},(_,n)=>stepSample(n/4));
 for(const design of ['G','K'])for(const side of [false,true]){
  const pairs=stride.map(s=>walkingArms(side,false,s.pose,design,s));
  for(const index of [0,1]){
   const offsets=[];
   for(const [n,pair] of pairs.entries()){
    const a=pair[index],next=pairs[(n+1)%pairs.length][index];
    offsets.push(a.y-a.sy);
    assert.ok(Math.hypot(next.x-a.x,next.y-a.y)<12);
   }
   // Even in the front view the wrists dip and rise relative to the dress.
   assert.ok(Math.max(...offsets)-Math.min(...offsets)>10);
  }
 }
});

// Sample in the costume's coordinates so that bob, roll and facing cannot
// hide a missing strip between the moving tail and the hem.
for(const design of ['G','K'])test(design+' keeps an opaque tail root in all side steps, starts and stops',()=>{
 const {cell,height,columns}=model01;
 for(const extra of [false,true]){
  const samples=extra?stepFrames:[0,1,2,3].map(n=>stepSample(n));
  const path=fileURLToPath(new URL('../assets/worldtree-plush/swish357/'+(extra?'steps/':'')+design+'.png',import.meta.url));
  const alpha=execFileSync('convert',[path,'-alpha','extract','-depth','8','gray:-'],{maxBuffer:4*1024*1024});
  const width=cell*(extra?stepFrames.length:columns);
  for(const sample of samples){
   const column=extra?sample.index:sample.pose;
   const {x,y,tilt}=walkingPosture(true,sample.pose,design,sample);
   for(const row of [1,2]){
    for(let u=88;u<=105;u++)for(let v=0;v<=6;v++){
     const dx=u-84,dy=(design==='G'?22:27)+v;
     const px=Math.round(84+x+dx*Math.cos(tilt)-dy*Math.sin(tilt)-.5);
     const py=Math.round(150+y+dx*Math.sin(tilt)+dy*Math.cos(tilt)-.5);
     const i=(row*height+py)*width+column*cell+(row===1?px:cell-1-px);
     assert.ok(alpha[i]>=230,'tail seam at '+[row,column,px,py,alpha[i]]);
    }
   }
  }
 }
});
