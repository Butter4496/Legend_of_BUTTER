import test from 'node:test';
import assert from 'node:assert/strict';
import {createRoomCamera,cameraBounds,explorationScale,unobstructedFrame,CAMERA_SPEED} from '../worldtree-camera.js';
import {departureSnapshot,travelKind,travelOffsets,travelDensity,TRAVEL_BUDGET} from '../worldtree-screen-travel.js';
import {game,progress,walk,tick} from '../worldtree-journey.js';
import {SCENES} from '../worldtree-journey-world.js';
import {butterBounds} from '../worldtree-actor-density.js';

const map=(id='field',box=[0,0,24,16])=>({id,tiles:Array.from({length:17},(_,y)=>Array.from({length:25},(_,x)=>x>=box[0]&&x<=box[2]&&y>=box[1]&&y<=box[3]?'.':'#')),exits:[]});
const space=(w=960,h=640,controls={})=>unobstructedFrame(w,h,controls);
test('ordinary ground motion stays at the center without a trailing easing tail or facing look-ahead',()=>{
 const cam=createRoomCamera(),m=map(),area=space();let frame;
 for(let i=0;i<=30;i++){
  const p={x:11+i/60,y:8};frame=cam.read(m,p,960,640,area,1/60);
  assert.ok(Math.abs((p.x+.5-frame.left)*frame.tile-(area.left+area.right)/2)<1e-8);
 }
 for(let i=0;i<30;i++)assert.deepEqual(cam.read(m,{x:11.5,y:8},960,640,area,1/60),frame,'stopping cannot keep panning');
});
test('large fields stop scrolling at each world edge and small fitted rooms stay fixed while the player moves',()=>{
 const area=space(),m=map();
 for(const [a,b] of [[{x:1,y:8},{x:2,y:8}],[{x:23,y:8},{x:22,y:8}],[{x:12,y:1},{x:12,y:2}],[{x:12,y:15},{x:12,y:14}]]){
  const cam=createRoomCamera(),first=cam.read(m,a,960,640,area,0);assert.deepEqual(cam.read(m,b,960,640,area,.1),first);
 }
 const small=map('room',[9,6,15,10]),cam=createRoomCamera(),first=cam.read(small,{x:10,y:7},960,640,area,0);
 for(const p of [{x:14,y:7},{x:14,y:9},{x:10,y:9}])assert.deepEqual(cam.read(small,p,960,640,area,.1),first);
});
test('scale is stable across position, encounters, equipped weapons and completed rewards, including boss phases',()=>{
 for(const [w,h] of [[960,640],[390,844],[568,320]]){
  const area=space(w,h),cam=createRoomCamera(),m=map(),size=cam.read(m,{x:12,y:8},w,h,area,0).tile;
  for(const p of [{x:3,y:3},{x:22,y:14},{x:12,y:8}])assert.equal(cam.read(m,p,w,h,area,.1).tile,size);
  const arena={...map('arena',[5,3,19,13]),relicDungeon:{id:'bow',part:'boss'}},fixed=cam.read(arena,{x:12,y:12},w,h,area,0).tile;
  for(let i=0;i<60;i++)assert.equal(cam.read(arena,{x:8+i/15,y:6+i/30},w,h,area,1/60).tile,fixed);
 }
});
test('an actual small interior establishes a fixed whole-room view below the desktop HUD without making narrow mobile actors tiny',()=>{
 const room=SCENES.netiStore,area=space(960,640,{hud:{bottom:118},start:{bottom:48}}),cam=createRoomCamera();
 const a=cam.read(room,{x:10,y:7},960,640,area,0);assert.ok(a.tile>=explorationScale(960,640)*.75);
 for(const p of [{x:16,y:7},{x:16,y:10},{x:10,y:10}])assert.deepEqual(cam.read(room,p,960,640,area,.1),a);
 const mobile=cam.read(room,{x:12,y:9},390,844,space(390,844,{hud:{bottom:118},start:{bottom:64},pad:{width:144,right:153,top:686},thumb:{left:224}}),0);
 assert.equal(mobile.tile,explorationScale(390,844));
});
test('camera limits exceptional target jumps at the observed scroll speed, pauses at zero dt and resets only for room or viewport',()=>{
 for(const dt of [1/120,1/60,1/30,.1]){
  const cam=createRoomCamera(),m=map(),area=space(),a=cam.read(m,{x:9,y:7},960,640,area,0),b=cam.read(m,{x:16,y:9},960,640,area,dt);
  assert.ok(b.left-a.left<=CAMERA_SPEED*dt+1e-8);assert.ok(b.top-a.top<=CAMERA_SPEED*dt+1e-8);
  assert.deepEqual(cam.read(m,{x:9,y:7},960,640,area,0),b);
  const reset=cam.read({...m,id:'next'},{x:16,y:9},960,640,area,0);assert.ok(reset.left>b.left);
  assert.equal(cam.read(m,{x:12,y:8},390,844,space(390,844),0).tile,explorationScale(390,844));
 }
});
test('real touch control rectangles leave the complete body visible at all map entrances without dynamic zoom',()=>{
 for(const [w,h,controls] of [[360,640,{hud:{bottom:118},start:{bottom:64},pad:{width:144,right:153,top:482},thumb:{left:194}}],[568,320,{hud:{bottom:118},start:{left:479},pad:{width:144,right:153,top:162},thumb:{left:368}}]]){
  const area=space(w,h,controls);
  for(const p of [{x:1,y:1},{x:12,y:1},{x:23,y:1},{x:1,y:15},{x:12,y:15},{x:23,y:15}]){
   const f=createRoomCamera().read(map(),p,w,h,area,0),b=butterBounds(p);
   assert.ok((b.left-f.left)*f.tile>=area.left-1e-7);assert.ok((b.right-f.left)*f.tile<=area.right+1e-7);
   assert.ok((b.top-f.top)*f.tile>=Math.max(area.top,(area.header?.bottom??area.top-8)+8)-1e-7);assert.ok((b.bottom-f.top)*f.tile<=area.bottom+1e-7);
   assert.equal(f.tile,explorationScale(w,h));
  }
 }
});
test('camera reads are presentation-only and preserve the entire earned campaign state',()=>{
 const s=game({v:1,intro:3,scene:'southwall',owned:['staff','bow','sword','rope','shroud','crown'],p:{x:12,y:3},trails:{orchardSpan:true},purse:{gold:23,stones:12}},{campaign:true}),saved=progress(s),whole=structuredClone(s),cam=createRoomCamera();
 for(let n=0;n<120;n++)cam.read(SCENES[s.scene],s.p,390,844,space(390,844),1/60);
 assert.deepEqual(s,whole);assert.deepEqual(progress(s),saved);assert.deepEqual(cameraBounds(map('blank',[50,50,50,50])),{left:0,right:25,top:0,bottom:17});
});
test('departure capture occurs only when an actual step can finish next to a doorway; its clone cannot change the campaign',()=>{
 const s=game({v:1,intro:3,scene:'southwall',owned:['staff'],p:{x:12,y:1},face:'up'},{campaign:true}),m=SCENES.southwall;
 walk(s,'up');assert.ok(s.motion);const before=progress(s);
 assert.equal(departureSnapshot(s,m,0),null);const copy=departureSnapshot(s,m,1);assert.ok(copy);copy.p.x=20;assert.deepEqual(progress(s),before);
 assert.ok(departureSnapshot(s,m,s.motion.duration-5e-9),'capture uses the same landing epsilon as tick');
 tick(s,.1);tick(s,.1);assert.equal(s.scene,'hub');
});
test('connected roads scroll, dungeon gates use separate thresholds and reduced motion fades',()=>{
 const a=map(),b=map('next'),door={face:'right',road:true};assert.equal(travelKind(a,b,door),'slide');
 assert.equal(travelKind({...a,relicDungeon:{id:'bow'}},{...b,relicDungeon:{id:'bow'}},{face:'up',relicDoor:true,arrive:{x:12,y:13}}),'passage');
 for(const d of [{face:'up'}, {...door,groundEntry:true},{...door,trace:true},{...door,transfer:'stairs'},null])assert.equal(travelKind(a,b,d),'fade');
 assert.equal(travelKind(a,b,door,true),'fade');
});
test('every scroll direction moves the old and new scenes together with no gap or reverse movement',()=>{
 for(const [face,[dx,dy]] of Object.entries({up:[0,-1],right:[1,0],down:[0,1],left:[-1,0]}))for(const amount of [0,.1,.5,.9,1]){
  const f=travelOffsets(face,amount,390,844);assert.equal(f.next.x-f.old.x,dx*390);assert.equal(f.next.y-f.old.y,dy*844);
  assert.equal(f.old.x,-dx*390*amount);assert.equal(f.old.y,-dy*844*amount);
 }
});
test('three transient transition surfaces obey the mobile memory budget, even on a dense or large display',()=>{
 for(const [w,h,dpr] of [[360,640,3],[390,844,3],[960,640,2],[3840,2160,3]]){
  const d=travelDensity(w,h,dpr);assert.ok(d>0&&d<=dpr);assert.ok(Math.floor(w*d)*Math.floor(h*d)*4*3<=TRAVEL_BUDGET);
 }
});

