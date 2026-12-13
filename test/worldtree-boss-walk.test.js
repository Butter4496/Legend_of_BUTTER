import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {bossWalkState,BOSS_WALK_SHEETS} from '../worldtree-boss-walk.js';
import {sceneSheets} from '../worldtree-art-library.js';
import {game,progress} from '../worldtree-journey.js';
const ids=['staff','bow','sword','rope','shroud','crown'];
const hash=b=>createHash('sha256').update(b).digest('hex');
const motion=(x,start)=>({from:{x,y:7},to:{x:x+1,y:7},start,duration:.4});

test('all seven movement atlases decode to the agreed padded cell grid and preserve distinct source files',()=>{
 const root=new URL('../assets/worldtree-plush/boss-walk306/',import.meta.url);
 const meta=JSON.parse(readFileSync(new URL('atlas.json',root)));
 assert.equal(meta.cell,160);assert.equal(meta.unit,128);assert.deepEqual(meta.foot,[80,134]);
 assert.equal(Object.keys(meta.characters).length,7);
 for(const [name,item] of Object.entries(meta.characters)){
  const png=readFileSync(new URL(name+'.png',root)),webp=readFileSync(new URL(name+'.webp',root));
  assert.equal(png.readUInt32BE(16),640);assert.equal(png.readUInt32BE(20),640);
  assert.equal(hash(png),item.files.png.sha256);assert.equal(hash(webp),item.files.webp.sha256);
  assert.ok(item.minGutter>=3,name);
 }
});
test('only the current living boss requests its movement artwork, including Uros',()=>{
 const s=game(null,{campaign:true}),all=Object.values(BOSS_WALK_SHEETS);
 assert.equal(sceneSheets(s,'hub').filter(x=>all.includes(x)).length,0);
 for(const id of ids){
  assert.deepEqual(sceneSheets(s,'relic-'+id+'-boss').filter(x=>all.includes(x)),[BOSS_WALK_SHEETS[id]]);
  s.dungeons.cleared.add(id);
  assert.equal(sceneSheets(s,'relic-'+id+'-boss').filter(x=>all.includes(x)).length,0);
 }
 assert.deepEqual(sceneSheets(s,'heartwell').filter(x=>all.includes(x)),[BOSS_WALK_SHEETS.uros]);
 s.root.defeated=true;assert.equal(sceneSheets(s,'heartwell').filter(x=>all.includes(x)).length,0);
});
test('two consecutive tiles play the full two-step gait without restarting the leading foot at the join',()=>{
 const b={phase:'hunt',face:'right',move:motion(10,0)},s={clock:0};
 const frames=new Set();
 for(let i=0;i<=80;i++){
  s.clock=i/100;if(i===40)b.move=motion(11,.4);
  const pose=bossWalkState(s,b,'sword');frames.add(pose.frame);
  if(i===40)assert.equal(pose.frame,2,'continue the other leg across the tile seam');
 }
 assert.deepEqual([...frames].sort(),[0,1,2,3]);
 b.move=null;s.clock=.81;assert.ok([0,2].includes(bossWalkState(s,b,'sword').frame));
 s.clock=.92;assert.equal(bossWalkState(s,b,'sword'),null);
});
test('the render clock pauses, reversals keep the stride, and animation never writes actor or save fields',()=>{
 const b={phase:'hunt',face:'left',move:motion(10,0)},s={clock:.32};
 const before=structuredClone(b),paused=bossWalkState(s,b,'bow');
 for(let i=0;i<40;i++)assert.deepEqual(bossWalkState(s,b,'bow'),paused);
 assert.deepEqual(b,before);
 b.move={from:{x:11,y:7},to:{x:10,y:7},start:.4,duration:.4};b.face='left';s.clock=.4;
 assert.equal(bossWalkState(s,b,'bow').frame,2);
 const actual=game({v:1,scene:'relic-bow-boss',owned:['staff','bow'],p:{x:12,y:13}},{campaign:true});
 const whole=progress(actual);bossWalkState(actual,actual.relicBoss,'bow');assert.deepEqual(progress(actual),whole);
});
test('rushes, jumps and weapon windups keep their combat poses instead of playing walking feet',()=>{
 for(const phase of ['rush','leap','wind','stun']){
  const b={phase,face:'up',move:phase==='rush'?{...motion(10,0),rush:true}:phase==='leap'?{...motion(10,0),leap:true}:motion(10,0)};
  assert.equal(bossWalkState({clock:.2},b,'shroud'),null,phase);
 }
});
test('Uros has a full four-frame floating loop and no movement animation after settling on a perch',()=>{
 const b={phase:'float',face:'left',from:{x:12,y:6},to:{x:9,y:7},since:0,until:.79};
 const frames=new Set();
 for(let i=0;i<79;i++)frames.add(bossWalkState({clock:i/100},b,'uros').frame);
 assert.deepEqual([...frames].sort(),[0,1,2,3]);
 b.phase='watch';assert.equal(bossWalkState({clock:.8},b,'uros'),null);
});
