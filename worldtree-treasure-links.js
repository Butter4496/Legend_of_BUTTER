import {DIRECTIONS,same,shift} from './worldtree-world.js?v=relic23';
import {firstCover} from './worldtree-patrol.js?v=volley252';
import {foeInvulnerable} from './worldtree-foe-hurt.js?v=combat201';
import {launchFoe} from './worldtree-rebound.js?v=gale327';

const ordinary=e=>e.hp>0&&!e.guardian&&!e.warden&&!e.sentry&&!e.finishAt&&!e.finishReturn&&!e.shove;
const close=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y)<.72;
function occupied(s,at,loc,ignore){
 return s.foes.some(e=>e.hp&&!ignore.has(e.id)&&(close(at,loc(e,s.clock))||
  e.phase==='step'&&close(at,e.to)||e.shove&&close(at,e.shove.end)));
}

// The taut rope keeps the actual catch in formation. The grounded Bow must
// still touch the front body. One narrow lane limits the whole push, so the
// back row cannot slide through a corner or be dropped into a separate room.
export function driveCatch(s,contact,solid,loc,surface){
 const m=s.motion,tiedTargets=m.tiedTargets;
 if(!tiedTargets?.has(contact.target.id)||!same(contact.target.p,m.to)||s.leap||s.dashAirborne)return false;
 const face=m.face,[dx,dy]=DIRECTIONS[face],row=s.foes.filter(e=>{
  const slot=tiedTargets.get(e.id);
  return slot&&ordinary(e)&&e.phase==='stun'&&same(e.p,slot)&&!foeInvulnerable(e,s.clock)&&
   !solid(slot)&&!firstCover(s.p,slot,solid);
 });
 if(!row.includes(contact.target))return false;
 const peers=new Set(row.map(e=>e.id));
 let distance=0;
 for(let i=1;i<=2;i++){
  if(row.some(e=>{
   const to=shift(e.p,dx,dy,i);
   return solid(to)||occupied(s,to,loc,peers);
  }))break;
  distance=i;
 }
 const home=shift(s.p,dx,dy,distance);
 for(const e of row){
  const at={...e.p};
  launchFoe(s,e,face,at,solid,'bow',{distance,peers,tied:true});
  const shove=e.shove;
  // Allow a real wall slam at a short stop, never a second impact just
  // because the other end of the same rope ran out of room.
  const next=shift(shove.end,dx,dy);
  if(distance<2&&solid(next)&&surface?.(s,next)==='wall')shove.wall=next;
  shove.tied={home,until:e.until+.28,lined:m.shade===e.id};
  s.dashTargets.set(e.id,shove);
 }
 s.dashBendUsed=true;
 s.dashLeft=Math.max(0,distance-1);
 if(!distance)s.motion={from:{...contact.hero},to:{...s.p},face,dash:false,impact:true,recoil:true,rushStop:true,start:s.clock,duration:.10};
 s.events.push({type:'ropeDrive',at:{...contact.at},face,count:row.length,t:s.clock,life:.28});
 return true;
}

export function tiedReach(s,shove,face){
 const tie=shove.tied;
 return tie&&face===shove.face&&same(s.p,tie.home)&&s.clock<tie.until;
}

export function tiedSweep(pursuit){
 if(!pursuit?.size)return;
 const slots=new Map();
 for(const [id,shove] of pursuit)if(shove.tied)slots.set(id,shove.end);
 return slots.size?slots:undefined;
}

const opposite={left:'right',right:'left',up:'down',down:'up'};

