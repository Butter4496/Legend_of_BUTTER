import test from 'node:test';
import assert from 'node:assert/strict';
import {SCENES} from '../worldtree-journey-world.js';
import {GROVES} from '../worldtree-groves.js';
import {vergePlan} from '../worldtree-verges.js';
import {DIRECTIONS} from '../worldtree-world.js';
import {roadVergeAt} from '../worldtree-passages.js';
import {ELIAS_CELLS} from '../worldtree-elias-cells.js';
import {streamDistance,streamWidth} from '../worldtree-journey-trails.js';

const fields=[...Object.keys(GROVES),'works','switchyard','freightCut','palaceGarden'];
for(const id of fields)test(id+' has grounded borders, clear exits and usable road shoulders',()=>{
 const map=SCENES[id],stand=GROVES[id],before=JSON.stringify(map);
 const plan=vergePlan(map,stand);
 assert.ok(plan.length>0);
 assert.deepEqual(plan,vergePlan(map,stand));
 const occupied=new Set();
 for(const {kind,x,y,a,b,feet} of plan){
  occupied.add([x,y].join(','));
  assert.equal(map.tiles[y][x],'#');
  assert.ok(Object.values(DIRECTIONS).some(([u,v])=>map.tiles[y+v]?.[x+u]==='.'));
  if(map.openField)assert.equal(map.openField.terrain[y][x],'F');
  if(id==='millRace'||id==='freightCut')assert.ok(streamDistance(id,x,y)*32>=streamWidth[id]/2+20);
  if(kind==='rail')assert.equal(map.tiles[y+b][x+a],'.');
  else{
   const [,,w,h,px,py]=ELIAS_CELLS[kind];
   assert.ok(px*2<=16&&(w-px)*2<=16);
   assert.ok(feet+(h-py)*2<=32*(y+1));
  }
 }
 for(const [y,row]of map.tiles.entries())for(let x=0;x<row.length;x++){
  const door=map.exits.find(e=>e.x===x&&e.y===y)??roadVergeAt(map,{x,y});
  if(!door)continue;
  const [dx,dy]=DIRECTIONS[door.face];
  for(let u=x+dx,v=y+dy;map.tiles[v]?.[u];u+=dx,v+=dy){
   assert.ok(!occupied.has([u,v].join(',')),door.to+' is obstructed at '+[u,v]);
   if(!door.road)break;
  }
 }
 assert.equal(JSON.stringify(map),before);
});
