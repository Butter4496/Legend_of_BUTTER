import test from 'node:test';
import assert from 'node:assert/strict';
import {recordingCanvas} from '../tools/worldtree-vigor-fixtures.mjs';
import {game} from '../worldtree-journey.js';
import {SCENES} from '../worldtree-journey-world.js';
import {relicAttackPlan} from '../worldtree-relic-attack-plan.js';
import {relicDuelGround,relicDuelAir} from '../worldtree-relic-duel-effects.js';
import {relicChargeAir,relicHazardGround} from '../worldtree-relic-telegraph-art.js';
import {rootUnder,rootOver} from '../worldtree-roots-art.js';
import {archiveUnder,archiveEffects} from '../worldtree-archive-art.js';
import {groundPixel} from '../worldtree-patrol.js';

const owned=['staff','bow','sword','rope','shroud','crown'];
function arena(id){
 return game({v:1,scene:id==='uros'?'heartwell':'relic-'+id+'-boss',owned:[...owned],intro:3,p:{x:11,y:10},
  root:{altar:true,shown:true,cooled:true,crossed:true},witch:{ties:['rootspan']},court:{inside:true,glass:true,procession:true}},{campaign:true});
}
function paint(fn){
 const {context,calls}=recordingCanvas();
 fn(context);
 assert.equal(calls.filter(a=>a[0]==='save').length,calls.filter(a=>a[0]==='restore').length);
 assert.ok(calls.flat().every(n=>typeof n!=='number'||Number.isFinite(n)));
 return calls;
}
const ink=(trace,color)=>trace.some(([k,,v])=>k==='set'&&v===color);
const shapes=trace=>trace.some(([k])=>k==='fill'||k==='stroke');
const decals=trace=>['#a40f487e','#ff812c83','#ff7b356f','#42233cce','#99424b26'].some(color=>ink(trace,color));
const wind=(s,attack)=>{
 const b=s.relicBoss;
 Object.assign(b,{p:{x:12,y:8},phase:'wind',attack,attackAt:{...s.p},face:'down',since:0,until:1,round:1});
 b.plan=relicAttackPlan(SCENES[s.scene],b);s.clock=.7;
 return b;
};

test('all relic windups retain the casting signal but default to no zones or permanent player foot ring',t=>{
 // Miniature SVG paths are recorded but not rasterized in Node.
 if(!globalThis.Path2D){
  globalThis.Path2D=class {};
  t.after(()=>{delete globalThis.Path2D;});
 }
 const cast={staff:['rush','rain'],bow:['rail','rush'],sword:['cleave','scorch','campfire'],
  rope:['pendulum','chain'],shroud:['pounce'],crown:['gold','fan']};
 for(const [id,moves] of Object.entries(cast))for(const attack of moves){
  const s=arena(id),map=SCENES[s.scene],b=wind(s,attack),before=structuredClone(b);
  for(const quiet of [false,true]){
   const ground=art=>paint(c=>relicDuelGround(c,s,map,quiet,art,s.p,18));
   assert.equal(decals(ground({})),false,attack);
   assert.equal(decals(ground({attackRanges:false})),false,attack);
   const assisted=ground({attackRanges:true});
   assert.ok(ink(assisted,'#42233cce'),attack);
   if(['cleave','rush','rain','scorch','pendulum','pounce'].includes(attack))assert.ok(ink(assisted,'#a40f487e'),attack);
   const tells=[];
   const air=paint(c=>relicDuelAir(c,s,map.relicDungeon,quiet,{},s.p,18,tells));
   assert.ok(tells.length&&shapes(air),attack);
   assert.equal(decals(air),false,attack);
  }
  assert.deepEqual(b,before);
 }
});

test('falling attacks cross release without a jump, disappear on contact and never follow a moving target',()=>{
 for(const [id,attack] of [['sword','scorch'],['staff','rain']]){
  const s=arena(id),b=wind(s,attack),h=b.plan.hazards[0],p=groundPixel(h.at);
  const first=()=>paint(c=>relicChargeAir(c,s,b,true,19)).find(a=>a[0]==='translate'&&a[1]===p.x);
  s.clock=.4;assert.equal(first(),undefined);
  s.clock=b.until;const atRelease=first();assert.ok(atRelease&&atRelease[2]<p.y);
  s.p.x+=2;
  const live={...h,start:b.until+h.wait,end:b.until+h.wait+h.duration,flashed:false};
  b.hazards=[live];b.phase='recover';
  assert.deepEqual(first(),atRelease);
  s.clock=live.start-.001;assert.ok(Math.abs(first()[2]-p.y)<.4);
  live.flashed=true;assert.equal(first(),undefined);
  s.clock=live.start+.02;
  for(const quiet of [false,true]){
   const draw=ranges=>paint(c=>relicHazardGround(c,s,b,live,quiet,ranges));
   assert.ok(shapes(draw(false)));assert.ok(!decals(draw(false)));
   if(attack==='scorch'){
    live.hit=true;live.nextHit=s.clock+1.35;
    assert.ok(ink(draw(false),'#fa7344'));assert.ok(!decals(draw(false)));
    assert.ok(ink(draw(true),'#99424b26'));
    s.clock=live.nextHit;assert.ok(ink(draw(false),'#fa7344'));
    s.clock=live.start+.02;
   }
  }
  s.clock=live.end;
  assert.ok(!shapes(paint(c=>relicHazardGround(c,s,b,live))));
 }
});

