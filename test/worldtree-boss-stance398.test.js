import test from 'node:test';
import assert from 'node:assert/strict';
import {game,position,pressAttack,pressDirection,tick,quickBow,progress,loadCampaign,walk} from '../worldtree-journey.js';
import {dodge} from '../worldtree-dodge.js';
import {DIRECTIONS} from '../worldtree-world.js';
import {bossOpen,openBossDuel} from '../worldtree-boss-cycles.js';
import {meetsBossEdge,staffReach} from '../worldtree-strikes.js';
import {bossBody} from '../worldtree-boss-contact.js';
import {BOSS_BODY_RADIUS as R} from '../worldtree-boss-path.js';

const owned=['staff','bow','sword','rope','shroud','crown'];
function setup(id,face,d,side=0){
 const s=game({v:1,scene:id==='uros'?'heartwell':'relic-'+id+'-boss',owned,p:{x:12,y:8},intro:3,
  witch:{ties:['rootspan']},court:{inside:true,glass:true,procession:true},
  root:{altar:true,shown:true,cooled:true,crossed:true}},{campaign:true});
 const b=s.relicBoss??s.uros,[x,y]=DIRECTIONS[face];
 Object.assign(b,{phase:'hunt',nextCast:99,walkAt:99,until:99,p:{x:s.p.x+d*x-side*y,y:s.p.y+d*y+side*x}});
 s.face=face;
 return {s,b};
}
function pass(s,t,dt=.025){
 for(let left=t;left>1e-8;left-=dt){
  tick(s,Math.min(left,dt));
  const p=position(s),b=bossBody(s);
  if(b&&!b.airborne)assert.ok(Math.hypot(b.at.x-p.x,b.at.y-p.y)>=R-1e-6);
 }
}
test('a dash from the previous lunge contact keeps the same tile, pays recoil once, and leaves a real staff opening',()=>{
 for(const face of Object.keys(DIRECTIONS))for(const dt of [1/120,.025,.05,.1]){
  for(const bank of [0,1,-1]){
   const r=R-1e-7,d=bank?r*2/Math.sqrt(5):r;
   const {s,b}=setup('bow',face,d,bank*d/2),home={...s.p};
   b.broken=3;
   assert.ok(quickBow(s));
   pass(s,.065,dt);
   assert.ok(bossOpen(b,s.clock)&&s.motion?.recoil);
   assert.equal(s.motion.duration,.10);
   assert.deepEqual(s.motion.to,home);
   pass(s,.20,dt);
   assert.equal(s.motion,null);
   assert.equal(s.dashLeft,0);assert.equal(b.hp,5);
   assert.deepEqual(s.p,home);
   const restored=loadCampaign(progress(s));
   assert.deepEqual(restored.p,home);assert.equal(restored.relicBoss.hp,5);
   assert.ok(pressAttack(s));pass(s,.18,dt);
   assert.equal(b.hp,4);
  }
 }
});

test('a staggered boss occupying the next tile has a reachable edge even when the centre is out of reach',()=>{
 for(const id of [...owned.slice(1),'uros'])for(const face of Object.keys(DIRECTIONS)){
  const {s,b}=setup(id,face,1.61,.20),hp=b.hp;
  openBossDuel(s,b);
  assert.ok(!staffReach(s.p,b.p,face,()=>false));
  assert.ok(!walk(s,face),id+' already occupies the forward step');
  assert.ok(pressAttack(s));pass(s,.115);
  assert.equal(b.hp,hp);
  pass(s,.065);
  assert.equal(b.hp,hp-1,id+' '+face);
 }
});

test('no extension through a gap, a wall, an active step, the wrong direction or a closed guard',()=>{
 const {s,b}=setup('bow','right',1.61,.20);
 const empty=()=>false,front={x:s.p.x+1,y:s.p.y};
 assert.equal(meetsBossEdge(s,s.p,b.p,s.face,empty),true);
 assert.equal(meetsBossEdge(s,s.p,b.p,s.face,q=>q.x===front.x&&q.y===front.y),false);
 assert.equal(meetsBossEdge(s,s.p,b.p,'left',empty),false);
 assert.equal(meetsBossEdge({...s,motion:{to:front}},s.p,b.p,s.face,empty),false);
 assert.equal(meetsBossEdge(s,s.p,{...front,x:front.x+R},s.face,empty),false);
 assert.equal(meetsBossEdge(s,s.p,{...front,x:front.x+1},s.face,empty),false);
 assert.ok(pressAttack(s));pass(s,.2);
 assert.equal(b.hp,5);
 assert.equal(b.duel.quarters,0);
});

