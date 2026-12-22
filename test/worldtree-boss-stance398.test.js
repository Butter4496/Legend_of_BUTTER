import test from 'node:test';
import assert from 'node:assert/strict';
import {game,position,pressAttack,tick,quickBow,progress,loadCampaign} from '../worldtree-journey.js';
import {DIRECTIONS} from '../worldtree-world.js';
import {bossOpen} from '../worldtree-boss-cycles.js';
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
