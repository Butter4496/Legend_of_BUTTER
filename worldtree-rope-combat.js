import {DIRECTIONS,shift,same} from './worldtree-world.js?v=relic23';
import {firstCover,shieldFaces} from './worldtree-patrol.js?v=volley252';
import {towards} from './worldtree-facing.js?v=turn11';
import {nearestPoint} from './worldtree-contact-geometry.js?v=encounters301';
import {refined} from './worldtree-treasure-growth.js?v=weave339';
import {foeInvulnerable} from './worldtree-foe-hurt.js?v=combat201';
import {breakWeave} from './worldtree-highpass.js?v=dungeons293';

const gap=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y);
const cell=p=>({x:Math.round(p.x),y:Math.round(p.y)});
const mix=(a,b,k)=>({x:a.x+(b.x-a.x)*k,y:a.y+(b.y-a.y)*k});
const castTime=.09,stun=.56;
export const gatherRadius=s=>refined(s,'rope')?5:4;

function pullProgress(line,t){
 const u=Math.max(0,Math.min(1,(t-line.start-castTime)/(line.end-line.start-castTime)));
 return u*u*(3-2*u);
}
export function hookedPosition(line,t){
 const k=pullProgress(line,t),{from,to,via,turn}=line;
 if(!via)return mix(from,to,k);
 return k<turn?mix(from,via,k/turn):mix(via,to,(k-turn)/(1-turn));
}

// A rear target swings around a shoulder instead of crossing Butter's feet.
// Check the actual two segments, including closed corners, before committing.
function route(home,from,to,dx,dy,solid){
 const clear=(a,b)=>gap(nearestPoint(a,b,home),home)>=.66&&!firstCover(a,b,solid);
 if(clear(from,to))return {length:gap(from,to)};
 const side=Math.sign((from.y-home.y)*dx-(from.x-home.x)*dy)||1;
 for(const sign of [side,-side]){
  const via=shift(home,-dy,dx,sign);
  if(solid(via)||!clear(from,via)||!clear(via,to))continue;
  const a=gap(from,via),length=a+gap(via,to);
  return {via,turn:a/length,length};
 }
 return null;
}

function occupied(s,p,loc,ignore){
 return s.foes.some(e=>e.hp>0&&!ignore(e)&&
  (gap(loc(e,s.clock),p)<.72||e.phase==='step'&&gap(e.to,p)<.72||
   e.shove&&gap(e.shove.end,p)<.72));
}

// Fill a compact front row first. Additional rows are only needed for dense
// packs and narrow paths. Never allocate a landing twice, or across a wall.
function* landings(home,dx,dy,radius){
 for(let ring=1;ring<=radius;ring++){
  for(let forward=ring;forward>0;forward--){
   const center=shift(home,dx,dy,forward);
   for(let side=forward===ring?0:ring;side<=ring;side++){
    if(Math.hypot(forward,side)>radius)break;
    // Choose between the two shoulders by travel distance, not facing order.
    yield side?[shift(center,-dy,dx,side),shift(center,dy,-dx,side)]:[center];
   }
  }
 }
}
// Reeling a Bow launch or staff counter early trades the pending ground
// impact for control. Once landed, respect the impact's real protection.
export function canReel(e){
 const r=e.shove;
 return e.hp>0&&!e.sentry&&!e.guardian&&!e.warden&&r&&!r.bank&&!r.tied&&
  (r.cause==='bow'||r.cause==='staff')&&(e.phase==='tumble'||e.phase==='stun'&&e.hurtAt===e.since);
}
// The runner may still be passing underneath a short throw when X is
// pressed. Give the outgoing body time to clear her feet before routing
// a line. It is still moving and can collide or be defeated on the way.
export function reelAt(s){
 let at=s.clock;
 for(const e of s.foes)if(canReel(e)&&e.phase==='tumble'){
  at=Math.max(at,Math.min(e.since+.13,e.until));
 }
 return at;
}
// The lining comes off when X is swapped. Only a single physical cord
// carries its colour. There is no ongoing stealth or exemption from eyes.
export function linedCord(s){
 const c=s.lining;
 return !!c&&s.equipped==='rope'&&c.scene===s.scene&&s.clock<c.until&&
  s.shotAt<c.start&&!(s.dodge?.start>=c.start)&&c.hp===s.hp;
}
function inReach(s,solid,loc,lined){
 const home=s.p,radius=gatherRadius(s),available=new Map();
 for(const e of s.foes){
  if(!e.hp||e.finishAt||e.guardian||e.sentry||e.warden||e.finishReturn||e.phase==='strike')continue;
  if((e.shove||foeInvulnerable(e,s.clock))&&!(s.dungeons&&canReel(e)))continue;
  const from=loc(e,s.clock);
  if(gap(home,from)>radius||solid(cell(from))||firstCover(home,from,solid))continue;
  if(!lined&&shieldFaces(e,towards(from.x-home.x,from.y-home.y)))continue;
  available.set(e,{...from});
 }
 return available;
}

export function hasCatch(s,solid,loc,lined){
 return inReach(s,solid,loc,lined).size>0;
}

