import {STAFF} from './worldtree-strikes.js?v=gale327';

const melee=weapon=>weapon==='staff'||weapon==='sword';
const ordinary=e=>e.hp>0&&!e.sentry&&!e.guardian&&!e.warden&&!e.shove&&!e.finishAt;

// Transient action data. Preserve a next tap and a bounded later tail. One
// real ordinary contact still opens only ONE accelerated opposite-weapon hit;
// repeated/third/whiffed swings wait for the original full recovery.
export function beginMeleeSequence(s,weapon,linked=false){
 return s.lastMelee={scene:s.scene,weapon,start:s.clock,linked,contacts:new Set(),contactAt:null,follow:null,after:null};
}
// Only a real staff hit on an exposed boss sets this rhythm. A held button
// keeps its original damage beats and drops the strokes that would bounce.
// A second deliberate tap can start winding up just before protection ends.
// Keep the sling, movement, dodge and the target's own timers independent.
export function paceDuel(s,b){
 const m=s.lastMelee;
 if(!m||m.scene!==s.scene||m.weapon!=='staff'||b?.hitAt!==s.clock||s.melee?.sequence!==m)return;
 if(!b.hp||b.phase==='reform'){
  m.sealClosed=true;m.repeatAt=b.until;
  return;
 }
 const next=b.hurtUntil-STAFF.wind;
 if(!(next>s.attackReady+1e-8&&b.duel?.openUntil>b.hurtUntil))return;
 m.tapAt=next;
 const beat=m.start+STAFF.recovery*2;
 m.repeatAt=beat+STAFF.wind<b.duel.openUntil?beat:next;
}
export function meleeReady(s,weapon,face){
 const m=s.lastMelee;
 return weapon==='staff'&&m?.tapAt&&m.scene===s.scene&&m.face===face?Math.max(s.attackReady,m.tapAt):s.attackReady;
}
export function repeatReady(s){
 const m=s.lastMelee;
 return m?.repeatAt&&m.scene===s.scene&&m.face===(s.turn?.face??s.face)?
  Math.max(m.repeatAt,s.attackReady):s.attackReady;
}
function eligible(s,weapon){
 const m=s.lastMelee;
 if(!m)return null;
 const until=m.weapon==='bow'?m.until:m.tapAt??Math.min(s.attackReady,m.start+STAFF.recovery);
 return melee(weapon)&&m.scene===s.scene&&
  s.clock+1e-8<until&&s.clock>=s.recoveryUntil&&
  !s.finisher&&!s.glide&&!s.motion?.dash?m:null;
}
const targets=(s,m)=>new Set(s.foes.filter(e=>ordinary(e)&&m.contacts.has(e.id)).map(e=>e.id));
const accelerated=(m,weapon)=>m.weapon!==weapon&&!m.linked;
const linkAt=m=>melee(m.weapon)?(m.contactAt??Infinity)+STAFF.contactHold:-Infinity;
function consume(m,hits=null){
 const next={...m.follow,targets:hits,next:m.after};m.follow=null;m.after=null;return next;
}
export function requestMeleeFollow(s,weapon,face){
 const m=eligible(s,weapon);if(!m)return null;
 if(m.follow){m.after={weapon,face};return {queued:true};}
 const hits=accelerated(m,weapon)?targets(s,m):new Set();
 if(hits.size&&s.clock+1e-8>=linkAt(m))return {weapon,face,targets:hits};
 // The first contact pose must be seen before a follow raises the body again.
 m.follow={weapon,face};return {queued:true};
}
export function takeMeleeFollow(s){
 const m=s.lastMelee,follow=m?.follow;if(!follow)return null;
 if(m.scene!==s.scene||s.clock<s.recoveryUntil||s.finisher||s.glide||s.motion?.dash||s.buffer?.dash||follow.weapon==='sword'&&s.equipped!=='sword'&&!(s.dungeons&&s.owned.includes('sword'))){
  cancelMeleeFollow(s);return null;
 }
 // A quick extra tap before recovery must not erase the pause earned
 // by breaking a seal. Discard that stroke, never bank it for a second
 // later. A turn or a different weapon still owns its normal follow.
 if(m.sealClosed&&follow.weapon===m.weapon&&follow.face===m.face){
  m.follow=m.after;m.after=null;return null;
 }
 if(s.clock+1e-8>=meleeReady(s,follow.weapon,follow.face)){
  if(s.clock<=(m.tapAt??m.start+STAFF.recovery)+.12)return consume(m);
  cancelMeleeFollow(s);return null;
 }
 if(!eligible(s,follow.weapon)){cancelMeleeFollow(s);return null;}
 const hits=accelerated(m,follow.weapon)?targets(s,m):new Set();
 if(hits.size&&s.clock+1e-8>=linkAt(m))return consume(m,hits);
 return null;
}
export function meleeBeat(s){
 // Resolve the throw before the downward hit even on a long phone frame.
 const land=s.melee?.landing;
 let next=land>s.clock+1e-8?land:Infinity;
 if(s.melee)for(const offset of [STAFF.wind,STAFF.active,STAFF.recovery]){
  const at=s.melee.start+offset;if(at>s.clock+1e-8)next=Math.min(next,at);
 }
 const m=s.lastMelee,follow=m?.follow;
 if(follow){
  const ready=meleeReady(s,follow.weapon,follow.face);
  if(ready>s.clock+1e-8)next=Math.min(next,ready);
  if(accelerated(m,follow.weapon)&&targets(s,m).size){const at=linkAt(m);if(at>s.clock+1e-8)next=Math.min(next,at);}
 }
 return next-s.clock;
}
export function cancelMeleeFollow(s){if(s.lastMelee){s.lastMelee.follow=null;s.lastMelee.after=null;}}
export function rushPartner(e,r,face,time){
 return r.cause==='bow'&&!r.tied&&r.face===face&&ordinary(e)&&time<e.hurtUntil&&
  e.hurtAt!=null&&r.touched.get(e.id)===e.hurtAt;
}
export function allowsMeleeFollow(s,e,weapon){
 const swing=s.melee;
 if(swing?.weapon!==weapon||!swing.linkTargets)return false;
 if(!swing.linkTargets.has(e.id)){
  // A thrown body can strike its neighbour *after* the weapon was
  // raised. The same landing swing may hit that neighbour at ordinary
  // reach. A guard, a different injury or a later swing cannot inherit it.
  if(s.dungeons&&swing.pursuit)
   for(const r of swing.pursuit.values())
    if(rushPartner(e,r,swing.face,s.clock))return true;
  return false;
 }
 if(!swing.pursuit?.has(e.id))return ordinary(e);
 // A floor impact has already spent its own hit. Only its surviving, stunned
 // owner is eligible. A second throw or a different attacker cannot inherit it.
 return e.hp>0&&e.phase==='stun'&&!!e.shove&&swing.pursuit?.get(e.id)===e.shove&&
  e.hurtAt===e.since&&!e.sentry&&!e.guardian&&!e.warden&&!e.finishAt;
}
export function recordMeleeContact(s,e,weapon){
 if(!ordinary(e))return;
 if(weapon==='bow'){
  // Only a real grounded dash impact opens this link. Blocks, misses,
  // launches, projectiles and the finisher never reach this damage record.
  const dash=s.motion;
  if(!dash?.dash||dash.impact||dash.exit||s.leap||s.finisher)return;
  let m=s.lastMelee;
  if(m?.weapon!=='bow'||m.scene!==s.scene||m.start!==s.clock)m=beginMeleeSequence(s,'bow');
  m.until=Math.max(m.until??-Infinity,e.hurtUntil);m.contacts.add(e.id);m.contactAt??=s.clock;return;
 }
 const m=s.lastMelee;
 if(m&&melee(weapon)&&m===s.melee?.sequence&&m.weapon===weapon){m.contacts.add(e.id);m.contactAt??=s.clock;}
}
