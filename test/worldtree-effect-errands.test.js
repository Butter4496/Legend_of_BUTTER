import test from 'node:test';
import assert from 'node:assert/strict';
import {west,east,mill} from '../worldtree-cargo.js';
import {cargoPrize} from '../worldtree-cargo-art.js';
import {harvestEffect} from '../worldtree-orchard-art.js';
import {prizePath,sidePrize} from '../worldtree-reward-art.js';
import {pharmacyEffects} from '../worldtree-apothecary-art.js';

function paint(fn){
 const calls=[],stack=[];
 const c=new Proxy({canvas:{width:800},getTransform:()=>({a:1,e:0}),globalAlpha:1,
  save(){stack.push(this.globalAlpha);},restore(){this.globalAlpha=stack.pop();}},
  {get(o,k){if(k in o)return o[k];return (...a)=>{
   assert.ok(a.every(v=>!Number.isNaN(v)),String(k));calls.push([k,...a]);
  };}});
 fn(c);assert.equal(c.globalAlpha,1);assert.equal(stack.length,0);return calls;
}
const p={x:9,y:9},mid=304;
test('side pickups avoid the central face throughout the lift and stay inside either edge',()=>{
 for(const quiet of [true,false])for(const side of [-1,1]){
  for(const height of [200,288,322])for(let i=0;i<60;i++){
   const {x,y}=prizePath(p,{x:mid,y:height},side,i/60,quiet);
   if(y>256&&y<307)assert.ok((x-mid)*side>=21);
  }
  const edge={x:side>0?0:24,y:8};
  const contact=paint(c=>sidePrize(c,edge,{x:mid,y:280},.67,quiet,d=>assert.equal(d,side),{face:side>0?'up':'down'}));
  const [_,x]=contact.find(t=>t[0]==='translate');
  assert.ok(x>=30&&x<=770);
 }
});
test('the pouch follows physical delivery exactly once and a regrown apple has no delivery delay',()=>{
 const e={type:'cargoPouch',t:0,at:west.end,life:1.2},move={type:'cargoMove',t:0,at:west.end,done:true,duration:.23,life:.89};
 const s={events:[move,e],cargo:{west:west.last,east:east.last}};
 const prize=t=>paint(c=>cargoPrize(c,s,{},p,e,t,false));
 assert.equal(prize(.22).length,0);assert.ok(prize(.23).length);assert.ok(prize(.5).length);
 assert.equal(prize(.89).length,0);s.events=[e];assert.equal(prize(.91).length,0);
 const apple={type:'cargoFruit',t:0,life:.68,at:mill.end};
 assert.ok(paint(c=>cargoPrize(c,s,{},p,apple,.11,true)).length);
});
test('a full orchard pouch has no pickup, while a spent flask remains distinguishable with motion reduced',()=>{
 const tree={u:mid,v:280,fruitY:228},event={tree,at:p,picked:false,life:.62,face:'up'};
 const draw=()=>paint(c=>harvestEffect(c,{},event,.4,true,p));
 assert.deepEqual(draw(),[]);event.picked=true;assert.ok(draw().length);
 const spent={at:p,face:'right',type:'flaskSave',t:0,life:1.2};
 const bottle=paint(c=>pharmacyEffects(c,{events:[spent],clock:.62},{},p,true));
 assert.ok(bottle.some(([op])=>op==='bezierCurveTo'));
 assert.ok(bottle.find(([op])=>op==='translate')[1]<mid);
 assert.deepEqual(paint(c=>pharmacyEffects(c,{events:[spent],clock:1.21},{},p,true)),[]);
});
