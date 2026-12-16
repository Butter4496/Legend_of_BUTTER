import {drawActorFrame} from './worldtree-actor-ink.js?v=ground205';
import {residentShadow} from './worldtree-npc-art.js?v=duels295';
import {facingColumn} from './worldtree-facing.js?v=turn11';

const clamp=u=>Math.max(0,Math.min(1,u));
export function ifritElevation(s,b){
 if(!b.move?.leap)return 0;
 const u=clamp((s.clock-b.move.start)/b.move.duration);
 return Math.sin(u*Math.PI)*58;
}
export function ifritCombatPose(s,b){
 if(b.phase==='salute')return 3;
 if(b.phase==='stun'||b.phase==='recover')return 3;
 if(b.phase==='wind')return (s.clock-b.since)/(b.until-b.since)<.22?0:1;
 if(b.phase==='leap')return (s.clock-b.since)/(b.until-b.since)<.88?1:2;
 if(b.phase==='land')return s.clock-b.since<.14?2:s.clock-b.since<.38?3:0;
 const release=s.events.findLast(e=>e.type==='relicRelease'&&e.id==='sword'&&s.clock-e.t<.32);
 if(release)return s.clock-release.t<.13?2:3;
 return 0;
}
// Hands, handle and blade are painted inside the SAME complete source cell.
// Do not add a separately rotating treasure or substitute NPC pointing hands.
export function ifritCombatFrame(c,s,b,art,x,feet,quiet,size=55){
 if(!art.ifritCombat)return false;
 residentShadow(c,x,feet,55);
 const pose=ifritCombatPose(s,b),lift=ifritElevation(s,b);
 const walk=b.move&&!b.move.leap?Math.sin(clamp((s.clock-b.move.start)/b.move.duration)*Math.PI):0;
 const k=size/128;
 drawActorFrame(c,art.ifritCombat,facingColumn[b.face]*160,pose*160,160,160,
  Math.round(x-80*k),Math.round(feet-134*k-lift-walk),160*k,160*k,
  {clock:s.clock,quiet,smooth:true,inkSize:128});
 return true;
}
