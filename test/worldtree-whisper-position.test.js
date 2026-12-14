import test from 'node:test';
import assert from 'node:assert/strict';
import {whisperPosition} from '../worldtree-speech.js';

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
