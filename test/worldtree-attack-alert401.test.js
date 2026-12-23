import test from 'node:test';
import assert from 'node:assert/strict';
import {linkRun,parries} from '../worldtree-link-practice.js';
import {slingOpeningTarget,pressSling,tick} from '../worldtree-journey.js';
import {attackAlerts,alertPosition,windingUp} from '../worldtree-attack-alert.js';
import {staffCounterCue} from '../worldtree-strikes.js';
import {explorationScale} from '../worldtree-camera.js';
import {practiceView} from '../worldtree-practice-view.js';

const view={tile:32,offsetX:0,offsetY:0,frame:{viewport:{width:680,height:440},controls:{}}};
const body=e=>({e,where:e.p,top:(e.p.y-.95)*32});
const wind={hp:3,kind:'drone',phase:'wind',since:0,until:1,p:{x:8,y:6}};
function paint(foes,time,target=null,quiet=false){
 const red=[],gold=[],sizes=[];
 let depth=0;
 const c=new Proxy({
  save(){depth++;},restore(){depth--;},
  scale(x,y){if(depth===2)sizes.push([x,y]);},
  fill(){
   if(this.fillStyle==='#f4483f')red.push(1);
   if(this.fillStyle==='#ffbf39')gold.push(1);
  }
 },{get:(o,k)=>o[k]??(()=>{})});
 attackAlerts(c,foes.map(body),{x:10,y:10},time,target,quiet,view);
 assert.equal(depth,0);
 return {red:red.length,gold:gold.length,sizes};
}

test('wind-up begins with the real warning, outlasts the last safe shot, and ends on release',()=>{
 const s=linkRun(parries[1]),drone=s.foes.find(e=>e.id===parries[1].interrupt);
 const phases=new Set();
 for(let t=0;t<80;t++){
  const before=structuredClone(s),target=slingOpeningTarget(s,true);
  for(const quiet of [true,false]){
   const {red,gold}=paint([drone],s.clock,target,quiet);
   assert.equal(red,Number(drone.phase==='wind'));
   assert.equal(gold,target===drone?2:0);
   phases.add([drone.phase,red,gold].join('/'));
  }
  assert.deepEqual(s,before);
  tick(s,.025);
 }
 assert.deepEqual([...phases],['rest/0/0','wind/1/2','wind/1/0','strike/0/0']);
 assert.ok(s.pulses.some(p=>p.fired));
});

test('an unavailable shot leaves the warning, an actual interruption removes it immediately',()=>{
 const s=linkRun(parries[1]);
 for(let i=0;i<31;i++)tick(s,.025);
 const e=slingOpeningTarget(s,true);
 assert.equal(e.kind,'drone');
 assert.equal(slingOpeningTarget(s),null);
 const stones=s.purse.stones;s.purse.stones=0;
 const target=slingOpeningTarget(s,true);
 assert.equal(target,null);
 const bare=paint([e],s.clock,target);
 assert.equal(bare.red,1);assert.equal(bare.gold,0);
 s.purse.stones=stones;
 const grip={id:1,single:false,opening:true};
 assert.ok(pressSling(s,grip));
 for(let i=0;i<20&&e.phase==='wind';i++)tick(s,.025,null,false,false,grip);
 assert.ok(s.acorn);
 assert.equal(paint([e],s.clock,e).red,0,'a stale target cannot prolong a cancelled attack');
});

test('support, deception, defeated or cancelled actions cannot claim a warning',()=>{
 for(const patch of [{hp:0},{sunk:true},{phase:'rest'},{phase:'stun'},{phase:'step'},
  {phase:'weave',healing:'ally'},{phase:'strike'},{phase:'tumble'},{warden:true,fooled:true},
  {phase:'gone'},{phase:'resting'},{since:NaN},{until:NaN},{since:.6},{until:.5}]){
  const e={...wind,...patch};
  assert.deepEqual(paint([e],.5,e),{red:0,gold:0,sizes:[]});
 }
 for(const kind of ['drone','raccoon','fork','raider','pumpkin','stone','bear','drop','wizard','guard']){
  const e={...wind,kind};
  assert.ok(windingUp(e,0));
  assert.equal(windingUp(e,1),false);
  for(const t of [0,.08,.55,.66,.68,.88,.98,.995]){
   const a=paint([e],t,e),b=paint([e],t,e,true);
   assert.equal(a.red,staffCounterCue(e,t)?2:1);
   assert.equal(a.gold,2);assert.equal(b.red,a.red);assert.equal(b.gold,a.gold);
   assert.deepEqual(b.sizes[0],[1,1]);
   if(t===.08)assert.ok(a.sizes[0][1]>1);
  }
 }
 const other={...wind,p:{x:4,y:6}};
 const both=paint([wind,other],.3,other);
 assert.equal(both.red,2);assert.equal(both.gold,2);
});

