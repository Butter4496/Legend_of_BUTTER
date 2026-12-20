import {unit,out,glint,flick,wash,oval,honey,mint,steel} from './worldtree-effect-ink.js?v=ink368';
const cord='#743f51',hemp='#efa86e',silk='#fff1b2';
const tau=Math.PI*2;
export function braid(c,x,y,tx,ty,sag=0,sway=0){
 const dx=tx-x,dy=ty-y,d=Math.hypot(dx,dy);
 if(d<.4)return;
 c.save();c.beginPath();c.moveTo(x,y);
 c.quadraticCurveTo(x+dx/2+sway,y+dy/2+sag,tx,ty);
 wash(c,null,cord,3.35);wash(c,null,hemp,1.85);
 // Weave follows the tangent of the sagging line. Its endpoints stay fixed
 // to the actual palm and anchor, including the moving winch and loot.
 const n=Math.min(30,Math.floor(d/7));
 if(n>1){
  c.beginPath();
  for(let i=1;i<n;i++){
   const t=i/n,b=2*t*(1-t),u=x+dx*t+b*sway,v=y+dy*t+b*sag;
   const ax=dx+2*sway*(1-2*t),ay=dy+2*sag*(1-2*t),k=1/Math.max(1,Math.hypot(ax,ay));
   c.moveTo(u-(ax-ay)*k*.85,v-(ax+ay)*k*.85);
   c.lineTo(u+(ax-ay)*k*.85,v+(ax+ay)*k*.85);
  }
  wash(c,null,'#9b5253',.76);
 }
 c.restore();
}
export function hitch(c,x,y,r=5,lit=false,lined=false){
 c.save();c.beginPath();c.ellipse(x,y,r,r*.61,-.31,0,tau);
 wash(c,null,lined?'#563656':cord,3.34);wash(c,null,lined?'#da9cdd':lit?mint[1]:hemp,1.76);
 c.beginPath();c.ellipse(x,y,r,r*.61,-.31,3.5,4.95);wash(c,null,silk,1.13);
 if(lined){
  // A small scrap from the hem, on the loop rather than over the face.
  c.translate(x-r*.53,y+r*.58);
  c.beginPath();c.moveTo(-1,-2);c.quadraticCurveTo(-3,1,-7,1);c.lineTo(-5,5);
  c.quadraticCurveTo(-2,5,0,2);c.quadraticCurveTo(2,5,5,5);
  c.lineTo(6,1);c.quadraticCurveTo(3,2,1,-2);c.closePath();
  wash(c,'#9e66ab','#583652',.94);
  oval(c,0,0,2.14,2.1,'#ffdf99','#5d3651',.89);
 }else oval(c,x-r*.5,y+r*.65,1.88,1.42,lit?mint[2]:hemp,cord,.76,.48);
 c.restore();
}
export function catchPull(c,x,y,age,quiet,latched=true){
 if(age<0||age>=.41)return;
 const u=age/.41,colors=latched?mint:steel,r=quiet?12:8+out(u)*6;
 c.save();c.globalAlpha*=unit((1-u)*2);
 for(const side of [-1,1]){
  const dx=latched?-side:side;
  flick(c,x+side*r,y-2,dx*5,-6,1.71,colors[1],colors[0],.8);
 }
 if(latched)glint(c,x+7,y-7,quiet?3:4.8-2*u,honey,.22);
 c.restore();
}
// Airborne casts end at the ring, not at the centre of its floor tile.
// Keep the short near-bank loop behind Butter's hair when facing north.
export function throwLine(c,hero,sx,sy,tx,ty,extension,slack,hit){
 const hx=(hero.x+.5)*32,feet=(hero.y+.88)*32;
 const x=sx+(tx-sx)*extension,y=sy+(ty-sy)*extension;
 const behind=ty<feet-15&&Math.abs(tx-hx)<22;
 const vx=x-sx,vy=y-sy;
 const closest=unit(((hx-sx)*vx+(feet-26-sy)*vy)/Math.max(1,vx*vx+vy*vy));
 const side=Math.sign(sx-hx)||1;
 c.save();
 if(behind||Math.hypot(hx-sx-closest*vx,feet-26-sy-closest*vy)<19){
  c.beginPath();c.rect(hx-800,feet-600,1600,1200);
  c.moveTo(hx+15.8,feet-26);c.ellipse(hx,feet-26,15.8,14,0,0,tau);c.clip('evenodd');
 }
 braid(c,sx,sy,x,y,slack,behind?side*18*extension:0);
 if(extension>.12)hitch(c,x,y,hit?5.2:4.45,hit);
 c.restore();
}
// Tie a resonant chime to the fixture itself instead of sprinkling points
// across the player. The second echo is decorative.
export function chime(c,x,y,age,quiet){
 if(age<0||age>=1.05)return;
 c.save();
 for(const delay of quiet?[0]:[0,.19]){
  const u=(age-delay)/.78;
  if(u<0||u>1)continue;
  const r=quiet?20:12+18*out(u);
  c.save();c.globalAlpha*=unit((1-u)*1.55);
  for(const a of [0,Math.PI]){
   c.beginPath();c.arc(x,y,r,a-.58,a+.58);wash(c,null,honey[0],2.6);wash(c,null,honey[2],1.33);
  }
  c.restore();
 }
 c.restore();
}
