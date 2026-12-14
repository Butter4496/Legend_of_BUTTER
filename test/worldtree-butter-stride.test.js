import test from 'node:test';
import assert from 'node:assert/strict';
import {game,tick,gait} from '../worldtree-journey.js';
import {butterWalk} from '../worldtree-walk-motion.js';
import {butterFrame,drawButter} from '../worldtree-sprites.js';
import {hands,model01} from '../worldtree-butter-model.js';
import {drawEquipped,visibleMelee} from '../worldtree-butter-equipment.js';
import {STAFF} from '../worldtree-strikes.js';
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

test('sword is visible only in two-hand strikes and clears before input recovery ends',()=>{
 const melee={weapon:'sword',start:0};
 assert.equal(visibleMelee({melee,clock:STAFF.duration-.01}),melee);
 assert.equal(visibleMelee({melee,clock:STAFF.duration}),null);
 assert.equal(visibleMelee({melee,clock:STAFF.recovery-.01}),null);
 for(const design of [undefined,'G','K'])for(const face of ['down','left','right','up']){
  const art={butterLayout:{...model01,design},butter:{naturalWidth:model01.columns*168},treasures:{}};
  for(const pose of [undefined,...Array(model01.columns).keys()]){
   const noop=()=>{},holes=[],blades=[];
   const c={save:noop,restore:noop,beginPath:noop,moveTo:noop,rect:noop,clip:noop,
    rotate:noop,translate:noop,scale:noop,ellipse:(x,y)=>holes.push([x,y]),
    drawImage:(sheet,...args)=>{if(sheet===art.treasures)blades.push(args)}};
   drawEquipped(c,art,0,0,face,.3,{size:52,moving:true},'sword',pose);
   if(!model01.staffFrames.includes(pose)){
    assert.equal(blades.length,0);
    continue;
   }
   assert.equal(blades.length,1);
   assert.deepEqual(blades[0].slice(0,4),[133,3,51,57]);
   const {d}=hands(face,pose,design);
   assert.ok(d>=12);
   assert.deepEqual(holes,face==='up'?[]:[[0,0],[0,d]]);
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

test('extra walking samples never replace the attack, idle or four-pose fallback',()=>{
 const sourceLayout={...model01,design:'G'},stepSheet={width:3024};
 const options={sourceLayout,moving:true,walkPhase:.5,stepSheet};
 const at=overrides=>butterFrame(10,20,.1,{...options,...overrides});
 assert.equal(at().sample.index,1);
 assert.equal(at({settle:.7}).sample.index,16);
 assert.equal(at({moving:false}).sample,undefined);
 assert.equal(at({attack:.2}).sample,undefined);
 assert.equal(at({stepSheet:null}).sample,undefined);
 assert.equal(at({stepSheet:null}).pose,2);
 assert.equal(at({sourceLayout:model01}).sample,undefined);
});
