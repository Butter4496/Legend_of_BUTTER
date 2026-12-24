import test from 'node:test';
import assert from 'node:assert/strict';
import {createRoomCamera,unobstructedFrame,createLightFrame,reflectedLight} from '../worldtree-camera.js';
import {SCENES} from '../worldtree-journey-world.js';
import {butterBounds} from '../worldtree-actor-density.js';
import {WINDOWS} from '../worldtree-crown.js';
import {CROWN_TRIAL} from '../worldtree-secret-fields.js';
import {floorWidth,lightStrip,moveArena} from '../worldtree-floor-strip.js';
import {WORLD_CACHE_BUDGET} from '../worldtree-render-density.js';

test('stationary camera retains every whole native column that fits beside the room',()=>{
 for(const size of [1600*1088*4,800*544*4]){
  const free=WORLD_CACHE_BUDGET-size;
  for(const [w,h] of [[2280,1456],[1290,2796],[2796,1290],[2560,1600],[3024,1964],[3344,1881]]){
   const kept=floorWidth(w,h,free);
   assert.ok(kept>0&&kept<=w);
   assert.ok(kept*h*4+size<=WORLD_CACHE_BUDGET);
   assert.ok(kept===w||(kept+1)*h*4>free);
   if(w*h<=4096000)assert.equal(kept,w);
  }
 }
 assert.equal(floorWidth(2000,0,4096),0);
 assert.equal(floorWidth(2000,1500,5999),0);
});

test('a single-axis impact nudges the native view and covers the exposed row or column',()=>{
 const still={width:3139,height:2004};
 for(const [x,y,edge] of [[-3,0,[3138,0,1,2004,3136,0,3,2004]],[2,0,[0,0,1,2004,0,0,2,2004]],
  [0,-2,[0,2003,3139,1,0,2002,3139,2]],[0,1,[0,0,3139,1,0,0,3139,1]],[0,0,null]]){
  const calls=[],c={drawImage:(...args)=>calls.push(args)};
  moveArena(c,still,x,y);
  assert.equal(c.imageSmoothingEnabled,false);
  assert.deepEqual(calls,[[still,x,y],...(edge?[[still,...edge]]:[])]);
 }
});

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

test('a filled side pane remains in frame for its receipt only',()=>{
 const {inlay,socket}=WINDOWS.palaceGarden;
 for(const end of ['walking','another notice','timeout','load','new ray']){
  const read=createLightFrame();
  const s={scene:'palaceGarden',events:[],clock:1,messageUntil:4,notice:1};
  assert.deepEqual(read(s,inlay),[]);
  s.events.push({type:'leafGlow',at:socket,t:1});
  assert.deepEqual(read(s,inlay),[socket]);
  s.events=[];s.clock=2;
  assert.deepEqual(read(s,inlay),[socket]);
  if(end==='walking')assert.deepEqual(read(s,{...inlay,x:inlay.x+.02}),[]);
  if(end==='another notice')s.notice++;
  if(end==='timeout')s.clock=4;
  if(end==='load')assert.deepEqual(read({...s},inlay),[]);
  if(end==='new ray'){
   s.ray={x:18,y:10,turned:true};
   assert.deepEqual(read(s,inlay),[s.ray]);s.ray=null;
  }
  assert.deepEqual(read(s,inlay),[]);
 }
});
test('the rim follows both branches and holds the lit receiver without zooming or cropping Butter',()=>{
 for(const [w,h] of [[390,844],[360,800],[480,274],[568,320],[667,375],[844,390],[952,652]]){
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
   if(landscape&&area.controls.pad){
    assert.ok(gx-last.tile*.65>=area.controls.pad.right&&gx+last.tile*.65<=area.controls.thumb.left,[scene,w,gx,last.tile]);
    assert.ok((b.left-last.left)*last.tile>=area.controls.pad.right-1e-8);
    assert.ok((b.right-last.left)*last.tile<=area.controls.thumb.left+1e-8);
   }
   for(let i=0;i<180;i++)last=read();
   assert.ok(Math.abs(last.left-start.left)+Math.abs(last.top-start.top)<1e-8);
  }
 }
});

test('one unscaled floor follows outgoing light and the return trip within the room budget',()=>{
 const budget=WORLD_CACHE_BUDGET-1600*1088*4;
 for(const [w,h,dpr,id] of [[390,844,3,'palaceGarden'],[844,390,2,'sunPorch'],[390,844,2,'secretCrown'],[390,844,3,'secretCrown']]){
  const frame=unobstructedFrame(w,h,{
   pad:{width:150,right:158,top:h-162},thumb:{left:w-162},hud:{bottom:w>h?105:118},start:{left:w-86,bottom:62}
  });
  const camera=createRoomCamera(),glass=WINDOWS[id]??CROWN_TRIAL;
  const panes=glass.sockets??[glass.socket];
  const view=q=>{
   const {tile,left,top}=camera.read(SCENES[id],glass.inlay,w,h,frame,1/60,q?[q]:[]);
   return {width:w*dpr,height:h*dpr,tx:-Math.round(left*tile*dpr),ty:-Math.round(top*tile*dpr),
    scale:tile*dpr/32,dpr};
  };
  const start=view(),strip=lightStrip(null,start,frame,panes,budget,false);
  assert.ok(strip&&strip.w*strip.h*4<=budget);
  assert.equal(lightStrip(null,start,frame,panes,budget,true),null);
  assert.equal(lightStrip(null,start,frame,panes,start.width*start.height*4-1,false),null);
  if(id==='secretCrown'&&dpr===3)assert.ok(strip.leftGap&&strip.rightGap);
  else assert.equal(strip.leftGap+strip.rightGap,0);
  assert.equal(lightStrip(strip,{...start,width:start.width+1},frame,panes,budget,true),null);
  for(const target of panes){
   for(let i=0;i<200;i++){
    const next=view(i<85?target:null);
    assert.equal(lightStrip(strip,next,frame,panes,budget,true),strip,id+' frame '+i);
    assert.ok(strip.tx-next.tx>=-strip.leftGap&&strip.ty-next.ty>=0);
    assert.ok(strip.tx-next.tx+next.width<=strip.w+strip.rightGap&&strip.ty-next.ty+next.height<=strip.h);
   }
  }
 }
});
