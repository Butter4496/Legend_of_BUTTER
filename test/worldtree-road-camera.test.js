import test from 'node:test';
import assert from 'node:assert/strict';
import {createRoomCamera,unobstructedFrame} from '../worldtree-camera.js';
import {SCENES} from '../worldtree-journey-world.js';
import {DIRECTIONS} from '../worldtree-world.js';
import {roadVergeAt} from '../worldtree-passages.js';
import {game,walk,tick,progress} from '../worldtree-journey.js';

const controls=(w,h)=>({
 hud:{bottom:118},start:{left:w-89,bottom:64},
 pad:{width:144,right:153,top:h-158},thumb:{left:w-166}
});
for(const [w,h,touch] of [[385,752,true],[390,844,true],[568,320,true],[960,640,false],[1366,768,false]]){
 test(`field exits keep the same screen lane in both directions at ${w}×${h}`,()=>{
  const area=unobstructedFrame(w,h,touch?controls(w,h):{hud:{bottom:118}});
  let centers=0,verges=0;
  for(const map of Object.values(SCENES))for(const door of map.exits){
   if(!door.road)continue;
   const [dx,dy]=DIRECTIONS[door.face],dest=SCENES[door.to];
   for(const d of [-1,0,1]){
    const x=door.x+d*Math.abs(dy),y=door.y+d*Math.abs(dx);
    if(d&&roadVergeAt(map,{x,y})!==door)continue;
    if(d)verges++;else centers++;
    const camera=createRoomCamera(),label=`${map.id} → ${dest.id} from ${x},${y}`;
    const read=(m,p)=>{
     const view=camera.read(m,p,w,h,area,1/60);
     return {scale:view.tile,lane:(dx?p.y+.88-view.top:p.x+.5-view.left)*view.tile};
    };
    const start=read(map,{x:x-dx,y:y-dy});
    for(const [m,p] of [[map,{x,y}],[dest,door.arrive],[dest,{x:door.arrive.x+dx,y:door.arrive.y+dy}]]){
     const frame=read(m,p);
     assert.equal(frame.scale,start.scale,label);
     assert.ok(Math.abs(frame.lane-start.lane)<1e-6,`${label}: ${start.lane} → ${frame.lane}`);
    }
   }
  }
  assert.equal(centers,38);
  assert.equal(verges,8,'only the two broad roads have playable shoulders in both directions');
 });
}
test('holding left across the reedgate landing continues west, and reversing takes the same road back',()=>{
 const s=game({v:1,intro:3,scene:'reedgate',p:{x:3,y:10},owned:['staff','bow'],face:'left'},{campaign:true});
 function step(face,scene,x,y){
  walk(s,face);
  for(let i=0;i<10;i++)tick(s,.015,face);
  const save=progress(s);
  assert.equal(save.scene,scene);assert.equal(save.face,face);assert.deepEqual(save.p,{x,y});
 }
 step('left','fenroad',21,4);
 step('left','fenroad',20,4);
 step('left','fenroad',19,4);
 step('right','fenroad',20,4);
 step('right','fenroad',21,4);
 step('right','reedgate',3,10);
});
