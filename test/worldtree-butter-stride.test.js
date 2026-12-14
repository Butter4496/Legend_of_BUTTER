import test from 'node:test';
import assert from 'node:assert/strict';
import {game,tick,gait} from '../worldtree-journey.js';
import {butterWalk} from '../worldtree-walk-motion.js';
import {butterFrame,drawButter} from '../worldtree-sprites.js';
import {hands,model01} from '../worldtree-butter-model.js';
import {carryAngle} from '../worldtree-butter-equipment.js';
import {butterBlinks} from '../worldtree-butter-blink.js';

test('exact step boundaries never insert idle legs between successive contacts',()=>{
 for(const hz of [20,60,120]){
  const s=game({v:1,scene:'works',p:{x:12,y:8},face:'left',owned:['staff','bow','sword']});
  const poses=[];
  for(let i=0;i<hz*.30;i++){
   tick(s,1/hz,'left');
   const stride=gait(s),step=butterWalk(s,stride);
   const frame=butterFrame(0,0,s.clock,{sourceLayout:model01,moving:stride.moving&&!step?.settling,walkPhase:stride.phase});
   if(poses.at(-1)!==frame.pose)poses.push(frame.pose);
  }
  assert.deepEqual(poses,[2,3,4,5,2]);
  tick(s,.025);
  const stop=butterWalk(s,gait(s));
  assert.ok(stop.settling&&stop.weight>0&&stop.weight<1);
  tick(s,.05);assert.equal(butterWalk(s,gait(s)),null);
 }
});

test('the relaxed blade mirrors across sides and follows the wrist between body cels',()=>{
 for(const design of [undefined,'G','K']){
  const sample=(face,phase,weight=1)=>carryAngle(face,'sword',hands(face,2,design),phase,weight,1);
  const left=sample('left',0);
  assert.ok(left < -1.45 && left > -1.9);
  assert.notEqual(left,sample('left',.5));
  for(let p=0;p<=4;p+=.125){
   assert.equal(sample('left',p),-sample('right',p));
   assert.ok(Math.abs(sample('left',p)-sample('left',p+.125))<.04);
   assert.equal(sample('left',p,0),sample('left',0,0));
  }
 }
});

test('blink uses each planted step with and without the hood, leaving attack and rear views intact',t=>{
 const noop=()=>{};
 const ctx={save:noop,restore:noop,translate:noop,rotate:noop,drawImage:noop};
 const factory={createElement:()=>({getContext:()=>ctx})};
 const old=globalThis.document;
 globalThis.document=factory;
 t.after(()=>{if(old)globalThis.document=old;else delete globalThis.document});
 assert.equal(butterBlinks(1.4),false);
 assert.equal(butterBlinks(1.6),true);
 assert.equal(butterBlinks(1.8),false);
 for(const design of [undefined,'G','K'])for(const columns of [9,23]){
  const sourceLayout={...model01,design,columns},atlas={width:columns*168};
  const draw=(face,pose,clock)=>{
   let shown;
   const c={...ctx,drawImage:(sheet,x,y)=>{shown=[sheet,x,y]}};
   drawButter(c,atlas,0,200,face,clock,{sourceLayout},{left:0,top:0,width:168,height:256,pose});
   return shown;
  };
  for(const [row,face] of ['down','left','right','up'].entries())for(let i=2;i<9;i++){
   const open=draw(face,i,1.4),closed=draw(face,i,1.6);
   assert.deepEqual(open,[atlas,i*168,row*256]);
   if(i>=6||face==='up')assert.deepEqual(closed,open);
   else{
    assert.notEqual(closed[0],atlas);
    assert.deepEqual(closed.slice(1),[(i-2)*168,row*256]);
    assert.equal(closed[0],draw(face,i,1.6)[0]);
   }
  }
 }
});