test('keep a clear shoulder in vertical melee, even when a second warning or HUD occupies one side',()=>{
 const e={...wind,kind:'raccoon'},hero={x:e.p.x,y:e.p.y-1},foe=body(e);
 const a=alertPosition(foe,hero,view);
 assert.ok(a.left>(hero.x+.5)*32+26);
 const b=alertPosition(foe,hero,view,[a]);
 assert.ok(b.right<(hero.x+.5)*32-26);
 assert.deepEqual(alertPosition(foe,hero,{...view,frame:{...view.frame,score:a}}),b);
 const screen={left:0,right:680,top:0,bottom:440};
 assert.equal(alertPosition(foe,hero,{...view,frame:{...view.frame,score:screen}}),undefined);
 assert.equal(alertPosition(foe,hero,{...view,offsetX:-400}),undefined);
});

test('the keyboard drill fits the full warning above Butter with the score at either edge',()=>{
 for(const [width,height] of [[568,320],[915,490],[916,490],[921,500],[1200,440],[1366,768]]){
  const l=parries[1],p={x:l.x,y:l.y},scale=explorationScale(width,height);
  const score={left:width/2-166,right:width/2+166,top:width>915?16:height-74};
  score.bottom=score.top+58;
  const frame={viewport:{width,height},controls:{},score};
  const start={tile:scale,left:p.x+.5-width/2/scale,top:p.y+.12-height/2/scale};
  const {tile,left,top}=practiceView(start,l,p,frame);
  for(const head of [191,193,195]){
   const pos=alertPosition({e:wind,where:{x:17,y:7},top:head},p,{tile,offsetX:-tile*left,offsetY:-tile*top,frame});
   assert.ok(pos);
   assert.ok(score.top>height/2?pos.bottom<score.top:pos.top>score.bottom);
   assert.ok((p.y+.88-top)*tile<(width>915?height:score.top));
  }
 }
});

test('a hovering antenna cannot flip the warning between shoulders under the drill strip',()=>{
 const e={...wind,p:{x:17,y:7}},hero={x:17,y:10};
 const frame={viewport:{width:568,height:320},controls:{},score:{left:176,right:445,top:16,bottom:68}};
 const v={tile:568/15,offsetX:-385,offsetY:-148,frame};
 const centers=new Set();
 for(const top of [191,192,193,194,195,194,193,192,191]){
  const pos=alertPosition({e,where:e.p,top},hero,v);
  assert.ok(pos.top>=70);
  assert.ok(pos.cx<(17.5*v.tile+v.offsetX));
  centers.add(pos.cx);
 }
 assert.equal(centers.size,1);
});

test('a partly cropped sentry or raider retains an in-frame warning four tiles north',()=>{
 const tile=568/15,frame={viewport:{width:568,height:320},controls:{}};
 for(const [kind,x,y,top,offsetX,offsetY]of [['drone',17,7,193,-385,-256],['raider',8,8,230,-44,-294]]){
  const v={tile,frame,offsetX,offsetY},hero={x,y:y+4};
  const foe={where:{x,y},e:{...wind,kind},top};
  const pos=alertPosition(foe,hero,v),center=(x+.5)*tile+offsetX;
  assert.ok(pos.top>=2&&pos.bottom<=(y+.88)*tile+offsetY);
  assert.ok(pos.left>center+20&&pos.left<center+35);
  assert.equal(alertPosition(foe,hero,{...v,offsetY:offsetY-75}),undefined);
 }
});

test('the bow keeper can charge behind a chest prompt without losing its warning',()=>{
 const frame={viewport:{width:568,height:320},controls:{
  pad:{left:16,right:160,top:162,bottom:306},thumb:{left:396,right:552,top:174,bottom:306}
 }};
 const v={tile:568/15,offsetX:-347,offsetY:-71,frame};
 const prompt={left:196,right:371,top:258,bottom:306},hero={x:16,y:6};
 const foe={where:{x:16,y:10},top:289,e:wind};
 const free=alertPosition(foe,hero,v);
 assert.ok(free.top>=prompt.top&&free.bottom<=prompt.bottom);
 for(const top of [287,289,291]){
  const pos=alertPosition({...foe,top},hero,{...v,prompt});
  assert.ok(pos.bottom<prompt.top&&pos.top>195);
  assert.equal(pos.cx,16.5*v.tile+v.offsetX);
 }
 assert.deepEqual(alertPosition(foe,hero,v),free);
});

test('keep the warning over the guard helmet and clear of the raised antenna in either facing',()=>{
 const tile=568/15,frame={viewport:{width:568,height:320},controls:{}};
 const guard={where:{x:6,y:10},top:297,e:{...wind,kind:'guard'}};
 const near=alertPosition(guard,{x:7,y:10},{tile,frame,offsetX:-6,offsetY:-218});
 assert.ok(Math.abs(near.cx-(6.5*tile-6))<tile*.5);
 assert.ok(near.right<7.5*tile-6-26*tile/32);
 for(const side of [-1,1]){
  const drone={where:{x:17,y:7},top:193,e:{...wind,face:side===1?'right':'left'}};
  const pos=alertPosition(drone,{x:17+4*side,y:7},{tile,frame,offsetX:-385,offsetY:-105});
  assert.ok((pos.cx-(17.5*tile-385))*side>0);
 }
});
