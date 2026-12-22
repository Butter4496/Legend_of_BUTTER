import {duelApostle} from './worldtree-apostles.js?v=cast396';
import {exposedArcs} from './worldtree-danger-zones.js?v=ink368';
import {unit,flick,oval,wash,rose,honey,mint} from './worldtree-effect-ink.js?v=ink368';
import {groundPixel} from './worldtree-patrol.js?v=volley252';
const T=32,tau=Math.PI*2;
const edge='#562740',tip='#fff0be';
const heat=left=>unit(1-left/.81);
function rim(c,active){
 wash(c,null,edge,active?3.1:2.95);
 wash(c,null,active?'#ffb154':'#ff9293',active?1.62:1.25);
}
function discs(c,items,active,quiet){
 if(!items.length)return;
 const arcs=items.map((_,i)=>exposedArcs(items,i));
 c.beginPath();
 for(const {at,radius} of items){
  const {x,y}=groundPixel(at),r=radius*T;
  c.moveTo(x+r,y);c.arc(x,y,r,0,tau);
 }
 wash(c,active?'#ff782a61':'#8d154d70');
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
  wash(c,null,'#ffddb835',1.85);c.restore();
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
  const u=active?1:heat(item.left),gap=active?.025:.035+(1-u)*.80;
  for(const [a,b] of arcs[i]){
   if((b-a)*r<4)continue;
   // One tooth per exposed quarter. Their points always face the danger.
   const count=Math.max(1,Math.round((b-a)*2/Math.PI)),step=(b-a)/count;
   for(let n=0;n<count;n++){
    const p=a+(n+.5)*step,dx=Math.cos(p),dy=Math.sin(p),v=(1-gap)*step/2;
    c.beginPath();c.arc(x,y,r-2.25,p-v,p+v);
    wash(c,null,active?'#fff4ad':tip,active?1.5:1+u*.72);
    if(step*r>11){
     const d=r-2.2,length=active?6:quiet?5:3.8+u*4;
     flick(c,x+dx*d,y+dy*d,-dx*length,-dy*length,2.45,active||u>.74?tip:'#ffac90',edge,.88);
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
 wash(c,active?'#ff7b354b':'#931b514d');rim(c,active);
 const fraction=active?1:.16+.84*heat(left);
 for(const side of [-1,1]){
  c.beginPath();c.moveTo(0,side*(r-2));c.lineTo(l*fraction,side*(r-2));wash(c,null,tip,1.55);
  flick(c,l*fraction,side*(r-2),-5,-side*5,2.1,tip,edge,.8);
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
function chargingCrest(c,a,attack,ready,fold){
 // Keep the exclamation point and its timing common. Its flanks show
 // both the source and whether the incoming shot can be reflected.
 const tone=attack==='gold'||attack==='aim'?'#ffcd63':attack==='fan'?'#ed9cc5':rose[1];
 for(const sign of [-1,1]){
  c.save();c.scale(sign,1);
  if(a?.role==='tank'){
   // A pair of thick dragon horns braces inward on the last beat.
   c.translate(6,1);c.rotate(-.6*fold);
   c.beginPath();c.moveTo(0,0);c.quadraticCurveTo(7,0,10,-12);
   c.quadraticCurveTo(4,-7,0,-8);c.closePath();
  }else if(a?.personality==='resonance'){
   // A drawn string across two bent limbs.
   c.translate(5,1);c.beginPath();c.moveTo(1,0);c.lineTo(13,-8-fold*5);
   wash(c,null,tip,1.4);c.beginPath();c.moveTo(0,1);
   c.quadraticCurveTo(12,2,13,-8-fold*5);c.quadraticCurveTo(10,-3,0,-3);c.closePath();
  }else if(a?.attackType==='physical'){
   c.translate(4,2);c.rotate(-.74*fold);
   c.beginPath();c.moveTo(0,0);c.quadraticCurveTo(8,1,14,-8);
   c.quadraticCurveTo(5,-5,1,-8);c.quadraticCurveTo(3,-4,0,0);
  }else if(a?.race==='elemental'){
   c.translate(4,1);c.beginPath();c.moveTo(0,0);
   c.quadraticCurveTo(0,-5,9,-10-fold*6);c.quadraticCurveTo(8,-4,13,-7);
   c.quadraticCurveTo(11,4,0,0);
  }else if(a?.race==='witch'){
   c.translate(6,1);c.rotate(.43-.95*fold);
   c.beginPath();c.ellipse(4,-4,3.2,6.6,.76,0,tau);
  }else{
   c.translate(5,2);c.rotate(-.16-fold*1.03);
   c.beginPath();c.moveTo(0,0);c.quadraticCurveTo(3,-6,14,-3.5);
   c.quadraticCurveTo(9,3,0,0);
  }
  wash(c,ready?tip:tone,edge,1.12);
  if(a?.race==='witch'){
   c.beginPath();c.ellipse(4,-4,1.36,4.6,.76,0,tau);wash(c,edge);
  }else if(a?.personality!=='resonance'){
   c.beginPath();c.moveTo(2,-.9);c.quadraticCurveTo(4,-2.6,7,-3.6);
   wash(c,null,ready?'#ff9c58':tip,1.15);
  }
  c.restore();
 }
}
export function chargeBud(c,at,left,quiet=false,high=false,b=null,hero=null,tile=T){
 if(left<0)return;
 const p=groundPixel(at),size=Math.max(1,Math.min(1.25,24/tile));
 const x=p.x,y=p.y-(high?112:90)-(size-1)*8;
 const player=hero&&groundPixel(hero);
 // Two steps behind the caster, the warning and Butter's face line up.
 // Transfer it to a clear shoulder without sweeping across her or losing
 // the final cue. Use the interpolated feet even during a dash.
 const clear=(cx,cy)=>player?unit(Math.max(Math.abs(player.x-cx)-17-18*size,
  player.y-47-cy-8*size,cy-player.y-2-16*size)/8):1;
 const paint=(cx,cy,alpha)=>{
  if(alpha<=0)return;
  c.save();c.globalAlpha*=alpha;c.translate(cx,cy);c.scale(size,size);
  warning(c,b,high?b?.phase:b?.attack,left,quiet);c.restore();
 };
 const centre=clear(x,y);
 paint(x,y,centre);
 if(centre<1){
  const offset=(b?.face==='right'?1:-1)*(24+19*size),lower=y+36;
  const side=clear(x+offset,lower);
  paint(x+offset,lower,(1-centre)*side);
  paint(x-offset,lower,(1-centre)*(1-side));
 }
}
function warning(c,b,attack,left,quiet){
 const u=heat(left),ready=left<=.205;
 chargingCrest(c,duelApostle(b?.id),attack,ready,quiet?.5:u*u);
 if(attack==='gold'||attack==='aim'){
  // A cut stone echoes the facet on Butter's crown. Keep the point and
  // the dot distinct from the four-point star of a successful opening.
  c.beginPath();c.moveTo(0,-16);c.lineTo(8,-7);c.lineTo(0,2);
  c.lineTo(-8,-7);c.closePath();wash(c,ready?honey[2]:'#ffcc4c',edge,1.52);
  c.beginPath();c.moveTo(0,-15);c.lineTo(6.8,-7);c.lineTo(0,1);
  c.closePath();wash(c,ready?'#ffd664':'#e68332');
  c.beginPath();c.moveTo(0,-12);c.lineTo(3.6,-7);c.lineTo(0,-2);c.lineTo(-3.6,-7);
  c.closePath();wash(c,ready?honey[0]:honey[2]);
 }else{
  c.beginPath();c.moveTo(0,2);c.bezierCurveTo(-4,1,-10,-12,0,-14);
  c.bezierCurveTo(10,-12,4,1,0,2);wash(c,ready?tip:'#de4557',edge,1.2);
  c.beginPath();c.moveTo(0,-.8);c.quadraticCurveTo(-4,-10,0,-11);
  c.quadraticCurveTo(4,-10,0,-.8);wash(c,ready?'#b82349':tip);
 }
 oval(c,0,5,2.45,2.45,tip,edge,1);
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
