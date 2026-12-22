// A clean link tosses ONE acorn, even if the cut caught a whole row.
// The player can volley it on a fresh strike. It never owns a movement
// command, overrides an ordinary attack, or creates a second loot ledger.
import {DIRECTIONS} from './worldtree-world.js?v=relic23';
import {staffScale} from './worldtree-treasure-growth.js?v=weave339';
import {STAFF,staffReach} from './worldtree-strikes.js?v=gale327';
import {rewardCounter} from './worldtree-charms.js?v=bag390';
import {DODGE,counterReady,confirmCounter} from './worldtree-dodge.js?v=tempo385';
import {towards} from './worldtree-facing.js?v=turn11';
import {firstCover,shieldFaces} from './worldtree-patrol.js?v=volley252';

const reach=4.7,dist=(a,b)=>Math.hypot(b.x-a.x,b.y-a.y);
const atCell=p=>({x:Math.round(p.x),y:Math.round(p.y)});
const ordinary=e=>!e.guardian&&!e.sentry&&!e.warden;
const active=s=>s.dungeons&&!s.watch&&!s.gauntlet&&!s.relicBoss?.hp&&!s.uros?.hp&&s.hp>0&&
 !s.motion?.exit&&s.clock>=s.recoveryUntil&&!(s.clock<s.secretCaughtUntil);
const clear=(a,b,solid)=>!solid(atCell(b))&&!firstCover(a,b,solid);
export const LAST_RETURN=3;
const windows=[1.18,1.01,.91];
export const catchAt=r=>r.start+(r.pitch??(r.beat?.49:.56));
export const SWEET=.135;
export const sweetSpot=(r,t)=>Math.abs(t-catchAt(r))<=(r.sweet??SWEET)+1e-8;
const travel=(d,crisp)=>(.115+d*.041)*(crisp?.71:1);
function toss(s,at,foe,receipts,beat=0){
 const start=s.clock,pitch=s.cupPitches?.[beat];
 const opens=start+(pitch?pitch-.205:beat===0?.23:.16);
 const until=start+(pitch?pitch+.25:windows[beat]);
 s.acorn={scene:s.scene,from:{...at},side:s.face,last:foe.id,receipts,beat,start,opens,until};
 if(foe.kind==='drone')s.acorn.hull=true;
 if(pitch)Object.assign(s.acorn,{pitch,sweet:.105});
}

export function offerAcorn(s,e,at,hit){
 if(!active(s)||!ordinary(e))return;
 // A clean counter or a direct cut on the taut rope brings that foe's
 // drop back. A dash that sends the row away still needs a real bank.
 // Neither the rope nor the counter collects a neighbouring casualty.
 if(!e.hp&&(hit.onCord||s.melee?.sequence?.counter))(s.melee.returnDrops??=[]).push(e.id);
 const r=s.acorn;
 if(r&&r.start===s.clock){
  if(!e.hp)r.receipts.add(e.id);
  return;
 }
 if(!hit.combo&&!hit.knot&&!hit.carry&&!s.melee?.sequence?.counter)return;
 // Resolve a new volley only from its own blow. A returning acorn
 // cannot multiply itself, even with a bag charm or two targets.
 if(s.melee?.bat||r?.flight)return;
 const receipts=new Set([e.id]);
 for(const other of s.events)if(other.t===s.clock&&other.type==='foeDown')receipts.add(other.id);
 // Keep the ordinary counter toss as a fallback. Only a real contact
 // with another clear lane can carry the incoming return through a turn.
 const m=s.melee;
 if(m?.sequence?.counter&&m.returnTap!=null&&r&&r.start<=m.returnTap&&
    r.wind==null&&s.clock>=r.opens&&s.clock<=r.until&&m.start-m.returnTap<=.28)m.caught=r;
 toss(s,at,e,receipts);
}

// Breaking a real wind-up can be the first link, before the bow.
// One stone, even through an overlapping group, earns at most one toss.
// The pellet alone never bats it, pays gold or extends an existing rally.
export const canInterrupt=s=>active(s)&&s.owned.includes('staff');
// Only the hand still holding the stone that started this exchange can
// receive it. A second press, a different toss and a restored save cannot.
export function slingReturn(s,grip){
 const r=s.acorn;
 return !!(grip&&r?.sling===grip&&(!grip.single||!r.beat));
}
export function offerInterrupt(s,e,at,shot){
 if(!canInterrupt(s)||!ordinary(e)||s.acorn||dist(at,shot.from)>reach)return;
 toss(s,at,e,new Set([e.id]));
 s.acorn.interrupt=shot.t;
 if(shot.grip)s.acorn.sling=shot.grip;
 s.acorn.opens=Math.max(s.acorn.opens,shot.t+STAFF.recovery);
}

