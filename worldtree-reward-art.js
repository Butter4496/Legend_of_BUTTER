import {miniature} from './worldtree-field-miniatures.js?v=petal334';
import {pebble} from './worldtree-pebble-art.js?v=petal334';
import {unit,out,honey,rose,steel,glint,flick,oval,wash} from './worldtree-effect-ink.js?v=ink368';

// Only the art yields to the last blow. The drop already exists and can be
// taken immediately, including by the rope. Loaded and resting drops are full size.
export function dropPose(age,quiet){
 if(age>=.47)return {scale:1,hop:0};
 if(quiet)return {scale:unit(age/.12),hop:0};
 const u=unit((age-.055)/.415),t=u<.76?u/.76:(u-.76)/.24;
 // The first landing has a single much smaller rebound. No resting drift.
 return {scale:out(u*3.3),hop:4*t*(1-t)*(u<.76?11.5:1.7)};
}
// Keep the face of the coin readable for most of the cycle. A short
// edge-on pass replaces the abrupt quarter-second icon swap.
export function fieldCoin(c,x,feet,clock,age,quiet,k=.8){
 const phase=age<.47?unit(age/.47):unit(((clock+1.9)%2.6-.45)/.49);
 const turn=quiet?0:phase*Math.PI;
 const width=Math.max(.19,Math.abs(Math.cos(turn)));
 c.save();c.translate(x,feet);c.scale(k,k);
 if(!quiet)c.rotate(-.13*Math.sin(2*turn));
 const edge=width<.32;
 c.scale(edge?1:width,1);
 miniature(c,edge?'coinSide':'coinFace',0,0);
 c.restore();
 if(!quiet&&phase>.52&&phase<1){
  const u=(phase-.52)/.48;
  c.save();c.globalAlpha*=Math.sin(Math.PI*u);
  glint(c,x+3*k,feet-12*k,(2+2*Math.sin(Math.PI*u))*k,honey,.18);c.restore();
 }
}

