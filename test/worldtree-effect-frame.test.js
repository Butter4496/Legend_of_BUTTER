import test from 'node:test';
import assert from 'node:assert/strict';
import {createRoomCamera,unobstructedFrame,reflectedLight} from '../worldtree-camera.js';
import {SCENES} from '../worldtree-journey-world.js';
import {butterBounds} from '../worldtree-actor-density.js';
import {WINDOWS} from '../worldtree-crown.js';
import {CROWN_TRIAL} from '../worldtree-secret-fields.js';

test('only a real outgoing ray or a just-lit pane can influence the view',()=>{
 const s={scene:'palaceGarden',events:[],focus:true,clock:3,ray:{x:17,y:9,turned:false}};
 assert.deepEqual(reflectedLight(s),[]);
 s.ray.turned=true;s.leafRay={x:20,y:10,turned:true};
 assert.deepEqual(reflectedLight(s),[s.ray,s.leafRay]);
 s.ray=s.leafRay=null;
 s.events.push({type:'facet',at:{x:17,y:10},t:3},{type:'leafGlow',at:WINDOWS.palaceGarden.socket,t:3});
 assert.deepEqual(reflectedLight(s),[s.events[1].at]);
 s.clock=4;assert.deepEqual(reflectedLight(s),[]);
 s.scene='heartwell';s.clock=3;assert.equal(reflectedLight(s),null);
});

test('the rim follows both branches and holds the lit receiver without zooming or cropping Butter',()=>{
 for(const [w,h] of [[390,844],[360,800],[844,390],[952,652]]){
  const landscape=w>h;
  const area=unobstructedFrame(w,h,w===952?{}:{
   pad:{width:150,right:158,top:h-162},thumb:{left:w-162},hud:{bottom:landscape?105:118},start:{left:w-86,bottom:62}
  });
  for(const [scene,glass,goal] of [
   ['palaceGarden',WINDOWS.palaceGarden,WINDOWS.palaceGarden.socket],
   ['sunPorch',WINDOWS.sunPorch,WINDOWS.sunPorch.socket],
   ...CROWN_TRIAL.sockets.map(p=>['secretCrown',CROWN_TRIAL,p])
  ]){
   const camera=createRoomCamera(),p=glass.inlay,b=butterBounds(p);
   const read=(q,dt=1/60)=>camera.read(SCENES[scene],p,w,h,area,dt,q?[q]:[]);
   const start=read();let last=start;
   const frames=Math.ceil(Math.hypot(goal.x-p.x,goal.y-p.y)*60/4.9);
   for(let i=0;i<frames+30;i++){
    const u=Math.min(1,i/frames),view=read({x:p.x+(goal.x-p.x)*u,y:p.y+(goal.y-p.y)*u});
    assert.equal(view.tile,start.tile);
    for(const axis of ['left','top'])assert.ok(Math.abs(last[axis]-view[axis])<=5.8/60+1e-8);
    assert.ok((b.left-view.left)*view.tile>=0&&(b.right-view.left)*view.tile<=w);
    assert.ok((b.top-view.top)*view.tile>=0&&(b.bottom-view.top)*view.tile<=h);
    last=view;
   }
   assert.deepEqual(read(null,0),last);
   const gx=(goal.x+.5-last.left)*last.tile,gy=(goal.y+.5-last.top)*last.tile;
   assert.ok(gx>14&&gx<w-14&&gy>39&&gy<h-16,[scene,w,h,gx,gy]);
   for(let i=0;i<180;i++)last=read();
   assert.ok(Math.abs(last.left-start.left)+Math.abs(last.top-start.top)<1e-8);
  }
 }
});
