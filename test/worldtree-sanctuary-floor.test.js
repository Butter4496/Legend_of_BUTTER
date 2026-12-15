import test from 'node:test';
import assert from 'node:assert/strict';
import {SCENES} from '../worldtree-journey-world.js';
import {gridLoops} from '../worldtree-ground-contours.js';
import {pavingCourses} from '../worldtree-sanctuary-floor.js';
import {permanentFloor} from '../worldtree-secret-art.js';
import {secretSolid} from '../worldtree-secrets.js';

const maps=Object.values(SCENES).filter(map=>map.relicDungeon||map.secret);
const area=loop=>loop.reduce((sum,[x,y],i)=>{
 const [a,b]=loop[(i+1)%loop.length];return sum+x*b-a*y;
},0)/2;
const cells=rows=>rows.flatMap((row,y)=>[...row].flatMap((t,x)=>t==='.'?[[x,y]]:[]));

test('paving edges keep islands apart and cut holes out of the floor',()=>{
 assert.deepEqual(gridLoops(['.#','#.']).map(area),[1,1]);
 assert.deepEqual(gridLoops(['...','.#.','...']).map(area),[9,-1]);
 assert.deepEqual(gridLoops(['##','##']),[]);
 for(const map of maps){
  const {tiles}=permanentFloor(map),open=cells(tiles),loops=gridLoops(tiles);
  const sides=open.flatMap(([x,y])=>[[0,-1],[1,0],[0,1],[-1,0]]
   .filter(([a,b])=>tiles[y+b]?.[x+a]!=='.'));
  assert.equal(loops.reduce((s,loop)=>s+area(loop),0),open.length,map.id);
  assert.equal(loops.flat().length,sides.length,map.id);
  for(const loop of loops)for(const [i,[x,y]]of loop.entries()){
   const [a,b]=loop[(i+1)%loop.length];
   assert.equal(Math.abs(a-x)+Math.abs(b-y),1,map.id);
   // The exposed wall is on the left of each edge and one open cell
   // is on the right, even at an inside corner or a diagonal touch.
   const cx=x+a,cy=y+b,dx=a-x,dy=b-y;
   assert.equal(tiles[Math.floor((cy+dx)/2)]?.[Math.floor((cx-dy)/2)],'.',map.id);
   assert.notEqual(tiles[Math.floor((cy-dx)/2)]?.[Math.floor((cx+dy)/2)],'.',map.id);
  }
 }
});

test('slabs and staggered board courses cover each permanent cell exactly once',()=>{
 for(const map of maps){
  const id=map.secret||map.relicDungeon.id,before=structuredClone(map.tiles);
  const {tiles}=permanentFloor(map);
  for(const layer of id==='bow'?[0,1]:[0]){
   const pieces=pavingCourses(tiles,id,layer);
   const covered=pieces.flatMap(({x,y,w})=>Array.from({length:w},(_,i)=>[x+i,y]));
   assert.deepEqual(covered,cells(tiles),map.id);
   assert.deepEqual(pavingCourses(tiles,id,layer),pieces,map.id);
  }
  assert.deepEqual(map.tiles,before,map.id);
 }
});

test('missing boards and unlit stones expose exactly the blocked spans without editing saves or the map',()=>{
 for(const scene of ['secretBow','secretStaff']){
  const map=SCENES[scene],before=structuredClone(map.tiles),floor=permanentFloor(map);
  const s={scene,upgrades:new Set(),secrets:{lamps:0},lanternOn:false};
  for(const [x,y] of cells(map.tiles)){
   assert.equal(floor.tiles[y][x]!=='.',secretSolid(s,{x,y}),scene+' '+x+','+y);
  }
  s.upgrades.add(map.secret);
  if(scene==='secretBow'){
   for(const [x,y] of cells(map.tiles))assert.equal(secretSolid(s,{x,y}),false);
  }
  assert.deepEqual(map.tiles,before);
 }
});
