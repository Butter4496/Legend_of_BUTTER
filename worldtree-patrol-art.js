import {parry,flick,mint} from './worldtree-effect-ink.js?v=ink368';
import {DIRECTIONS} from './worldtree-world.js?v=relic23';
import {MONSTER_SCALE} from './worldtree-monster-style.js?v=actors183';
import {sentryArmoured} from './worldtree-sentry.js?v=foundry68';
import {groundPixel} from './worldtree-patrol.js?v=volley252';
import {foePosition} from './worldtree-journey-combat.js?v=gather341';
import {facingColumn} from './worldtree-facing.js?v=turn11';
import {drawMonsterFrame} from './worldtree-monster-frame.js?v=bounce356';
import {stroke,polygon,rect} from './worldtree-fieldcraft-art.js?v=bloom337';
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
  const p=muzzle(e.p,e.face,barrel,s.clock,quiet),r=1.2+u*1.2;
  oval(c,p.x,p.y,r+.8,r*.8,e.locked?'#aa806e':'#71958a');
  oval(c,p.x,p.y-.3,r,r*.65,u>.7?'#f1d9a3':'#b7d7bd');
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
 if(e.sentry&&e.hp){
  c.save();c.translate(p.x,p.y-lift);c.scale(MONSTER_SCALE,MONSTER_SCALE);
  const closed=sentryArmoured(e),reach=closed?13:21,yy=-19;
  for(const side of [-1,1]){
   const xx=side*reach;polygon(c,[[xx-side*3,yy-8],[xx+side*4,yy-5],[xx+side*5,yy+9],[xx-side*3,yy+7]],'#657b77','#48555a');
   stroke(c,[[xx,yy-6],[xx+side*2,yy+5]],closed?'#c5ac85':'#c9d9ac',2);
  }
  oval(c,0,yy+1,closed?2:3,2,closed?'#b56f69':'#e7eab8');c.restore();
 }
 c.restore();return top+recoil.y;
}
export function patrolEffects(c,s,quiet){
 // Only rounds that have actually fired and contact particles belong here.
 for(const shot of s.pulses??[]){
  if(!shot.fired)continue;
  const u=clamp((s.clock-shot.start)/shot.duration),a=shot.returned?groundPixel(shot.from):muzzle(shot.base,shot.face,shot.barrel,shot.start,quiet),b=shot.returned?droneImpactPoint(shot.to,s.clock,quiet):groundPixel(shot.to);
  if(shot.returned)a.y-=12;
  const point=t=>[a.x+(b.x-a.x)*t,a.y+(b.y-a.y)*t-(quiet?0:3*Math.sin(t*Math.PI))],end=point(u);
  stroke(c,[point(Math.max(0,u-.12)),end],'#587b86',3.8);
  stroke(c,[point(Math.max(0,u-.10)),end],shot.returned?'#f0d18d':'#95d2c8',2.3);
  oval(c,...end,2.6,2,'#f2e7a9');
 }
 for(const e of s.events){
  const age=s.clock-e.t;
  if(e.type==='pulseLand'&&age<.36){
   const p=groundPixel(e.at),u=age/.36;c.save();c.globalAlpha=1-u;
   c.strokeStyle=e.cover?'#a8967d':'#6c8989';c.lineWidth=1.6;c.beginPath();c.ellipse(p.x,p.y,3+u*11,1.6+u*4.5,0,0,TAU);c.stroke();
   for(const dx of [-1,1])stroke(c,[[p.x+dx*(2+u*4),p.y-1],[p.x+dx*(5+u*6),p.y-2-Math.sin(u*Math.PI)*4]],'#efd39c',1.4);
   rect(c,p.x-1,p.y-1,2,2,'#e6dcb0');c.restore();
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
