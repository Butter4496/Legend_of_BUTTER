// Presentation only. Time comes from the combat clock, never counted frames.
// Both weapons use the same planted, two-hand drawings.
import {hands,passStart,overhand} from './worldtree-butter-model.js?v=bounce356';
import {STAFF} from './worldtree-strikes.js?v=gale327';

const {wind,contactHold,duration,recovery}=STAFF,low=wind+contactHold;
const [gather,lift,turn,drive,extend,check,fold,rest,scoop]=Array.from({length:9},(_,i)=>passStart+i);
const strike=[[.095,26],[.107,extend],[wind,7],[.157,27],[.176,check],[low,8],
 [.215,28],[.238,29],[.261,30],[.283,fold],[.303,gather],[.328,rest]];
const normal=[[0,gather],[.016,23],[.025,lift],[.034,6],[.043,24],
 [.053,turn],[.063,25],[.079,drive],...strike];
// Only an earned early follow replaces a low pose. A buffered whiff
// has already settled all the way back to carry.
const rebound=[[0,8],[.019,28],[.036,29],[.052,30],[.065,scoop],[.078,drive],...strike];
const clamp=t=>Math.max(0,Math.min(t,1));
const limit=(v,n)=>Math.max(-n,Math.min(v,n));
const ease=t=>t*t*(3-2*t);
const mix=(a,b,t)=>a+(b-a)*t;
const gripTilt=Math.atan2(9,13);
const edgeAngle=Math.atan2(36.5,38.5)-gripTilt,edgeLength=Math.hypot(36.5,38.5);

// Monotone Hermite interpolation. Brake at a reversal without stopping on
// every drawing. A central difference would overshoot the shoulder and tip.
function slope(a,b){
 return a*b>0?2*a*b/(a+b):0;
}
export function tracks(keys){
 const knots=keys.map(([t,...values],i)=>{
  const prev=keys[i-1],next=keys[i+1];
  const speed=values.map((v,k)=>!prev||!next?0:slope(
   (v-prev[k+1])/(t-prev[0]),(next[k+1]-v)/(next[0]-t)));
  return {t,values,speed};
 });
 return t=>{
  const i=knots.findIndex(p=>p.t>t);
  if(i<=0)return knots[i===0?0:knots.length-1].values;
  const a=knots[i-1],b=knots[i],d=b.t-a.t,u=(t-a.t)/d;
  return a.values.map((v,k)=>mix(v,b.values[k],ease(u))+
   d*u*(1-u)*((1-u)*a.speed[k]-u*b.speed[k]));
 };
}

// Sweep over the shoulder into the lane above Butter. Use the same wrists
// as the extra back row, not the hands of the old outward-facing finish.
function overhead(link,blade,end,ready){
 const key=(t,pose)=>{
  const [,x,y,a]=overhand.find(([id])=>id===pose);
  return [t,a,x,y];
 };
 return tracks([
  ...link?[[0,-.25,101,118],[.039,.48,115,136],[.065,1,122,143]]:
   [[0,ready,109,166],key(.034,6),key(.043,24),key(.063,25)],
  [.086,.64,118,122],key(wind,7),key(.157,27),key(low,8),key(.215,28),key(.238,29),
  [.271,.83,115,159],[.305,blade?1.36:.83,110,164],[end,ready,109,166]
 ]);
}

