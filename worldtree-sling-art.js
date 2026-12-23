import {DIRECTIONS} from './worldtree-world.js?v=relic23';
import {SLING_GRIP as grip,slingOrigin} from './worldtree-sling-origin.js?v=bindery105';
import {droneImpactPoint} from './worldtree-patrol-geometry.js?v=volley252';
import {pebble} from './worldtree-pebble-art.js?v=petal334';
import {flick,glint,oval,out,parry,rose,mint,honey,steel,strike,unit,wash} from './worldtree-effect-ink.js?v=ink368';

const T=32,TAU=Math.PI*2;
export function slingRecoil(age){
 return age>=0&&age<.13?Math.sin(unit(age/.055)*Math.PI/2)*(1-unit((age-.055)/.075))*2:0;
}
export function firingSling(c,x,feet,face,age,handScale=1,palm){
 const [dx,dy]=DIRECTIONS[face],{mouth,hand,width}=grip[face];
 const mx=x+mouth[0],my=feet+mouth[1];
 const [hx,hy]=palm??[x+hand[0]*handScale,feet+hand[1]*handScale];
 const travel=age<.065?1-unit(age/.065):-Math.sin(unit((age-.065)/.095)*TAU)*(1-unit((age-.065)/.095))*.27;
 const backX=mx-dx*(3+travel*9),backY=my-dy*(3+travel*9);
 // Both arms start at the sampled palm. Only the leather pouch springs back.
 c.save();
 const stemX=hx+(mx-hx)*.41-dx,stemY=hy+(my-hy)*.41-dy;
 for(const side of [-1,1]){
  const ax=mx+dy*width*side,ay=my-dx*width*side;
  c.beginPath();c.moveTo(hx,hy);c.lineTo(stemX,stemY);
  c.quadraticCurveTo(stemX+(ax-stemX)*.36+dy*side*1.8,stemY+(ay-stemY)*.36-dx*side*1.8,ax,ay);
  wash(c,null,'#684148',3.9);wash(c,null,'#d79b5d',2.25);
  c.beginPath();c.moveTo(ax,ay);c.lineTo(backX,backY);wash(c,null,'#724654',1.1);
  oval(c,ax,ay,1.83,1.55,'#ffe4a0','#845046',.72);
 }
 oval(c,backX,backY,2.15,1.52,'#ba7256','#714046',.8,Math.atan2(dy,dx));
 oval(c,hx,hy,2.85,2.26,'#ffdfbf','#9e6154',.8);
 c.restore();
}

