// A second tap after a knockout can carry the weapon to the next patrol.
// A plan is a straight run on walkable ground, never a bow crossing.
import {DIRECTIONS,shift,same} from './worldtree-world.js?v=relic23';
import {STAFF,staffReach} from './worldtree-strikes.js?v=gale327';
import {foePosition,walkBodyInWay} from './worldtree-journey-combat.js?v=gather341';
import {shieldFaces} from './worldtree-patrol.js?v=volley252';
import {towards} from './worldtree-facing.js?v=turn11';
import {foeInvulnerable} from './worldtree-foe-hurt.js?v=combat201';

export const CHAIN={opens:.11,until:.86,stride:.09,steps:2,limit:2};
const available=e=>e?.hp>0&&!e.guardian&&!e.warden&&!e.sentry&&!e.hook&&!e.shove&&!e.finishAt&&!e.finishReturn&&e.phase!=='tumble';
const struck=(s,at)=>s.events.some(e=>e.type==='hurt'&&e.t>=at);
// A held repeat is still a real swing. Let it finish its active frames
// before a new tap can start moving, even during a long display frame.
export function stepReady(s){
 const m=s.melee;
 return m?m.start+(m.weapon==='staff'?STAFF.active:STAFF.wind):s.clock;
}
export function freeHand(s,at){
 return s.dungeons&&s.owned.includes('staff')&&s.hp>0&&s.clock>=s.recoveryUntil&&!s.watch&&!s.gauntlet&&!s.relicBoss?.hp&&!s.uros?.hp&&
  !s.motion&&!s.turn&&!s.finisher&&!s.glide&&!s.leap&&!s.dashLeft&&!s.tether&&!s.hook&&!s.worn&&!s.focus&&
  !s.inFlight&&!s.thread&&!s.gleam&&!s.acorn&&!s.veilRush&&!(s.gathered?.until>s.clock)&&
  !s.lastMelee?.follow&&!s.lootRope&&s.shotAt<at&&s.castAt<at&&!struck(s,at);
}

// Use the same narrow front arc in the preview and at the actual impact.
// Facing a shield is checked again by hurtFoe when the weapon lands.
export function chainContact(s,e,m,solid,origin){
 return available(e)&&!struck(s,m.chain.start)&&staffReach(origin,foePosition(e,s.clock),m.face,solid);
}
export function chainAim(e,p,time,face,solid){
 const dest=foePosition(e,time),aim=towards(dest.x-p.x,dest.y-p.y,face);
 if(staffReach(p,dest,aim,solid))return aim;
}

function lane(s,e,solid,floor){
 const at=foePosition(e,s.clock),x=at.x-s.p.x,y=at.y-s.p.y;
 if(Math.hypot(x,y)>CHAIN.steps+STAFF.reach)return;
 const face=towards(x,y,s.face),[dx,dy]=DIRECTIONS[face];
 const delay=Math.max(0,stepReady(s)-s.clock);
 // After a deliberate step, never turn the player back around. A short
 // walk towards another group can choose the next lane within the beat.
 if(s.lastMelee.down.walked&&face!==s.face)return;
 let p=s.p;
 for(let steps=0;steps<=CHAIN.steps;steps++){
  const lead=delay+steps*CHAIN.stride;
  const contact=Math.max(s.attackReady,s.clock+lead)+STAFF.wind;
  const aim=chainAim(e,p,contact,face,solid);
  if(aim){
   if(foeInvulnerable(e,contact)||shieldFaces(e,aim))return;
   return {id:e.id,face,aim,steps,score:Math.hypot(x,y)+(face===s.face?0:.22)};
  }
  if(steps===CHAIN.steps||x*dx+y*dy<steps+1.5)return;
  const next=shift(p,dx,dy);
  if(!floor(p,next)||walkBodyInWay(s,p,next,CHAIN.stride,lead))return;
  p=next;
 }
}

export function planChain(s,solid,floor){
 const m=s.lastMelee,d=m?.down;
 if(!d||m.scene!==s.scene||d.beat>=CHAIN.limit||s.buffer||!same(d.origin,s.p)||
    s.clock<d.t+CHAIN.opens-1e-8||s.clock>d.t+CHAIN.until||!freeHand(s,d.t))return null;
 let best=null;
 for(const e of s.foes){
  if(!available(e))continue;
  const q=lane(s,e,solid,floor);
  if(q&&d.mark===q.id){best=q;break;}
  if(q&&(!best||q.score<best.score))best=q;
 }
 return best&&{...best,beat:d.beat+1,start:d.t,receipts:d.ids};
}
