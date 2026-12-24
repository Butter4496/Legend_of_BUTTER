// One optical vocabulary from the crown's gold facet to the two panes.
// All tails end at the current moving point. They do not sketch the answer.
import {GLASS_RAIL} from './worldtree-glass.js?v=reflect247';
import {DIRECTIONS} from './worldtree-world.js?v=relic23';
import {unit,out,oval,wash,flick,glint,settle,honey,mint,steel} from './worldtree-effect-ink.js?v=ink368';
const leaf=['#346459','#60d6ad','#f4ffca'],seed=['#86445b','#ff9b72','#fff1bb'];
const center=p=>[(p.x+.5)*32,(p.y+.5)*32];
export function facetPoint(p,face){
 const [x,y]=center(p),[dx,dy]=DIRECTIONS[face];
 return [x+dx*20,y+(dy<0?-39:dy>0?15:-17)];
}
function glass(c,x,y,colors,r){
 const [edge,mid,light]=colors;
 c.beginPath();c.moveTo(x-r*.78,y);c.lineTo(x,y-r);c.lineTo(x+r*.78,y);c.lineTo(x,y+r);
 c.closePath();wash(c,null,'#fff4d8',3.25);wash(c,mid,edge,1.6);
 c.beginPath();c.moveTo(x-r*.55,y);c.lineTo(x,y-r*.75);c.lineTo(x+r*.4,y);c.lineTo(x,y+r*.38);c.closePath();
 wash(c,light);
}
export function focusFacet(c,p,face,ready,raised,quiet,caught=false){
 const [x,y]=facetPoint(p,face),[dx,dy]=DIRECTIONS[face];
 const colors=ready||caught?mint:honey,opening=quiet||caught?1:out(raised/.11);
 c.save();c.translate(x,y);c.rotate(Math.atan2(dy,dx));
 c.scale(1,.51+.49*opening);
 // Two curved lips and a cut stone. The convex face points outwards.
 c.beginPath();c.moveTo(-3,-12);c.quadraticCurveTo(8,0,-3,12);
 c.quadraticCurveTo(3,0,-3,-12);wash(c,colors[2],colors[0],.92);
 glass(c,3.8,0,caught?honey:colors,caught?6.2:4.7);
 if(caught)glint(c,4,0,3.8,honey);
 if(ready||caught)for(const side of [-1,1])glint(c,0,side*9,3,mint);
 c.restore();
}
// Clip the wake at emission, reflection and split. At contact the crystal
// itself owns the light for the first few pixels, keeping the face clear.
export function raySpan(r,events,hero){
 const [dx,dy]=DIRECTIONS[r.face];
 const travel=at=>Math.max(0,((r.x-at.x)*dx+(r.y-at.y)*dy)*32);
 const bend=r.turned&&events.findLast(e=>e.type===(r.split?'splitGlass':'returnLight'));
 const distance=bend?travel(bend.at):Math.max(0,(r.life??1)*4.9*32);
 let length=Math.min(44,distance),opacity=1;
 if(hero){
  const [x,y]=center(r),[hx,hy]=center(hero);
  const along=(x-hx)*dx+(y-hy-17)*dy,across=Math.abs((x-hx)*dy-(y-hy-17)*dx);
  if(across<20){
   const before=dy>0?36:dy<0?9:19,after=dy>0?12:dy<0?38:22;
   if(along<0)opacity=unit((-along-before+6)/6);
   else{opacity=unit((along-after+6)/6);length=Math.min(length,Math.max(0,along-after));}
  }
 }
 return {length,opacity};
}
export function ribbon(c,x,y,dx,dy,length,colors=honey,quiet=false){
 if(length<=.1)return;
 c.save();c.translate(x,y);c.rotate(Math.atan2(dy,dx));
 const [edge,mid,light]=colors;
 c.globalAlpha*=quiet?.74:.92;
 const width=Math.min(1,length/11)*(quiet?2.25:2.65);
 c.beginPath();c.moveTo(0,-width);c.quadraticCurveTo(-length*.48,-width*.64,-length,0);
 c.quadraticCurveTo(-length*.48,width*.64,0,width);wash(c,mid,edge,1.35);
 c.beginPath();c.moveTo(0,0);c.lineTo(-length*.85,0);wash(c,null,light,1.08);
 c.restore();
}
export function lightRay(c,r,events=[],hero=null,quiet=false){
 if(!r||r.caught)return;
 const [dx,dy]=DIRECTIONS[r.face],[x,y]=center(r),h=y-17;
 const colors=!r.turned?honey:r.split?seed:r.face==='up'?leaf:honey;
 const {length,opacity}=raySpan(r,events,hero);
 if(!opacity)return;
 c.save();c.globalAlpha*=opacity;
 oval(c,x,y+9,5.8,1.7,'#7d505336');
 ribbon(c,x,y-17,dx,dy,length,colors,quiet);
 if(colors===leaf){
  c.beginPath();c.moveTo(x-3.5,h+5);c.quadraticCurveTo(x-8,h-4,x+4.5,h-8);
  c.quadraticCurveTo(x+7,h+2,x-3.5,h+5);wash(c,leaf[1],leaf[0],1.05);
  c.beginPath();c.moveTo(x-3,h+4);c.lineTo(x+2.5,h-5);wash(c,null,leaf[2],1.25);
 }else{
  glass(c,x,h,colors,6.8);
  if(r.turned)for(const sign of [-1,1])flick(c,x-dx*4,y-17-dy*4,-dx*6+dy*sign*5,-dy*6-dx*sign*5,1,colors[2],colors[0],.69);
 }
 c.restore();
}
export function litPane(c,x,y,colors){
 const [edge,mid,light]=colors;
 oval(c,x,y,10,11,mid+'66',light,.85);
 if(colors===leaf){
  c.beginPath();c.moveTo(x-4,y+6);c.quadraticCurveTo(x-9,y-4,x+5,y-8);
  c.quadraticCurveTo(x+8,y+3,x-4,y+6);wash(c,'#98f0ae',edge,.84);
  c.beginPath();c.moveTo(x-5,y+7);c.lineTo(x+3,y-5);wash(c,null,light,1.22);
 }else glass(c,x,y,colors,7);
 glint(c,x-4.6,y-5.2,3,[edge,mid,light]);
}
export const paneColors=isLeaf=>isLeaf?leaf:seed;
function paneFlash(c,x,y,colors,u,quiet){
 const r=quiet?13:9+7*out(u);
 c.save();c.globalAlpha*=unit((1-u)*2);
 for(const side of [-1,1]){
  const a=side<0?Math.PI:0;
  c.beginPath();c.arc(x,y,r,a-.91,a+.91);
  wash(c,null,colors[0],2.24);wash(c,null,colors[2],1.18);
  glint(c,x+side*r*.75,y-side*r*.82,quiet?3:5-2*u,colors,.23);
 }
 c.restore();
}
export function lightResponse(c,s,e,quiet){
 const age=s.clock-e.t;
 if(age<0||age>=.68)return;
 const [x,y]=center(e.at),u=age/.68;
 if(e.type==='glassSeat')settle(c,x,y+11,u,quiet,16,steel);
 else if(e.type==='sunDust')settle(c,x,y-15,u,quiet,9,steel);
 else if(e.type==='returnLight'||e.type==='crownGuard'){
  if(age>=.33)return;
  const face=e.face??s.face,[a,b]=facetPoint(e.at,face),[dx,dy]=DIRECTIONS[face];
  c.save();c.globalAlpha*=unit(2-age*6);
  const k=quiet?6:4+out(age/.3)*7;
  for(const side of [-1,1])flick(c,a-dy*side*k,b+dx*side*k,dx*6-dy*side*3,dy*6+dx*side*3,1.5,mint[2],mint[0],.82);
  glint(c,a+dx*5,b+dy*5,5.2,mint);c.restore();
 }else if(e.type==='splitGlass'){
  if(age>=.39)return;
  c.save();c.globalAlpha*=unit((.39-age)*5);
  const spread=quiet?10:7+out(age/.34)*9;
  glint(c,x+spread,y-14,4.2,seed,.22);glint(c,x-3,y-14-spread,4.2,leaf,-.22);
  c.restore();
 }else if(e.type==='litWindow'||e.type==='leafGlow'){
  const garden=s.scene==='palaceGarden',east=garden&&e.at.y===GLASS_RAIL.y;
  // The second pane also emits litWindow at the very same instant.
  if(garden&&e.type==='litWindow')return;
  paneFlash(c,x+(east?6:0),y-(east?.5:16),east?seed:leaf,u,quiet);
 }else if(e.type==='quietCrown'||e.type==='recognized')paneFlash(c,x,y-20,honey,u,quiet);
 else if(e.type==='sunReady'&&age<.55){
  const d=quiet?8:13-7*unit(age/.55);
  for(const side of [-1,1])flick(c,x+side*d,y-16,side*5,-4,1.35,honey[2],honey[0],.78);
 }
}