test('a ground dash with an attack plants at the exposed flank, still timing the real contact',()=>{
 for(const id of ['crown','uros'])for(const face of Object.keys(DIRECTIONS))
  for(const dt of [1/120,.033,.1])for(const side of [0,.76,1]){
   const {s,b}=setup(id,face,3,side),hp=b.hp,[x,y]=DIRECTIONS[face];
   const landing={x:s.p.x+2*x,y:s.p.y+2*y};
   openBossDuel(s,b);
   assert.ok(quickBow(s));pass(s,.034,dt);assert.ok(pressAttack(s));
   pass(s,.16,dt);
   assert.deepEqual(s.p,landing);assert.equal(b.hp,hp);
   pass(s,.12,dt);
   assert.equal(b.hp,hp-1);
   assert.ok(staffReach(s.p,b.p,s.face,()=>false));
   assert.equal(s.events.filter(e=>e.type==='staffSwing').length,1);
  }
});
test('one attack during the step into a dash can meet the previous light strike recovery, never before',()=>{
 for(const dt of [1/120,.05,.1])for(const action of ['tap','cancel','evade','save']){
  const {s,b}=setup('crown','left',3,.76),hp=b.hp;
  s.p.x=16;b.p.x=13;
  openBossDuel(s,b);b.hurtUntil=.61;b.hurtAt=-.03;
  assert.ok(pressDirection(s,'left'));quickBow(s);assert.ok(s.buffer.dash);
  pass(s,.125,dt);assert.ok(pressAttack(s));pass(s,.14,dt);
  assert.ok(s.buffer?.planted);assert.deepEqual(s.p,{x:14,y:8});
  if(action==='cancel')assert.ok(pressDirection(s,'right'));
  if(action==='evade')assert.ok(dodge(s));
  if(action==='save'){
   const copy=loadCampaign(progress(s));
   pass(copy,.69,dt);assert.equal(copy.relicBoss.hp,hp);
   assert.equal(copy.melee,null);continue;
  }
  pass(s,.34,dt);assert.equal(b.hp,hp);
  pass(s,.18,dt);
  assert.equal(b.hp,hp-(action==='tap'?1:0));
  if(action==='tap')assert.equal(Math.round(1000*b.hitAt),610);
 }
});
test('a free dash, steering, distant or protected targets never invoke the planted finish',()=>{
 for(const action of ['plain','turn','far','guard','timeout']){
  const {s,b}=setup('crown','right',3,action==='far'?1.16:.8),hp=b.hp;
  if(action!=='guard')openBossDuel(s,b);
  if(action==='timeout')b.duel.openUntil=b.until=.16;
  assert.ok(quickBow(s));pass(s,.02);
  if(action!=='plain')assert.ok(pressAttack(s));
  if(action==='turn')assert.ok(pressDirection(s,'up'));
  pass(s,.55);
  assert.equal(s.p.x,16);assert.equal(b.hp,hp);
  assert.equal(s.face,action==='turn'?'up':'right');
 }
});

test('a tap just before or during Neti’s opening crash winds once after the recoil',()=>{
 for(const face of Object.keys(DIRECTIONS))for(const dt of [1/120,.05,.10])
  for(const at of [0,.003,.035,.09]){
   const {s,b}=setup('bow',face,1),origin={...s.p};
   b.broken=3;
   assert.ok(quickBow(s));pass(s,at,dt);assert.ok(pressAttack(s));
   pass(s,.10-at,dt);
   assert.ok(bossOpen(b,s.clock));assert.equal(b.hp,5);assert.ok(!s.melee);
   const ready=s.motion.start+s.motion.duration;
   pass(s,.32,dt);
   const hits=s.events.filter(e=>e.type==='relicHit');
   assert.equal(hits.length,1);assert.ok(Math.abs(hits[0].t-ready-.12)<1e-8);
   pass(s,.60,dt);
   assert.deepEqual(s.p,origin);assert.equal(b.hp,4);
  }
});
test('crashing alone or hitting an intact coil guard spends no staff attack',()=>{
 for(const broken of [0,3]){
  const {s,b}=setup('bow','up',1);
  b.broken=broken;
  assert.ok(quickBow(s));
  if(!broken)assert.ok(pressAttack(s));
  pass(s,.72);
  assert.equal(b.hp,5);assert.equal(b.duel.quarters,0);
  assert.equal(s.events.some(e=>e.type==='staffWind'),false);
 }
});
