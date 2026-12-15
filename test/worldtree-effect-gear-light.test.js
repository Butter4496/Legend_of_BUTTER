import test from 'node:test';
import assert from 'node:assert/strict';
import {staffCue,staffPoint,staffLight,petalPair,veilFold,exposedEye} from '../worldtree-gear-light.js';
import {hands,model01} from '../worldtree-butter-model.js';

test('a lit staff reaches only the touched flower or lamp, including a different tool’s west wing',()=>{
 const target={x:10,y:10},room={device:{target,tool:'staff'}};
 const s={clock:5,events:[{t:5,type:'relicSpark',at:target}]};
 assert.deepEqual(staffCue(s,room),{age:0,on:true,target:[336,332]});
 assert.equal(staffCue(s,{device:{target,tool:'bow'}}),undefined);
 s.events[0].at={...target,kind:'relicKeyChest'};assert.equal(staffCue(s,room),undefined);
 s.events=[{type:'fireflower',t:5,at:target},{type:'lantern',on:true,t:5}];
 assert.deepEqual(staffCue(s).target,[336,330]);
 s.clock=5.64;assert.equal(staffCue(s),undefined);
 s.events.push({type:'lantern',on:false,t:s.clock});
 assert.deepEqual(staffCue(s),{on:false,age:0});
});
test('G staff pin rotates around the original grip, the signal clears the face, and quiet cloth keeps its on/off response',()=>{
 const layout={...model01,design:'G'},frame={left:250,top:100,width:layout.cell*.42,height:layout.height*.42};
 for(const face of ['left','down','up','right'])for(const pose of [0,2,3,4,5,6,7,8]){
  const hand=hands(face,pose,'G'),[x,y]=staffPoint(frame,layout,hand,hand.angle);
  const len=Math.hypot(x-frame.left-hand.x*.42,y-frame.top-hand.y*.42);
  assert.ok(Math.abs(len-(hand.d?33:27)*1.94*.42)<1e-8);
 }
 for(const quiet of [false,true]){
  const ops=[],stack=[];
  const c=new Proxy({globalAlpha:1,save(){stack.push(this.globalAlpha);},restore(){this.globalAlpha=stack.pop();}},
   {get:(o,k)=>o[k]??((...a)=>{assert.ok(a.every(n=>Number.isFinite(n)||n==='evenodd'));ops.push([k,...a]);})});
  const paint=age=>{
   const start=ops.length;
   staffLight(c,[180,200],{age,on:true,target:[211,203]},180,206,quiet);
   petalPair(c,211,203,age,quiet);veilFold(c,180,206,age,quiet,false);
   veilFold(c,180,206,age,quiet,true);exposedEye(c,180,205,age,quiet);
   assert.equal(stack.length,0);assert.equal(c.globalAlpha,1);
   return ops.slice(start);
  };
  assert.equal(paint(-.01).length+paint(.7).length,0);
  assert.ok(paint(.1).some(([op,rule])=>op==='clip'&&rule==='evenodd'));
 }
});
