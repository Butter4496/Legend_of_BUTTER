import {facetPoint} from './worldtree-crown-fx.js?v=ink368';
import {parry,flick,mint,honey,steel,glint,settle,oval as pill} from './worldtree-effect-ink.js?v=ink368';
import {DIRECTIONS} from './worldtree-world.js?v=relic23';
import {MONSTER_SCALE} from './worldtree-monster-style.js?v=actors183';
import {sentryArmoured} from './worldtree-sentry.js?v=foundry68';
import {groundPixel} from './worldtree-patrol.js?v=volley252';
import {foePosition} from './worldtree-journey-combat.js?v=gather341';
import {facingColumn} from './worldtree-facing.js?v=turn11';
import {drawMonsterFrame} from './worldtree-monster-frame.js?v=bounce356';
import {sentryPlates} from './worldtree-guardian-art.js?v=cast374';
import {fieldHitAlpha,foeHitRecoil} from './worldtree-foe-hurt.js?v=combat201';
import {PATROL_FOOT,PATROL_SIZE,droneLift,droneFrame,droneImpactPoint} from './worldtree-patrol-geometry.js?v=volley252';

const TAU=2*Math.PI;
const clamp=n=>Math.max(0,Math.min(1,n));
function oval(c,x,y,rx,ry,fill){
 c.fillStyle=fill;c.beginPath();c.ellipse(x,y,rx,ry,0,0,TAU);c.fill();
}
function muzzle(cell,face,barrel,time,quiet){
 const p=groundPixel(cell),side=barrel?1:-1;
 const x=face==='left'?-7+side*2.5:face==='right'?7+side*2.5:side*5.7;
 return {x:p.x+x*MONSTER_SCALE,y:p.y-(face==='up'?14:11)*MONSTER_SCALE-droneLift(time,quiet)};
}
export function patrolTell(c,s,e,quiet){
 if(e.kind!=='drone')return false;
 if(!e.hp||e.phase!=='wind')return true;
 const u=clamp((s.clock-e.since)/(e.until-e.since));
 // Charge the real barrels, not a reticle at the shot's future destination.
 for(const barrel of [0,1]){
  const p=muzzle(e.p,e.face,barrel,s.clock,quiet),r=1.25+u*1.22;
  const edge=e.locked?'#8f4640':'#3a5a60';
  oval(c,p.x,p.y,r+.87,r+.62,edge);
  oval(c,p.x,p.y-.18,r,r*.88,e.locked?'#ff9a60':'#82cfbf');
  oval(c,p.x-.2,p.y-.53,r*.61,r*.56,e.locked?'#fff0a5':'#defff3');
  if(e.locked){
   // A taper on each barrel draws in as the pair is about to fire.
   // Fan them apart in profile so neither lamp covers the other.
   const [dx,dy]=DIRECTIONS[e.face],side=barrel?1:-1;
   const span=quiet?4:3+(1-u)*7;
   flick(c,p.x+dx*(r+1.3),p.y+dy*(r+1.3)+side*Math.abs(dx)*2,
    dx*span-side*Math.abs(dy)*1.5,dy*span+side*Math.abs(dx)*3.5,1.39,'#ffecad',edge,.75);
  }
 }
 return true;
}