function targetable(e,time){
 return ordinary(e)&&e.hp>0&&!e.hook&&!e.finishAt&&!e.finishReturn&&
  (!e.shove||e.phase==='stun')&&!(time<e.hurtUntil);
}
function choose(s,r,hero,solid,loc){
 const [dx,dy]=DIRECTIONS[s.face];
 let best,low=Infinity;
 for(const e of s.foes){
  if(!e.hp)continue;
  const q=loc(e,s.clock),d=dist(q,hero);
  // While the nut is returning, count the wind-up still to come. A
  // just-struck foe will be vulnerable again by the next actual arrival.
  const impact=s.clock+travel(d,r.crisp)+(r.wind==null?STAFF.wind:0);
  if(d>reach||!targetable(e,impact)||!clear(hero,q,solid)||shieldFaces(e,towards(q.x-hero.x,q.y-hero.y)))continue;
  // A wind-up in reach takes priority. Favour the player's lane and
  // a fresh body over batting the same creature three times.
  const along=((q.x-hero.x)*dx+(q.y-hero.y)*dy)/Math.max(d,.1);
  const locked=r.target===e.id&&(r.face===s.face||r.press!=null);
  // A walking foe can still step into the live staff after its first
  // frame. Send the acorn past that near contact when another lane is open.
  const swing=s.melee;
  const close=swing?.bat&&swing.weapon==='staff'&&e.phase==='step'&&
   staffReach(hero,loc(e,swing.start+STAFF.active),swing.face,solid,staffScale(s));
  // A stone or aimed counter picked this lane. Don't let an enemy behind
  // Butter steal that first reply while the shooter is still flinching.
  // Turning away restores the usual preference for a fresh target.
  const reply=(r.interrupt!=null||r.answered)&&r.last===e.id&&along>.8;
  const score=(close?12:0)+d-along*1.32+(reply?-.45:r.last===e.id?1.7:0)-(e.phase==='wind'?1.65:0)-(locked?.86:0);
  if(score<low){low=score;best=e;}
 }
 return best;
}

// A fresh press can start the swing on the approach. Its earliest
// possible contact (after the wind-up) must be inside the normal window.
// Visual cues still describe the full catch, never this grace period.
function batWindow(s,lead){
 const r=s.acorn;
 return !!(r&&r.scene===s.scene&&!r.flight&&r.wind==null&&r.press==null&&
  s.clock+lead+1e-8>=r.opens&&s.clock<=r.until&&active(s)&&
  !counterReady(s)&&!(s.dodge&&s.clock-s.dodge.start<DODGE.landing)&&
  !s.hook&&!s.worn&&!s.focus&&!s.finisher&&!s.glide&&!s.leap&&!s.tether&&
  !s.motion?.dash&&!s.dashLeft&&!s.buffer&&!s.lastMelee?.follow&&
  !s.veilRush&&!s.gleam&&!s.thread&&!(s.gathered?.until>s.clock)&&
  (!s.melee||s.melee.hit)&&s.attackReady<=s.clock+.20);
}

export const canBat=s=>batWindow(s,0);
export const canWindBat=s=>batWindow(s,STAFF.wind);

// Carry a fresh tap through the existing dodge buffer. Cancelling that
// buffer discards the tap. A held attack never enters this path.
export function markReturnTap(s,tap){
 const {acorn:r,dodge:d,melee:m,buffer:b}=s;
 if(!d||tap==null||d.start>tap||!r||r.start>tap||r.wind!=null||r.flight||
    tap+STAFF.wind+1e-8<r.opens||s.clock>r.until)return;
 if((b?.combat||b?.attack)&&(counterReady(s)||s.clock-d.start<DODGE.landing))b.returnTap=tap;
 else if(m?.sequence.counter&&!m.hit&&m.start===s.clock)m.returnTap=tap;
}

function grade(r,press){
 if(r.assisted){r.crisp=false;r.timing='hit';return;}
 r.crisp=sweetSpot(r,press);
 r.timing=r.crisp?'clean':press<catchAt(r)?'early':'late';
}