// Dungeon pulses use their own simulation clock. The incoming head stops at
// the real inlay. A link all the way to the receiver exists only after a seal.
export function devicePulse(c,pulse,quiet){
 if(pulse.traveling){
  const [x,y]=center(pulse.at),[a,b]=center(pulse.origin);
  const dx=x-a,dy=y-b,d=Math.hypot(dx,dy);
  if(d)ribbon(c,x,y-3,dx/d,dy/d,Math.min(34,d),honey,quiet);
  glass(c,x,y-3,honey,7.45);
 }else if(pulse.arrived){
  const [x,y]=center(pulse.at);
  for(const side of [-1,1])glint(c,x+side*13,y+2,4,honey);
 }
}
export function receiverLight(c,from,target,age,quiet){
 if(age<0||age>=.62)return;
 const [x,y]=center(from),[a,b]=center(target),u=age/.62;
 c.save();c.globalAlpha*=unit((1-u)*1.8);
 c.beginPath();c.moveTo(x,y);c.lineTo(a,b);
 wash(c,null,'#3a444f',5);wash(c,null,mint[1],3.3);wash(c,null,mint[2],1.65);
 const t=quiet?1:out(u*1.45);
 glint(c,x+(a-x)*t,y+(b-y)*t,7.5,mint);
 c.restore();
}
export function mirrorBeam(c,ray,time,quiet){
 if(ray.length<2)return;
 c.save();c.beginPath();
 for(const [i,p] of ray.entries()){
  const [x,y]=center(p);c[i?'lineTo':'moveTo'](x,y);
 }
 wash(c,null,'#803e51cc',4.2);wash(c,null,'#f09757',2.9);wash(c,null,honey[2],1.32);
 if(!quiet){
  const u=time*5%(ray.length-1),i=Math.floor(u);
  const [x,y]=center(ray[i]),[a,b]=center(ray[i+1]);
  glint(c,x+(a-x)*(u-i),y+(b-y)*(u-i),5.3,honey,.24);
 }
 c.restore();
}

