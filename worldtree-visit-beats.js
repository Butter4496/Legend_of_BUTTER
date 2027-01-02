// Simulation seconds shared by the prop, gesture and sound. Check each
// interval once so pausing the book cannot leave a queued sound behind.
import {friendAlert,quietVisit} from './worldtree-promises.js?v=promise407';

export const cutAt=.18,plateAt=.68,slideFor=.54;
export const stoneInterval=.32,stoneFall=.44;
export const toastOpen=.16,toastLand=.94;
const delay={pebble:stoneFall+stoneInterval*2+.15,cake:plateAt+slideFor,toast:toastLand+.06,ember:1.26};
export const flightAt=key=>delay[key]??.76;
export const claspAt=key=>flightAt(key)+.56;
export const watchAt=1,shareAt=.2,passFor=.77;
const end=plateAt+slideFor;
export const liftBite=plateAt+.18,tasteAt=end+.76;
export function linger(s,v){
 return !s.motion&&!s.melee&&!s.leap&&!s.glide&&!s.hook&&!s.worn&&
  s.walkEnded<=v.t&&Math.hypot(s.p.x-v.at.x,s.p.y-v.at.y)<1.5;
}
export function cakeGuest(s,v){
 if(v?.what==='kept'&&v.key==='cake'&&v.scene===s.scene&&s.spirit&&
    s.promises?.erpin?.guest===s.spirit&&linger(s,v))return s.spirit;
}
const acts={
 cake:[[cutAt,'slice'],[end,'plate']],
 toast:[[toastOpen,'tear'],[toastLand,'bread']],
 ripple:[[.14,'water'],[.69,'drop']],
 lily:[[.19,'leaf'],[.72,'drop']],
 pebble:[0,1,2].map(i=>[stoneFall+i*stoneInterval,'stone',i]),
 hush:[[.16,'bell']],
 ember:[[.14,'coal'],[.73,'crackle']]
};
export function visitBeats(s,from,quiet,play){
 if(!s.promises||s.clock<=from||s.worn||s.melee||!quietVisit(s))return;
 const e=s.events.findLast(e=>e.type==='visit'&&e.scene===s.scene);
 if(!e||from>=e.t+2.15||friendAlert(s))return;
 const at=(t,what,n=0)=>{
  if(from<e.t+t&&e.t+t<=s.clock)play(what,n);
 };
 if(e.what==='kept'){
  const cues=acts[e.key];if(!cues)return;
  // With motion reduced the objects have already landed. Give the
  // result one soft transient instead of playing an invisible sequence.
  if(quiet){const [,what,n]=cues.at(-1);at(.07,what,n);return;}
  for(const cue of cues)at(...cue);
  const guest=cakeGuest(s,e);
  if(guest){
   at(liftBite,guest==='naia'?'drop':guest==='gabia'?'stone':'crackle',2);
   at(tasteAt,'bread');
  }
  if(!s.motion&&!(s.walkEnded>e.t)&&e.key!=='cake')at(claspAt(e.key)+.05,'pin');
 }else if(!s.motion&&e.what==='share'){
  at(quiet?.1:shareAt+passFor,e.key==='apple'?'bite':'bread');
 }else if(!s.motion&&e.what==='watch'&&Math.hypot(e.at.x-s.p.x,e.at.y-s.p.y)<1.5)at(watchAt,'cloth');
}
