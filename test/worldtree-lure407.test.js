import test from 'node:test';
import assert from 'node:assert/strict';
import {loadCampaign,slingSight,aimedShot,shoot,tick,walk,progress} from '../worldtree-journey.js';
import {listener,hearStone,noticeFoe,observeFoe} from '../worldtree-foe-awareness.js';

const seed={v:1,scene:'falls',p:{x:5,y:7},face:'down',owned:['staff','bow'],
 dungeons:{cleared:['bow']},expedition:{bloom:true},purse:{stones:24}};
const wait=(s,n)=>{for(let i=0;i<n;i++)tick(s,.025);};
const atFalls=()=>{const s=loadCampaign(seed);wait(s,28);return s;};
const shelf=s=>s.foes.find(e=>e.id==='shelf');
const blank=()=>false,point=e=>e.p;
const peep=(s,ray,solid=blank)=>listener(s,ray,solid,point);

test('the same six steps at the falls draw pursuit on a quick shot, but an aimed miss turns the patrol away',()=>{
 const a=atFalls(),b=atFalls(),before=progress(b);
 const lane=slingSight(b,'down');
 assert.deepEqual(lane.to,{x:5,y:12});assert.deepEqual(lane.heard,{x:7,y:10});
 assert.deepEqual(progress(b),before);assert.equal(shelf(b).awareness,undefined);
 assert.equal(shoot(a,'down'),true);assert.equal(aimedShot(b,'down'),true);
 assert.deepEqual(a.inFlight,b.inFlight);
 assert.equal(a.shotReady,b.shotReady);
 for(const s of [a,b]){
  wait(s,7);assert.ok(!shelf(s).awareness);assert.equal(s.events.some(e=>e.type==='listen'),false);
  wait(s,3);
  const e=shelf(s);
  assert.equal(e.phase,'step');
  assert.equal(s.purse.stones,23);assert.equal(e.hp,e.spec.hp);
  if(s===a)assert.ok(!e.awareness);
  else{
   assert.equal(e.awareness.mode,'listen');assert.deepEqual(e.awareness.target,lane.to);
   const heard=s.events.filter(ev=>ev.type==='listen');
   assert.equal(heard.length,1);assert.equal(heard[0].t,s.events.find(ev=>ev.type==='slingImpact').t);
   assert.equal(heard[0].id,e.id);
  }
  wait(s,24);
  for(let i=0;i<6;i++){walk(s,'right');wait(s,7);}
  assert.deepEqual(s.p,{x:11,y:7});
 }
 assert.equal(shelf(a).awareness.mode,'hunt');
 assert.equal(shelf(b).awareness.mode,'listen');
 assert.ok(shelf(b).p.y>shelf(a).p.y);
 assert.deepEqual(progress(a),progress(b));
 assert.ok(!shelf(loadCampaign(progress(b))).awareness);
});
test('the whole two-tile patrol at the falls stays within earshot even for a slow drag',()=>{
 const s=atFalls();
 for(let i=0;i<360;i++){
  tick(s,.025);
  assert.ok(slingSight(s,'down').heard,'lost the response after '+s.clock);
 }
 assert.equal(s.purse.stones,24);
 assert.equal(s.events.some(e=>e.type==='listen'),false);
});
test('the patrol returns on its own, ignores repeated pebbles for five seconds, then can hear another',()=>{
 const s=atFalls(),ray=slingSight(s,'down');aimedShot(s,'down');wait(s,185);
 const e=shelf(s);
 assert.ok(!e.awareness);assert.ok(e.heardUntil>s.clock);
 // A clear, stationary hearing test at home, just before and after its cooldown.
 e.p={...e.ends[0]};e.phase='rest';
 assert.equal(peep(s,ray),undefined);
 s.clock=e.heardUntil;assert.equal(peep(s,ray).foe,e);
});
test('the nearest eligible listener turns once, without cancelling a committed attack, hit or sighting',()=>{
 const s=atFalls(),ray=slingSight(s,'down'),e=shelf(s);
 s.foes=[e,{...e,p:{x:5,y:11},id:'nearby'}];
 assert.equal(peep(s,ray).foe.id,'nearby');
 s.foes[1].phase='wind';
 hearStone(s,ray,blank,point);
 assert.equal(s.foes[1].phase,'wind');assert.ok(!s.foes[1].awareness);
 assert.equal(e.awareness.mode,'listen');assert.ok(e.until<=s.clock+.18);
 s.clock=e.lookAt;observeFoe(s,e,{x:7,y:9},blank,e.p);
 assert.equal(e.awareness.mode,'hunt');assert.equal(e.awareness.visible,true);
 assert.equal(peep(s,ray),undefined);
 const u=atFalls(),f=shelf(u);
 hearStone(u,ray,blank,point);noticeFoe(u,f,u.p);
 assert.equal(f.awareness.mode,'hunt');assert.deepEqual(f.awareness.target,u.p);
});
test('no lure through cover, into a gate, off the leash or into water, duels, mechanisms, and sentry trials',()=>{
 const s=atFalls(),ray=slingSight(s,'down'),e=shelf(s);
 const no=(a,b=ray,block=blank)=>assert.equal(peep(a,b,block),undefined);
 no(s,ray,p=>p.x===6&&p.y===11);no(s,ray,p=>p.y===12);
 for(const mod of [{hit:'target'},{counter:true},{boss:true},{shelfBell:true},{surface:'water'},{surface:'foe'},
  {surface:'shield'},{surface:'cloth'},{to:{x:5,y:9}}])no(s,{...ray,...mod});
 for(const mod of [{watch:{}},{gauntlet:{}},{expedition:null},{uros:{hp:1}},{relicBoss:{hp:5}},
  {scene:'relic-bow-east'},{scene:'secretBow'}])no({...s,...mod});
 for(const mod of [{hp:0},{kind:'wizard'},{ends:[{x:13,y:11}]},{p:{x:10,y:12}},{p:{x:5,y:12}},
  {sentry:true},{id:'inspection-drone'},{guardian:true},{warden:true},{id:'loft-shield'},{shove:{}},
  {hook:{}},{phase:'strike'},{phase:'stun'},{awareness:{mode:'hunt'}}])no({...s,foes:[{...e,...mod}]});
 // A blocked tile is never selected. The audible footprint is just short
 // of a solid prop's collision face.
 const hit=peep(s,{...ray,surface:'wood',to:{x:5,y:11.55}},p=>p.y===12);
 assert.deepEqual(hit.target,{x:5,y:11});
});
test('a moving intercept or an alert between preview and landing cancels the lure',()=>{
 for(const intercepted of [false,true]){
  const s=atFalls(),e=shelf(s);
  assert.ok(slingSight(s,'down').heard);
  assert.ok(aimedShot(s,'down'));
  if(intercepted){
   const f={...e,id:'crossing',p:{x:5,y:10},ends:[{x:5,y:10},{x:6,y:10}],until:s.clock+1};
   s.foes.push(f);
  }else noticeFoe(s,e,s.p);
  wait(s,12);
  assert.equal(s.events.some(ev=>ev.type==='listen'),false);
  assert.equal(s.aimedEnd,null);
  if(intercepted)assert.notEqual(s.events.find(ev=>ev.type==='slingImpact').surface,'earth');
 }
});
