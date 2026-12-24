// Pixel contacts on Erpin’s V383 staff and Neti’s V373 gloves, before world scaling.
const jewel={down:[39,40],left:[53,41],right:[107,41],up:[118,40]};
const palms={down:[64,83],left:[36,83],right:[92,83],up:[91,94]};
const gloves={down:[64,94],left:[61,94],right:[67,94],up:[91,94]};
import {crownFlight,flightTail,shotSize} from './worldtree-projectile-art.js?v=clear402';
import {unit,out,settle,glint,wash,flick} from './worldtree-effect-ink.js?v=ink368';
import {groundPixel} from './worldtree-patrol.js?v=volley252';
import {fallingContact} from './worldtree-danger-art.js?v=ink368';
import {relicHazardRadius,GROUND_PAD} from './worldtree-relic-attack-plan.js?v=weave339';
import {DIRECTIONS} from './worldtree-world.js?v=relic23';
import {bossScale,bossFlinch} from './worldtree-boss-feedback.js?v=weave339';
import {BUTTER_SCALE} from './worldtree-actor-density.js?v=focus187';
import {relicCastPose} from './worldtree-relic-cast-art.js?v=cycles308';

const T=32,tau=Math.PI*2,ink='#57404b',cream='#fff1cc';
export const RELIC_FX_COLORS={
 staff:['#81546f','#ef9cba','#fff0d5'],bow:['#426b78','#91dcdb','#f3fff0'],
 sword:['#8c443a','#f99b60','#fff1c2'],rope:['#70504e','#c79b77','#ffe5af'],
 shroud:['#604468','#cf9edb','#ffe6ee'],crown:['#9c763c','#f6cb7e','#fff4ca']
};
const point=p=>[(p.x+.5)*T,(p.y+.5)*T];
const clamp=n=>Math.max(0,Math.min(1,n));
export const warningProgress=(s,b)=>clamp((s.clock-b.since)/Math.max(.001,b.until-b.since));
function stroke(c,points,color,width=2){
 c.beginPath();points.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));
 c.strokeStyle=color;c.lineWidth=width;c.lineCap='round';c.lineJoin='round';c.stroke();
}
function oval(c,x,y,rx,ry,fill){
 c.beginPath();c.ellipse(x,y,rx,ry,0,0,tau);c.fillStyle=fill;c.fill();
}
function shard(c,x,y,r,fill,angle=0){
 c.save();c.translate(Math.round(x),Math.round(y));c.rotate(angle);
 c.beginPath();c.moveTo(0,-r);c.lineTo(r*.55,0);c.lineTo(0,r*.65);c.lineTo(-r*.55,0);c.closePath();
 c.fillStyle=fill;c.fill();c.restore();
}
function star(c,x,y,r,fill,edge=ink){
 c.beginPath();c.moveTo(x,y-r);
 for(let i=0;i<4;i++){
  const a=i*Math.PI/2,b=a+Math.PI/2;
  c.quadraticCurveTo(x+Math.sin(a+Math.PI/4)*r*.22,y-Math.cos(a+Math.PI/4)*r*.22,x+Math.sin(b)*r,y-Math.cos(b)*r);
 }
 c.closePath();c.fillStyle=fill;c.fill();
 if(edge){c.strokeStyle=edge;c.lineWidth=1.5;c.stroke();}
}
function dust(c,x,y,r,alpha=.35){
 c.save();c.globalAlpha*=alpha;
 oval(c,x,y,r,r*.4,'#d5bd9a');oval(c,x-r*.6,y-1,r*.45,r*.28,'#f1dabc');
 c.restore();
}
function ember(c,x,y,r,alpha=1){
 c.save();c.globalAlpha*=alpha;
 c.translate(x,y);c.scale(r,r);
 c.beginPath();c.moveTo(-.8,-1.35);
 c.quadraticCurveTo(-.73,-.94,-.44,-.89);
 c.bezierCurveTo(-.59,-1.7,.09,-1.89,.06,-2.55);
 c.quadraticCurveTo(.77,-2,.44,-1);
 c.quadraticCurveTo(.79,-1.12,.82,-1.58);
 c.bezierCurveTo(2,.83,-1.88,.9,-.8,-1.35);c.closePath();
 wash(c,'#fa7344','#893a37',1.25/r);
 c.beginPath();c.moveTo(.03,-1.28);
 c.bezierCurveTo(.13,-.83,.59,-.66,.42,-.16);
 c.bezierCurveTo(.18,.39,-.75,.08,-.39,-.63);
 c.closePath();wash(c,'#fff2a7');c.restore();
}
// Uneven tufts, including the centre. A burned patch can deal damage
// twice and must remain legible against the orange floor between hits.
const flames=[[-.36,-.6,6.4],[.53,-.42,7],[-.77,.08,7.7],[.07,.1,6.3],[.76,.26,6.6],[-.28,.69,6]];
function burning(c,x,y,r,t,quiet){
 for(const [i,[dx,dy,size]] of flames.entries()){
  const xx=x+dx*r,yy=y+dy*r;
  oval(c,xx,yy+1,size+1,2.9,'#7e343785');
  ember(c,xx,yy,size+(quiet?0:Math.sin(t*11+2*i)*.8));
 }
}
// The cast stays at the source even with the optional range overlay off.
export function relicAttackWarning(c,s,map,b,quiet){
 if(!b.hp||b.phase!=='wind')return;
 const [x,y]=point(b.p);dust(c,x,y+5,4+warningProgress(s,b)*2,.15);
}
export function relicHazardGround(c,s,b,h,quiet=false,ranges=false){
 if(s.clock<h.start||h.flashed===false||s.clock>=h.end)return;
 const {x,y}=groundPixel(h.at);
 const u=clamp((s.clock-h.start)/(h.end-h.start));
 c.save();
 c.globalAlpha*=h.kind==='scorch'?Math.min(1,(h.end-s.clock)*4):1-u;
 if(b.id==='sword'){
  if(h.kind==='scorch'){
   // Retain the cooldown boundary only for the optional range overlay.
   if(ranges&&h.hit&&(h.nextHit>h.end||h.nextHit-s.clock>.81)){
    c.beginPath();c.arc(x,y,(h.radius+GROUND_PAD)*T,0,tau);
    wash(c,'#99424b26','#764253b0',1.22);
   }
   burning(c,x,y,h.radius*T,s.clock,quiet);
  }else if(h.kind==='campfire'){
   const r=(relicHazardRadius(h,s.clock)+GROUND_PAD)*T;
   for(let i=0;i<6;i++)ember(c,x+Math.cos(i*tau/6)*r*.8,y+Math.sin(i*tau/6)*r*.8,3.5,.8);
  }
  else if(h.kind!=='cleave')ember(c,x,y,2.5,1-u);
 }else if(b.id==='shroud'){
  for(const side of [-1,1]){
   const dx=side*h.radius*T*(quiet?.5:.3+.4*u);
   flick(c,x+dx,y,side*9,-6,3,'#c5a8cf','#604468',1.1);
  }
 }else if(b.id==='staff')stroke(c,[[x-8,y+1],[x,y-2],[x+9,y+2]],'#e3b0c8',2);
 else dust(c,x,y,8+u*6,.5);
 c.restore();
}
// The front and rear poses hold the staff on opposite sides. Measure the
// gem and palm in each painting, relative to the same planted origin
// used for the body. Projectile starts and floor warnings stay in world space.
function chargeAt(c,s,b,x,y,quiet){
 const staff=b.id==='crown',k=staff?53*BUTTER_SCALE/160:52/128;
 const contacts=staff?jewel:relicCastPose('neti',b,s.clock)===2?palms:gloves;
 const [cx,cy]=contacts[b.face]??contacts.down;
 const shift=s.events?.length?bossFlinch(s,b,quiet):{x:0,y:0};
 const scale=bossScale(b.id);
 const center=staff?80:64;
 const dx=Math.round(x-center*k)-x+cx*k,dy=Math.round(y+11-(staff?146:118)*k)-(y+11)+cy*k;
 c.translate(x+shift.x+dx*scale,y+11+shift.y+dy*scale);
 return cx<center?-1:1;
}
function fireDrop(c){ember(c,0,-2,6.6);}
function rainDrop(c){
 shard(c,0,-6,10,ink);shard(c,0,-6,7,'#f5d8cf');
 shard(c,0,-6,3,'#cd6485');
}
function descending(c,h,left,tile){
 if(h.kind==='rain'||h.kind==='scorch')
  fallingContact(c,h.at,left,tile,h.kind==='rain'?rainDrop:fireDrop);
}
export function relicChargeAir(c,s,b,quiet,tile=T){
 if(!b.hp)return;
 // Use live hazards after release, including the final shower after the
 // short release event expires. An interrupted cast drops no projectile.
 for(const h of b.hazards??[])if(!h.flashed)descending(c,h,h.start-s.clock,tile);
 if(b.phase!=='wind')return;
 if(b.attack==='rain'||b.attack==='scorch')
  for(const h of b.plan?.hazards??[])descending(c,h,b.until-s.clock+h.wait,tile);
 const u=warningProgress(s,b),[x,y]=point(b.p);
 if(b.attack==='rain'){
  const lift=40*bossScale(b.id);
  for(const side of [-1,0,1])shard(c,x+side*7,y-lift-Math.abs(side)*3,3+u*2,'#f5d8cf');
 }else if(b.id==='crown'){
  c.save();
  const side=chargeAt(c,s,b,x,y,quiet),gold=b.attack==='gold';
  if(gold){
   star(c,0,0,5.5+u*3.3,'#ffe2a0');star(c,0,0,2.5+u*2,'#fff5d9',null);
   for(const sign of [-1,1])oval(c,side*5,sign*(10-u*3),1.5,1.5,'#fff3af');
  }else{
   for(let i=0;i<3;i++){
    const a=i*tau/3+(quiet?0:u*.8);
    star(c,side*(3+Math.cos(a)*(7-u*2)),Math.sin(a)*(7-u*2),3.5+u,'#edaccd');
   }
  }
  c.restore();
 }else if(b.id==='bow'){
  c.save();
  const side=chargeAt(c,s,b,x,y,quiet),l=7+u*4;
  c.scale(side,1);
  const bolt=[[-l,2],[-2,-3],[1,2],[l,-2.5]];
  stroke(c,bolt,'#41616b',3.15);stroke(c,bolt,'#c1f6e2',1.65);
  c.restore();
 }else if(b.id==='sword'&&b.attack==='campfire'){
  for(const side of [-1,1])ember(c,x+side*15,y+6,2+u,.5);
 }
}
export function relicProjectile(c,pulse,id,tile=T){
 const {x,y}=groundPixel(pulse),angle=Math.atan2(pulse.vy,pulse.vx),gold=pulse.gold||pulse.turned;
 c.save();c.translate(x,y-19);c.rotate(angle);
 if(gold){crownFlight(c,pulse.turned,tile);c.restore();return;}
 const colors=id==='crown'?['#854966','#ed96bf','#ffe0e1']:RELIC_FX_COLORS[id];
 const scale=shotSize(tile);c.scale(scale,scale);
 flightTail(c,false);
 if(id==='bow'){
  const bolt=[[-9,0],[-2,-3],[1,1],[8,-2]];
  stroke(c,bolt,cream,6.2);stroke(c,bolt,ink,4.3);stroke(c,bolt,colors[2],2.15);
 }else if(id==='rope'){
  for(const dx of [-5,1,7]){
   c.beginPath();c.ellipse(dx,0,3.9,2.7,dx===1?-.48:.2,0,tau);
   wash(c,null,cream,4.5);wash(c,null,ink,3.2);wash(c,null,colors[2],1.45);
  }
 }else{
  star(c,0,0,9,cream,cream);star(c,0,0,7.7,colors[1]);star(c,0,0,4,colors[2],null);
 }
 c.restore();
}
export function relicReleaseAir(c,s,e,quiet){
 const age=s.clock-e.t;
 if(age<0)return;
 if(e.attack==='cleave'){
  // Six simultaneous hit boxes, one slash. Match the first resolved
  // contact, even when the simulation runs at a lower frame rate.
  const hit=s.events.find(a=>a.type==='relicImpact'&&a.t>=e.t&&a.attack==='cleave');
  if(!hit)return;
  const u=(s.clock-hit.t)/.18;
  if(u<0||u>=1)return;
  const {x,y}=groundPixel(e.at),[dx,dy]=DIRECTIONS[e.plan.face];
  c.save();c.translate(x,y-9);c.rotate(Math.atan2(dy,dx));c.globalAlpha*=unit((1-u)*1.6);
  // The tip leads the sweep along the far side, clear of the bodies in melee.
  c.rotate(quiet?0:(out(u)-.67)*.44);
  c.beginPath();c.moveTo(30,-34);c.quadraticCurveTo(86,-4,34,34);
  c.quadraticCurveTo(72,-4,30,-34);wash(c,'#ff9158','#8a3e4c',1);
  c.beginPath();c.moveTo(36,-30);c.quadraticCurveTo(80,-4,41,28);
  c.quadraticCurveTo(72,-4,36,-30);wash(c,cream);
  c.restore();return;
 }
}
export function relicImpactAir(c,s,e,quiet){
 if(e.attack==='cleave')return;
 const u=(s.clock-e.t)/e.life;
 if(u<0||u>=1)return;
 const {x,y}=groundPixel(e.at),colors=RELIC_FX_COLORS[e.id];
 if(e.attack==='pendulum'){
  c.save();c.globalAlpha*=unit((1-u)*1.4);
  glint(c,x,y-4,quiet?5:7-4*u,colors,.42);c.restore();
 }else settle(c,x,y,u,quiet,e.attack==='campfire'?25:13,colors);
}