// The same cut gem that caught the shot sits just outside Butter's
// silhouette. Draw its path only on the actual weapon contact.
const lensScale=tile=>Math.min(1.46,Math.max(1,26/tile));
function lens(c,x,y,angle,size,opening){
 c.save();c.translate(x,y);c.rotate(angle);c.scale(size,size);
 for(const side of [-1,1]){
  c.save();c.scale(1,side);
  c.beginPath();c.moveTo(-1,2);
  c.quadraticCurveTo(2,6,1+4*opening,10+2*opening);
  c.quadraticCurveTo(-6,9,-4,3);c.closePath();wash(c,honey[1],honey[0],.94);
  c.beginPath();c.moveTo(-3,3);c.quadraticCurveTo(-3,7,2,9);wash(c,null,honey[2],1.18);
  glass(c,1+4*opening,10+2*opening,honey,2.45);
  c.restore();
 }
 glass(c,2,0,honey,5.35);c.restore();
}

export function carriedLight(c,p,face,age,left,quiet,tile=32){
 if(left<=0||age<0)return;
 const [x,y]=facetPoint(p,face),[dx,dy]=DIRECTIONS[face],k=quiet?1:out(age/.13);
 c.save();c.globalAlpha*=unit(left/.17);
 lens(c,x,y,Math.atan2(dy,dx),lensScale(tile)*(.7+k*.3),k);
 if(!quiet)glint(c,x+4,y-4,2.4+.45*Math.sin(age*12),honey);
 c.restore();
}

export function strikeLight(c,e,age,quiet,tile=32,contact=null){
 if(age<0||age>=e.life)return;
 const [x,y]=facetPoint(e.from,e.face),[u0,v0]=center(e.at);
 const tx=contact?.x??u0,ty=contact?.y??v0-9;
 const dx=tx-x,dy=ty-y,d=Math.hypot(dx,dy),u=age/e.life,k=quiet?.35:out(u),r=lensScale(tile);
 const a=Math.atan2(dy,dx),length=d*(quiet?1:1-u*u);
 c.save();c.globalAlpha*=unit(2.25*(1-u));
 if(d>18){
  if(u<.57){
   c.save();c.globalAlpha*=unit(1.5-u*2.65);
   lens(c,x,y,a,r*(1-.34*k),1-k);c.restore();
  }
  c.save();c.translate(tx,ty);c.rotate(a);
  // A refracted edge along either side of the beam. Both converge on
  // the reported hit immediately, then peel apart on the same line.
  const w=Math.min(length*.13,9*r)*(1-.54*k);
  c.beginPath();c.moveTo(-length,0);
  c.lineTo(-length*.57,-w);c.lineTo(0,0);c.lineTo(-length*.57,w);c.closePath();
  wash(c,'#ffcc6561',honey[0],1.12);
  c.beginPath();c.moveTo(-length,0);c.lineTo(-length*.57,-w*.86);
  c.lineTo(0,0);c.lineTo(-length*.57,w*.86);c.closePath();wash(c,null,honey[1],1.22);
  c.beginPath();c.moveTo(-length,0);c.lineTo(0,0);wash(c,null,honey[2],2.73*r);
  if(!quiet)glass(c,-length*(.61-.43*k),0,honey,(6-k*3.4)*r);
  c.restore();
 }
 c.save();c.translate(tx,ty);c.rotate(a);c.scale(r,r);
 for(const sign of [-1,1]){
  c.save();c.scale(1,sign);
  glass(c,2+5*k,9+9*k,honey,4.97-2.1*k);
  c.restore();
 }
 if(!contact)glint(c,0,0,quiet?7:10-5*k,honey,.12);
 c.restore();c.restore();
}
