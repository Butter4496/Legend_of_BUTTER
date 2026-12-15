import test from 'node:test';
import assert from 'node:assert/strict';
import {execFileSync} from 'node:child_process';
import {fileURLToPath} from 'node:url';
import {hands,model01,passStart,passCount,overhand,swingSteps} from '../worldtree-butter-model.js';
import {swingMotion} from '../worldtree-swing-motion.js';
import {drawEquipped} from '../worldtree-butter-equipment.js';
import {advancingCel} from '../worldtree-swing-steps.js';
import {STAFF} from '../worldtree-strikes.js';

const faces=['down','left','right','up'],weapons=['staff','sword'];
const {cell,height,foot}=model01;
const near=(a,b,tolerance=1e-6)=>assert.ok(Math.abs(a-b)<tolerance,a+' vs '+b);
const end=weapon=>weapon==='staff'?STAFF.recovery:STAFF.duration;
function sample(face,weapon,time,link=false,carry=weapon){
 const swing={face,weapon,start:2,continued:link,linkTargets:link?new Set(['foe']):null};
 return swingMotion(swing,2+time,carry);
}

test('G passing cels and the fitted rear row keep both palms, soles and clear margins',()=>{
 const file=new URL('../assets/worldtree-plush/swing369/G.png',import.meta.url);
 const pixels=execFileSync('convert',[fileURLToPath(file),'-alpha','extract','-depth','8','gray:-'],{maxBuffer:3e6});
 assert.equal(overhand.length,passCount);
 assert.equal(pixels.length,passCount*cell*height*5);
 for(let row=0;row<5;row++)for(let col=0;col<passCount;col++){
  const at=(x,y)=>pixels[(row*height+Math.round(y))*cell*passCount+col*cell+Math.round(x)];
  const [,bx,by,a]=overhand[col];
  const {x,y,angle,d}=row===4?{x:bx,y:by,angle:a,d:12}:hands(faces[row],passStart+col,'G');
  assert.ok(at(x,y)>220&&at(x-d*Math.sin(angle),y+d*Math.cos(angle))>220,'grip '+[row,col]);
  let bottom=0,gutter=cell;
  for(let j=0;j<height;j++)for(let i=0;i<cell;i++)if(at(i,j)>127){
   bottom=j;gutter=Math.min(gutter,i,cell-i-1);
  }
  assert.ok(gutter>6&&Math.abs(bottom-foot)<=2,'foot '+[row,col]);
 }
});

test('each visible handle passes through both baked fists during the full lift, cut and recovery',()=>{
 for(const face of faces.slice(0,3))for(const weapon of weapons)for(const link of [false,true]){
  for(let i=0;i<=end(weapon)*1000;i++){
   const m=sample(face,weapon,i/1000,link),h=hands(face,m.pose,'G');
   for(const d of [0,h.d]){
    const dx=h.x-d*Math.sin(h.angle)-m.gripX,dy=h.y+d*Math.cos(h.angle)-m.gripY;
    const miss=Math.abs(Math.cos(m.angle)*dx+Math.sin(m.angle)*dy);
    assert.ok(miss<4,[face,weapon,i,m.pose,miss].join(' '));
   }
  }
 }
});

test('contacts stay on the simulation beat across frame rates, including a recovery interrupted by a real link',()=>{
 for(const face of faces)for(const weapon of weapons){
  for(const link of [false,true]){
   const at=t=>sample(face,weapon,t,link);
   assert.notEqual(at(STAFF.wind-.0001).pose,7);
   assert.equal(at(STAFF.wind).pose,7);
   assert.equal(at(STAFF.wind+STAFF.contactHold).pose,8);
   for(const hz of [30,60,90,120]){
    const frames=Array.from({length:Math.floor(hz*end(weapon))+1},(_,n)=>at(n/hz));
    assert.equal(frames.findIndex(f=>f.pose===7),Math.ceil(hz*STAFF.wind));
    assert.ok(frames.some(f=>f.pose===8));
    for(let n=1;n<frames.length;n++){
     const m=frames[n];
     assert.ok(Math.abs(m.angle-frames[n-1].angle)<46/hz,face+' '+weapon+' '+hz);
     if(m.trail)assert.deepEqual(m.trail.at(-1),m.tip);
    }
   }
   const hit=at(STAFF.wind);
   assert.ok(hit.trail&&hit.opacity>.99);
   assert.ok(!at(.04).trail&&!at(.2).trail);
   if(face==='up')assert.ok(hit.tip.y<64&&Math.abs(hit.tip.x-84)<10);
   if(face==='down')assert.ok(hit.tip.y>228&&Math.abs(hit.tip.x-84)<20);
   if(face==='left')assert.ok(hit.tip.x<0);
   if(face==='right')assert.ok(hit.tip.x>cell);
  }
  const low=sample(face,weapon,STAFF.wind+STAFF.contactHold);
  const next=sample(face,weapon,0,true);
  assert.equal(next.pose,8);
  near(next.angle,low.angle);
  const queued=swingMotion({start:0,face,weapon,continued:true},.005);
  assert.notEqual(queued.pose,8);
  assert.deepEqual(queued,swingMotion({start:0,face,weapon},.005));
 }
});