function makePath(face,sword,link,blade){
 const keys=link?rebound:normal,end=sword?duration:recovery;
 const side=face==='left'||face==='right',rear=face==='up';
 const sign=face==='right'||rear?1:-1;
 const carry=hands(face,0,'G'),ready=blade?1.54*sign:carry.angle;
 const path=rear?overhead(link,blade,end,ready):tracks([
  ...keys.filter(([t])=>t<.283).map(([t,pose])=>{
   const {angle,x,y}=hands(face,pose,'G');
   if(!link&&t===0)return [0,ready,carry.x,carry.y];
   if(!link&&pose===23)return [t,sign*(blade?1.16:side?.63:.61),x,y];
   if(!link&&pose===lift)return [t,sign*(blade?.86:side?.49:.56),x,y];
   if(blade&&pose===6)return [t,sign*(side?.53:.68),x,y];
   if(blade&&pose===24&&side)return [t,sign*.26,x,y];
   return [t,angle,x,y];
  }),
  ...blade?[[.286,sign*(side?1.44:1.61),face==='right'?102:66,164],[.312,sign*1.52,carry.x,carry.y]]:
   [[.283,sign*(side?1.30:1.60),66,164],[.303,sign*(side?1.05:1.28),side?68:65,161],
    [.33,sign*(side?.78:.91),side?68:64,162],[.369,ready*.93,side?68:64,carry.y]]
    .filter(([t])=>t<end).map(([t,a,x,y])=>[t,a,face==='right'?168-x:x,y]),
  [end,ready,carry.x,carry.y]
 ]);
 return age=>{
  const t=Math.max(0,age);
  let i=0;
  while(i+1<keys.length&&t+1e-8>=(keys[i][0]+keys[i+1][0])/2)i++;
  let pose=keys[i][1];
  // Keep contact on the physical hit, and legible for a complete 30 Hz
  // frame. The neighbouring cels may lead or trail it, never replace it.
  if(t+1e-8>=wind&&t<wind+.034)pose=7;
  else if(t>=wind+.034&&t<wind+.052)pose=27;
  else if(pose===7&&t<wind)pose=extend;
  if(blade&&pose===rest)pose=gather;
  if(!link&&!blade&&!i)pose=rest;
  if(!link&&blade&&!rear&&t<.026)pose=t<.020?gather:23;
  const [angle,x,y]=path(t);
  const load=(link?1:ease(clamp(t/.055)))*(1-ease(clamp((t-.23)/(end-.23))));
  return alignedStroke(face,sword,pose,rear?null:hands(face,pose,'G'),angle,x,y,load);
 };
}

// Keep the handle in the baked fists even between two drawings. Only
// the distance along the shaft can slide as the forward palm rolls.
export function alignedStroke(face,sword,pose,h,angle,x,y,load){
 let gripX=x,gripY=y;
 if(h){
  const sn=Math.sin(angle),cs=Math.cos(angle);
  const cx=h.x+(sn-Math.sin(h.angle))*h.d/2,cy=h.y+(Math.cos(h.angle)-cs)*h.d/2;
  const along=limit((x-cx)*sn-(y-cy)*cs,3.2);
  // Leave less lateral play at the edge of a held wrist drawing.
  const room=4.25-Math.abs(Math.sin(angle-h.angle)*h.d/2);
  const across=limit((x-cx)*cs+(y-cy)*sn,Math.max(0,Math.min(.9,room)));
  gripX=cx+along*sn+across*cs;gripY=cy-along*cs+across*sn;
 }
 const scale=1+.15*load,grip=37+6*load;
 const sign=face==='right'||face==='up'?1:-1;
 const tilt=angle+(sword?-sign*edgeAngle:0);
 const reach=sword?edgeLength*scale:(grip-10)*1.94;
 const dx=Math.sin(tilt)*reach,dy=-Math.cos(tilt)*reach;
 return {pose,angle,gripX,gripY,scale,grip,tip:{x:gripX+dx,y:gripY+dy,dx,dy}};
}

const paths=new Map();
export function swingMotion(swing,clock,tool){
 const {face,weapon}=swing,link=!!(swing.continued&&swing.linkTargets);
 // In a boss room Z can strike with the staff while X still holds a sword.
 const blade=(tool==='sword'||tool==='staff'?tool:weapon)==='sword';
 const key=face+weapon+link+blade;
 if(!paths.has(key))paths.set(key,makePath(face,weapon==='sword',link,blade));
 const sample=paths.get(key),age=clock-swing.start,result=sample(age);
 if(age>=.077&&age<low){
  const from=Math.max(.056,age-.072);
  result.trail=Array.from({length:8},(_,i)=>sample(mix(from,age,i/8)).tip);
  result.trail.push(result.tip);
  result.opacity=ease(clamp((age-.077)/.03))*(1-ease(clamp((age-wind)/contactHold)));
 }
 return result;
}