// A buffered moving sword must still arrive at its normal contact frame.
export function prepareBat(s){
 const r=s.acorn;
 if(!r||r.press==null||r.wind!=null||r.flight)return;
 if(s.clock-r.press>.28||s.melee.start+STAFF.wind+1e-8<r.opens||s.dodge?.start>=r.press||
    s.melee.sequence.counter||s.melee.linkTargets){
  r.press=null;delete r.assisted;return;
 }
 s.melee.bat=r.beat+1;r.wind=s.melee.start;
 // Grade the tap itself, not the beginning of a buffered swing.
 grade(r,r.press);
}
function availableDrop(s,id,hero,solid){
 const at=s.purse.drops.get(id);
 return at&&!s.acornPull?.has(id)&&s.bellPull?.id!==id&&s.lootRope?.id!==id&&
  dist(hero,at)<=reach+.6&&clear(hero,at,solid);
}
// Only a real knockout on the counter's flight or landing can return
// a prize. Do not sweep up unrelated drops along the path.
export function reboundPrize(s,e,hero,solid){
 if(ordinary(e)&&active(s))pullPrizes(s,{receipts:[e.id]},hero,solid);
}
export function pullPrizes(s,r,hero,solid){
 for(const id of r.receipts){
  if(!availableDrop(s,id,hero,solid))continue;
  const at=s.purse.drops.get(id);
  const pulls=s.acornPull??=new Map();
  // Drops caught on one swing reach the bag together, in one payment.
  pulls.set(id,{at,scene:s.scene,start:s.clock,duration:.32});
 }
}
function burst(s,r,at,kind,face,launch){
 s.events.push({type:kind,at:{...at},face,beat:r.beat,crisp:r.crisp,timing:r.timing,t:s.clock,life:launch?.46:.32,
  ...(kind!=='acornHit'&&r.release?{release:r.release}:{}),
  ...(kind==='acornHit'?{target:r.flight.id}:{}),
  ...(r.flight?.hull&&kind==='acornHit'?{hull:true}:{}),...(r.cross?{cross:true}:{}),...(launch?{launch}:{})});
}
// Only a lethal last contact sends a sprite flying. Close to a wall it
// pops straight up. The body, loot and collision grid stay at impact.
function exitArc(f,to,face,solid){
 const d=dist(f.origin,to);
 const [dx,dy]=d>.01?[(to.x-f.origin.x)/d,(to.y-f.origin.y)/d]:DIRECTIONS[face];
 const room=clear(to,{x:to.x+dx,y:to.y+dy},solid)?1:.18;
 return {id:f.id,dx:dx*room,dy:dy*room};
}

export function batAcorn(s,hero,solid,loc){
 let r=s.acorn,target;
 const m=s.melee;
 if(!m||!r||r.flight||!active(s))return;
 if(m.caught){
  const saved=m.caught;delete m.caught;
  saved.wind=m.start;grade(saved,m.returnTap);
  target=choose(s,saved,hero,solid,loc);
  if(!target||m.contacts.has(target.id))return;
  for(const id of r.receipts)saved.receipts.add(id);
  r=s.acorn=saved;r.cross=true;
 }else if(!m.bat||r.wind!==m.start)return;
 // The underlying swing lands first. A defeated target is removed before
 // aiming, so a close cut and a ranged volley can be played in one beat.
 for(const e of s.events)if(e.t===s.clock&&e.type==='foeDown')r.receipts.add(e.id);
 target??=choose(s,r,hero,solid,loc);
 launch(s,target,hero,solid,loc);
}

// An aimed counter after a clean dodge starts a rally only against
// the actual shooter. Keep the normal wind-up, flight and cover checks.
export function answerPulse(s,e,hero,solid,loc){
 if(s.dodge?.pulse!==e.id||!s.melee?.sequence.counter||s.acorn||
    !active(s)||!ordinary(e)||e.kind!=='drone'||!targetable(e,s.clock))return;
 const face=s.melee.face,[dx,dy]=DIRECTIONS[face],p=loc(e,s.clock);
 const x=p.x-hero.x,y=p.y-hero.y,front=dx*x+dy*y;
 if(front<=0||Math.abs(x*dy-y*dx)>front+1e-8||dist(p,hero)>reach||!clear(hero,p,solid))return;
 s.acorn={scene:s.scene,side:face,beat:0,receipts:new Set(),start:s.clock,crisp:false,timing:'hit'};
 launch(s,e,hero,solid,loc);
 s.acorn.flight.reply=s.dodge.start;
}

function launch(s,target,hero,solid,loc){
 const r=s.acorn,aim=s.melee.face;
 // A counter covers the close side with the weapon. Release the nut
 // from the shoulder where it arrived, without snapping it across Butter.
 const face=r.cross?r.side:aim;
 const [dx,dy]=DIRECTIONS[face];
 const edge={x:hero.x+dx*.58,y:hero.y+dy*.58};
 const from=clear(hero,edge,solid)?edge:hero;
 r.beat++;
 // Remember the stroke at contact, even for the last catch with no
 // target. Collision and cover still use the original lane below.
 if(!r.cross){
  const {weapon,sequence}=s.melee;
  r.release={at:{...hero},face,weapon,tool:s.equipped,counter:sequence?.counter,beat:sequence?.beat};
 }
 pullPrizes(s,r,hero,solid);
 if(!target){burst(s,r,from,'acornBank',aim);s.acorn=null;return;}
 const to=loc(target,s.clock),duration=travel(dist(to,hero),r.crisp);
 r.flight={from:{...from},to:{...to},id:target.id,start:s.clock,end:s.clock+duration,origin:{...hero}};
 if(target.kind==='drone')r.flight.hull=true;
 if(r.cross)r.flight.cross=face;
 burst(s,r,from,'acornBat',face);
}