export function castHook(s,solid,loc,lined=false){
 if(s.hook||s.motion||s.finisher||s.lootRope||s.clock+1e-8<s.attackReady||s.clock<s.hookReady)return false;
 const home={...s.p},[dx,dy]=DIRECTIONS[s.face],radius=gatherRadius(s);
 const available=inReach(s,solid,loc,lined);
 // Other frontal shields remain solid for landing and spacing.
 let guard;
 if(lined)for(const [e,p] of available){
  if(!shieldFaces(e,towards(p.x-home.x,p.y-home.y)))continue;
  if(!guard||gap(home,p)<gap(home,available.get(guard))){
   if(guard)available.delete(guard);
   guard=e;
  }else available.delete(e);
 }
 const chosen=new Map();
 for(const pair of landings(home,dx,dy,radius)){
  if(!available.size)break;
  const slots=pair.filter(to=>!solid(to)&&!firstCover(home,to,solid)&&
    !occupied(s,to,loc,e=>available.has(e)||chosen.has(e)));
  while(slots.length&&available.size){
   let best;
   for(const to of slots)for(const [e,from] of available){
    const path=route(home,from,to,dx,dy,solid);
    if(path&&(!best||path.length<best.path.length))best={e,from,to,path};
   }
   if(!best)break;
   const {e,from,to,path}=best;
   slots.splice(slots.indexOf(to),1);available.delete(e);
   chosen.set(e,{id:e.id,drone:e.kind==='drone',from,to,via:path.via,turn:path.turn});
  }
 }
 const lines=[...chosen.values()];
 if(!lines.length)return false;
 const start=s.clock,travel=castTime+.09+Math.max(...lines.map(l=>gap(home,l.from)))*.044;
 let end=start+travel;
 // Offer the single end of the lining to a raised shield first, then
 // to the strongest catch. A matching ribbon stays on that exact body.
 let shade;
 if(lined){
  let target=chosen.has(guard)?guard:null;
  if(!target)for(const e of chosen.keys())if(!target||e.hp>target.hp)target=e;
  shade=target.id;chosen.get(target).lined=true;
 }
 const reel=new Set();
 for(const e of chosen.keys())if(e.shove){
  reel.add(e.id);end=Math.max(end,e.hurtUntil??0);e.shove=null;
 }
 s.hook={scene:s.scene,face:s.face,start,end,castTime,home,radius,lines,reel,shade};
 s.hookReady=end+.55;s.gathered=null;
 for(const [e,line] of chosen){
  line.start=start;line.end=end;
  breakWeave(s,e);
  if(e===guard)e.face=s.face;
  e.hook=line;e.p=cell(line.from);e.tip=null;e.targets=[];e.connected=true;
  e.phase='snared';e.since=start;e.until=end;
 }
 s.events.push({type:'throwRope',hit:true,hook:true,at:home,to:lines[0].from,t:start,...(reel.size?{reel:true}:{})});
 return true;
}

function release(s,e,landed){
 const line=e.hook;
 delete e.hook;
 if(!e.hp||e.shove||e.finishAt||e.phase!=='snared')return;
 if(landed)e.p=line.to;
 e.phase='stun';e.since=s.clock;e.until=s.clock+(landed?stun:.12);
}
export function cancelHook(s){
 if(!s.hook)return;
 for(const e of s.foes)if(e.hook)release(s,e,false);
 s.hook=null;
 if(s.buffer?.hook)s.buffer=null;
 if(s.turn?.hook)s.turn=null;
}

export function advanceHook(s,solid,loc){
 const h=s.hook;if(!h)return;
 if(h.scene!==s.scene||!same(s.p,h.home))return cancelHook(s);
 const done=s.clock+1e-8>=h.end;
 for(const e of s.foes){
  const l=e.hook;if(!l)continue;
  const at=loc(e,s.clock),p=cell(at);
  const bend=l.via&&pullProgress(l,l.checkedAt??l.start)<l.turn?l.via:null;
  const prev=hookedPosition(l,l.checkedAt??l.start);
  if(!e.hp||e.shove||e.phase!=='snared'||solid(p)||solid(l.to)||
     occupied(s,l.to,loc,other=>!!other.hook)||firstCover(prev,bend??l.to,solid)||
     bend&&firstCover(bend,l.to,solid)){
   release(s,e,false);h.lines.splice(h.lines.indexOf(l),1);continue;
  }
  l.checkedAt=s.clock;
  // Keep a walkable fallback if the player switches tools mid-pull.
  if(!same(p,h.home)&&!s.foes.some(other=>other!==e&&other.hp&&same(other.p,p))&&
     !occupied(s,p,loc,other=>other===e))e.p=p;
 }
 if(!h.lines.length)return cancelHook(s);
 if(!done)return;
 const targets=new Map();
 for(const e of s.foes)if(e.hook){release(s,e,true);targets.set(e.id,e.p);}
 s.hook=null;
 if(s.buffer?.hook)s.buffer.readyAt=s.clock;
 s.gathered={targets,reel:h.reel,shade:h.shade,face:h.face,home:h.home,scene:h.scene,until:s.clock+stun};
 s.events.push({type:'hookLand',at:h.lines[0].to,face:h.face,count:targets.size,t:s.clock,life:.24});
}

// One follow-up only, whether tapped during the pull or just after landing.
export function takeGathered(s,face){
 const group=s.gathered;if(!group)return;
 s.gathered=null;
 if(group.scene===s.scene&&same(group.home,s.p)&&face===group.face&&s.clock<group.until)return group.targets;
}
