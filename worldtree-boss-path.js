import {movingContact} from './worldtree-contact-motion.js?v=contact208';
import {nearestPoint} from './worldtree-contact-geometry.js?v=encounters301';

export const BOSS_BODY_RADIUS=.72;
const cap=u=>Math.max(0,Math.min(1,u));
export const bodyMix=(a,b,u)=>({x:a.x+(b.x-a.x)*u,y:a.y+(b.y-a.y)*u});
export function motionPoint(m,time){
 const u=cap((time-m.start)/m.duration),t=m.impact?(m.recoil?u*(2-u):u*u):u;
 return bodyMix(m.from,m.to,t);
}
export const heroBodyAt=(s,hero,time)=>s.motion?motionPoint(s.motion,time):hero;

// A projectile can enter the protected body and leave it in one long
// frame. Test the entry against the same instant used by the dodge cue.
// Only the frame that crosses the end of protection needs a second test.
export function shieldedEntry(s,hero,from,to,radius,start){
 if(!(start<s.immuneUntil&&s.immuneUntil<=s.clock))return false;
 const hit=movingContact(heroBodyAt(s,hero,start),hero,from,to,radius,true);
 return !!hit&&start+(s.clock-start)*hit.u<s.immuneUntil-1e-8;
}

// Compare both paths at the same clock, not two unrelated destination tests.
// Splits also cover Uros' eased flight and the end of a player's shorter step.
// An old overlap can always be escaped, but cannot be made deeper or crossed.
export function bodyPathsBlocked(aAt,bAt,start,duration,radius=BOSS_BODY_RADIUS){
 const relative=t=>{const a=aAt(t),b=bAt(t);return a&&b?{x:a.x-b.x,y:a.y-b.y}:null;};
 let a=relative(start),initial=a?a.x*a.x+a.y*a.y:Infinity;
 const limit=Math.min(radius*radius,initial)-1e-8,escaping=initial<radius*radius;
 for(let n=1;n<=16;n++){
  const b=relative(start+duration*n/16);
  if(b){
   const near=a?nearestPoint(a,b,{x:0,y:0}):b;
   if(near.x*near.x+near.y*near.y<limit)return true;
  }
  a=b;
 }
 return escaping&&a&&a.x*a.x+a.y*a.y<=initial+1e-8;
}
