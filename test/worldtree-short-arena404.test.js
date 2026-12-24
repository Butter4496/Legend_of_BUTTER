import test from 'node:test';
import assert from 'node:assert/strict';
import {SCENES} from '../worldtree-journey-world.js';
import {arenaSpace,unobstructedFrame,createRoomCamera,isArena} from '../worldtree-camera.js';
import {butterBounds} from '../worldtree-actor-density.js';

test('a near-square touch viewport retains an actual fighting area, also across rotation',()=>{
 for(const arena of Object.values(SCENES).filter(isArena)){
  const camera=createRoomCamera();
  for(const [w,h] of [[360,304],[390,320],[400,300],[432,324],[320,360],[412,350],[360,304]]){
   // Same geometry as the short arena HUD. Both rows accept finger input.
   const area=arenaSpace(unobstructedFrame(w,h,{
    pad:{right:141,top:h-137,width:132},thumb:{left:w-165,top:h-137},
    hud:{right:105,bottom:78},start:{left:w-85,top:5,bottom:53}
   }));
   const fixed=camera.read(arena,{x:12,y:13},w,h,area,0);
   assert.ok(fixed.tile>=5,arena.id+' at '+w+'x'+h);
   for(const [y,row] of arena.tiles.entries())for(let x=0;x<row.length;x++)if(row[x]==='.'){
    const p={x,y},body=butterBounds(p),view=camera.read(arena,p,w,h,area,.05);
    for(const k of ['left','top','tile'])assert.ok(Math.abs(view[k]-fixed[k])<1e-8,arena.id+' '+w+'x'+h+' '+k+' '+x+','+y+' '+view[k]+' / '+fixed[k]);
    assert.ok((body.left-view.left)*view.tile>=area.left&&(body.right-view.left)*view.tile<=area.right);
    assert.ok((body.top-view.top)*view.tile>=area.top&&(body.bottom-view.top)*view.tile<=area.bottom);
   }
  }
 }
});
