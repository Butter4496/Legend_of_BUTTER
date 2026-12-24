import test from 'node:test';
import assert from 'node:assert/strict';
import {recordingCanvas} from '../tools/worldtree-vigor-fixtures.mjs';
import {SCENES} from '../worldtree-journey-world.js';
import {arenaSpace,unobstructedFrame,createRoomCamera,isArena} from '../worldtree-camera.js';
import {butterBounds} from '../worldtree-actor-density.js';
import {alertPosition,attackAlerts} from '../worldtree-attack-alert.js';
import {game,progress,nearby} from '../worldtree-journey.js';
import {noticeZones} from '../worldtree-notice-space.js';
import {spans} from '../worldtree-relic-trials.js';
import {WINDOWS} from '../worldtree-crown.js';
import {watchLight} from '../worldtree-vault-details.js';
import {sightStitches} from '../worldtree-sight-art.js';
import {secretOver} from '../worldtree-secret-art.js';
import {inspectCorners} from '../worldtree-landmark-art.js';
import {inWarning} from '../worldtree-danger-zones.js';
import {dangerGround} from '../worldtree-danger-art.js';
import {fieldRound,crownFlight} from '../worldtree-projectile-art.js';
import {relicProjectile} from '../worldtree-relic-telegraph-art.js';

function trace(draw){
 const {context,calls}=recordingCanvas();
 draw(context);
 assert.equal(context.globalAlpha,1);
 assert.equal(calls.filter(([k])=>k==='save').length,calls.filter(([k])=>k==='restore').length);
 assert.ok(calls.flat().every(v=>typeof v!=='number'||Number.isFinite(v)));
 return calls;
}
const shape=calls=>calls.filter(([k])=>['lineTo','moveTo','ellipse'].includes(k));
const colors=calls=>calls.filter(([k])=>k==='set').map(([,name,value])=>value);

test('a single field cue stays beside the cheek when Butter overlaps the brow',()=>{
 for(const tile of [32,568/15,50,64]){
  const frame={viewport:{width:680,height:480},controls:{}};
  const where={x:5,y:5},hero={x:5,y:4};
  const body={where,e:{kind:'raccoon'},top:(where.y-.52)*32};
  const view={tile,frame,offsetX:0,offsetY:0};
  const pos=alertPosition(body,hero,view);
  assert.equal(pos.cheek,1);
  assert.ok(pos.top>(hero.y+.88)*tile+3);
  assert.ok(pos.cy<(where.y+.88)*tile);
  assert.ok(pos.cx-(where.x+.5)*tile<tile*1.7);
  assert.equal(alertPosition(body,hero,view,[pos]).cheek,-1);
  assert.equal(alertPosition(body,hero,{...view,prompt:pos}).cheek,-1);
 }
});

test('discs and diagonal lanes only change the foot marker at the painted footprint',()=>{
 const q={at:{x:2,y:2},radius:1,left:.4};
 const l={at:{x:4,y:4},to:{x:7,y:8},radius:.5,left:0,active:true};
 const zones=[q,l];
 for(const [x,y,inside] of [[2,2,true],[2,3,true],[2,3.01,false],[3.6,3.69,false],[3.7,3.7,true],
  [5.5,6,true],[5.88,5.71,true],[5.91,5.69,false],[7,8.49,true],[7,8.51,false]]){
  const p={x,y};
  assert.equal(inWarning(p,zones),inside);
  for(const quiet of [false,true]){
   const calls=trace(c=>dangerGround(c,zones,quiet,14,p));
   assert.equal(colors(calls).includes('#ff6a58'),inside);
   assert.ok(calls.some(([op,a,b])=>op==='ellipse'&&a===(x+.5)*32&&b===(y+.88)*32));
  }
 }
 assert.ok(inWarning(q.at,[{...q,to:q.at}]));
 assert.ok(!inWarning(q.at,[]));
 assert.deepEqual(trace(c=>dangerGround(c,[],false,16,null)),[]);
});

test('return and incoming shots differ in silhouette at every zoom, including quiet mode',()=>{
 for(const tile of [10,16,32,64])for(const quiet of [false,true]){
  const field=back=>trace(c=>fieldRound(c,37,18,-18,-65,.72,back,quiet,tile));
  const diamond=back=>trace(c=>crownFlight(c,back,tile));
  assert.notDeepEqual(shape(field(false)),shape(field(true)));
  assert.notDeepEqual(shape(diamond(false)),shape(diamond(true)));
  const pulse={x:5,y:7,vx:-7,vy:4,gold:true};
  for(const turned of [false,true]){
   const shot={...pulse,turned},before=structuredClone(shot);
   const crown=trace(c=>relicProjectile(c,shot,'crown',tile));
   assert.deepEqual(shape(crown),shape(diamond(turned)));
   assert.deepEqual(shot,before);
  }
  const heads=['bow','rope','crown'].map(id=>JSON.stringify(shape(trace(c=>relicProjectile(c,{...pulse,gold:false},id,tile)))));
  assert.equal(new Set(heads).size,3);
 }
});

