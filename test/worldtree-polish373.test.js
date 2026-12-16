import test from 'node:test';
import assert from 'node:assert/strict';
import {drawExpression} from '../worldtree-butter-expression.js';
import {model01,stepFrames} from '../worldtree-butter-model.js';
import {chargeBud,dangerGround} from '../worldtree-danger-art.js';
import {bossImpact} from '../worldtree-boss-impact-art.js';
import {bridgePlanks} from '../worldtree-relic-duel-effects.js';
import {SCENES} from '../worldtree-journey-world.js';
import {roadOverlap} from '../worldtree-screen-travel.js';
import {roadExtensions} from '../worldtree-journey-scenery.js';
import {strata} from '../worldtree-strata.js';
import {brassLantern,lanternFixtures} from '../worldtree-lantern-art.js';
import {DARK_ROOMS} from '../worldtree-lantern.js';

test('G uses her own open eyes through both steps and stops, without covering a blink, reaction or weapon pose',t=>{
 const prior=globalThis.Path2D;
 globalThis.Path2D=class{};
 t.after(()=>{if(prior)globalThis.Path2D=prior;else delete globalThis.Path2D;});
 const noop=()=>{},gradient=()=>({addColorStop:noop});
 const atlas={},calls=[],layout={...model01,design:'G'};
 const c={save:noop,restore:noop,translate:noop,scale:noop,rotate:noop,beginPath:noop,ellipse:noop,stroke:noop,fill:noop,
  createLinearGradient:gradient,createRadialGradient:gradient,drawImage(img,...crop){if(img===atlas)calls.push(crop);}};
 function read(pose,row,mood=null,blink=false,sample,source=layout){
  calls.length=0;
  drawExpression(c,mood,source,{pose,sample,left:0,top:0,width:168,height:256},row,blink,atlas);
  return calls.slice();
 }
 for(let row=0;row<4;row++){
  for(const sample of [...stepFrames,undefined])for(const pose of sample?[sample.pose]:[2,3,4,5]){
   const crops=read(pose,row,null,false,sample);
   assert.deepEqual(crops,row===3?[]:row===0?[[67,114,35,16,67,114,35,16]]:[[71,371,14,16,71,115,14,16]]);
   assert.deepEqual(read(pose,row,null,true,sample),[]);
   // Focus now keeps the original gaze instead of painting another iris.
   assert.deepEqual(read(pose,row,'focus',false,sample),crops);
   assert.deepEqual(read(pose,row,'focus',true,sample),[]);
   for(const mood of ['happy','ouch','chew','sparkle'])assert.deepEqual(read(pose,row,mood,false,sample),[]);
  }
  for(const pose of [0,1,6,7,8,9,13,15])assert.deepEqual(read(pose,row),[]);
  assert.deepEqual(read(4,row,null,false,undefined,{...layout,frames:null}),[]);
  assert.deepEqual(read(4,row,null,false,undefined,{...layout,design:'K'}),[]);
 }
});

function pen(draw){
 const marks=[];
 const c=new Proxy({globalAlpha:1},{
  get:(o,k)=>k in o?o[k]:(...args)=>marks.push([k,...args]),
  set:(o,k,v)=>{marks.push([k,v]);o[k]=v;return true;}
 });
 draw(c);return marks;
}
test('danger has a late visual cue with reduced motion, keeping the same outer radius',()=>{
 const at={x:4,y:6};
 for(const quiet of [true,false]){
  const bud=left=>pen(c=>chargeBud(c,at,left,quiet));
  assert.notDeepEqual(bud(.65),bud(.1));
  assert.deepEqual(bud(-.05),[]);
  for(const left of [.75,.13,0]){
   const marks=pen(c=>dangerGround(c,[{at,left,radius:1.4,active:left===0}],quiet));
   const arcs=marks.filter(m=>m[0]==='arc');
   assert.ok(arcs.length>1);
   assert.equal(Math.max(...arcs.map(m=>m[3])),1.4*32);
  }
 }
});
test('a blocked hit, partial damage and a direct blow leave distinct silhouettes at contact',()=>{
 for(const quiet of [true,false])for(const face of ['down','up','left','right']){
  const shape=(type,age)=>pen(c=>bossImpact(c,{type,at:{x:3,y:5},face},age,quiet))
   .filter(([key])=>['lineTo','moveTo','quadraticCurveTo'].includes(key));
  const results=['guardHit','relicDeflect','relicHit'].map(type=>{
   assert.deepEqual(shape(type,.4),[]);
   const mark=shape(type,0);
   assert.ok(mark.length);
   return JSON.stringify(mark);
  });
  assert.equal(new Set(results).size,3);
 }
});

