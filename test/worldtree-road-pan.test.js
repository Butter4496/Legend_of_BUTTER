import assert from 'node:assert/strict';
import test from 'node:test';
import {DIRECTIONS} from '../worldtree-world.js';
import {roadPan,roadDuration} from '../worldtree-screen-travel.js';

test('the cropped pair covers both sides and the whole feather on every screen and heading',()=>{
 for(const [w,h,tile] of [[390,844,49],[1280,560,77],[844,390,42],[980,590,58],[2000,500,35]]){
  for(const face of ['up','down','left','right']){
   const [dx,dy]=DIRECTIONS[face],span=dx?w:h,sign=dx||dy;
   const axis=p=>dx?p.x:p.y;
   let previous=0;
   for(let i=0;i<=120;i++){
    const frame=roadPan(face,i/120,w,h,tile);
    const edge=sign>0?axis(frame):span-axis(frame);
    const old=sign*axis(frame.old),next=sign*axis(frame.next),eps=1e-7;
    assert.ok(old<=eps&&old+span+eps>=edge+frame.width);
    assert.ok(next<=edge+eps&&next+span+eps>=span);
    assert.ok(old<=previous+eps);previous=old;
    assert.ok(Math.abs(old)<=tile*9+eps);
    assert.ok(edge>=-eps&&edge+frame.width<=span+eps);
    if(!i)assert.ok(Math.abs(old)<eps&&Math.abs(edge-span)<eps);
    if(i===120)assert.ok(Math.abs(next)<eps&&Math.abs(edge)<eps);
   }
  }
 }
});
test('a road stays short on wide displays and does not stretch the short axis',()=>{
 assert.equal(roadDuration(844,42),.71);
 assert.equal(roadDuration(390,52),.5);
 assert.equal(roadDuration(195,60),.32);
});

import {roadAccent} from '../worldtree-crossroads.js';
test('wayside planting stays on dry shoulders, leaving the causeway and its gate alone',()=>{
 for(const [a,b,accent] of [
  ['witch','hub','ash'],['hub','southwall','orchard'],['foot','hub','pass'],
  ['millRace','works','mill'],['lake','falls','jetty'],['freightCut','southwall',null],
  ['hub','fenroad',null],['watchmere','dyeYard',null],['reedgate','watchmere',null],
  ['hedgepath','watchmere',null],['foot','highpass',null]
 ]){
  assert.equal(roadAccent(a,b),accent);assert.equal(roadAccent(b,a),accent);
 }
});