const endHeight=surface=>surface==='earth'||surface==='water'?.70:surface==='foe'||surface==='shield'?.48:.57;
// A sparse string of beads follows the actual launch, with a cut-away
// circle so the face, warning sign or switch at its end stays readable.
export function sightLine(c,ray){
 const height=endHeight(ray.surface),from=slingOrigin(ray,height);
 const ex=(ray.to.x+.5)*T,ey=(ray.to.y+height)*T;
 const dx=(ray.to.x-from.x)*T,dy=(ray.to.y-from.y)*T,span=Math.hypot(dx,dy);
 const dark='#37545c',light='#fff7d2';
 c.save();c.translate(ex,ey);c.lineCap='round';
 const n=Math.floor((span-12)/10);
 for(let i=1;i<=n;i++){
  const u=i/(n+1);
  oval(c,-dx*u,-dy*u-Math.sin(Math.PI*u)*2,1.52,1.52,light,dark,.95);
 }
 c.globalAlpha*=.94;
 for(let i=0;i<4;i++){
  c.beginPath();c.arc(0,0,8.8,.23,Math.PI/2-.23);
  wash(c,null,dark,3.2);wash(c,null,'#cbfff0',1.65);
  c.rotate(Math.PI/2);
 }
 c.restore();
}
// A pair of inward-facing gold fletchings. Keep the drone's antenna,
// muzzle lights and the centre of the manual sight completely open.
export function slingBrackets(c,body,p,time,quiet,tile){
 const {e,where}=body,drone=e.kind==='drone',side=e.face==='left'||e.face==='right';
 const {x,y}=drone?droneImpactPoint(where,time,quiet):{x:(where.x+.5)*T,y:(where.y+.88)*T-18};
 const radius=drone?(side?21:28):22;
 const size=Math.max(.78,Math.min(1.55,39/tile));
 const px=(p.x+.5)*T,py=(p.y+.88)*T;
 for(const sign of [-1,1]){
  const at=x+sign*(radius+size*2);
  // A point-blank shot can leave one edge inside the player's head.
  if(Math.abs(at+sign*5*size-px)<22+size*5&&y>py-54-size*8&&y<py+size*8)continue;
  c.save();c.translate(at,y);c.scale(sign*size,size);
  c.beginPath();c.moveTo(0,0);
  c.quadraticCurveTo(3,-5,9,-8);
  c.quadraticCurveTo(10,-8,9,-5.5);c.lineTo(6.8,0);c.lineTo(9,5.5);
  c.quadraticCurveTo(10,8,9,8);c.quadraticCurveTo(3,5,0,0);
  c.closePath();wash(c,'#ffbf39','#5a3441',1.4);
  c.beginPath();c.moveTo(5.4,3.1);c.lineTo(2.1,0);c.lineTo(7,-4.9);
  wash(c,null,'#fffbd4',1.65);c.restore();
 }
}
export function slingFlight(c,shot,age,quiet=false){
 if(age<0||age>=shot.flight)return;
 const height=endHeight(shot.surface),from=slingOrigin(shot,height),u=unit(age/shot.flight);
 const ex=(shot.to.x+.5)*T,ey=(shot.to.y+height)*T;
 const dx=(shot.to.x-from.x)*T,dy=(shot.to.y-from.y)*T,span=Math.hypot(dx,dy);
 const x=ex-dx*(1-u),y=ey-dy*(1-u)-Math.sin(Math.PI*u)*2;
 c.save();
 if(span>10){
  const back=Math.min(quiet?6:13,span*u)/span;
  flick(c,x,y,-dx*back,-dy*back,1.65,'#fff4c9','#705250ae',.75);
 }
 pebble(c,x,y,6.9);c.restore();
}
// An open guard is the only sustained gold glint on an enemy. Put it
// on the free shoulder rather than over the eyes or the attacking hand.
export function openingGlint(c,feet,hero,fraction,quiet){
 const dx=feet.x-hero.x,side=dx<0?-1:1;
 const lift=quiet?0:1.6*Math.sin(unit(fraction/.24)*Math.PI);
 let x=feet.x+side*16,y=feet.y-18-lift;
 if(Math.abs(x-hero.x)<25&&y>hero.y-55&&y<hero.y+4)x=hero.x+side*25;
 c.save();c.globalAlpha*=unit((1-fraction)*9);
 glint(c,x,y,5.1+lift,honey,.06);c.restore();
}
const overhead=new Set(['drop','pumpkin','seed','ember','thorn']);
export function incomingHit(c,e,age,quiet){
 if(age<0||age>=.37)return;
 const x=(e.at.x+.5)*T,feet=(e.at.y+.88)*T,u=age/.37;
 const dx=(e.from?.x??e.at.x)-e.at.x,dy=(e.from?.y??e.at.y)-e.at.y;
 const radial=Math.hypot(dx,dy)<.18||overhead.has(e.kind);
 const a=radial?Math.PI/2:Math.atan2(dy,dx),v=quiet?.45:out(u);
 c.save();c.globalAlpha*=unit((1-u)*2);
 // Keep the struck side just outside Butter's silhouette. A downward hit
 // reads at ground level even when its source is directly overhead.
 c.translate(x,feet-14);c.rotate(a);
 // A strike coming from the north clears the top of the head. At other
 // angles hug the shoulder or boot instead of rotating across the face.
 const r=16+v*3+14*Math.max(0,-Math.sin(a));
 // Keep a single point of contact. The two edges peel away from it
 // instead of three separate spikes hovering along the player's foot.
 const arc=quiet?13:6+11*out(u/.66);
 for(const side of [-1,1]){
  c.save();c.scale(1,side);
  c.beginPath();c.moveTo(r-2,0);
  c.quadraticCurveTo(r-1,arc*.5,r-6,arc);
  c.quadraticCurveTo(r+3,arc*.55,r+2,0);
  c.closePath();wash(c,rose[1],rose[0],.87);c.restore();
 }
 glint(c,r+.5,0,quiet?4:2+5*(1-u)**2,rose,.18);
 c.restore();
}
export function slingImpact(c,e,age,quiet=false){
 const water=e.surface==='water',duration=water?.36:.23;if(age<0||age>=duration)return;
 const [dx,dy]=DIRECTIONS[e.face],u=age/duration;
 // A flying target's collision tile is on the floor. Centre the spark
 // on the near edge of its housing, even for an upward shot.
 const hull=e.hull&&droneImpactPoint(e.hull,e.t,quiet);
 const {air}=e;
 const x=hull?hull.x-dx*9:air?(air.at.x+.5)*T-dx*6:(e.at.x+.5)*T;
 const y=hull?hull.y-dy*7:air?(air.at.y+.88)*T-16-air.lift-dy*3:(e.at.y+(e.height??endHeight(e.surface)))*T;
 c.save();
 // A counter already has a heavier mint burst. Only the later opening
 // may put a gold glint by the shoulder once hurt protection has ended.
 if(e.counter){
  strike(c,x,y,dx,dy,u,quiet,mint,true);
 }else if(water){
  const r=quiet?8:4+u*11;
  c.globalAlpha*=unit((1-u)*2);
  oval(c,x,y+1,r,r*.35,null,mint[2],1.3);
  for(const side of [-1,1])oval(c,x+side*r*.58,y-1-(quiet?3:Math.sin(u*Math.PI)*7),1.6,2.5,'#cef4e5','#528898',.8,side*.46);
 }else if(e.surface==='shield'||e.surface==='metal'){
  parry(c,x,y,dx,dy,u,quiet,e.surface==='metal');
 }else if(e.surface==='foe'){
  strike(c,x,y,dx,dy,u,quiet,honey,false);
 }else{
  const stone=e.surface==='stone',cloth=e.surface==='cloth';
  c.globalAlpha*=unit((1-u)*1.8);
  for(const side of [-1,1]){
   const v=quiet?5:2+out(u)*7,xx=x-dx*v+dy*side*v,yy=y-dy*v-dx*side*v-(quiet?0:Math.sin(u*Math.PI)*4);
   if(stone)pebble(c,xx,yy,4.3);
   else flick(c,xx,yy,side*3,cloth?3:-3,1.2,cloth?steel[1]:'#ebbe89',cloth?steel[0]:'#836053',.7);
  }
  if(!cloth&&e.surface!=='earth'&&u<.6)glint(c,x,y,5-5*u);
 }
 c.restore();
}
