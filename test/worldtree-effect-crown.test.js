import test from 'node:test';
import assert from 'node:assert/strict';
import {advanceLightRay} from '../worldtree-light-ray.js';
import {splitRailRay} from '../worldtree-glass.js';
import {facetPoint,raySpan,lightRay,lightResponse,receiverLight} from '../worldtree-crown-fx.js';

function colorTrace(draw){
 const colors=[],stack=[];
 const c=new Proxy({globalAlpha:1,save(){stack.push(this.globalAlpha);},restore(){this.globalAlpha=stack.pop();},
  fill(){colors.push(this.fillStyle);},stroke(){colors.push(this.strokeStyle);}},
 {get(o,k){return o[k]??((...a)=>assert.ok(a.every(Number.isFinite)));}});
 draw(c);assert.equal(c.globalAlpha,1);assert.equal(stack.length,0);
 return colors;
}
test('a reflection starts with an empty tail at the real bend and never lays a line beyond the splitter',()=>{
 const hero={x:17,y:10},ray={x:17,y:9.72,turned:false,face:'down',life:.8};
 assert.ok(advanceLightRay(ray,hero,'right',true,.02).reflected);
 const events=[{type:'returnLight',at:hero}];
 assert.deepEqual(raySpan(ray,events,hero),{length:0,opacity:0});
 for(let i=0;i<40&&!ray.split;i++){
  const {previousX}=advanceLightRay(ray,hero,'right',true,1/60);
  const branch=splitRailRay(ray,previousX,20,10);
  if(!branch)continue;
  events.push({type:'splitGlass',at:{x:20,y:10}});
  assert.ok(raySpan(ray,events,hero).length<3);
  assert.equal(raySpan(branch,events,hero).length,0);
  advanceLightRay(branch,hero,'right',true,.1);
  const before=structuredClone([hero,ray,branch,events]);
  for(const quiet of [false,true]){
   const ink=r=>colorTrace(c=>lightRay(c,r,events,hero,quiet));
   assert.ok(ink(branch).length);assert.notDeepEqual(ink(ray),ink(branch));
  }
  assert.deepEqual([hero,ray,branch,events],before);
 }
 assert.ok(ray.split);
});
test('the aimed surface lies off the face in all directions and each lit pane responds only once',()=>{
 const p={x:2,y:5},cx=(p.x+.5)*32,cy=(p.y+.5)*32;
 for(const face of ['left','up','down','right']){
  const [x,y]=facetPoint(p,face);assert.ok(Math.hypot(x-cx,y-cy+17)>=20);
 }
 const s={scene:'palaceGarden',clock:1.2},e={t:1,at:{x:20,y:8}};
 for(const quiet of [false,true]){
  const feedback=type=>colorTrace(c=>lightResponse(c,s,{...e,type},quiet));
  assert.ok(feedback('leafGlow').length);
  assert.deepEqual(feedback('litWindow'),[]);
  const draw=age=>colorTrace(c=>receiverLight(c,p,e.at,age,quiet));
  assert.equal(draw(-.1).length+draw(.62).length,0);assert.ok(draw(0).length);
 }
});
