import test from 'node:test';
import assert from 'node:assert/strict';
import {whisperPosition,transmissionPosition} from '../worldtree-speech.js';

test('arena speech uses the margin above portrait touch controls and can move clear of Butter',()=>{
 const bounds={w:361,h:728},size={w:361,h:58};
 const obstacles=[
  {x:0,y:4,w:210,h:102,fixed:true},{x:244,y:58,w:120,h:36,fixed:true},
  {x:0,y:582,w:144,h:144,fixed:true},{x:208,y:594,w:156,h:132,fixed:true}
 ];
 assert.equal(whisperPosition(bounds,size,obstacles).y,517);
 obstacles.push({x:176,y:532,w:45,h:50});
 assert.equal(whisperPosition(bounds,size,obstacles).y,113);
 obstacles.push({x:130,y:90,w:100,h:50});
 assert.equal(whisperPosition(bounds,size,obstacles),null);
});
test('short screens can fit a transmission between the two clusters of buttons',()=>{
 const bounds={w:544,h:296},size={w:202,h:51};
 const obstacles=[{x:4,y:150,w:144,h:144,fixed:true},{x:384,y:162,w:156,h:132,fixed:true}];
 const at=whisperPosition(bounds,size,obstacles);
 assert.equal(at.x,171);assert.equal(at.y,245);
 assert.equal(whisperPosition(bounds,{w:580,h:51},obstacles),null);
});

test('a field transmission stays in the same margin on a scrolling camera and pauses for passing danger',()=>{
 const bounds={w:928,h:628},size={w:462,h:61};
 const controls=[{x:0,y:0,w:215,h:116,fixed:true},{x:848,y:0,w:80,h:36,fixed:true}];
 const at=transmissionPosition(bounds,size,controls);
 assert.deepEqual([at.x,at.y],[233,0]);
 const enemy={x:490,y:50,w:50,h:55};
 const hold=transmissionPosition(bounds,size,[...controls,enemy],at,1.2);
 assert.ok(hold.blocked);
 assert.deepEqual(transmissionPosition(bounds,size,controls,hold,1.35),at);
 const moved=transmissionPosition(bounds,size,[...controls,enemy],hold,1.7);
 assert.ok(!moved.blocked&&moved.y>=109);
 assert.equal(transmissionPosition(bounds,size,controls,moved,2),moved);
});

test('a remote field line can fit below the portrait HUD or between the buttons on a short phone',()=>{
 const hud={x:0,y:0,w:190,h:103,fixed:true};
 const pads=[{x:0,y:567,w:146,h:144,fixed:true},{x:208,y:577,w:160,h:134,fixed:true}];
 const portrait=transmissionPosition({w:366,h:710},{w:366,h:61},[hud,...pads]);
 assert.equal(portrait.y,110);
 const bounds={w:544,h:296},size={w:216,h:91};
 const obstacles=[hud,{x:440,y:0,w:104,h:44,fixed:true},
  {x:0,y:150,w:144,h:144,fixed:true},{x:384,y:162,w:156,h:132,fixed:true}];
 const at=transmissionPosition(bounds,size,obstacles,portrait,1);
 assert.ok(at.x>=194&&at.x+size.w<=436&&at.y===0);
 const lower=transmissionPosition(bounds,size,[...obstacles,{x:0,y:0,w:544,h:140}]);
 assert.ok(lower.x>=148&&lower.x+size.w<=380&&lower.y+size.h===bounds.h);
 assert.equal(transmissionPosition(bounds,size,[...obstacles,{x:0,y:0,...bounds}]),null);
 assert.equal(transmissionPosition(bounds,{w:550,h:50},obstacles),null);
});