test('the widened landscape stage keeps the full actor at every floor edge without following attacks',()=>{
 for(const [w,h] of [[480,274],[568,320],[667,375],[844,390],[915,412],[390,844],[320,568]]){
  const compact=w<=700&&w>h,margin=compact?9:16;
  const initial=unobstructedFrame(w,h,{
   pad:{width:compact?132:144,right:margin+(compact?132:144),top:h-158},
   thumb:{left:w-margin-156},hud:{right:margin+(compact?140:156),bottom:112},
   start:{left:w-margin-76,top:16,bottom:64}
  });
  const area=arenaSpace(initial);
  if(w<h)assert.equal(area,initial);
  if(w===568)assert.equal(area.right-area.left,246);
  for(const room of Object.values(SCENES).filter(isArena)){
   const cam=createRoomCamera(),first=cam.read(room,{x:12,y:13},w,h,area,0);
   for(const [y,row] of room.tiles.entries())for(let x=0;x<row.length;x++)if(row[x]==='.'){
    const p={x,y},b=butterBounds(p),v=cam.read(room,p,w,h,area,.1);
    for(const k of ['left','top','tile'])assert.ok(Math.abs(v[k]-first[k])<1e-8,room.id+' '+k+' '+w);
    assert.ok((b.left-v.left)*v.tile>=area.left&&(b.right-v.left)*v.tile<=area.right);
    assert.ok((b.top-v.top)*v.tile>=area.top&&(b.bottom-v.top)*v.tile<=area.bottom);
   }
  }
 }
});
test('an attack protects exactly its painted position from notices until cancelled',()=>{
 const s=game({v:1,scene:'southwall',p:{x:12,y:4},owned:['staff']});
 const before=progress(s);
 const foe={e:{phase:'wind',kind:'raccoon',hp:1,since:0,until:.8},where:{x:12,y:5},top:123};
 const v={offsetX:-195,offsetY:-32,tile:38,tells:[],frame:{viewport:{width:568,height:320},controls:{}}};
 for(const live of [true,false]){
  foe.e.phase=live?'wind':'stun';
  v.tells=[];
  trace(c=>attackAlerts(c,[foe],s.p,.3,null,false,v));
  assert.equal(v.tells.length,Number(live));
  const zones=noticeZones(s,v),pos=alertPosition(foe,s.p,v);
  assert.equal(zones.length,noticeZones(s).length+Number(live));
  if(live){
   const box=v.tells[0];
   assert.ok(zones.includes(box));
   for(const [n,val] of [['x',pos.left],['y',pos.top]])assert.ok(Math.abs(box[n]*v.tile+(n==='x'?v.offsetX:v.offsetY)-val)<1e-6);
  }
 }
 assert.deepEqual(progress(s),before);
});

test('an active sign or resident gets a pair of corners, never a path or an aim assist',()=>{
 for(const [scene,x,y] of [['cache',19,13],['witch',11,8]]){
  const s=game({v:1,intro:3,scene,p:{x,y},face:'up',owned:['staff']});
  const o=nearby(s),before=progress(s);assert.ok(o);
  const draw=(state,target)=>trace(c=>inspectCorners(c,state,target));
  assert.equal(draw(s,o).filter(([op])=>op==='stroke').length,4);
  for(const patch of [{motion:{}},{glide:{}},{dashLeft:1},{aimFace:'up'},{finisher:{}},{melee:{}}])
   assert.deepEqual(draw({...s,...patch},o),[]);
  for(const away of [null,{x,y},{...o,x:x+2}])assert.deepEqual(draw(s,away),[]);
  assert.deepEqual(progress(s),before);
 }
});

test('the stitched eye rim does not pulse in or out or resize a watch radius',()=>{
 const rim=t=>trace(c=>watchLight(c,22,105,1.22*32,t));
 for(const t of [0,.45,1.2,3.1]){
  const ops=rim(t);
  assert.deepEqual(ops.find(([k])=>k==='arc').slice(1,4),[22,105,1.22*32]);
  assert.ok(ops.some(([k])=>k==='setLineDash'));
  assert.equal(colors(ops).includes('#ffe59c'),true);
 }
});

