import test from 'node:test';
import assert from 'node:assert/strict';
import {bridgeFold} from '../worldtree-mine-art.js';
import {BRIDGE_TIME,lowerBridge,updateMine,safeBridge} from '../worldtree-mine.js';
import {SPAN} from '../worldtree-journey-world.js';
import {STONE_SECONDS,weightAt} from '../worldtree-weight-motion.js';
import {slideContact,groundResponse} from '../worldtree-device-art.js';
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
