import {exposedArcs} from './worldtree-danger-zones.js?v=ink368';
import {unit,flick,oval,wash,rose,honey,mint} from './worldtree-effect-ink.js?v=ink368';
import {groundPixel} from './worldtree-patrol.js?v=volley252';
const T=32,tau=Math.PI*2;
const edge='#702e4e',tip='#ffedbd';
const heat=left=>unit(1-left/.81);
function rim(c,active){
 wash(c,null,edge,active?3:2.75);
 wash(c,null,active?'#ff994e':'#ff8591',active?1.48:1.28);
}
function discs(c,items,active,quiet){
 if(!items.length)return;
 const arcs=items.map((_,i)=>exposedArcs(items,i));
 c.beginPath();
 for(const {at,radius} of items){
  const {x,y}=groundPixel(at),r=radius*T;
  c.moveTo(x+r,y);c.arc(x,y,r,0,tau);
 }
 wash(c,active?'#ff68375e':'#d7325b46');
 if(!active){
  // One continuous pattern across the union. Low contrast against the
  // ground, but still identifiable in a desaturated or red-lit arena.
  c.save();c.clip();c.beginPath();
  let x0=Infinity,x1=-Infinity,y0=Infinity,y1=-Infinity;
  for(const {at,radius} of items){
   const {x,y}=groundPixel(at),r=radius*T;
   x0=Math.min(x0,x-r);y0=Math.min(y0,y-r);x1=Math.max(x1,x+r);y1=Math.max(y1,y+r);
  }
  for(let x=Math.floor((x0+y0)/11)*11;x<x1+y1;x+=11){
   c.moveTo(x-y0,y0);c.lineTo(x-y1,y1);
  }
  wash(c,null,'#ffddb82e',2.2);c.restore();
 }
 // The dark, thin outer lip stays fixed. The pale inlay closes along it as
 // the release approaches, independent of decorative motion preferences.
 c.beginPath();
 for(const [i,item] of items.entries()){
  const {x,y}=groundPixel(item.at),r=item.radius*T;
  for(const [a,b] of arcs[i]){
   c.moveTo(x+Math.cos(a)*r,y+Math.sin(a)*r);c.arc(x,y,r,a,b);
  }
 }
 rim(c,active);
 for(const [i,item] of items.entries()){
  const {x,y}=groundPixel(item.at),r=item.radius*T;
  const u=active?1:heat(item.left),gap=active?.025:.08+(1-u)*.65;
  for(const [a,b] of arcs[i]){
   if((b-a)*r<4)continue;
   // One tooth per exposed quarter. Their points always face the danger.
   const count=Math.max(1,Math.round((b-a)*2/Math.PI)),step=(b-a)/count;
   for(let n=0;n<count;n++){
    const p=a+(n+.5)*step,dx=Math.cos(p),dy=Math.sin(p),v=(1-gap)*step/2;
    c.beginPath();c.arc(x,y,r-2.25,p-v,p+v);
    wash(c,null,active?'#ffea9c':tip,active?1.3:1.15);
    if(step*r>11){
     const d=r-2.2,length=active?5:quiet?4:3+u*3;
     flick(c,x+dx*d,y+dy*d,-dx*length,-dy*length,1.9,active?tip:rose[1],edge,.76);
    }
   }
  }
 }
}
function lane(c,{at,to,radius,active,left}){
 const {x,y}=groundPixel(at),dx=to.x-at.x,dy=to.y-at.y,l=Math.hypot(dx,dy)*T,r=radius*T;
 c.save();c.translate(x,y);c.rotate(Math.atan2(dy,dx));
 c.beginPath();c.arc(0,0,r,Math.PI/2,Math.PI*1.5);
 c.arc(l,0,r,-Math.PI/2,Math.PI/2);c.closePath();
 wash(c,active?'#ff603c39':'#db486926');rim(c,active);
 const fraction=active?1:.16+.84*heat(left);
 for(const side of [-1,1]){
  c.beginPath();c.moveTo(0,side*(r-2));c.lineTo(l*fraction,side*(r-2));wash(c,null,tip,1);
  flick(c,l*fraction,side*(r-2),-4,-side*4,1.5,tip,edge,.7);
 }
 c.restore();
}
export function dangerGround(c,zones,quiet=false){
 if(!zones.length)return;
 c.save();
 const active=[],pending=[];
 for(const z of zones){
  if(z.to)lane(c,z);
  else (z.active?active:pending).push(z);
 }
 discs(c,pending,false,quiet);discs(c,active,true,quiet);
 c.restore();
}
// A coral bud closing over the caster's shoulder signals a boss attack even
// when the target is off screen or another body covers most of its footprint.
export function chargeBud(c,at,left,quiet=false,high=false){
 if(left<0)return;
 const p=groundPixel(at),u=heat(left),wide=quiet?8:6+(1-u)*6;
 const x=p.x,y=p.y-(high?105:78);
 c.save();c.translate(x,y);
 for(const side of [-1,1]){
  flick(c,side*5,3,side*wide,-5,1.75,rose[1],edge,.84);
 }
 c.beginPath();c.moveTo(0,2);c.quadraticCurveTo(-8,-9,0,-12);
 c.quadraticCurveTo(8,-9,0,2);wash(c,'#d84859',edge,1);
 c.beginPath();c.moveTo(0,-1);c.lineTo(-1.5,-7);c.lineTo(0,-9);c.lineTo(1.5,-7);c.closePath();
 wash(c,tip);
 oval(c,0,5,2.2,2.2,tip,edge,.9);
 c.restore();
}
// A short taper leaves the actual emitter at the shot angle. No long sight
// lines. The star on a returnable shot and the hooked tail on a return are
// also legible without relying on the palette.
export function shotCharge(c,from,vx,vy,left,gold=false){
 if(left<0||left>.63||!(vx||vy))return;
 const p=groundPixel(from),u=unit(1-left/.63),l=4+u*11;
 c.save();c.translate(p.x,p.y-4);c.rotate(Math.atan2(vy,vx));
 flick(c,19,0,l,0,gold?3.5:2.6,gold?honey[1]:rose[1],edge,.92);
 flick(c,20,0,l*.72,0,.9,tip);c.restore();
}
export function shotFoot(c,shot,radius){
 const {x,y}=groundPixel(shot),a=Math.atan2(shot.vy,shot.vx),r=radius*T;
 const color=shot.turned?mint:shot.gold?honey:rose;
 c.save();c.translate(x,y);c.rotate(a);
 oval(c,0,0,6,3,'#472f4c45');
 c.beginPath();c.arc(0,0,r,-.69,.69);wash(c,null,color[0],2);wash(c,null,color[2],.9);
 c.restore();
}
