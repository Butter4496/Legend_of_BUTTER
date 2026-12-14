import test from 'node:test';
import assert from 'node:assert/strict';
import {SCENES} from '../worldtree-journey-world.js';
import {streamDistance,streamWidth} from '../worldtree-journey-trails.js';
import {GROVES,rootedOnLand,drawGrove} from '../worldtree-groves.js';
import {MARSH_BANKS} from '../worldtree-mire-art.js';
import {SOUTH_FIELD} from '../worldtree-openfield-layout.js';

const tree=([kind])=>!['heath','limestone','basalt','basaltLow','witchspire','hedge','hedgeBloom'].includes(kind);
function checkSpacing(id,trees){
 for(const [i,[name,x,y,k=1]] of trees.entries()){
  for(const [,a,b,scale=1] of trees.slice(i+1)){
   assert.ok(Math.hypot(a-x,b-y)>=19*(scale+k),id+' '+name+' at '+[x,y]+' crowded by '+[a,b]);
  }
 }
}
test('planted groups stay on solid land off the mill channel, roads and masonry, and keep their depth order on re-entry',()=>{
 for(const [id,items] of Object.entries(GROVES)){
  const map=SCENES[id],ctx={fillRect(){}};
  const capture=()=>{
   const log=[];
   drawGrove(ctx,map,{},(_c,_art,...p)=>log.push(p));
   return log;
  };
  const log=capture();
  assert.deepEqual(log,capture());
  assert.equal(log.length,items.length,id);
  assert.ok(log.every((p,i)=>!i||log[i-1][2]<=p[2]));
  for(const p of items){
   assert.ok(rootedOnLand(map,p),id+' '+p);
   const [,x,y,k=1]=p;
   if(id==='millRace')assert.ok(streamDistance(id,x/32-.5,y/32-.5)*32>streamWidth[id]/2+19*k);
  }
  checkSpacing(id,items.filter(tree));
 }
});
test('roots may not spill off an otherwise valid centre tile',()=>{
 const map={id:'test',tiles:['###','##.','###'],exits:[]};
 assert.equal(rootedOnLand(map,['oak',48,48]),false);
 assert.equal(rootedOnLand(map,['youngOak',48,48]),true);
 assert.equal(rootedOnLand(map,['oak',40,48]),true);
 map.exits.push({x:1,y:1,face:'left',road:true});
 assert.equal(rootedOnLand(map,['oak',40,48]),false);
});
test('fruit trees correspond exactly to the orchard, including the smaller tree on its narrow east verge',()=>{
 const fruit=GROVES.southwall.filter(([n])=>n.startsWith('orchard'));
 assert.deepEqual(fruit.map(([,x,y])=>[Math.floor(x/32),Math.floor(y/32)]),SOUTH_FIELD.orchardTrees);
 for(const [id,items] of Object.entries(GROVES))if(id!=='southwall')assert.ok(!items.some(([n])=>n.startsWith('orchard')));
});
test('marsh groves share a bank without overlapping trunks or entering the playable shore',()=>{
 for(const [id,banks] of Object.entries(MARSH_BANKS)){
  const roots=banks.flatMap(([x,y,w,trees])=>trees.map(([kind,a,b,k])=>{
   assert.ok(Math.abs(a)+19*k<w&&Math.abs(b)<=8);
   const p=[kind,x+a,y+b,k];
   assert.ok(rootedOnLand(SCENES[id],p),id+' '+p);
   return p;
  }));
  checkSpacing(id,roots);
 }
});
