import test from 'node:test';
import assert from 'node:assert/strict';
import {game,progress} from '../worldtree-journey.js';
import {roomComposition,fitComposition,unobstructedFrame} from '../worldtree-framing.js';
import {duelClear} from '../worldtree-duel-view.js';
import {launchFoe} from '../worldtree-rebound.js';
import {foePosition} from '../worldtree-journey-combat.js';

// Isolated, constructed layout models; no native campaign state is changed.
function encounter(){
 const s=game({v:1,scene:'lake',p:{x:10,y:10},owned:['staff','bow','sword','rope','shroud','crown'],water:{lake:3},hp:6});
 Object.assign(s.foes[0],{p:{x:11,y:11},phase:'wind',targets:[{x:10,y:10},{x:9,y:10},{x:11,y:10},{x:10,y:9},{x:10,y:11}]});
 Object.assign(s.foes[1],{awareness:{visible:true}});
 return s;
}
const layouts=[
 [360,640,{hud:{left:10,right:200,top:10,bottom:108,width:190},start:{left:279,right:350,top:10,bottom:58,width:71},pad:{left:10,right:146,top:488,bottom:630,width:136},thumb:{left:206,right:350,top:488,bottom:630,width:144},boss:{left:204,right:350,top:66,bottom:88,width:146}}],
 [568,320,{hud:{left:16,right:208,top:16,bottom:108,width:192},start:{left:479,right:552,top:16,bottom:58,width:73},pad:{left:16,right:154,top:168,bottom:306,width:138},thumb:{left:396,right:552,top:174,bottom:306,width:156},boss:{left:396,right:552,top:66,bottom:88,width:156}}],
 [960,640,{hud:{left:16,right:208,top:16,bottom:108,width:192},start:{left:873,right:944,top:16,bottom:58,width:71},boss:{left:403,right:558,top:9,bottom:38,width:155}}]
];
const closeBase=(w,h)=>({tile:Math.max(w/25,h/17,Math.min(w/7.7,h/7.9,Math.max(w/15,h/10.3))),left:3.85,top:2.8});

test('the north-bank fight reserves the guardian, noticed support, actual warnings and nearby counterweight before the water view',()=>{
 const s=encounter(),before=structuredClone(s),saved=progress(s),c=roomComposition(s,s.p);
 assert.equal(c.id,'sentry-fight');assert.equal(c.context,'sluice-guardian');
 assert.ok(c.liveLandmarks.some(b=>b.id==='guardian:sluice-stone'));
 assert.ok(c.liveLandmarks.some(b=>b.id==='ordinary:sluice-bead'));
 assert.equal(c.liveLandmarks.filter(b=>b.id==='guardian-aim:sluice-stone').length,5);
 assert.ok(c.liveLandmarks.some(b=>b.id==='sluice-weight'&&b.left<9&&b.right>10));
 assert.deepEqual(s,before);assert.deepEqual(progress(s),saved);
});

test('the whole lake fight fits at close range outside the viewport edges and measured touch controls',()=>{
 const s=encounter();
 for(const[w,h,controls]of layouts){
  const c=roomComposition(s,s.p),space=unobstructedFrame(w,h,controls),base=closeBase(w,h),frame=fitComposition(base,space,c);
  assert.ok(c.landmarks,'reserve the fight instead of the western ford');
  assert.ok(duelClear(frame,space,c),w+'x'+h+' whole figures and real danger tiles');
  assert.ok(frame.tile>=base.tile*.7,'keep a nearby fight rather than a whole-map overview');
 }
});

test('the close guardian support remains visible while watching its partner rather than noticing Butter',()=>{
 const s=encounter();s.foes[1].awareness=null;
 const before=structuredClone(s),c=roomComposition(s,{x:10,y:9});
 assert.ok(c.liveLandmarks.some(b=>b.id==='ordinary:sluice-bead'),'the healing partner is part of this nearby fight even before it notices Butter');
 assert.equal(c.liveLandmarks.filter(b=>b.id==='ordinary:sluice-bead').length,1);
 for(const[w,h,controls]of layouts){const space=unobstructedFrame(w,h,controls);assert.ok(duelClear(fitComposition(closeBase(w,h),space,c),space,c));}
 assert.deepEqual(s,before);
});

