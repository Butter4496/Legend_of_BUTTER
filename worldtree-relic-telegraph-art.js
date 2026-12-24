// Pixel contacts on Erpin’s V383 staff and Neti’s V373 gloves, before world scaling.
const jewel={down:[39,40],left:[53,41],right:[107,41],up:[118,40]};
const palms={down:[64,83],left:[36,83],right:[92,83],up:[91,94]};
const gloves={down:[64,94],left:[61,94],right:[67,94],up:[91,94]};
import {crownFlight,flightTail,shotSize} from './worldtree-projectile-art.js?v=clear402';
import {unit,out,settle,glint,wash,flick} from './worldtree-effect-ink.js?v=ink368';
import {groundPixel} from './worldtree-patrol.js?v=volley252';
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
 c.beginPath();c.moveTo(x-r,y+2);c.quadraticCurveTo(x-r*1.3,y-r,x,y-r*2.5);
 c.quadraticCurveTo(x-r*.1,y-r*.4,x+r*.6,y-r*1.4);c.quadraticCurveTo(x+r*1.5,y+r,x-r,y+2);
 c.fillStyle='#d88c58';c.fill();
 c.beginPath();c.moveTo(x-r*.5,y+1);c.quadraticCurveTo(x-r*.5,y-r*.8,x+r*.1,y-r*1.4);
 c.quadraticCurveTo(x+r*.7,y-r*.2,x+r*.5,y+1);c.fillStyle='#ffe0a0';c.fill();c.restore();
}
function arc(c,x,y,r,start,length,color,width){
 c.beginPath();c.arc(x,y,r,start,start+length);c.strokeStyle=color;c.lineWidth=width;c.lineCap='round';c.stroke();
}
// The pose layer stays at the caster. The shared ground pass handles the
// union of impending contacts, separately from particles and flying debris.
export function relicAttackWarning(c,s,map,b,quiet){
 if(!b.hp||b.phase!=='wind')return;
 const [x,y]=point(b.p);dust(c,x,y+5,4+warningProgress(s,b)*2,.15);
}
export function relicHazardGround(c,s,b,h){
 const {x,y}=groundPixel(h.at),waiting=s.clock<h.start||h.flashed===false;
 const u=waiting?clamp((s.clock-(h.created??h.start-.7))/Math.max(.001,h.start-(h.created??h.start-.7))):clamp((s.clock-h.start)/(h.end-h.start));
 c.save();
 if(waiting){
  if(h.kind==='rain'&&h.start-s.clock<=.22)oval(c,x,y,5,2,'#392f3938');
 }else{
  c.globalAlpha=1-u;
  if(b.id==='sword'){
   if(h.kind==='scorch'){
    c.globalAlpha=Math.min(1,(h.end-s.clock)*4);
    // Fire lingers through the contact cooldown. Keep its boundary in
    // charcoal until the warning for a possible repeat starts closing.
    if(h.hit&&(h.nextHit>h.end||h.nextHit-s.clock>.81)){
     c.beginPath();c.arc(x,y,(h.radius+GROUND_PAD)*T,0,tau);
     wash(c,'#99424b26','#764253b0',1.22);
    }
    for(let i=0;i<4;i++){
     const a=(i+.5)*tau/4,px=x+Math.cos(a)*h.radius*T*.74,py=y+Math.sin(a)*h.radius*T*.74;
     ember(c,px,py,4+Math.sin(s.clock*9+i)*.4,.85);
    }
   }else if(h.kind==='campfire'){
    const r=(relicHazardRadius(h,s.clock)+GROUND_PAD)*T;
    for(let i=0;i<6;i++)ember(c,x+Math.cos(i*tau/6)*r*.8,y+Math.sin(i*tau/6)*r*.8,3.5,.8);
   }
   else if(h.kind!=='cleave')ember(c,x,y,2.5,1-u);
  }else if(b.id==='shroud'){
   for(let i=0;i<3;i++)arc(c,x,y,(h.radius*T)*(.65+u*.35),i*tau/3,.8,'#c5a8cf',3*(1-u)+1);
  }else if(b.id==='staff')stroke(c,[[x-8,y+1],[x,y-2],[x+9,y+2]],'#e3b0c8',2);
  else dust(c,x,y,8+u*6,.5);
 }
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
export function relicChargeAir(c,s,b,quiet){
 if(!b.hp||b.phase!=='wind')return;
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
 if(e.attack!=='rain')return;
 for(const h of e.plan?.hazards??[]){
  const left=h.wait-age;
  if(left<=0||left>.24)continue;
  const {x,y}=groundPixel(h.at),u=clamp(left/Math.min(h.wait,.24));
  shard(c,x,y-24*u,7,ink);shard(c,x,y-24*u-1,5,'#f5d8cf');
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