export function acornBeat(s){
 const r=s.acorn,end=r?.flight?.end??r?.opens;
 return end>s.clock+1e-8?end-s.clock:Infinity;
}

export function advanceAcorn(s,hero,solid,loc,hurt,collect,landSeed){
 const pulls=s.acornPull;
 if(pulls){
  let due;
  for(const [id,p]of pulls){
   if(p.scene!==s.scene||s.purse.drops.get(id)!==p.at||!active(s)||s.lootRope?.id===id||
     dist(hero,p.at)>reach+1.6||!clear(hero,p.at,solid))pulls.delete(id);
   else if(s.clock+1e-8>=p.start+p.duration){pulls.delete(id);(due??=new Set()).add(id);}
  }
  if(due)collect(due);
  if(!pulls.size)s.acornPull=null;
 }
 const r=s.acorn;if(!r)return;
 if(!active(s)||r.scene!==s.scene||s.events.some(e=>e.type==='hurt'&&e.t>=r.start)){
  s.acorn=null;return;
 }
 const f=r.flight;
 if(!f){
  if(r.wind!=null&&(!s.melee?.bat||r.wind!==s.melee.start)){s.acorn=null;return;}
  // Cancelling the queued follow (e.g. dodge) also cancels its bat.
  // A later ordinary swing must never inherit a different physical tap.
  if(r.press!=null&&r.wind==null&&(s.clock-r.press>.28||
     !s.lastMelee?.follow&&!s.buffer?.attack&&!s.buffer?.bat)){r.press=null;delete r.assisted;}
  if(r.press==null&&s.clock>r.until){s.acorn=null;return;}
  if(r.wind==null&&(dist(hero,r.from)>reach+1||!clear(hero,r.from,solid))){s.acorn=null;return;}
  if(r.press==null){
   r.target=choose(s,r,hero,solid,loc)?.id;r.face=s.face;
   // A bell, a preceding sweep or the player can reach the last coin
   // first. Don't call for an empty swing if nothing remains.
   const returning=s.clock===r.start&&s.acornPull&&[...r.receipts].every(id=>s.acornPull.has(id));
   if(!r.target&&(s.clock>=r.opens||returning)&&![...r.receipts].some(id=>availableDrop(s,id,hero,solid))){
    s.acorn=null;return;
   }
  }
  if(!r.chimed&&canBat(s)){
   r.chimed=true;
   s.events.push({type:'acornReady',beat:r.beat+1,at:{...hero},t:s.clock,life:.18});
  }
  return;
 }
 const target=s.foes.find(e=>e.id===f.id);
 if(!target?.hp){s.acorn=null;return;}
 const to=loc(target,s.clock);
 if(dist(f.origin,to)>reach+.64||!clear(f.origin,to,solid)||!clear(f.from,to,solid)){
  s.acorn=null;return;
 }
 f.to={...to};
 if(s.clock+1e-8<f.end)return;
 s.acorn=null;
 if(!targetable(target,s.clock))return;
 if(r.chain){landSeed(s,r,target,to,solid);return;}
 const before=target.hp,face=towards(to.x-f.origin.x,to.y-f.origin.y);
 hurt(s,target,r.beat===LAST_RETURN?2:1,face,'acorn',f.origin);
 if(target.hp>=before)return;
 if(f.reply!=null&&s.dodge?.start===f.reply){rewardCounter(s);confirmCounter(s,to);}
 burst(s,r,to,'acornHit',face,r.beat===LAST_RETURN&&!target.hp?exitArc(f,to,face,solid):null);
 r.receipts.add(target.id);
 pullPrizes(s,r,hero,solid);
 if(r.beat<LAST_RETURN&&dist(hero,to)<=reach+.5&&clear(hero,to,solid)&&
    (target.hp||choose(s,r,hero,solid,loc))){
  toss(s,to,target,r.receipts,r.beat);
  if(r.sling)s.acorn.sling=r.sling;
  if(f.reply!=null)s.acorn.answered=true;
 }
}

export function prizeArc(s,id,at,hero,quiet){
 const p=s.acornPull?.get(id);
 if(!p||p.at!==at||p.scene!==s.scene)return at;
 const u=Math.min(1,Math.max(0,(s.clock-p.start)/p.duration)),k=u*u*(3-2*u);
 // Curve into the pouch below Butter's cheek, then tuck away. The
 // spawning hop is already part of this flight.
 return {x:at.x+(hero.x-at.x)*k,y:at.y+(hero.y-at.y)*k,
  lift:quiet?0:Math.sin(Math.PI*u)*11+u*4,tuck:Math.max(0,(u-.66)/.34)};
}
