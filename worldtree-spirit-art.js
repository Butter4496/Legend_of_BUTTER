import {wardUp} from './worldtree-spirits.js?v=spirits397';
import {out,unit,oval,wash,glint,flick,honey,mint,ember} from './worldtree-effect-ink.js?v=ink368';

const T=32,px=p=>(p.x+.5)*T,py=p=>(p.y+.88)*T;
const clay='#765044',cream='#fff3c6';
const fade=(t,tail=.22)=>unit((1-t)/tail);
function flame(c,e,u,quiet){
 if(u>=1)return;
 // Put the tongue beyond the far cheek. The hit itself stays centred on
 // the foe; the two lobes stretch, curl and close over that exact point.
 const side=e.from.x>e.at.x?-1:1,k=quiet?1:out(u*4);
 c.translate(px(e.at)+side*(6+8*k),py(e.at)-17-10*k);
 c.globalAlpha*=fade(u,.4);
 const height=quiet?1:.48+.7*Math.sin(.23+u*2.46);
 c.scale(side*(.58+.42*k),height);
 const tip=quiet?2:1.8+Math.sin(u*7)*3.5;
 c.beginPath();c.moveTo(-7,2);
 c.bezierCurveTo(-8,-1,-5,-3,-5,-6);
 c.quadraticCurveTo(-3,-5,-3,-2);
 c.bezierCurveTo(1,-5,tip-1,-8,tip-2,-12);
 c.bezierCurveTo(7,-8,3,-4,5,-3);
 c.quadraticCurveTo(6,-3,7,-6);
 c.bezierCurveTo(11,3,5,8,0,8);
 c.quadraticCurveTo(-6,8,-7,2);wash(c,ember[1],ember[0],1.15);
 c.beginPath();c.moveTo(-4,3);
 c.bezierCurveTo(-4,1,1,0,.5,-5);
 c.bezierCurveTo(5,0,5,6,1,6);c.quadraticCurveTo(-3,7,-4,3);
 wash(c,ember[2]);oval(c,0,4,1.55,1.75,'#fff8d5');
 if(!quiet&&u<.65)flick(c,-7,-6,-2,-5*(1-u),1.6,ember[2],ember[0],.8);
}
function spring(c,e,p,u,quiet){
 const v=quiet?1:unit(u/.54),k=v*v*(3-2*v),side=e.at.x<p.x?-1:1;
 const x=px(p)+side*16,y=py(p)-22;
 const a=px(e.at),b=py(e.at)-15;
 c.globalAlpha*=fade(u);
 if(v<1){
  c.save();c.translate(a+(x-a)*k,b+(y-b)*k-68*v*(1-v));
  c.rotate(side*(v-.52)*1.6);
  c.beginPath();c.moveTo(0,-9);
  c.bezierCurveTo(2,-5,6,-2,6,1);c.bezierCurveTo(6,9,-6,9,-6,1);
  c.quadraticCurveTo(-6,-2,0,-9);wash(c,'#80ded9','#3e6071',1);
  oval(c,-2.3,-.6,1.25,2.15,'#f4ffef',null,0,.46);
  c.restore();
 }
 if(u>.39||quiet){
  const f=quiet?1:out((u-.39)*5);
  c.save();c.translate(x,y-(quiet?0:(u-.39)*16));c.scale(f,f);
  c.beginPath();c.roundRect(-2.4,-7,4.8,14,1.4);c.roundRect(-7,-2.4,14,4.8,1.4);
  c.strokeStyle=mint[0];c.lineWidth=2;c.stroke();c.fillStyle='#b9ffce';c.fill();
  glint(c,6,-6,3,mint);c.restore();
  if(!quiet&&u<.9)oval(c,px(p),py(p)-1-3*f,11+10*f,4+3*f,null,'#c9ffed',1.32);
 }
}
function pebble(c,x,y,k,angle){
 c.save();c.translate(x,y);c.rotate(angle);c.scale(k,k);
 c.beginPath();c.moveTo(-7,-4);c.lineTo(-2,-8);c.lineTo(5,-7);
 c.lineTo(8,-3);c.lineTo(6,4);c.lineTo(1,8);c.lineTo(-6,5);
 c.closePath();wash(c,'#d99763',clay,1.1);
 c.beginPath();c.moveTo(-6.45,-3.5);c.lineTo(-2,-7.4);c.lineTo(4.5,-6.5);
 c.lineTo(2,-2);c.lineTo(-4,1);c.closePath();wash(c,'#ffdc94');
 c.beginPath();c.moveTo(-5.5,4.6);c.lineTo(1,7.3);c.lineTo(5.5,3.7);c.lineTo(6.4,-.4);
 c.lineTo(1,4.5);c.closePath();wash(c,'#a36e53');
 c.restore();
}
function ward(c,s,p,quiet){
 // A fixed charm at the hip avoids a sideways jump when the player
 // changes direction. The break, below, faces the actual incoming swing.
 const age=s.clock-s.stoneWard.start,left=s.stoneWard.until-s.clock;
 const k=quiet?1:Math.min(out(age/.18),out(left/.26));
 if(k<=0)return;
 const x=px(p)-20,y=py(p)-7+(quiet?0:Math.sin(age*4)*1.35);
 c.save();c.translate(x,y);c.scale(k,k);
 c.beginPath();c.moveTo(-8,-6);c.lineTo(0,-9);c.lineTo(8,-6);
 c.lineTo(7,2);c.quadraticCurveTo(5,7,0,10);
 c.quadraticCurveTo(-5,7,-7,2);c.closePath();wash(c,'#d28d5e',clay,1.16);
 c.beginPath();c.moveTo(-7,-5.3);c.lineTo(0,-8);c.lineTo(0,8.6);
 c.lineTo(-5.9,1.7);c.closePath();wash(c,'#efb669');
 c.beginPath();c.moveTo(-6,-3.7);c.lineTo(0,-6.3);c.lineTo(6,-3.7);wash(c,null,cream,1.35);
 glint(c,0,1,4.8,honey,.03);
 if(left>1.4)pebble(c,-9,6,.35,-.21);
 if(left>2.75)pebble(c,-10,-7,.39,.28);
 c.restore();
}
function shatter(c,e,u,quiet){
 if(u>=1)return;
 const dx=e.from.x-e.at.x,dy=e.from.y-e.at.y;
 const r=Math.hypot(dx,dy),vx=r>.04?dx/r:1,vy=r>.04?dy/r:0;
 const a=quiet?0:out(u),x=px(e.at)+vx*16,y=py(e.at)-13+vy*12;
 c.translate(x,y);c.globalAlpha*=fade(u,.48);
 c.save();c.rotate(Math.atan2(vy,vx));
 c.beginPath();c.moveTo(-6,-13);c.quadraticCurveTo(6,0,-6,13);
 c.lineTo(1,11);c.quadraticCurveTo(11,0,1,-11);c.closePath();wash(c,cream,clay,1);
 c.restore();
 glint(c,vx*5,vy*5,7.5-a*2,honey,.22);
 if(!quiet){
  for(const d of [-1,1])pebble(c,-d*vy*(8+9*a)+vx*6*a,d*vx*(8+9*a)+vy*6*a+13*u*u,.55-.28*u,d*a*3);
 }
}
export function spiritEffects(c,s,p,quiet){
 if(wardUp(s))ward(c,s,p,quiet);
 for(const e of s.events){
  if(e.type!=='spirit'||e.id!==s.spirit||e.scene!==s.scene)continue;
  const age=s.clock-e.t;
  if(age<0)continue;
  c.save();
  if(e.action==='burn')flame(c,e,age/.5,quiet);
  if(e.action==='heal')spring(c,e,p,age/.78,quiet);
  if(e.action==='block')shatter(c,e,age/.48,quiet);
  c.restore();
 }
}
