import test from 'node:test';
import assert from 'node:assert/strict';
import {game,progress,tick,attack,quickBow,pressDirection,equip,groundRush,use} from '../worldtree-journey.js';
import {contactPause} from '../worldtree-finisher.js';
import {STAFF} from '../worldtree-strikes.js';
import {DIRECTIONS} from '../worldtree-world.js';

const intervals=[1/120,1/60,1/30,.1,.12];
const pass=(s,time,dt=1/60)=>{for(let left=time;left>1e-8;left-=dt)tick(s,Math.min(left,dt));};
const hits=s=>s.events.filter(e=>e.type==='foeHit'||e.type==='foeDown');
const winds=s=>s.events.filter(e=>e.type==='staffWind'||e.type==='swordWind');
const field=(options={})=>game({v:1,intro:3,scene:'southwall',p:{x:6,y:7},owned:['staff','bow'],equipped:'bow',dungeons:{cleared:['staff','bow']},face:'right',...options});

test('a short dash-to-attack tap catches the actual orchard patrol after its landing, even in long frames',()=>{
 for(const dt of intervals)for(const sword of [false,true]){
  const owned=sword?['staff','bow','sword']:['staff','bow'];
  const s=field({owned,dungeons:{cleared:owned}}),before=progress(s);
  assert.ok(quickBow(s));const ready=s.dashReady;pass(s,.06,dt);
  assert.ok(attack(s));assert.ok(attack(s));assert.equal(s.melee,null);
  pass(s,.16,dt);assert.deepEqual(s.p,{x:9,y:7});assert.equal(winds(s).length,1);
  assert.equal(s.melee.weapon,sword?'sword':'staff');assert.ok(s.melee.landing>s.clock);
  pass(s,.27,dt);const [floor,follow]=hits(s);
  assert.deepEqual(hits(s).map(e=>e.cause),['collision',sword?'sword':'staff']);
  assert.ok(follow.linked);assert.ok(follow.t>floor.t);assert.equal(follow.type,'foeDown');
  assert.equal(s.purse.drops.size,1);assert.equal(s.dashReady,ready);assert.equal(s.equipped,before.equipped);
  assert.equal(s.buffer,null);assert.ok(s.attackReady>=follow.t+STAFF.recovery-STAFF.wind-1e-8);
 }
});
test('one unassisted dash still does exactly one impact, and aiming away cannot hit the landing spot',()=>{
 for(const turn of [false,true]){
  const s=field();quickBow(s);pass(s,.06);
  if(turn){attack(s);pressDirection(s,'up',1);}
  pass(s,.44);assert.equal(s.foes[0].hp,1);assert.deepEqual(hits(s).map(e=>e.cause),['collision']);
  if(turn)assert.equal(s.melee.face,'up');else assert.equal(s.melee,null);
 }
});
test('buffered ground contacts keep full travel on all axes and link once on a stationary heavy contact',()=>{
 for(const face of Object.keys(DIRECTIONS))for(const dt of intervals){
  const s=field({scene:'works',p:{x:18,y:8},face}),[dx,dy]=DIRECTIONS[face];
  const drone=s.foes.find(e=>e.kind==='drone');s.foes=[drone];
  Object.assign(drone,{p:{x:s.p.x+dx*3,y:s.p.y+dy*3},phase:'rest',until:99});
  assert.ok(quickBow(s));pass(s,.01,dt);attack(s);pass(s,.47,dt);
  assert.deepEqual(s.p,{x:18+dx*2,y:8+dy*2});assert.equal(winds(s).length,1);
  assert.deepEqual(hits(s).map(e=>e.cause),['bow','staff']);assert.ok(hits(s)[1].linked);
 }
});
test('one landing strike per overlapping body, never a protection bypass on a different bystander',()=>{
 const s=field(),e=s.foes[0],second=structuredClone(e);second.id='overlap';s.foes=[e,second];
 quickBow(s);pass(s,.05);attack(s);pass(s,.31);
 const other={...e,id:'bystander',hp:2,p:{x:10,y:7},phase:'rest',shove:null,hurtAt:s.clock,hurtUntil:s.clock+.42,until:99};
 s.foes.push(other);pass(s,.26);assert.deepEqual(s.foes.map(e=>e.hp),[0,0,2]);
 assert.equal(hits(s).filter(e=>e.linked).length,2);assert.equal(s.purse.drops.size,2);
});
function mine(sword=false){
 const owned=sword?['staff','bow','sword']:['staff','bow'];
 const s=field({scene:'gallery',p:{x:15,y:8},latches:['practice'],owned,dungeons:{cleared:['bow']}});
 pass(s,.1);assert.ok(quickBow(s));return s;
}
test('one tap before or just after the mine wall impact can finish the struck neighbour, including on long frames',()=>{
 for(const dt of intervals)for(const sword of [false,true])for(const delay of [.075,.435]){
  const s=mine(sword),ready=s.dashReady;
  pass(s,delay,dt);assert.ok(attack(s));pass(s,delay>.4?.2:.4,dt);
  const [bump,wall,finish]=hits(s);
  assert.deepEqual(hits(s).map(e=>[e.id,e.cause]),[
   ['ore-pebble','collision'],['ore-runner','collision'],['ore-pebble',sword?'sword':'staff']
  ]);
  assert.ok(bump.t<wall.t&&wall.t<finish.t&&finish.linked);
  assert.equal(winds(s).length,1);assert.equal(s.dashReady,ready);
  assert.ok(s.trails.oreChute);assert.equal(s.cleared.has('ore-pebble'),true);
 }
});
test('the mine follow requires the tap, the lane, the exact wound and ordinary physical reach',()=>{
 for(const mode of ['no tap','turn','protected','other injury','out of reach','reload']){
  const s=mine(),other=s.foes.find(e=>e.id==='ore-pebble');
  if(mode==='protected')Object.assign(other,{hurtAt:s.clock,hurtUntil:1});
  pass(s,.075);
  if(mode!=='no tap')attack(s);
  if(mode==='turn')pressDirection(s,'up',1);
  pass(s,.23);
  assert.equal(other.hp,mode==='protected'?3:1);
  if(mode==='other injury')Object.assign(other,{hurtAt:s.clock,hurtUntil:s.clock+.42});
  if(mode==='out of reach')other.p={x:17,y:8};
  const end=mode==='reload'?game(progress(s)):s;
  pass(end,.4);
  assert.ok(!end.cleared.has('ore-pebble'));
  assert.equal(hits(end).filter(e=>e.linked).length,0);
 }
});
test('a walking dash request keeps a quick swipe to Attack until the final ground joint',()=>{
 const s=field({scene:'works',p:{x:12,y:8}});
 pressDirection(s,'right',1);pass(s,.03);quickBow(s);attack(s);assert.equal(s.buffer.follow,'staff');
 pass(s,.40);assert.deepEqual(s.p,{x:17,y:8});assert.equal(winds(s).length,1);
 assert.equal(s.events.filter(e=>e.type==='dash').length,1);
});
test('a corner dash aims the queued weapon down the last leg, while a gap never queues a swing',()=>{
 const owned=['staff','bow','sword','rope','shroud','crown'];
 const s=field({scene:'hub',p:{x:12,y:10},owned,upgrades:['bow'],equipped:'sword'});
 quickBow(s);pass(s,.02);assert.ok(use(s));pressDirection(s,'up',1);pass(s,.22);
 assert.deepEqual(s.p,{x:13,y:7});assert.equal(s.melee.face,'up');assert.equal(s.melee.weapon,'sword');
 const gap=field({scene:'secretBow',p:{x:12,y:11},face:'up',owned,upgrades:['bow'],secrets:{found:['bow']}});
 quickBow(gap);pass(gap,.02);assert.equal(groundRush(gap),false);assert.equal(attack(gap),false);
 pass(gap,.35);assert.deepEqual(gap.p,{x:12,y:7});assert.equal(winds(gap).length,0);
});
test('changing equipment or reloading clears a queued tap and a finisher takes precedence',()=>{
 const s=field();quickBow(s);attack(s);const saved=progress(s),copy=game(saved);
 assert.equal(copy.buffer,null);assert.equal(copy.dashTargets,undefined);assert.deepEqual(progress(copy),saved);
 equip(s,'staff');pass(s,.5);assert.equal(winds(s).length,0);
 const f=field();f.foes[0].hp=1;quickBow(f);attack(f);pass(f,.50);
 assert.deepEqual(hits(f).map(e=>e.cause),['finisher']);assert.equal(winds(f).length,0);assert.equal(f.buffer,null);
});
test('linked contacts give one stronger pause, without stacking for overlapping targets',()=>{
 const s=field();quickBow(s);attack(s);pass(s,.5);
 const seen=new WeakSet(),events=[...hits(s),{...hits(s).at(-1)}];
 assert.equal(contactPause(events,seen),.058);assert.equal(contactPause(events,seen),0);
});
test('a three-button attack, rush and attack chain pays the full first recovery without dropping the final tap',()=>{
 for(const dt of intervals){
  const s=field({scene:'works',p:{x:12,y:8}});s.foes=[];
  attack(s);quickBow(s);attack(s);pass(s,.49,dt);
  assert.deepEqual(s.p,{x:16,y:8});assert.equal(s.events.filter(e=>e.type==='dash').length,1);
  assert.ok(Math.abs(s.melee.start-STAFF.recovery)<1e-8);assert.equal(s.buffer,null);
 }
});
