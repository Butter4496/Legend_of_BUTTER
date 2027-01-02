// Simulation seconds shared by the prop, gesture and sound. Check each
// interval once so pausing the book cannot leave a queued sound behind.
import {friendAlert,quietVisit} from './worldtree-promises.js?v=promise407';

export const cutAt=.18,plateAt=.68,slideFor=.54;
export const stoneInterval=.32,stoneFall=.44,claspAt=1.32;
export const watchAt=1,shareAt=.2,passFor=.77;
const end=plateAt+slideFor;
const acts={
 cake:[[cutAt,'slice'],[end,'plate']],
 toast:[[.16,'tear'],[.94,'bread']],
 ripple:[[.14,'water'],[.69,'drop']],
 lily:[[.19,'leaf'],[.72,'drop']],
 pebble:[0,1,2].map(i=>[stoneFall+i*stoneInterval,'stone',i]),
 hush:[[.16,'bell']],
 ember:[[.14,'coal'],[.73,'crackle']]
};
export function visitBeats(s,from,quiet,play){
 if(!s.promises||s.clock<=from||s.worn||s.melee||!quietVisit(s))return;
 const e=s.events.findLast(e=>e.type==='visit'&&e.scene===s.scene);
 if(!e||from>=e.t+1.5||friendAlert(s))return;
 const at=(t,what,n=0)=>{
  if(from<e.t+t&&e.t+t<=s.clock)play(what,n);
 };
 if(e.what==='kept'){
  const cues=acts[e.key];if(!cues)return;
  // With motion reduced the objects have already landed. Give the
  // result one soft transient instead of playing an invisible sequence.
  if(quiet){const [,what,n]=cues.at(-1);at(.07,what,n);return;}
  for(const cue of cues)at(...cue);
  if(!s.motion&&e.key!=='cake')at(claspAt+.05,'pin');
 }else if(!s.motion&&e.what==='share'){
  at(quiet?.1:shareAt+passFor,e.key==='apple'?'bite':'bread');
 }else if(!s.motion&&e.what==='watch'&&Math.hypot(e.at.x-s.p.x,e.at.y-s.p.y)<1.5)at(watchAt,'cloth');
}