test('the preview has no fill and the closed eye belongs only to protected footing',()=>{
 const path={};
 const ops=trace(c=>sightStitches(c,path));
 assert.equal(ops.filter(([k])=>k==='stroke').length,2);
 assert.ok(ops.some(([k])=>k==='setLineDash'));
 assert.ok(!ops.some(([k])=>k==='fill'));
 const s=game({v:1,scene:'secretShroud',p:{x:10,y:10},owned:['staff','bow','sword','rope','shroud'],equipped:'shroud',worn:true});
 s.secretCharge=.25;
 const before=progress(s);
 for(const quiet of [false,true]){
  const closed=patch=>colors(trace(c=>secretOver(c,{...s,...patch},quiet))).includes('#86efc8');
  for(const secretCharge of [.02,.69,.7,2])assert.ok(closed({secretCharge}));
  for(const patch of [{secretCharge:0},{motion:{}},{worn:false},{upgrades:new Set(['shroud'])}])
   assert.equal(closed(patch),false);
 }
 assert.deepEqual(progress(s),before);
});

test('repeat lamps, jumps and both horizontal rope crossings show both ends before input',()=>{
 const sizes=[[480,274],[568,320],[640,360],[667,375],[720,360],[740,360],[844,390],[915,412],
  [960,420],[1024,602],[1280,720],[320,568],[360,730],[390,844],[430,932]];
 for(const [w,h] of sizes){
  const pad=w<700?153:171,thumb=w-(w<700?165:176);
  const space=unobstructedFrame(w,h,{pad:{right:pad,width:144,top:h-166},thumb:{left:thumb},
   hud:{right:165,bottom:104},start:{left:w-86,bottom:60}});
  for(const [id,map] of Object.entries(SCENES)){
   const r=map.relicDungeon;
   if(!r)continue;
   for(const lane of r.trial==='rope'?spans:[r.lanes?.[0]??r.passage??r.device]){
    if(!lane)continue;
    const p=lane.from,end=lane.target??lane.hook;
    if(p.y!==end.y||Math.abs(p.x-end.x)<3)continue;
    const camera=createRoomCamera(),view=camera.read(map,p,w,h,space,0);
    for(const [q,radius] of [[p,.60],[end,.52]]){
     const x=(q.x+.5-view.left)*view.tile;
     assert.ok(x-radius*view.tile>=(w>h?pad:0)&&x+radius*view.tile<=(w>h?thumb:w),[w,id,x]);
    }
    assert.equal(camera.read(map,end,w,h,space,.1).tile,view.tile);
   }
  }
 }
});

test('ending a reflection keeps only the filled windows clear of their result',()=>{
 for(const [scene,{inlay,socket}] of Object.entries(WINDOWS)){
  const s=game({v:1,intro:3,scene,p:inlay,owned:['staff','bow','sword','rope','shroud','crown'],
   equipped:'crown',court:{inside:true,glass:true,east:true,north:true,carriage:20}});
  assert.equal(s.scene,scene);
  const before=progress(s);
  assert.ok(!s.focus&&!s.ray&&!s.leafRay);
  const z=noticeZones(s);
  const point=(x,y)=>z.some(q=>x>q.x&&x<q.x+q.w&&y>q.y&&y<q.y+q.h);
  assert.ok(point(socket.x+.5,socket.y+.4));
  if(scene==='palaceGarden')assert.ok(point(20.5,8));
  assert.deepEqual(progress(s),before);
 }
});

test('the actual emitter and receiver in the crown lesson stay between thumbs and outside the raising notice',()=>{
 const room=SCENES['relic-crown-practice'],{from,target}=room.relicDungeon.device;
 for(const [w,h] of [[480,274],[568,320],[640,360],[844,390],[390,844],[320,568]]){
  const area=unobstructedFrame(w,h,{
   pad:{width:144,right:160,top:h-158},thumb:{left:w-172},hud:{right:172,bottom:108},start:{left:w-91,bottom:64}
  });
  const camera=createRoomCamera(),{left,tile}=camera.read(room,from,w,h,area,0);
  const x=(target.x+.5-left)*tile;
  assert.ok(x+tile*.43<=(w>h?area.controls.thumb.left:w),w+' '+x);
  const hX=(from.x+.5-left)*tile;
  assert.ok(hX-tile*.56>=(w>h?area.controls.pad.right:0),w+' '+hX);
  assert.equal(camera.read(room,target,w,h,area,.1).tile,tile);
 }
 const s=game({v:1,intro:3,scene:room.id,p:from,face:'right',expedition:{bloom:true},
  owned:['staff','bow','sword','rope','shroud','crown'],equipped:'crown',dungeons:{seals:[]}});
 const covers=(x,y)=>noticeZones(s).some(q=>x>=q.x&&x<=q.x+q.w&&y>=q.y&&y<=q.y+q.h);
 assert.ok(s.dungeons);
 assert.equal(covers(from.x+.5,from.y-2.5),true);
 assert.equal(covers(target.x+.5,target.y+.5),true);
 s.dungeons.seals.add('crown-practice');
 assert.equal(covers(from.x+.5,from.y-2.5),false);
 assert.equal(covers(target.x+.5,target.y+.5),true);
});
