import test from 'node:test';
import assert from 'node:assert/strict';
import {loadCampaign,progress,tick,use} from '../worldtree-journey.js';
import {SCENES} from '../worldtree-journey-world.js';
import {DARK_ROOMS,lampPath} from '../worldtree-lantern.js';
import {fixtures,incident,flameStrength} from '../worldtree-wicks.js';
import {shadowAxes,wickPainter} from '../worldtree-wick-art.js';

const cave=()=>loadCampaign({v:1,scene:'netiCave',owned:['staff'],equipped:'staff',p:{x:7,y:7},face:'right',
 rig:{open:true,docked:true},lanternOn:false});
test('a cold fixture contributes no rim until lit, and follows a restored save and the actual lamp bits',()=>{
 const s=cave(),map=SCENES.netiCave;
 const bulb=fixtures(map).find(f=>f.source.id==='buried-pillar');
 const before=progress(s);
 assert.equal(flameStrength(s,bulb,false),0);
 assert.equal(incident(s,map,s.p),undefined);
 assert.deepEqual(progress(s),before);
 assert.ok(use(s));tick(s,.025);
 const age=s.events.findLast(e=>e.type==='lampLit'&&e.id===bulb.source.id).t;
 assert.equal(flameStrength(s,bulb,true),1);
 s.clock=age+.09;assert.ok(Math.abs(flameStrength(s,bulb,false)-.5)<1e-6);
 const resumed=loadCampaign(progress(s));
 assert.ok(incident(resumed,map,s.p).dx>.6);
 assert.ok(incident(resumed,map,{x:9,y:7}).dx<-.6);
 assert.equal(incident(cave(),map,s.p),undefined);
 const hidden=fixtures(SCENES.secretStaff);
 for(let i=0;i<3;i++){
  assert.equal(flameStrength({secrets:{lamps:0}},hidden[i],true),0);
  assert.equal(flameStrength({secrets:{lamps:1<<i}},hidden[i],true),1);
 }
});
test('light samples honour solid walls and the surface of furniture',()=>{
 const at={x:.5,y:.5},source={x:2.5,y:.5};
 const tiles=['.#.'];
 assert.equal(lampPath({tiles},at,source),false);
 assert.equal(lampPath({tiles,solidCells:[[1,0]]},at,source),true);
 assert.equal(lampPath({tiles},at,at),true);
});
test('all fixed fixtures use their actual room, switch state and placement, including all four archive wings',()=>{
 for(const [k,room]of Object.entries(DARK_ROOMS)){
  const list=fixtures(SCENES[k]);
  assert.deepEqual(list.map(f=>f.source),room.lamps);
  for(const f of list)assert.ok(f.r>0&&f.lift>=0&&f.x===f.source.x&&f.y===f.source.y);
 }
 for(const [room,n]of Object.entries({bakery:1,refuge:3,witchCourt:2,hearth:4,belfry:1,fenroad:1,archiveHall:2,rainStacks:9,letterpress:1,firstLeaf:9})){
  const lamps=fixtures(SCENES[room]);
  assert.equal(lamps.length,n,room);
  assert.equal(lamps,fixtures(SCENES[room]));
  assert.ok(lamps.every(f=>flameStrength({},f,true)>0));
 }
 assert.equal(incident({},SCENES.falls,{x:7,y:8}),undefined);
});
test('a sideways lamp still casts a full silhouette away from its wick',()=>{
 for(let i=0;i<128;i++){
  const x=Math.cos(i*Math.PI/64),y=Math.sin(i*Math.PI/64);
  const [a,b,c,d]=shadowAxes(x,y);
  assert.ok(a*d-b*c>.2);
  assert.ok((-c*x-d*y)<-.30);
 }
});
test('the actor draws in the original context outside a pool or on oversized surfaces, including deferred tools',()=>{
 const paint=wickPainter();
 for(const [s,c]of [[cave(),{}],[{...cave(),lanternOn:true},{getTransform:()=>({a:7.5,e:0,f:0})}]]){
  const before=progress(s);let n=0;
  const tool=paint(c,s,SCENES.netiCave,s.p,false,(ctx,defer,wick)=>{
   assert.equal(ctx,c);assert.equal(!!wick,s.lanternOn);
   return defer(()=>++n);
  },true);
  assert.equal(n,0);tool();assert.equal(n,1);assert.deepEqual(progress(s),before);
 }
});

test('only the quiet silhouette is sampled again, never the body, a turn, a hit, or a delayed foreground weapon',t=>{
 const old=globalThis.document;
 t.after(()=>{if(old)globalThis.document=old;else delete globalThis.document;});
 const surfaces=[];
 function surface(){
  const canvas={width:0,height:0};
  const ctx=new Proxy({canvas,globalAlpha:1,createLinearGradient(){return {addColorStop(){}};},
   getTransform(){return {a:2,e:0,f:0};},isContextLost(){return false;}},{get:(o,k)=>o[k]??(()=>{})});
  canvas.getContext=()=>ctx;return ctx;
 }
 const game=surface();
 globalThis.document={createElement(){const c=surface();surfaces.push(c);return c.canvas;}};
 const s=cave();assert.ok(use(s));tick(s,.025);s.clock=2;
 const map=SCENES.netiCave,paint=wickPainter(),drawn=[];
 const present=()=>paint(game,s,map,s.p,false,(c,defer)=>{
  drawn.push(c===game?'direct':'lit');
  return s.melee?defer(()=>drawn.push('grip')):null;
 },true);
 present();s.clock+=.016;present();
 assert.deepEqual(drawn,['lit','direct']);
 assert.deepEqual(surfaces.map(c=>c.canvas.width),[320,108,108,108]);
 s.face='left';present();s.clock+=.016;present();
 s.worn=true;present();s.worn=false;s.motion={};present();present();
 s.motion=null;s.melee={face:'down'};const front=present();
 assert.deepEqual(drawn.slice(2),['lit','direct','lit','lit','lit','lit']);
 front();assert.equal(drawn.at(-1),'grip');s.melee=null;
 present();s.clock+=.016;present();assert.deepEqual(drawn.slice(-2),['lit','direct']);
 s.clock-=.2;present();assert.equal(drawn.at(-1),'lit');
 assert.equal(surfaces.length,4);
});