test('committed player arrival and low-health nine-tile attacks share the existing combat fit',()=>{
 const s=encounter(),e=s.foes[0];e.hp=3;
 e.targets=Array.from({length:9},(_,n)=>({x:10+n%3-1,y:11+Math.floor(n/3)-1}));
 s.motion={from:{x:10,y:10},to:{x:11,y:10},face:'right',start:0,duration:.16};
 const before=structuredClone(s),c=roomComposition(s,s.p);
 assert.equal(c.id,'sentry-fight');assert.equal(c.context,'sluice-guardian');
 assert.equal(c.landmarks.filter(b=>b.id==='guardian-aim:sluice-stone').length,9);
 assert.ok(c.landmarks.some(b=>b.id==='arrival'&&b.right>12));
 for(const[w,h,controls]of layouts){const space=unobstructedFrame(w,h,controls);assert.ok(duelClear(fitComposition(closeBase(w,h),space,c),space,c));}
 assert.deepEqual(s,before);
});

test('a real isolated weight launch keeps the moving guardian visible throughout its recoil without advancing the model',()=>{
 const s=encounter(),e=s.foes[0];
 launchFoe(s,e,'right',e.p,p=>p.x>13,'weight');assert.equal(e.phase,'tumble');
 for(const clock of [0,.06,.13,.258]){
  s.clock=clock;const before=structuredClone(s),at=foePosition(e,s.clock),c=roomComposition(s,s.p);
  assert.equal(c.context,'sluice-guardian');
  const body=c.liveLandmarks.find(b=>b.id==='guardian:sluice-stone');assert.ok(body.left<at.x&&body.right>at.x+1);
  for(const[w,h,controls]of layouts){const space=unobstructedFrame(w,h,controls);assert.ok(duelClear(fitComposition(closeBase(w,h),space,c),space,c));}
  assert.deepEqual(s,before);
 }
});

test('an incoming committed step prepares the lake fight before the current position reaches its approach',()=>{
 const s=encounter();s.p={x:11,y:8.8};s.motion={from:{x:11,y:8},to:{x:11,y:9},face:'down',start:0,duration:.16};
 const c=roomComposition(s,s.p);assert.equal(c.context,'sluice-guardian');assert.ok(c.landmarks.some(b=>b.id==='arrival'));
});

test('safe cache inspection, distant arrival and an old defeated guardian keep their existing exploration framing',()=>{
 const s=encounter();s.foes[1].awareness=null;
 const cache={kind:'coinChest',id:'sluice-bank',x:9,y:8};
 assert.equal(roomComposition(s,{x:10,y:8},cache).id,'cache-inspect');
 assert.equal(roomComposition(s,{x:16,y:4}),null);
 Object.assign(s.foes[0],{hp:0,hitAt:-5,phase:'gone'});
 assert.equal(roomComposition(s,s.p).id,'lake-ford');
});

test('a nearby real cache and the guardian result tail retain the same figure reservations without revealing distant enemies',()=>{
 const s=encounter(),cache={kind:'coinChest',id:'sluice-bank',x:9,y:8};
 const c=roomComposition(s,{x:9,y:9},cache);assert.equal(c.context,'sluice-guardian');assert.ok(c.landmarks.some(b=>b.id==='cache:sluice-bank'));
 Object.assign(s.foes[0],{hp:0,phase:'gone',hitAt:s.clock});
 const tail=roomComposition(s,s.p);assert.equal(tail.context,'sluice-guardian');
 s.clock+=.81;s.foes[1].awareness=null;assert.equal(roomComposition(s,s.p).id,'lake-ford');
 s.scene='hearth';assert.notEqual(roomComposition(s,s.p)?.context,'sluice-guardian');
});