// One small receipt on the free side of the *moving* hero. The fixed HUD
// owns the numbers. Only show kinds actually credited, never a full pouch.
export function receiptPose(p,side,age,quiet){
 const u=unit(age/.76),lift=quiet?1:out(u/.52),tuck=quiet?0:unit((u-.74)/.26)**2;
 return {
  x:(p.x+.5)*32+side*(12+15*lift-13*tuck),
  y:(p.y+.88)*32-7-25*lift+17*tuck-(quiet?0:4*Math.sin(Math.PI*unit(u/.58))),
  scale:(quiet?1:.68+.32*lift+.15*Math.sin(Math.PI*unit(u/.64)))*(1-.47*tuck),
  alpha:age<0?0:unit((1-u)*5)
 };
}
function freeSide(c,p,face){
 const view=c.getTransform(),x=view.a*(p.x+.5)*32+view.e,margin=view.a*44;
 if(x<margin)return 1;
 if(x>c.canvas.width-margin)return -1;
 return face==='up'||face==='right'?-1:1;
}
// A side pocket for bulkier pickups. Move around the head before lifting
// from the ground (or dropping a fruit from the canopy), even during recoil.
export function prizePath(p,origin,side,u,quiet){
 const mid=(p.x+.5)*32,feet=(p.y+.88)*32;
 const a=quiet?1:out(u/.55),b=quiet?1:unit(u/.58);
 const dy=origin.y-feet,canopy=dy< -63;
 const dx=Math.max(canopy?0:22,side*(origin.x-mid)),slide=canopy?out(a):a;
 return {x:mid+side*(dx+(29-dx)*slide),
  y:feet+dy+(-30-dy)*(b*b*(3-2*b))-(quiet?0:Math.sin(Math.PI*b)*7),
  size:quiet?1:.66+.34*a+.12*Math.sin(Math.PI*b)};
}
export function sidePrize(c,p,origin,u,quiet,paint,{face,colors=honey,big=false}={}){
 if(u<0||u>=1)return;
 const side=freeSide(c,p,face??(origin.x<(p.x+.5)*32?'right':'left'));
 const {x,y,size}=prizePath(p,origin,side,u,quiet);
 c.save();c.globalAlpha*=unit((1-u)*4.7);c.translate(x,y);c.scale(size,size);
 if(big)corona(c,0,0,14,u,quiet);
 paint(side);
 if(colors&&u>.18)glint(c,side*9,-7,quiet?3:2.4+1.8*Math.sin(u*Math.PI),colors,.21);
 c.restore();
}
export function receipt(c,p,e,age,quiet,battery){
 if(age<0||age>=.76)return;
 const side=freeSide(c,p,e.face),{x,y,scale,alpha}=receiptPose(p,side,age,quiet);
 c.save();c.translate(x,y);c.scale(scale,scale);c.globalAlpha*=alpha;
 if(e.gold)miniature(c,'coinFace',0,7.5,.98);
 if(e.ammo)pebble(c,e.gold?side*8:0,e.gold?4:0,e.gold?8:11);
 if(e.health)miniature(c,'dropHeart',side*(e.gold||e.ammo?8:0),e.gold||e.ammo?-1:6,e.gold||e.ammo?.67:1);
 if(e.battery)battery(side*9,1);
 if(age>.1&&age<.57){
  const r=quiet?3:1+3.7*Math.sin((age-.1)*Math.PI/.47);
  glint(c,-side*6,-7,r,e.gold?honey:e.health?rose:steel,.16);
 }
 c.restore();
}
export function provision(c,p,e,age,quiet,bun){
 const growth=e.type==='vigor',life=growth?1.1:.8;
 if(age<0||age>=life)return;
 const side=freeSide(c,p,e.face),x=(p.x+.5)*32+side*27;
 const u=age/life,y=(p.y+.88)*32-19-(quiet?10:13*out(u*2.7)),eat=e.type.startsWith('eat');
 c.save();c.globalAlpha*=unit((1-u)*4);c.translate(x,y);
 if(e.type==='bread')bun(0,5);
 else miniature(c,'dropHeart',0,7,growth?1.24:eat?.8:.92);
 if(growth)corona(c,0,-1,12,u,quiet);
 glint(c,-side*7,-8,quiet?3:2.4+1.6*Math.sin(Math.PI*u),growth?honey:rose);
 c.restore();
}
// The same paired, tapered rays frame big rewards and the six treasures.
// Leave the body of the prize empty. Avoid filters and full-screen flashes.
export function corona(c,x,y,r,u,quiet){
 if(u<0||u>=1)return;
 const t=quiet?.5:out(u*1.7),reach=r*(.73+t*.3),w=(quiet?.9:1-.36*u)*r/14;
 c.save();c.globalAlpha*=Math.min(unit(u*8),unit((1-u)*3));
 for(const sign of [-1,1]){
  for(const [a,l] of [[.12,5],[-.45,7],[.75,4],[-1.08,4]]){
   const dx=sign*Math.cos(a),dy=Math.sin(a);
   flick(c,x+dx*reach,y+dy*reach,dx*l*w,dy*l*w,w*1.4,honey[2],'#a15b44',.73);
  }
 }
 c.restore();
}
function key(c,master){
 const [edge,mid,light]=master?honey:steel;
 c.save();c.rotate(.61);
 c.beginPath();c.moveTo(-1.7,-2);c.lineTo(-1.7,10);c.lineTo(5.2,10);c.lineTo(5.2,7);
 c.lineTo(1.6,7);c.lineTo(1.6,5);c.lineTo(4.6,5);c.lineTo(4.6,2.5);c.lineTo(1.6,2.5);
 c.lineTo(1.6,-2);c.closePath();wash(c,mid,edge,1);
 c.beginPath();c.moveTo(-.5,-2);c.lineTo(-.5,8.8);wash(c,null,light,.84);
 if(master)for(const dx of [-5,0,5])oval(c,dx,dx?-8:-11,2.9,3,mid,edge,.86);
 oval(c,0,-5,6.2,6,mid,edge);oval(c,-.4,-5.5,4.9,4.75,null,light,1);
 oval(c,0,-5,2.7,2.7,master?rose[1]:steel[0],edge,.77);
 if(master)glint(c,0,-5,2.1,honey);
 c.restore();
}
export function chestPrize(c,x,y,kind,age,quiet){
 const supply=kind==='relicSupplies',coins=kind==='coinChest',master=kind==='relicMasterChest';
 if(!supply&&!master&&!coins&&kind!=='relicKeyChest')return;
 const u=age/(supply?.8:coins?1.1:1.2);
 if(u<0||u>=1)return;
 const lift=quiet?1:out(u*2.35),size=quiet?1:.54+.46*lift+.14*Math.sin(Math.PI*unit(u*2.1));
 c.save();c.translate(x,y-18-(kind==='relicKeyChest'?31:24)*lift);c.scale(size,size);
 c.globalAlpha*=Math.min(unit(u*12),unit((1-u)*4));
 corona(c,0,0,master?15:12,u,quiet);
 if(coins){
  miniature(c,'coinFace',-6,7,.86);miniature(c,'coinFace',5,8,.79);miniature(c,'coinFace',0,4,.98);
 }else if(supply){
  miniature(c,'dropHeart',-2,6);pebble(c,5,4,9);
 }else key(c,master);
 if(u>.21)glint(c,-8,-8,quiet?3:2+3*Math.sin(Math.PI*(u-.21)/.79),honey);
 c.restore();
}
export function grassLeaves(c,x,y,dx,dy,u,quiet,cut){
 const t=quiet?.45:out(u),height=quiet?3:Math.sin(u*Math.PI)*(cut?12:5);
 c.save();c.globalAlpha*=unit((1-u)*2.4);
 for(const side of [-1,1]){
  const a=(cut?4:2)+t*(cut?10:6),h=side*(5+t*7);
  const xx=x+dx*a-dy*h,yy=y+dy*a+dx*h-height;
  oval(c,xx,yy,4,1.8,side>0?'#94be63':'#aede76','#46624e',.77,side*(t-.88));
  if(cut)flick(c,xx-4*dx,yy-6,-side*4,3,1.44,'#c4e276','#577151',.68);
 }
 c.restore();
}