test('the delayed impact after the final lunge has a distinct cue until it lands',()=>{
 const s=arena('shroud'),b=s.relicBoss;
 const h={at:{...b.p},start:.7,end:.94,kind:'landing',radius:1.5,flashed:false};
 b.hazards=[h];b.phase='hunt';s.clock=.4;
 function signals(){
  const tells=[];
  paint(c=>relicDuelAir(c,s,SCENES[s.scene].relicDungeon,true,{},s.p,20,tells));
  return tells;
 }
 assert.ok(signals().length);
 h.flashed=true;s.clock=h.start;assert.deepEqual(signals(),[]);
});

test('Uros seeds descend in front at both motion settings, with only opt-in ground guides',()=>{
 const s=arena('uros'),b=s.uros;
 const m={...s.p,fire:1,fell:false},p=groundPixel(m);
 b.phase='rain';b.marks=[m];s.clock=.65;
 const before=structuredClone(b);
 for(const quiet of [false,true]){
  const ground=ranges=>paint(c=>rootUnder(c,s,quiet,s.p,17,ranges));
  assert.ok(!decals(ground()));assert.ok(ink(ground(true),'#a40f487e'));
  const tip=()=>paint(c=>rootOver(c,s,quiet,s.p,null,17,[])).find(a=>a[0]==='translate'&&a[1]===p.x);
  const start=tip();assert.ok(start&&start[2]<p.y-35);
  s.clock=.999;assert.ok(Math.abs(tip()[2]-p.y)<.4);
  m.fell=true;assert.equal(tip(),undefined);
  m.fell=false;s.clock=.65;
 }
 assert.deepEqual(b,before);
 b.phase='rootWind';b.marks=[];b.until=1;
 const arcs=ranges=>paint(c=>rootUnder(c,s,false,s.p,32,ranges)).filter(a=>a[0]==='arc');
 assert.equal(arcs().length,0);assert.ok(arcs(true).length);
 b.phase='rootWave';b.wave={origin:{...b.p},radius:2,hit:false};
 assert.ok(arcs().length,'a travelling wave is a live attack');
 const wave=ranges=>paint(c=>rootUnder(c,s,false,s.p,17,ranges));
 assert.ok(ink(wave(),'#fff2b5')&&!ink(wave(),'#dd485951'));
 assert.ok(ink(wave(true),'#dd485951'));
});

test('a vertical volley keeps both tips distinct, and the rear seed passes behind Butter',()=>{
 const s=arena('uros'),b=s.uros,p=groundPixel(s.p);
 const first={...s.p,fire:1},next={...s.p,y:s.p.y+1,fire:1.18},rear={...s.p,y:s.p.y-1,fire:1.33};
 b.phase='rain';b.marks=[first,next,rear];s.clock=.86;
 const air=quiet=>paint(c=>rootOver(c,s,quiet,s.p,null,17,[]));
 const tips=quiet=>air(quiet).filter(([op,x])=>op==='translate'&&Math.abs(x-p.x)<24&&x>0);
 for(const quiet of [false,true]){
  const pair=tips(quiet);
  assert.equal(pair.length,2);assert.ok(pair[1][1]-pair[0][1]>20);
  assert.ok(ink(paint(c=>rootUnder(c,s,quiet,s.p,17)),'#d3404a'));
  first.fell=true;assert.deepEqual(tips(quiet),[pair[1]]);
  s.clock=next.fire-.0001;
  const [,x,y]=tips(quiet)[0];
  assert.ok(Math.abs(x-p.x)<.01&&Math.abs(y-groundPixel(next).y)<.04);
  first.fell=false;s.clock=.86;
 }
});

test('archive presses announce the lock, while moving sheets preserve their gap without painting lanes',()=>{
 for(const quiet of [false,true])for(const book of [false,true]){
  const p={x:14,y:8},e={book,at:p,aim:p,from:p,phase:'track',since:0,until:1};
  const s={clock:.55,scene:book?'firstLeaf':'letterpress',archive:{clasps:0},compositor:e,p,events:[]};
  const draw=ranges=>paint(c=>archiveUnder(c,s,quiet,SCENES[s.scene],ranges));
  function signals(){
   const tells=[];
   paint(c=>archiveEffects(c,s,quiet,p,18,tells));
   return tells.length;
  }
  assert.equal(signals(),0);assert.ok(!decals(draw()));
  e.phase='poise';assert.ok(signals());assert.ok(!decals(draw()));assert.ok(ink(draw(true),'#a40f487e'));
  e.phase='ground';assert.equal(signals(),0);
  if(!book)continue;
  for(const clasps of [1,2])for(const phase of ['ruffle','fan']){
   s.archive.clasps=clasps;e.phase=phase;e.gap=clasps===1?9:7;
   const plain=draw(),help=draw(true),color=phase==='fan'?'#cf425349':'#cf42532e';
   assert.ok(!ink(plain,color)&&ink(help,color));
   assert.ok(!plain.some(a=>a[0]==='setLineDash')&&help.some(a=>a[0]==='setLineDash'));
   const rows=plain.filter(a=>a[0]==='translate'&&Math.abs(a[2]%32-.88*32)<1e-6).map(a=>Math.round(a[2]/32-.88));
   assert.deepEqual(rows,[5,6,7,8,9,10,11].filter(n=>n!==e.gap));
  }
 }
});
