import test from 'node:test';
import assert from 'node:assert/strict';
import {bridgeFold} from '../worldtree-mine-art.js';
import {BRIDGE_TIME,lowerBridge,updateMine,safeBridge} from '../worldtree-mine.js';
import {localBearings,drumStamp} from '../worldtree-landmark-art.js';
import {SPAN} from '../worldtree-journey-world.js';
import {STONE_SECONDS,weightAt} from '../worldtree-weight-motion.js';
import {activationAge,slideContact,groundResponse,wirePoint,swordContact,sealResponse} from '../worldtree-device-art.js';
import {mint,honey} from '../worldtree-effect-ink.js';

test('the free lip never backtracks or separates from a board on the way to the real latch',()=>{
 const s={latches:new Set(),events:[],bridgeAt:null,revision:0,clock:0};
 lowerBridge(s,()=>{});
 let front=SPAN.right*32;
 const width=(SPAN.right-SPAN.left-1)*32;
 for(let n=0;n<=240;n++){
  const f=n/240;s.clock=f*BRIDGE_TIME;updateMine(s,()=>{});
  const before=structuredClone(s);
  let x=SPAN.right*32;
  for(let i=0;i<width/8;i++){
   const board=bridgeFold(f,i);if(!board.k)break;
   assert.equal(board.right,x);assert.ok(board.left<x&&board.left>=x-8);
   x=board.left;
  }
  assert.ok(x<=front&&front-x<.401);front=x;
  assert.equal(safeBridge(s,{x:SPAN.left+1,y:SPAN.lane}),n===240);
  assert.deepEqual(s,before);
 }
 assert.equal(front,(SPAN.left+1)*32);
 assert.deepEqual(s.events.map(e=>e.type),['unroll','latch']);
});
function paint(draw){
 const colors=[],stack=[];
 const c=new Proxy({globalAlpha:1,save(){stack.push(this.globalAlpha);},restore(){this.globalAlpha=stack.pop();},
  fill(){colors.push(this.fillStyle);},stroke(){colors.push(this.strokeStyle);}},
  {get(o,k){return o[k]??((...a)=>assert.ok(a.every(Number.isFinite)));}});
 draw(c);assert.equal(stack.length,0);assert.equal(c.globalAlpha,1);return colors;
}
test('only a seated rail shows a jade lock, after its own travel time, even with reduced motion',()=>{
 const e={at:{x:9,y:10},from:{x:9,y:11},t:0};
 for(const quiet of [false,true]){
  for(const seconds of [STONE_SECONDS,.29]){
   const colors=(age,seated=true)=>paint(c=>{
    const p=weightAt(e,age);
    slideContact(c,p.x*32,p.y*32,e,age,quiet,seated,seconds);
   });
   assert.equal(colors(-.1).length,0);assert.ok(colors(seconds/2).length);
   assert.ok(!colors(seconds-.001).includes(mint[1]));
   assert.ok(colors(seconds).includes(mint[1]));
   assert.ok(colors(seconds,false).includes(honey[1]));
   assert.equal(colors(seconds+.5).length,0);
  }
  const at=e.at;
  for(const type of ['land','clear','plate','latch','sluiceSeal','switch','dock','trace','shelfMoor']){
   const colors=t=>paint(c=>groundResponse(c,{type,at},t,quiet));
   assert.equal(colors(-.1).length+colors(.7).length,0);
   assert.ok(colors(.19).length);
  }
  // Weight rebounds, projectiles and pressure plates already have their own
  // contacts, so never add a second generic burst over those hits.
  for(const type of ['weightHit','push','slingImpact','release','relicSpark']){
   assert.deepEqual(paint(c=>groundResponse(c,{type,at},.1,quiet)),[]);
  }
 }
});

test('a powered wire starts at this fixture, follows its corners, and never loops on a saved seal',()=>{
 const a={x:2,y:2},b={x:3,y:3},path=[[40,40],[40,40],[60,40],[60,60]];
 const s={clock:4,events:[{type:'relicSpark',at:a,t:4}]};
 assert.deepEqual(wirePoint(path,activationAge(s,a)),path[0]);
 assert.equal(wirePoint(path,activationAge(s,b)),null);
 assert.deepEqual(wirePoint(path,.255),[60,40]);
 assert.deepEqual(wirePoint(path,.59),[60,60]);assert.equal(wirePoint(path,.63),null);
 for(const tool of ['bow','sword','shroud','crown','staff']){
  const colors=age=>paint(c=>sealResponse(c,tool,0,0,age,false));
  assert.ok(colors(.2).length);assert.equal(colors(.61).length,0);
 }
 s.events=[];
 assert.equal(wirePoint(path,activationAge(s,a)),null);
});
test('a swing only gets one device contact, from a matching impulse on its committed tile and tick',()=>{
 const at={x:16,y:10},from={...at},swing={type:'swing',at,face:'right',t:4};
 const slide={type:'forgeSlide',from,at:{x:18,y:10},t:4},block={type:'forgeClink',at,t:4};
 const ink=(...events)=>paint(c=>swordContact(c,[swing,...events],swing,.05,false));
 assert.equal(ink().length,0);assert.equal(ink({...slide,t:3.9}).length,0);
 assert.equal(ink({...block,at:slide.at}).length,0);
 assert.ok(ink(slide).length);assert.notDeepEqual(ink(slide),ink(block));
 assert.deepEqual(ink(slide),ink(slide,{type:'relicSpark',at,t:4}));
});

test('the entry line answers an actual pull once and the released spool stays still',()=>{
 const s={scene:'entry',clock:0,rig:{open:false,exposed:false},events:[],trails:{},latches:new Set(),owned:['staff']};
 const pulse=(time,quiet=false)=>{
  s.clock=time;
  const before=structuredClone(s),colors=paint(c=>localBearings(c,s,quiet));
  assert.deepEqual(s,before);
  return colors.includes(honey[1]);
 };
 for(const quiet of [false,true]){
  assert.equal(pulse(0,quiet),false);assert.equal(pulse(5.8,quiet),false);
  s.events=[{type:'rigTug',t:6}];
  assert.equal(pulse(5.9,quiet),false);assert.ok(pulse(6.24,quiet));assert.ok(pulse(6.52,quiet));
  const received=time=>{
   s.clock=time;
   return paint(c=>drumStamp(c,s,0,0,quiet)).includes(honey[2]);
  };
  assert.ok(!received(6.45)&&received(6.55)&&!received(6.85));
  assert.equal(pulse(6.65,quiet),false);assert.equal(pulse(11.6,quiet),false);
  s.rig.open=true;assert.equal(pulse(6.25,quiet),false);assert.ok(!received(6.55));
  s.rig.open=false;s.events=[];
 }
 s.rig.exposed=true;
 const offsets=[];
 const draw=(age,quiet=false)=>{
  s.clock=8+age;paint(c=>{c.translate=x=>offsets.push(x);drumStamp(c,s,0,0,quiet);});
 };
 draw(0); // restored with an open cover
 s.events=[{type:'trace',t:8}];draw(0);draw(.09);draw(.2);draw(0,true);
 assert.deepEqual(offsets.slice(0,2),[9,0]);
 assert.ok(offsets[2]>0&&offsets[2]<9);
 assert.deepEqual(offsets.slice(3),[9,9]);
});