// A shrouded rush trades the Bow's impact for position. Decide at the
// swept contact, not on key-down. Both ordinary steps still land on the
// map. No free hit, teleport, change to the eye rules or general immunity.
export function canSlipPast(s,e,spot,face,solid,loc){
 if(!ordinary(e)||e.hp===1||e.phase==='strike'||foeInvulnerable(e,s.clock))return false;
 const to=shift(spot,...DIRECTIONS[face]),ignore=new Set([e.id]);
 return !solid(spot)&&!solid(to)&&!occupied(s,spot,loc,ignore)&&!occupied(s,to,loc,ignore);
}
export function passBehind(s,contact,solid,loc){
 const m=s.motion,v=s.veilRush,e=contact.target;
 if(!v||v.id||!s.dashLeft||s.equipped!=='shroud'||!close(m.to,contact.at)||
    !canSlipPast(s,e,m.to,m.face,solid,loc))return false;
 const to=shift(m.to,...DIRECTIONS[m.face]);
 Object.assign(v,{id:e.id,home:{...s.p},at:{...m.to},to,back:opposite[m.face]});
 s.dashBendUsed=true;s.dashLeft=1;
 e.brake={from:loc(e,s.clock),start:s.clock};
 e.p={...m.to};e.phase='stun';e.since=s.clock;e.until=s.clock+.62;
 e.tip=null;e.targets=[];e.connected=true;
 s.events.push({type:'veilPass',at:{...contact.at},from:v.home,to,face:m.face,t:s.clock,life:.37});
 return true;
}

export function landBehind(s){
 const v=s.veilRush;if(!v)return;
 if(v.to&&same(v.to,s.p)&&!s.turn&&s.equipped==='shroud'){
  s.face=v.back;v.until=s.clock+.48;
 }else if(!s.dashLeft)s.veilRush=null;
}

export function shadowTarget(s,face=s.face){
 const v=s.veilRush;
 if(!(v?.until>s.clock)||s.equipped!=='shroud'||s.worn||s.motion||face!==v.back||
    !same(v.to,s.p)||s.dodge?.start>=v.start||s.shotAt>=v.start)return null;
 return s.foes.find(e=>e.id===v.id&&e.phase==='stun'&&ordinary(e)&&same(e.p,v.at));
}

// A return leaves one short-lived path to the body it actually struck.
// Ordinary projectiles, mirrors in puzzle rooms and a restored open seal
// cannot manufacture this opportunity. Nothing below is part of a save.
export function lightReturn(s,e,boss=false){
 if(!s.dungeons||!s.owned.includes('crown')||!e.hp||!boss&&(!ordinary(e)||e.hurtAt!==s.clock))return;
 s.gleam={id:e.id,scene:s.scene,boss,start:s.clock,until:s.clock+1.65};
}

export function lightReturning(s){
 if(!s.dungeons||!s.owned.includes('crown')||!s.focus||s.gleam)return false;
 const b=s.uros??s.relicBoss;
 if(!b)return s.pulses?.some(p=>p.returned&&!p.gone);
 if(b.id!=='crown'&&b.id!=='uros')return false;
 const needed=b.id==='crown'?b.duel.level:b.duel.level===3?2:1;
 return b.duel.returns+1>=needed&&b.shots.some(p=>p.turned&&!p.gone);
}

export function lightTarget(s,mark,from,face,solid,loc){
 if(!mark||mark.scene!==s.scene||mark.until<=s.clock)return;
 const e=mark.boss?s.uros??s.relicBoss:s.foes.find(o=>o.id===mark.id);
 if(!e?.hp||e.id!==mark.id)return;
 if(mark.boss){
  if(e.phase!=='stun'||s.clock>=e.duel.openUntil||foeInvulnerable(e,s.clock))return;
 }else if(!ordinary(e)||e.hurtAt!==mark.start)return;
 const at=mark.boss?e.p:loc(e,s.clock);
 const [dx,dy]=DIRECTIONS[face],x=at.x-from.x,y=at.y-from.y,d=Math.hypot(x,y);
 if(d>5.05||x*dx+y*dy<d*.67||firstCover(from,at,solid))return;
 return at;
}

// Follow only the launch this Bow actually made. A nearby landing keeps
// the full melee hit. Farther down the same lane only the wind can reach.
export function windDistance(from,to,face){
 const [dx,dy]=DIRECTIONS[face],x=to.x-from.x,y=to.y-from.y;
 const d=x*dx+y*dy;
 return d>=1&&d<=4&&x*dy===y*dx?d:0;
}
export function windOpening(s,e,face){
 const r=e.shove;
 return !!(s.dungeons&&r&&!r.tied&&!r.bank&&e.hp&&r===s.dashTargets?.get(e.id)&&r.face===face&&
  (e.phase==='tumble'||e.phase==='stun'&&s.clock-e.since<.20)&&windDistance(s.p,r.end,face));
}
