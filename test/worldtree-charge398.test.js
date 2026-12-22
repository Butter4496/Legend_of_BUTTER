import test from 'node:test';
import assert from 'node:assert/strict';
import {chargeBud,shotFoot} from '../worldtree-danger-art.js';
import {groundPixel} from '../worldtree-patrol.js';
import {urosArrow} from '../worldtree-uros.js';
import {honey,mint} from '../worldtree-effect-ink.js';
import {recordingCanvas} from '../tools/worldtree-vigor-fixtures.mjs';

const pos={x:12,y:8};
function draw(id,attack,left,quiet,hero=null,tile=32){
 const {context,calls}=recordingCanvas(),b={id,attack,phase:attack,face:'up'};
 chargeBud(context,pos,left,quiet,id==='uros',b,hero,tile);
 assert.equal(context.globalAlpha,1);
 return calls;
}
test('the crown jewel stays distinct through the last cue, even with no motion or colour',()=>{
 const shape=calls=>calls.filter(([op])=>['lineTo','bezierCurveTo','moveTo'].includes(op));
 for(const quiet of [false,true])for(const [id,gold,other] of [['crown','gold','fan'],['uros','aim','rootWind']]){
  const held=draw(id,gold,.21,quiet),late=draw(id,gold,.20,quiet);
  assert.notDeepEqual(shape(held),shape(draw(id,other,.21,quiet)));
  assert.notDeepEqual(shape(late),shape(draw(id,other,.20,quiet)));
  assert.notDeepEqual(held,late);
  assert.deepEqual(draw(id,gold,-.001,quiet),[]);
 }
 const shot=urosArrow(pos,{x:16,y:8});
 for(const turned of [false,true]){
  const {context,calls}=recordingCanvas();
  shotFoot(context,{...shot,turned},.5);
  assert.deepEqual(calls.filter(([,op])=>op==='strokeStyle').map(v=>v[2]),turned?[mint[0],mint[2]]:[honey[0],honey[2]]);
 }
});
test('a charge stays clear of Butter while she crosses behind either shoulder',()=>{
 for(const [id,attack] of [['crown','gold'],['shroud','pounce'],['uros','aim']])for(const tile of [16,24,44]){
  const feet=groundPixel(pos);
  const centres=calls=>calls.filter(([op,x])=>op==='translate'&&x>100);
  const [[,x,y]]=centres(draw(id,attack,.1,true,null,tile));
  assert.equal(x,feet.x);
  for(let dx=-56;dx<=56;dx+=2){
   const p={x:pos.x+dx/32,y:pos.y+(y+26-feet.y)/32};
   const calls=draw(id,attack,.1,true,p,tile);
   const marks=centres(calls);
   assert.ok(marks.length>0);
   for(const [,cx] of marks)assert.ok(Math.abs(cx-groundPixel(p).x)>32);
   const alpha=calls.filter(([,op])=>op==='globalAlpha').reduce((sum,v)=>sum+v[2],0);
   assert.ok(Math.abs(alpha-1)<1e-8);
  }
 }
});

