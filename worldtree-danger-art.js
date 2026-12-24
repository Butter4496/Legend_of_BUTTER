import {duelApostle} from './worldtree-apostles.js?v=cast396';
import {exposedArcs,inWarning} from './worldtree-danger-zones.js?v=ink368';
import {unit,flick,oval,wash,rose,honey,mint} from './worldtree-effect-ink.js?v=ink368';
import {groundPixel} from './worldtree-patrol.js?v=volley252';
const T=32,tau=Math.PI*2;
const edge='#50233a',tip='#fff4cf';
const weight=tile=>Math.max(.88,Math.min(2.05,30/tile));
const heat=left=>unit(1-left/.81);
function rim(c,active,pen){
 wash(c,null,edge,pen*(active?3.75:3.4));
 wash(c,null,active?'#ffe278':'#ff796e',pen*(active?2.15:1.8));
}
function discs(c,items,active,quiet,pen){
 if(!items.length)return;
 const arcs=items.map((_,i)=>exposedArcs(items,i));
 c.beginPath();
 for(const {at,radius} of items){
  const {x,y}=groundPixel(at),r=radius*T;
  c.moveTo(x+r,y);c.arc(x,y,r,0,tau);
 }
 wash(c,active?'#ff812c83':'#a40f487e');
 if(!active){
  // One continuous pattern across the union. Low contrast against the
  // ground, but still identifiable in a desaturated or red-lit arena.
  c.save();c.clip();c.beginPath();
  let x0=Infinity,x1=-Infinity,y0=Infinity,y1=-Infinity;
  for(const {at,radius} of items){
   const {x,y}=groundPixel(at),r=radius*T;
   x0=Math.min(x0,x-r);y0=Math.min(y0,y-r);x1=Math.max(x1,x+r);y1=Math.max(y1,y+r);
  }
  const spacing=9+3*pen;
  for(let x=Math.floor((x0+y0)/spacing)*spacing;x<x1+y1;x+=spacing){
   c.moveTo(x-y0,y0);c.lineTo(x-y1,y1);
  }
  wash(c,null,'#ffd7ae59',1.75*pen);c.restore();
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
 rim(c,active,pen);
 for(const [i,item] of items.entries()){
  const {x,y}=groundPixel(item.at),r=item.radius*T;
  const u=active?1:heat(item.left),gap=active?.025:.035+(1-u)*.80;
  for(const [a,b] of arcs[i]){
   if((b-a)*r<4)continue;
   // One tooth per exposed quarter. Their points always face the danger.
   const count=Math.max(1,Math.round((b-a)*2/Math.PI)),step=(b-a)/count;
   for(let n=0;n<count;n++){
    const p=a+(n+.5)*step,dx=Math.cos(p),dy=Math.sin(p),v=(1-gap)*step/2;
    const d=Math.max(.1,r-2.35*pen);
    c.beginPath();c.arc(x,y,d,p-v,p+v);
    wash(c,null,active?'#fff4ad':tip,pen*(active?1.6:1+u*.72));
    if(step*r>10*pen){
     const length=Math.min(d*.58,(active?6:quiet?5:3.8+u*4)*pen);
     flick(c,x+dx*d,y+dy*d,-dx*length,-dy*length,2.45*pen,active||u>.74?tip:'#ffb398',edge,.88*pen);
    }
   }
  }
 }
}
function lane(c,{at,to,radius,active,left},pen){
 const {x,y}=groundPixel(at),dx=to.x-at.x,dy=to.y-at.y,l=Math.hypot(dx,dy)*T,r=radius*T;
 c.save();c.translate(x,y);c.rotate(Math.atan2(dy,dx));
 c.beginPath();c.arc(0,0,r,Math.PI/2,Math.PI*1.5);
 c.arc(l,0,r,-Math.PI/2,Math.PI/2);c.closePath();
 wash(c,active?'#ff7b356f':'#a40f487e');rim(c,active,pen);
 const fraction=active?1:.16+.84*heat(left);
 for(const side of [-1,1]){
  const y=side*(r-2.4*pen);
  c.beginPath();c.moveTo(0,y);c.lineTo(l*fraction,y);wash(c,null,tip,1.55*pen);
  flick(c,l*fraction,y,-5*pen,-side*5*pen,2.1*pen,tip,edge,.8*pen);
 }
 c.restore();
}
// Leave the raised sprite untouched. The open centre follows Butter's feet,
// with inward teeth only while those feet are inside a painted warning.
function footing(c,hero,zones,pen){
 const {x,y}=groundPixel(hero),inside=inWarning(hero,zones);
 const rx=11+pen*1.5,ry=4+pen;
 c.beginPath();c.ellipse(x,y,rx,ry,0,0,tau);
 wash(c,null,'#42233cce',pen*3.25);
 wash(c,null,inside?'#ff6a58':'#fff7d0',pen*1.65);
 if(inside)for(const side of [-1,1]){
  const a=x+side*rx,b=a+side*6*pen;
  c.beginPath();c.moveTo(a,y);c.lineTo(b,y-3.4*pen);c.lineTo(b,y+3.4*pen);c.closePath();
  wash(c,tip,edge,1.1*pen);
 }
}
export function dangerGround(c,zones,quiet=false,tile=T,hero=null){
 if(!zones.length&&!hero)return;
 const pen=weight(tile);
 c.save();
 const active=[],pending=[];
 for(const z of zones){
  if(z.to)lane(c,z,pen);
  else (z.active?active:pending).push(z);
 }
 discs(c,pending,false,quiet,pen);discs(c,active,true,quiet,pen);
 if(hero)footing(c,hero,zones,pen);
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
export function chargeBud(c,at,left,quiet=false,high=false,b=null,hero=null,tile=T,tells){
 if(left<0)return;
 const p=groundPixel(at),size=Math.max(1,Math.min(1.66,29/tile));
 const x=p.x,y=p.y-(high?112:90)-(size-1)*8;
 const player=hero&&groundPixel(hero);
 // Two steps behind the caster, the warning and Butter's face line up.
 // Transfer it to a clear shoulder without sweeping across her or losing
 // the final cue. Use the interpolated feet even during a dash.
 const clear=(cx,cy)=>player?unit(Math.max(Math.abs(player.x-cx)-17-18*size,
  player.y-47-cy-8*size,cy-player.y-2-16*size)/8):1;
 const paint=(cx,cy,alpha)=>{
  if(alpha<=0)return;
  if(alpha>.05)tells?.push({x:(cx-20*size)/T,y:(cy-18*size)/T,w:40*size/T,h:28*size/T,gap:3});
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
// Pin the leading tip to the committed impact point. The last half second
// is visible above the actors even when a small screen hides their feet.
export function fallingContact(c,at,left,tile,paint,drift=0){
 if(left<0||left>=.55)return;
 const p=groundPixel(at),u=1-left/.55,size=Math.max(1,Math.min(1.44,26/tile));
 c.save();c.globalAlpha*=unit(u*7);
 const lift=1-u*u;
 c.translate(p.x+drift*lift,p.y-82*lift);
 if(drift)c.rotate(Math.atan2(drift,82));
 c.scale(size,size);
 paint(c,u);
 c.restore();
}
function warning(c,b,attack,left,quiet){
 const u=heat(left),ready=left<=.205;
 chargingCrest(c,duelApostle(b?.id),attack,ready,quiet?.5:u*u);
 if(attack==='gold'||attack==='aim'){
  // A cut stone echoes the facet on Butter's crown. Keep the point and
  // the dot distinct from the four-point star of a successful opening.
  c.beginPath();c.moveTo(0,-16);c.lineTo(8,-7);c.lineTo(0,2);
  c.lineTo(-8,-7);c.closePath();wash(c,null,tip,3.35);wash(c,ready?honey[2]:'#ffcc4c',edge,1.52);
  c.beginPath();c.moveTo(0,-15);c.lineTo(6.8,-7);c.lineTo(0,1);
  c.closePath();wash(c,ready?'#ffd664':'#e68332');
  c.beginPath();c.moveTo(0,-12);c.lineTo(3.6,-7);c.lineTo(0,-2);c.lineTo(-3.6,-7);
  c.closePath();wash(c,ready?honey[0]:honey[2]);
 }else{
  c.beginPath();c.moveTo(-2.1,0);c.lineTo(-4,-10);
  c.bezierCurveTo(-4.9,-16.4,4.9,-16.4,4,-10);c.lineTo(2.1,0);
  c.quadraticCurveTo(0,1.2,-2.1,0);c.closePath();
  wash(c,null,tip,3.6);wash(c,ready?'#ff6950':'#eb3541',edge,1.5);
  c.beginPath();c.moveTo(-1.65,-11);c.lineTo(-1.2,-7);wash(c,null,tip,1.25);
 }
 oval(c,0,5,2.65,2.65,edge,tip,3);
 oval(c,0,5,2.65,2.65,attack==='gold'||attack==='aim'?'#ffc646':'#ff5746',edge,1.4);
}
// A short taper leaves the actual emitter at the shot angle. No long sight
// lines. The facet on a returnable shot and the forked tail on a return are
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
