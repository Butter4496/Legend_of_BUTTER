// A second tap after a knockout can carry the weapon to the next patrol.
// A plan is a straight run on walkable ground, never a bow crossing.
import {DIRECTIONS,shift,same} from './worldtree-world.js?v=relic23';
import {landingPower} from './worldtree-rebound.js?v=gale327';
import {STAFF,staffReach} from './worldtree-strikes.js?v=gale327';
import {foePosition,walkBodyInWay,pelletContact} from './worldtree-journey-combat.js?v=gather341';
import {shieldFaces,firstCover} from './worldtree-patrol.js?v=volley252';
import {apostles} from './worldtree-apostle-data.js?v=cast396';
import {towards} from './worldtree-facing.js?v=turn11';
import {foeInvulnerable} from './worldtree-foe-hurt.js?v=combat201';
import {staffScale,refined} from './worldtree-treasure-growth.js?v=weave339';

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

// A back-line physical attack stays planted. The nut has to pass through
// an open lane to the same body. It never hits switches or spends stones.
const butter=apostles.butter;
export const seedRange=butter.position==='back'&&butter.attackType==='physical'?CHAIN.steps+STAFF.reach:STAFF.reach;
function seedLane(s,e,solid){
 const p=s.p,q=foePosition(e,s.clock),dx=q.x-p.x,dy=q.y-p.y,d=Math.hypot(dx,dy);
 const face=towards(dx,dy,s.face);
 const m=s.lastMelee;
 if(d>seedRange||d<.01||shieldFaces(e,face))return;
 // With a short step already requested during the pull, carry the
 // existing shot to the same caught survivor only. No fresh search.
 if(m.pullStep){
  if(!same(m.pullStep.to,s.p)||!m.pullStep.targets.has(e.id)||!m.contacts.has(e.id))return;
 }else if(m.down?.walked)return;
 const flight=.104+Math.min(d,seedRange)*.043;
 if(foeInvulnerable(e,s.clock+flight)||firstCover(p,q,solid)||pelletContact(s,p,q).first!==e)return;
 return {id:e.id,face,steps:0,score:d+(face===s.face?0:.22),flight,to:q,hull:e.kind==='drone'};
}

// If the last target has stepped out of reach, trade just the next regular
// swing for ONE light shot. Do not sweep for a new target on a miss.
export function retreatShot(s,solid){
 const m=s.lastMelee;
 if(!m||m.scene!==s.scene||m.seed||m.down||m.counter||m.linked||m.contactAt==null||!m.origin||
    (!m.pullStep&&(m.face!==s.face||!same(m.origin,s.p)||s.walkEnded>m.start))||
    s.clock>m.start+STAFF.recovery+.05||!freeHand(s,m.contactAt))return;
 const scale=m.weapon==='staff'?staffScale(s):refined(s,'sword')?1.18:0;
 const front=shift(s.p,...DIRECTIONS[s.face]);
 let target;
 for(const e of s.foes){
  if(!e.hp)continue;
  const hit=available(e)&&m.contacts.has(e.id)&&e.hurtAt===m.contactAt;
  // A patrol may choose its next step the very frame that recovery ends.
  // Give it at most one 30 Hz frame, without delaying any new input.
  if(hit&&e.phase==='rest'&&e.until>=s.clock&&e.until<=m.start+STAFF.recovery+1/30)
   return {readAt:e.until+1e-7};
  const p=foePosition(e,s.clock+STAFF.wind);
  if(scale?staffReach(s.p,p,s.face,solid,scale):Math.hypot(p.x-front.x,p.y-front.y)<.8)return;
  if(!hit)continue;
  const lane=seedLane(s,e,solid);
  if(lane&&(m.pullStep||lane.face===s.face)&&(!target||target.score>lane.score))target=lane;
 }
 return target&&{...target,chase:true,beat:1,start:m.contactAt,receipts:[]};
}

// The normal repeat can fall just before a thrown runner hits a wall.
// Hold only an empty repeat for that landing, never an aimed input. Wait
// for the ordinary invitation and re-check the actual lane before firing.
export function landingWait(s,solid){
 const m=s.lastMelee;
 if(!m?.launched||m.face!==s.face||s.walkEnded>m.start||!same(m.origin,s.p)||
    m.down&&!m.down.rebound||!freeHand(s,m.start))return;
 let landing=m.down?.t,nearby=false;
 for(const e of s.foes){
  if(e.hp&&e.shove?.stroke===m.start&&e.phase==='tumble'&&landingPower(e)>=e.hp)
   landing=Math.min(landing??Infinity,e.until);
  if(!available(e))continue;
  const p=foePosition(e,s.clock+STAFF.wind);
  if(staffReach(s.p,p,s.face,solid,staffScale(s)))return;
  if(Math.hypot(p.x-s.p.x,p.y-s.p.y)<=seedRange&&!firstCover(s.p,p,solid))nearby=true;
 }
 if(nearby&&landing!=null&&s.clock+1e-8<landing+CHAIN.opens)return landing+CHAIN.opens;
}

export function planChain(s,solid,floor,ranged=false){
 const m=s.lastMelee,d=m?.down;
 if(!d||m.scene!==s.scene||d.beat>=CHAIN.limit||s.buffer||!same(d.origin,s.p)||
    s.clock<d.t+CHAIN.opens-1e-8||s.clock>d.t+CHAIN.until||!freeHand(s,d.t))return null;
 let best=null;
 for(const e of s.foes){
  if(!available(e))continue;
  const q=ranged?seedLane(s,e,solid):lane(s,e,solid,floor);
  if(q&&d.mark===q.id){best=q;break;}
  if(q&&(!best||q.score<best.score))best=q;
 }
 return best&&{...best,beat:d.beat+1,start:d.t,receipts:d.ids};
}
