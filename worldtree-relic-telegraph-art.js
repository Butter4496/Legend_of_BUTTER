import {relicHazardRadius,GROUND_PAD} from './worldtree-relic-attack-plan.js?v=cycles308';
import {DIRECTIONS} from './worldtree-world.js?v=relic23';
import {bossScale} from './worldtree-boss-feedback.js?v=impact309';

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
// The caster's preparation is visible; its future hit area and safe route are not.
export function relicAttackWarning(c,s,map,b,quiet){
 if(!b.hp||b.phase!=='wind')return;
 const [x,y]=point(b.p);dust(c,x,y+5,4+warningProgress(s,b)*2,.15);
}
export function relicHazardGround(c,s,b,h){
 const [x,y]=point(h.at),waiting=s.clock<h.start;
 const u=waiting?clamp((s.clock-(h.created??h.start-.7))/Math.max(.001,h.start-(h.created??h.start-.7))):clamp((s.clock-h.start)/(h.end-h.start));
 c.save();
 if(waiting){
  // A falling shard casts a small physical shadow only while it is in flight.
  // It does not outline the radius or reveal the later chain of impacts.
  if(h.kind==='rain'&&h.start-s.clock<=.22){
   const fall=clamp(1-(h.start-s.clock)/.22);
   oval(c,x,y,4+fall*2,2,'#392f3938');shard(c,x,y-24*(1-fall),5,'#ecc5cd');
  }
 }else{
  c.globalAlpha=1-u;
  if(b.id==='sword'){
   if(h.kind==='scorch'){
    c.globalAlpha=Math.min(1,(h.end-s.clock)*4);
    for(let i=0;i<5;i++){
     const a=i*tau/5,px=x+Math.cos(a)*h.radius*T*.55,py=y+Math.sin(a)*h.radius*T*.55;
     ember(c,px,py,4+Math.sin(s.clock*9+i)*.4,.85);
    }
   }else if(h.kind==='campfire'){
    const r=(relicHazardRadius(h,s.clock)+GROUND_PAD)*T;
    for(let i=0;i<11;i++)ember(c,x+Math.cos(i*tau/11)*r*.88,y+Math.sin(i*tau/11)*r*.88,3.5,.8);
   }
   else ember(c,x,y,2.5,1-u);
  }else if(b.id==='shroud'){
   for(let i=0;i<3;i++)arc(c,x,y,(h.radius*T)*(.65+u*.35),i*tau/3,.8,'#c5a8cf',3*(1-u)+1);
  }else if(b.id==='staff')stroke(c,[[x-8,y+1],[x,y-2],[x+9,y+2]],'#e3b0c8',2);
  else dust(c,x,y,8+u*6,.5);
 }
 c.restore();
}
export function relicChargeAir(c,s,b,quiet){
 if(!b.hp||b.phase!=='wind')return;
 const u=warningProgress(s,b),[x,y]=point(b.p);
 if(b.attack==='rain'){
  const lift=40*bossScale(b.id);
  for(const side of [-1,0,1])shard(c,x+side*7,y-lift-Math.abs(side)*3,3+u*2,'#f5d8cf');
 }else if(b.id==='crown'){
  const gold=b.attack==='gold',px=x+14*bossScale(b.id),py=y-29*bossScale(b.id);
  if(gold){
   star(c,px,py,6+u*4,'#ffe2a0');star(c,px,py,3+u*2,'#fff5d9',null);
   for(const side of [-1,1])oval(c,px+side*(14-u*4),py-3,2,2,'#f4d39c');
  }else{
   for(let i=0;i<3;i++){
    const a=i*tau/3+(quiet?0:u*.8);
    star(c,px+Math.cos(a)*(8-u*3),py+Math.sin(a)*(8-u*3),4+u,'#edaccd');
   }
  }
 }else if(b.id==='bow'){
  const k=bossScale(b.id);
  stroke(c,[[x-9*k,y-25*k],[x-3*k,y-30*k],[x,y-23*k],[x+7*k,y-28*k]],'#c1e8d7',2);
 }else if(b.id==='sword'&&b.attack==='campfire'){
  for(const side of [-1,1])ember(c,x+side*15,y+6,2+u,.5);
 }
}
export function relicProjectile(c,pulse,id){
 const [x,y]=point(pulse),angle=Math.atan2(pulse.vy,pulse.vx),gold=pulse.gold||pulse.turned;
 const colors=pulse.turned?['#4f7c73','#b2e2ca','#f3ffdf']:gold?RELIC_FX_COLORS.crown:id==='crown'?['#854966','#ed96bf','#ffe0e1']:RELIC_FX_COLORS[id];
 c.save();c.translate(x,y-14);c.rotate(angle);
 stroke(c,[[-17,1],[-9,0],[-4,0]],colors[1],2);
 if(id==='bow'){
  stroke(c,[[-8,-3],[-2,-6],[1,0],[7,-3]],ink,4);stroke(c,[[-8,-3],[-2,-6],[1,0],[7,-3]],colors[1],2);
 }else if(id==='rope'){
  for(const dx of [-6,1,8]){
   c.beginPath();c.ellipse(dx,0,4,2.5,0,0,tau);c.lineWidth=2;c.strokeStyle=colors[1];c.stroke();
  }
 }else{
  star(c,0,0,gold?9:7,colors[1]);star(c,0,0,gold?4:3,colors[2],null);
  if(!gold)star(c,-6,5,3,colors[1],null);
 }
 c.restore();
}
export function relicReleaseAir(c,s,e,art){
 const age=s.clock-e.t;
 if(e.id==='sword'&&e.attack==='cleave'&&art.combatFx){
  const [x,y]=point(e.at),[dx,dy]=DIRECTIONS[e.plan.face],frame=Math.min(5,Math.floor(clamp(age/.24)*6));
  c.save();c.translate(x+dx*26,y+dy*26-12);c.rotate(Math.atan2(dy,dx)+Math.PI/4);
  c.globalAlpha=Math.max(0,1-age/.27);c.drawImage(art.combatFx,frame*64,0,64,64,-24,-24,48,48);c.restore();
  return;
 }
 if(e.attack!=='rain')return;
 for(const h of e.plan?.hazards??[]){
  if(age>=h.wait)continue;
  const [x,y]=point(h.at),u=clamp(age/h.wait);
  shard(c,x,y-22*(1-u),7,ink);shard(c,x,y-22*(1-u)-1,5,'#f5d8cf');
 }
}
export function relicImpactAir(c,s,e,quiet,art){
 const age=s.clock-e.t,u=clamp(age/e.life),[x,y]=point(e.at),[,accent,bright]=RELIC_FX_COLORS[e.id];
 c.save();c.globalAlpha=1-u;
 if(e.id==='sword'&&art.combatFx&&e.attack==='cleave'){
  const frame=Math.min(5,Math.floor(u*6));c.drawImage(art.combatFx,frame*64,128,64,64,x-16,y-26,32,32);
 }else for(let i=0;i<4;i++){
  const angle=i*tau/4+(e.id==='shroud'?.4:0),distance=5+u*(quiet?9:16);
  shard(c,x+Math.cos(angle)*distance,y-6+Math.sin(angle)*distance*.5-u*9,(e.id==='staff'?5:3)*(1-u)+1,i%2?accent:bright,angle);
 }
 c.restore();
}
