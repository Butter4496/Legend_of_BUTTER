import test from 'node:test';
import assert from 'node:assert/strict';
import {SCENES} from '../worldtree-journey-world.js';
import {travelKind,passageFrame,screenTravel} from '../worldtree-screen-travel.js';
import {game,walk,tick,progress,position} from '../worldtree-journey.js';

test('open roads stay continuous, vault gates and return stairs have local entrances',()=>{
 for(const map of Object.values(SCENES))for(const door of map.exits){
  const target=SCENES[door.to],kind=travelKind(map,target,door);
  if(door.road)assert.equal(kind,'slide');
  if(door.relicDoor||door.transfer==='secretStairs')assert.equal(kind,'passage');
  assert.equal(travelKind(map,target,door,true),'fade');
 }
});
test('offset east stair and hall never share a horizontal trajectory',()=>{
 const old={tile:42,offsetX:-207,offsetY:6},next={tile:56,offsetX:-525,offsetY:24};
 for(let i=0;i<=100;i++){
  const arriving=i>=50,v=arriving?next:old,p=arriving?{x:17,y:12}:{x:16,y:5};
  const {at,dark,opacity}=passageFrame(i/100,v,p,'up');
  assert.equal(at.x,v.offsetX+(p.x+.5)*v.tile);
  assert.ok(at.tile<=v.tile&&at.tile>=v.tile*.84);
  if(i>=46&&i<=54){assert.equal(dark,1);assert.equal(opacity,0);}
  if(i===0||i===100){assert.equal(dark,0);assert.equal(at.y,v.offsetY+(p.y+.88)*v.tile);}
 }
});
for(const delayed of [false,true])test(delayed?
 'a stair decoded in the background completes on return without changing the save':
 'low FPS stair crossing swaps stationary rooms under darkness and leaves the save intact',t=>{
 const s=game({v:1,scene:'relic-bow-east',p:{x:16,y:6},face:'up',owned:['staff','bow'],dungeons:{seals:['bow-east']}},{campaign:true});
 const frames=[],actors=[],stage={dataset:{},removeAttribute(){delete this.dataset.screenTravel;}};
 const ctx={setTransform(){},clearRect(){},save(){},restore(){},drawImage(sheet,x,y){assert.equal(x,0);assert.equal(y,0);},fillRect(){frames.push(this.globalAlpha);}};
 const surfaces=[];
 const original=globalThis.document;
 t.after(()=>{if(original)globalThis.document=original;else delete globalThis.document;});
 globalThis.document={createElement(){const c={setAttribute(){},getContext:()=>ctx};surfaces.push(c);return c;}};
 const canvas={parentElement:stage,clientWidth:390,clientHeight:844,width:780,after(){}};
 const render=()=>render.view;
 render.view={tile:42,offsetX:-320,offsetY:6};
 render.travelPlayer=(c,state,at)=>actors.push([state.scene,at.x]);
 const travel=screenTravel(canvas,()=>render,{scene:id=>SCENES[id],point:position});
 assert.ok(walk(s,'up'));tick(s,.1);
 const snapshot=travel.capture(s,.1);tick(s,.1);
 assert.equal(s.scene,'relic-bow-hall');assert.deepEqual(s.p,{x:17,y:12});
 const saved=progress(s);
 travel.depart(snapshot,s);
 assert.equal(travel.arriving,false);
 if(delayed){
  travel.frame(0);
  assert.equal(stage.dataset.screenTravel,'loading');
  assert.ok(actors.every(([scene])=>scene==='relic-bow-east'));
  travel.frame(.05);
 }else travel.arrive(s);
 assert.equal(stage.dataset.screenTravel,'passage-up');
 const cutoff=[];
 while(travel.active&&cutoff.length<8){
  travel.frame(.1);
  if(travel.arriving){
   assert.equal(travel.inward('down'),false,'do not bounce down the same stair');
   assert.equal(travel.inward('up'),true);
  }
  cutoff.push(travel.arriving);
 }
 // .44 s passage; even a slow display must show its dark midpoint.
 assert.deepEqual(cutoff,delayed?[false,false,true,true,false]:[false,false,false,true,true,false]);
 assert.ok(frames.includes(1));assert.equal(travel.active,false);
 assert.equal(travel.arriving,false);
 assert.deepEqual(new Set(actors.map(([scene])=>scene)),new Set(['relic-bow-east','relic-bow-hall']));
 assert.ok(surfaces.every(c=>!c.width&&!c.height));assert.deepEqual(progress(s),saved);
});