test('weapon direction and size settle into the carried item, including Z staff with X sword at a boss',()=>{
 for(const face of faces)for(const weapon of weapons)for(const carry of weapons){
  const h=hands(face,0,'G');
  const angle=carry==='staff'?h.angle:face==='right'||face==='up'?1.54:-1.54;
  for(const t of [0,end(weapon)]){
   const m=sample(face,weapon,t,false,carry);
   near(m.angle,angle);near(m.scale,1);near(m.grip,37);
   near(m.gripX,h.x,4);near(m.gripY,h.y,5);
  }
  for(const t of [.01,.048,.083,.11,.12,.169,.21,.28,.306,.322,end(weapon)]){
   const a=sample('left',weapon,t,false,carry),b=sample('right',weapon,t,false,carry);
   near(a.tip.x+b.tip.x,cell);near(a.tip.y,b.tip.y);near(a.angle,-b.angle);
   a.trail?.forEach((p,i)=>{near(p.x+b.trail[i].x,cell);near(p.y,b.trail[i].y);});
  }
 }
});

test('the G renderer draws a whole shared cel with one weapon and the fitted overhead impact on row five',()=>{
 const art={butterLayout:{...model01,design:'G'},butter:{width:model01.columns*cell},
  stroke:{width:8*cell},passing:{width:passCount*cell},treasures:{}};
 for(const face of faces)for(const weapon of weapons)for(const time of [.034,.08,STAFF.wind,.16,.18,.22,.3]){
  const draws=[],noop=()=>{},c={save:noop,restore:noop,translate:noop,rotate:noop,scale:noop,globalAlpha:1,
   beginPath:noop,moveTo:noop,lineTo:noop,bezierCurveTo:noop,ellipse:noop,rect:noop,clip:noop,fill:noop,closePath:noop,
   drawImage:(...args)=>draws.push(args)};
  const m=sample(face,weapon,time);
  drawEquipped(c,art,40,100,face,time,{size:52,stroke:m,strokeAge:time,quiet:true},weapon,m.pose);
  assert.equal(draws.length,2);
  assert.equal(draws[face==='up'?0:1][0],art.treasures);
  const [sheet,x,y]=draws[face==='up'?1:0];
  if(face==='up'&&time===STAFF.wind){
   assert.equal(sheet,art.passing);assert.equal(x,overhand.findIndex(([p])=>p===7)*cell);assert.equal(y,4*height);
  }else if(face!=='up'&&time===STAFF.wind){
   assert.equal(sheet,art.butter);assert.equal(x,7*cell);
  }
 }
});

test('moving swings cross both footfalls in every direction and always keep a planted sole',()=>{
 const {width:w,height:h,x,y,poses,phases}=swingSteps;
 const file=new URL('../assets/worldtree-plush/swing369/G-steps.webp',import.meta.url);
 const alpha=execFileSync('convert',[fileURLToPath(file),'-alpha','extract','-depth','8','gray:-'],{maxBuffer:3e6});
 assert.equal(alpha.length,w*h*poses.length*phases*4);
 for(let row=0;row<4;row++)for(let col=0;col<poses.length;col++){
  const feet=[];
  for(let n=0;n<phases;n++){
   const line=(row*phases+n)*h;
   let left=0,right=0;
   for(let i=0;i<h;i++)for(let j=0;j<w;j++){
    if(alpha[((line+i)*poses.length+col)*w+j]<=127)continue;
    if(j+x<model01.center-2)left=i+y;
    if(j+x>model01.center+2)right=i+y;
   }
   assert.ok(Math.abs(Math.max(left,right)-foot)<=2,[row,col,n].join(' '));
   feet.push(left-right);
  }
  assert.ok(Math.abs(feet[0])<=2&&Math.abs(feet[4])<=2);
  if(row===0||row===3)assert.ok(feet[2]<-2&&feet[6]>2,'opposite heels '+[row,col,feet]);
  else assert.ok(feet[1]*feet[3]<0&&feet[5]*feet[7]<0,'passing strides '+[row,col,feet]);
 }
});

test('moving attack decodes just the on-screen cel, holds on pause and keeps the fitted overhead row',t=>{
 const draws=[],original=globalThis.document;
 t.after(()=>{if(original===undefined)delete globalThis.document;else globalThis.document=original});
 globalThis.document={createElement(){
  const s={};const c={canvas:s,clearRect(){},drawImage(...args){draws.push(args)}};
  s.getContext=()=>c;return s;
 }};
 const {width:w,height:h,x,y,poses,phases}=swingSteps;
 const art={passing:{},swingSteps:{}},frame={pose:overhand.findIndex(([p])=>p===7)};
 const at=phase=>advancingCel(art,'passing','up',7,frame,{sourceRow:4},phase);
 const surface=at(0);
 assert.deepEqual(draws[0],[art.passing,cell*frame.pose,height*4,cell,height,0,0,cell,height]);
 assert.deepEqual(draws[1],[art.swingSteps,poses.indexOf(7)*w,h*3*phases,w,h,x,y,w,h]);
 const key=frame.swingStep;
 assert.equal(at(0),surface);assert.equal(draws.length,2);
 const slots=new Set();
 for(let i=0;i<phases;i++){assert.equal(at(i*4/phases),surface);slots.add(frame.swingStep);}
 assert.equal(slots.size,phases);assert.equal(draws.length,2*phases);
 at(4);assert.equal(frame.swingStep,key);
 assert.equal(advancingCel(art,'passing','up',0,frame,{},0),null);
});