export function patrolBody(c,s,art,e,quiet){
 const age=s.clock-e.hitAt;if(!e.hp&&age>.32)return;
 const t=s.clock,p=groundPixel(foePosition(e,t)),u=clamp((t-e.since)/(e.until-e.since)),drone=e.kind==='drone',size=drone?PATROL_SIZE.drone:PATROL_SIZE.guard;
 const frame=drone?droneFrame(p,t,quiet,e.hp?null:age):null;
 const phases={step:2+Math.min(2,Math.floor(u*3)),wind:u<.38?5:6,strike:u<.35?7:8,resting:u<.5?9:0,stun:10,tumble:10,righting:3,gone:11};
 const pose=!e.hp?11:age<.12?10:phases[e.phase]??(t%3.7>3.5?1:0);
 const spin=drone&&e.hp?Math.floor(t*10)%3:0,row=drone?(spin?4+spin*4:0):4;
 const lift=drone?frame.lift:e.phase==='step'?1.3*Math.sin(u*Math.PI):0;
 const lean=!drone&&e.phase==='strike'?Math.sin(u*Math.PI)*3:0;
 const dx=e.face==='left'?-lean:e.face==='right'?lean:0,dy=e.face==='up'?-lean:e.face==='down'?lean:0;
 const recoil=foeHitRecoil(e,t,quiet);
 c.save();c.translate(recoil.x,recoil.y);c.globalAlpha*=e.hp?fieldHitAlpha(e,t,quiet):1-clamp(age/.32);
 oval(c,p.x,p.y-1,(drone?10:9)*MONSTER_SCALE,3,'#51485148');
 const top=drone?frame.y:Math.round(p.y+dy-lift-size*PATROL_FOOT);
 drawMonsterFrame(c,art.patrols,12,pose,row+facingColumn[e.face],drone?frame.x:Math.round(p.x+dx-size/2),top,size,size,{clock:t,quiet,phase:e.hp?e.phase:'gone',u,face:e.face,kind:e.kind,foot:drone?.5:PATROL_FOOT});
 if(e.sentry&&e.hp)sentryPlates(c,frame.x+size/2,frame.y+size/2,sentryArmoured(e),u,quiet);
 c.restore();return top+recoil.y;
}
export function patrolEffects(c,s,quiet){
 // Only rounds that have actually fired and contact particles belong here.
 for(const shot of s.pulses??[]){
  if(!shot.fired)continue;
  const u=clamp((s.clock-shot.start)/shot.duration),tone=shot.returned?honey:mint;
  // A reflected round starts on the same facet that just flashed. It travels
  // to the original firing cell even when the drone has since moved away.
  const gun=shot.returned?null:muzzle(shot.base,shot.face,shot.barrel,shot.start,quiet);
  const [x,y]=shot.returned?facetPoint(shot.from,shot.face):[gun.x,gun.y];
  const to=shot.returned?droneImpactPoint(shot.to,s.clock,quiet):groundPixel(shot.to);
  const dx=to.x-x,dy=to.y-y,len=Math.hypot(dx,dy);
  const px=x+dx*u,py=y+dy*u-(quiet?0:3*Math.sin(u*Math.PI));
  const trail=Math.min(u,(quiet?6:13)/(len||1));
  c.save();
  if(len*trail>2)flick(c,px,py,-dx*trail,-dy*trail,1.65,tone[1],tone[0],.78);
  pill(c,px,py,3.6,2.65,tone[1],tone[0],.87,Math.atan2(dy,dx));
  pill(c,px,py-.38,1.65,1.35,tone[2]);c.restore();
 }
 for(const e of s.events){
  const age=s.clock-e.t;
  if(age<0)continue;
  if(e.type==='pulseLand'&&age<.29){
   const u=age/.29;
   // An actual returned hit already has a hull strike. Do not also show
   // a second landing at the machine's feet or on the reflected volley.
   if(e.returned&&!e.cover){
    if(!s.events.some(v=>(v.type==='foeHit'||v.type==='foeDown')&&v.cause==='crown'&&v.t===e.t)){
     const p=droneImpactPoint(e.at,e.t,quiet);
     glint(c,p.x,p.y,4*(1-u),honey,.18);
    }
   }else if(!e.deflected){
    const p=groundPixel(e.at);
    settle(c,p.x,p.y,u,quiet,8,e.cover?steel:mint);
   }
  }else if((e.type==='guardBlock'||e.type==='guardBreak')&&age<.27){
   const guard=s.foes.find(f=>f.id===e.id),[dx,dy]=DIRECTIONS[guard?.face??'down'];
   const p=groundPixel(e.at),x=p.x+dx*10,y=p.y-15+dy*9,u=age/.27;
   if(e.type==='guardBlock')parry(c,x,y,-dx,-dy,u,quiet);
   else{
    c.save();c.globalAlpha*=1-u;
    for(const k of [-1,1])flick(c,x+k*(quiet?6:5+u*8),y-3,k*4,-6,2,mint[2],mint[0],.95);
    c.restore();
   }
  }
 }
}
