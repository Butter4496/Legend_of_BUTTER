import {STAFF,guardContactTime} from './worldtree-strikes.js?v=gale327';
import {wearing} from './worldtree-charms.js?v=bag390';

// One evasive hop on the current footing. The move never owns a tile,
// changes collision, or substitutes for a bow crossing or a puzzle tool.
export const DODGE={window:.20,landing:.24,cooldown:.95,counter:.46};

// The pink fan and the aimed second shot cannot be reflected. Once
// gold has turned, Dodge can lower the crown and evade in one press.
// A gold wind-up and all puzzle aiming still own the normal stance.
function pinkAttack(s){
 const b=s.relicBoss;
 if(!s.dungeons||b?.id!=='crown'||!b.hp||!b.attack||
    b.shots.some(p=>p.gold&&!p.gone&&!p.turned))return false;
 if(b.phase==='wind')return b.attack==='fan';
 return !!b.followShot||b.shots.some(p=>!p.gold&&!p.gone);
}

export function dodgeState(s){
 // A feather can release a confirmed counter sooner, never chain two
 // invulnerable windows or cut the landing short.
 const cooldown=s.dodge?.returnedAt!=null ? .42 : DODGE.cooldown;
 const remaining=Math.max(0,(s.dodge?.start??-Infinity)+cooldown-s.clock);
 const locked=!s.owned.includes('staff')||s.clock<s.recoveryUntil||s.clock<s.secretCaughtUntil||
  !!(s.finisher||s.hook||s.glide||s.leap||s.dashLeft||s.motion?.dash||s.motion?.exit||
     s.worn||s.thread||(s.focus&&!pinkAttack(s))||s.tether||s.ferryTrip?.rider);
 return {remaining,enabled:!locked&&remaining<=1e-8};
}

export function dodge(s,steering=false){
 if(!dodgeState(s).enabled)return false;
 if(s.focus)s.focus=false;
 // A deliberate dodge cancels even a raised weapon. Nothing has struck yet
 // in that case. A miss still pays the remainder of the original recovery.
 // A cancelled swing can still be on screen. Carry its last grip into
 // the retreat without retaining targets, active attacks or queued input.
 const m=s.melee;
 s.dodge={start:s.clock,face:s.face,hit:null};
 if(wearing(s,'feather'))s.dodge.feather=true;
 if(steering||s.motion||s.turn)s.dodge.steered=true;
 if(m&&m.face===s.face&&s.clock-m.start<(m.weapon==='sword'?STAFF.duration:STAFF.recovery)){
  const guardAt=m.weapon==='staff'||m.sequence?.counter?guardContactTime(s.events,m):undefined;
  s.dodge.cut={weapon:m.weapon,held:s.equipped,face:m.face,start:m.start,continued:m.continued,guardAt,
   linkTargets:!!m.linkTargets,sequence:{beat:m.sequence?.beat,counter:m.sequence?.counter}};
 }
 s.melee=null;s.lastMelee=null;s.buffer=null;
 s.attackReady=Math.max(s.attackReady,s.clock+DODGE.landing);
 return true;
}

export function dodgeSuccess(s){
 return s.dodge?.hit!=null&&s.clock<s.dodge.hit+.32;
}

export function counterReady(s){
 return s.dodge?.hit!=null&&s.clock<s.dodge.hit+DODGE.counter&&!s.dodge.spent;
}

// The reply is committed at the start of a swing, but it can still whiff,
// hit armour or be cancelled. Only the damage resolver confirms it. A sweep
// across several bodies has one mark at the first contact.
export function pendingCounter(s){
 const d=s.dodge;
 return !!(d?.spent&&d.hit!=null&&!d.answer&&s.melee?.sequence?.counter);
}
export function confirmCounter(s,from){
 if(!pendingCounter(s))return;
 s.dodge.answer={t:s.clock,life:.38,at:{...s.p},from:{...from},counter:true};
}

export function dodgeContact(s,hero,kind,from,attacker){
 const d=s.dodge;
 if(!d||s.clock<d.start||s.clock>d.start+DODGE.window+1e-8||s.clock<s.immuneUntil||
    s.finisher||s.hook||s.motion?.dash||s.leap||s.glide||s.worn||s.focus)return false;
 if(d.hit==null){
  d.hit=s.clock;
  // Remember only the source of the first real body contact. Projectiles,
  // floor hazards and boss patterns do not nominate a nearby enemy.
  if(attacker!=null)d.attacker=attacker;
  // A well-timed evasion only releases the melee hand. A follow still needs
  // input, reach and line of sight. No damage, reload or armor is awarded.
  s.attackReady=s.clock;
  s.events.push({type:'dodgeSlip',t:s.clock,at:{...hero},face:d.face,kind,from:from&&{...from},life:.38});
 }
 return true;
}
