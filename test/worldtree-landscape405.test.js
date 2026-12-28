import test from 'node:test';
import assert from 'node:assert/strict';
import {SCENES} from '../worldtree-journey-world.js';
import {createRoomCamera,unobstructedFrame} from '../worldtree-camera.js';
import {actionNoticeZones} from '../worldtree-notice-space.js';
import {game} from '../worldtree-journey.js';
import {butterBounds} from '../worldtree-actor-density.js';
for(const [w,h] of [[480,274],[568,320]])test('counter and ore impacts clear the sling, without tracking a foe at '+w,()=>{
 const area=unobstructedFrame(w,h,{
  hud:{bottom:105,right:171},start:{bottom:64,left:w-92},
  pad:{right:152,top:h-158,width:144},thumb:{left:w-164,top:h-146}
 });
 for(const [id,x,y] of [['southwall',4,8],['works',7,7]]){
  const p={x,y},cam=createRoomCamera(),m=SCENES[id],f=cam.read(m,p,w,h,area,0);
  assert.ok((butterBounds(p).left-f.left)*f.tile>=area.controls.pad.right+4-1e-7);
  assert.ok((x+4.05-f.left)*f.tile<=area.controls.thumb.left-4);
  assert.deepEqual(cam.read(m,p,w,h,area,.05),f);
  for(let i=1;i<=30;i++)assert.equal(cam.read(m,{x:x+i/10,y},w,h,area,1/60).tile,f.tile);
 }
});
for(const [w,h] of [[568,320],[844,390]]){
 const area=unobstructedFrame(w,h,{
  hud:{bottom:105,right:171},start:{bottom:64,left:w-92},
  pad:{right:160,top:h-158,width:144},thumb:{left:w-172,top:h-146}
 });
 test('the cart post fits above the controls on arrival at '+w,()=>{
  const post=SCENES.hub.props.find(o=>o.arms?.some(a=>a.stamp==='cart'));
  const frame=createRoomCamera().read(SCENES.hub,SCENES.witch.exits.find(e=>e.to==='hub').arrive,w,h,area,0);
  assert.ok((post.x+1-frame.left)*frame.tile<w);
  assert.ok((post.y+1-frame.top)*frame.tile<area.controls.thumb.top);
  assert.ok((post.y-1-frame.top)*frame.tile>area.controls.start.bottom);
 });
 test('the first launch and landing are visible together before walking at '+w,()=>{
  const id='relic-bow-east',map=SCENES[id],cam=createRoomCamera(),p=SCENES['relic-bow-hall'].exits.find(e=>e.to===id&&!e.relicShortcut).arrive;
  const {from,target}=map.relicDungeon.lanes[0];
  const entry=cam.read(map,p,w,h,area,0);
  for(let x=p.x;x<=from.x;x++){
   const f=cam.read(map,{x,y:p.y},w,h,area,.1);
   assert.equal(f.tile,entry.tile);
   assert.ok((target.x+1-f.left)*f.tile<area.right);
   assert.ok((x-f.left)*f.tile>area.left);
  }
  const s=game({v:1,scene:id,p,owned:['staff','bow'],dungeons:{earned:['bow']}});
  assert.equal(s.scene,id);
  const zones=actionNoticeZones(s);
  for(const {from:a,target:b} of map.relicDungeon.lanes)
   assert.ok(zones.some(z=>[a,b].every(t=>z.x<=t.x&&z.x+z.w>=t.x+1&&z.y<=t.y&&z.y+z.h>=t.y+1)));
 });
}