test('touch duels enlarge the floor without losing a body at any edge or chasing a moving hero',()=>{
 for(const [w,h] of [[568,320],[844,322],[640,360],[390,844],[360,640],[320,568]]){
  const area=space(w,h,{
   hud:{right:w>h?172:219,bottom:118},start:{left:w-90,bottom:64},
   pad:{width:144,right:160,top:h-158},thumb:{left:w-172}
  });
  for(const m of Object.values(SCENES).filter(m=>m.relicDungeon?.part==='boss'||m.id==='heartwell')){
   const cam=createRoomCamera(),box=cameraBounds(m);
   const full=Math.min(explorationScale(w,h),(area.right-area.left)/(box.right-box.left),(area.bottom-area.top)/(box.bottom-box.top));
   const a=cam.read(m,{x:12,y:9},w,h,area,0);
   assert.ok(a.tile>=full*1.08,m.id+' '+w+'x'+h);
   for(const [y,row] of m.tiles.entries())for(let x=0;x<row.length;x++)if(row[x]==='.'){
    const p={x,y},b=butterBounds(p),frame=cam.read(m,p,w,h,area,.1);
    for(const key of ['tile','left','top'])assert.ok(Math.abs(frame[key]-a[key])<1e-8,m.id+' '+key);
    assert.ok((b.left-frame.left)*frame.tile>=area.left&&(b.right-frame.left)*frame.tile<=area.right);
    assert.ok((b.top-frame.top)*frame.tile>=area.top&&(b.bottom-frame.top)*frame.tile<=area.bottom);
   }
  }
 }
});
