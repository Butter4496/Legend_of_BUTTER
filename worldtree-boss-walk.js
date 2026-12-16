import {drawActorFrame} from './worldtree-actor-ink.js?v=ground205';
import {nativeName} from './worldtree-native-cast.js?v=cast382';
import {residentShadow,residentStride} from './worldtree-npc-art.js?v=duels295';
import {facingColumn} from './worldtree-facing.js?v=turn11';

export const BOSS_WALK_SHEETS={staff:'walkOpal',bow:'walkNeti',sword:'walkIfrit',rope:'walkBelita',shroud:'walkShady',crown:'walkErpin',uros:'walkUros'};
export const BOSS_WALK_SIZE={staff:64,bow:52,sword:55,rope:55,shroud:52,crown:53,uros:83};
const tracks=new WeakMap(),clamp=u=>Math.max(0,Math.min(1,u));
function movement(b,id){
 if(id==='uros')return b.phase==='float'&&b.from&&b.to?
  {token:b.from,from:b.from,to:b.to,start:b.since,duration:b.until-b.since,hover:true}:null;
 if(b.phase!=='hunt')return null;
 const m=b.move;
 return m&&!m.rush&&!m.leap?{token:m,from:m.from,to:m.to,start:m.start,duration:m.duration,hover:false}:null;
}
function units(m,time){
 const u=clamp((time-m.start)/Math.max(.001,m.duration));
 return m.hover?u*m.duration*8:u*Math.hypot(m.to.x-m.from.x,m.to.y-m.from.y)*4/1.6;
}
// Presentation-only distance accumulation. Completing another tile continues
// the gait instead of restarting its leading foot. No actor/save fields change.
export function bossWalkState(s,b,id){
 let track=tracks.get(b);
 if(!track||s.clock<track.clock)tracks.set(b,track={base:0,motion:null,clock:s.clock,stopped:-10});
 track.clock=s.clock;
 const m=movement(b,id);
 if(m){
  if(track.motion?.token!==m.token){
   if(track.motion)track.base+=units(track.motion,m.start);
   track.motion=m;
  }
  return {frame:Math.floor(track.base+units(m,s.clock))%4,face:b.face,moving:true};
 }
 if(track.motion){track.base+=units(track.motion,s.clock);track.motion=null;track.stopped=s.clock;}
 if(b.phase==='hunt'&&s.clock-track.stopped<.09)
  return {frame:Math.round(track.base/2)*2%4,face:b.face,moving:false};
 return null;
}
export function bossWalkFrame(c,s,b,art,id,x,feet,quiet,{standing=false,shadow=true}={}){
 const sheet=art[BOSS_WALK_SHEETS[id]];if(!sheet)return false;
 const pose=bossWalkState(s,b,id);
 if(!pose&&!standing)return false;
 const frame=pose?.frame??(b.phase==='rush'?0:1),size=BOSS_WALK_SIZE[id],k=size/128;
 // Only actors sharing their standing sheet need the hem step. Ifrit's
 // native movement sheet has all four full-body strides of its own.
 const kind=nativeName(sheet);
 if(kind==='queenHome'||kind==='npcs'){
  residentStride(c,art,sheet,x,feet,b.face,pose?.moving?frame:null,size,false,id==='crown'?'erpin':'belita');
  return true;
 }
 if(shadow)residentShadow(c,x,feet,size);
 drawActorFrame(c,sheet,facingColumn[b.face]*160,frame*160,160,160,
  Math.round(x-80*k),Math.round(feet-134*k),160*k,160*k,
  {clock:s.clock,quiet,smooth:true,inkSize:128});
 return true;
}
