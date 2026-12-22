import {test} from 'node:test';
import assert from 'node:assert/strict';
import {startStick,steerStick} from '../worldtree-touch.js';

const pad={left:16,top:232,width:144,height:144};
function press(x=0,y=0){
 const stick=startStick(pad,x+88,y+304);
 return (u,v)=>steerStick(stick,u+88,v+304);
}

test('a short thumb movement starts once and can settle without repeated taps',()=>{
 const move=press();
 const steps=[0,3,7,10,14,12,15,11,8,6,8,6,0];
 assert.deepEqual(steps.map(x=>move(x,0).face),
  [null,null,null,'right','right','right','right','right','right',null,null,null,null]);
});

test('the knob settles under the thumb, while a tap on an arrow starts immediately',()=>{
 for(const [x,y,face] of [[0,1,'down'],[1,0,'right'],[0,-1,'up'],[-1,0,'left']]){
  const move=press(16*y,-16*x);
  assert.equal(move(16*y,-16*x).face,null);
  assert.equal(move(16*y+x*11,-16*x+y*11).face,face);
  assert.equal(move(16*y+x*58,-16*x+y*58).face,face);
  assert.equal(move(16*y,-16*x).face,null);
  assert.equal(move(0,0).face,null);
  assert.equal(press(48*x,48*y)(48*x,48*y).face,face);
 }
});

test('an extended stick turns with the same travel on either side of the pad',()=>{
 for(const reach of [48,75,110,180])for(const sign of [-1,1])for(const bend of [-1,1]){
  const move=press(),x=sign*reach;
  move(0,0);move(x,0);
  assert.equal(move(x,15*bend).face,sign===1?'right':'left');
  assert.equal(move(x,33*bend).face,bend===1?'down':'up');
  assert.equal(move(x,54*bend).face,bend===1?'down':'up');
  assert.equal(move(0,0).face,null);
 }
});

test('a short corner survives batched samples in either hand, easing back never adds a turn',()=>{
 for(const size of [96,144,192])for(const sizeFactor of [.34,.5,1.1])for(const samples of [1,2,4,8]){
  for(const vertical of [false,true])for(const across of [-1,1])for(const along of [-1,1])for(const offset of [-.1,0,.1]){
   const xy=(a,b)=>vertical?[size*(b+offset)*across,size*a*along]:[size*a*along,size*(b+offset)*across];
   const horizontal=sign=>sign<0?'left':'right',upright=sign=>sign<0?'up':'down';
   const first=(vertical?upright:horizontal)(along),second=(vertical?horizontal:upright)(across);
   const s=startStick({left:-size/2,top:-size/2,width:size,height:size},...xy(0,0));
   const move=(x,y)=>steerStick(s,...xy(x,y)).face;
   assert.equal(move(0,0),null);
   assert.equal(move(sizeFactor,0),first);
   // 28 CSS pixels on the phone pad. Both axes remain displaced.
   const bend=28/144;
   for(let i=1;i<=samples;i++)move(sizeFactor,bend*i/samples);
   assert.equal(s.face,second);
   for(let i=5;i>=0;i--){
    const face=move(sizeFactor*i/6,bend*i/6);
    assert.ok(face===second||!face);
   }
   assert.equal(s.face,null);
   assert.equal(move(-.23,0),(vertical?upright:horizontal)(-along));
  }
 }
});

test('a straight outward drag and return cannot produce an extra side or reverse step',()=>{
 for(let angle=0;angle<360;angle++){
  const move=press(),x=Math.cos(Math.PI*angle/180),y=Math.sin(Math.PI*angle/180);
  const original=move(x*12,y*12).face;
  for(const n of [22,38,72,108,125,108,90,72,37,16,10]){
   const point=move(n*x,n*y);
   assert.equal(point.face,original,'heading '+angle);
   assert.ok(Math.hypot(point.x,point.y)<=25);
  }
  assert.equal(move(-2*x,-2*y).face,null);
 }
});

test('easing an off-centre thumb back to rest never crosses into reverse',()=>{
 for(const offset of [5,12,16,18,20])for(const sign of [-1,1])for(const vertical of [true,false]){
  const axis=n=>vertical?[0,n*sign]:[n*sign,0];
  const move=press(...axis(offset));
  const face=move(...axis(offset+15)).face;
  move(...axis(78));
  let stopped=false;
  for(let i=60;i>=0;i--){
   const next=move(...axis(i)).face;
   if(next===null)stopped=true;
   else assert.ok(!stopped&&next===face,'unexpected '+next+' at '+i+' with pickup '+offset);
  }
  assert.ok(stopped);
  assert.equal(move(...axis(-12)).face,vertical?(sign===1?'up':'down'):(sign===1?'left':'right'));
 }
});

test('a diagonal path back to the centre or pickup keeps the last heading until rest',()=>{
 for(const offset of [9,15,18,20])for(let angle=0;angle<360;angle+=15){
  const x=offset*Math.cos(Math.PI*angle/180),y=offset*Math.sin(Math.PI*angle/180);
  for(const length of [54,78,105,165,260])for(const pickup of [false,true]){
   const move=press(x,y);
   move(x,y);move(x+15,y);move(x+length,y);
   const a=pickup?x:0,b=pickup?y:0;
   let stopped=false;
   for(let step=29;step>=0;step--){
    const face=move(Math.round(a+(x+length-a)*step/30),Math.round(b+(y-b)*step/30)).face;
    if(face===null)stopped=true;
    else assert.ok(!stopped&&face==='right',[angle,offset,length,step,face].join(' '));
   }
   assert.ok(stopped);
  }
 }
});

test('an off-centre grip can still turn promptly, then restart from a pause at the centre',()=>{
 const stick=startStick(pad,88,323);
 const move=(x,y,t)=>steerStick(stick,88+x,304+y,t).face;
 assert.equal(move(0,19,0),null);
 assert.equal(move(75,19,40),'right');
 assert.equal(move(75,-14,90),'up');
 assert.equal(move(0,0,135),null);
 assert.equal(move(0,10,250),'down');
});