test('bridges build from the walkable side even on return, along every parallel row',()=>{
 for(const {relicDungeon:room} of Object.values(SCENES)){
  if(!room)continue;
  for(const d of [room.relay,room.device,room.passage,...(room.lanes??[])]){
   if(!d||!(d.tool==='bow'||d.tool==='rope'&&d.bridge))continue;
   const start=d.tool==='bow'?d.target:d.from;
   for(const q of d.hazard){
    const step=Math.abs(d.from.x===d.target.x?q.y-start.y:q.x-start.x);
    assert.equal(bridgePlanks(d,q,0)>0,step===1);
    assert.ok(bridgePlanks(d,q,.15*step)>=4);
    assert.equal(bridgePlanks(d,q,Infinity),Infinity);
   }
  }
 }
});

test('the two road captures meet across one short overlap and are unmodified at rest',()=>{
 for(const [w,h,tile] of [[390,844,52],[844,322,35],[952,652,63]])for(const dir of ['up','right','down','left']){
  const horizontal=dir==='right'||dir==='left',span=horizontal?w:h,key=horizontal?'x':'y';
  for(let step=0;step<=100;step++){
   const {old,next,width}=roadOverlap(dir,step/100,w,h,tile);
   assert.ok(width<=tile*1.55&&width>=0);
   assert.ok(Math.abs(span-Math.abs(next[key]-old[key])-width)<1e-8);
   if(step===0||step===100){
    assert.equal(Math.abs((step===0?old:next)[key]),0);
    assert.equal(width,0);
   }
  }
 }
 const south=roadExtensions(SCENES.hub,12).find(([,points])=>points.at(-1)[1]>17);
 assert.equal(south[0],53);
 assert.equal(south[1][0][0],SCENES.southwall.openField.exits.city.x);
});

test('the chamber stone fills the overscan in both states, even without the optional atlas',()=>{
 const view={x:-84,y:-239,w:1000,h:1064};
 for(const [theme,base] of [['amethyst','#211836'],['moss','#18323d']]){
  assert.deepEqual(pen(c=>strata(c,{},SCENES.heartwell,theme,view)),[
   ['fillStyle',base],['fillRect',-84,-239,1000,1064]
  ]);
 }
});

test('standing lamps use the same glass as the tool and do not double the light at entrances',()=>{
 const outline=on=>pen(c=>brassLantern(c,0,0,on));
 assert.notDeepEqual(outline(true),outline(false));
 const shape=marks=>marks.filter(([k])=>k==='ellipse').slice(0,2);
 assert.deepEqual(shape(outline(true)),shape(outline(false)));
 let total=0;
 for(const [scene,room] of Object.entries(DARK_ROOMS)){
  const s={scene,clock:1,events:[],litLamps:new Set(),secrets:{lamps:0}};
  const real=room.lamps.filter(l=>l.fixture!==false);
  const marks=pen(c=>{
   const lamps=lanternFixtures(c,s,true);
   assert.equal(lamps.length,real.length,scene);
   for(const lamp of lamps)lamp.paint();
  });
  assert.equal(marks.filter(([k])=>k==='save').length,real.length);
  assert.deepEqual(marks.filter(([k])=>k==='translate').map(([,x])=>x),real.map(l=>Math.round(l.x*32)));
  assert.equal(s.litLamps.size,0);
  total+=real.length;
 }
 assert.equal(total,14);
});
