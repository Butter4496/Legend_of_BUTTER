import test from 'node:test';
import assert from 'node:assert/strict';
import {game,position,pressAttack,tick,quickBow,progress,loadCampaign,walk} from '../worldtree-journey.js';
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
