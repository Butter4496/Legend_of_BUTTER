import {unit,out,glint,flick,wash,oval,honey,mint,steel} from './worldtree-effect-ink.js?v=ink368';
const cord='#78414b',hemp='#f6b574',silk='#fff1b2';
const tau=Math.PI*2;
// A loose loop leaves the hand in an arc. The hemp trails below it. At
// contact the tip is pinned, while the load takes the bend back to the palm.
// Times are relative to contact, in seconds. These are drawing offsets only.
export function castProfile(dx,dy,pay,after,side,quiet=false){
 const d=Math.hypot(dx,dy),u=unit(pay);
 if(quiet||d<1||after>=.24)return {x:0,y:0,sag:0,sway:0,bias:0,turn:0};
 const release=4*u*(1-u),t=unit(after/.24);
 const pull=(1-t)**2,kick=Math.sin(t*tau)*pull;
 const force=Math.min(1,d/74),vertical=Math.abs(dy)/d;
 // More crosswise motion on a north/south cast; perspective compresses
 // the height of a loop thrown straight at the viewer.
 const arch=force*release;
 const trail=force*u*u*(after<0?1:pull);
 const wave=trail*8+arch*4-force*kick*11;
 return {
  x:side*vertical*arch*6.4,y:-arch*(9.2-vertical*4.1),
  sag:wave*(1-vertical*.78),sway:-side*vertical*wave,
  bias:(.22*arch+.14*trail-.32*force*kick)*unit(d*u/24),
  turn:release*(dx<0?-.42:.42)*(1-2*u)+side*vertical*release*.68
 };
}
export function braid(c,x,y,tx,ty,sag=0,sway=0,bias=0){
 const dx=tx-x,dy=ty-y,d=Math.hypot(dx,dy);
 if(d<.4)return;
 const cx=sway+bias*dx,cy=sag+bias*dy;
 c.save();c.beginPath();c.moveTo(x,y);
 c.quadraticCurveTo(x+dx/2+cx,y+dy/2+cy,tx,ty);
 wash(c,null,cord,3.1);wash(c,null,hemp,1.8);
 // Measure back from the loop, in fixed lengths of rope. Adding another
 // twist near the hand no longer respaces all the other twists in one frame.
 if(d>7){
  c.beginPath();
  const speed=t=>Math.max(.01,Math.hypot(dx+2*cx*(1-2*t),dy+2*cy*(1-2*t)));
  let t=1;
  for(let i=0;i<32;i++){
   const span=6.8/speed(t);
   t-=6.8/speed(Math.max(0,t-span*.5));
   if(t<=0)break;
   const b=2*t*(1-t),u=x+dx*t+b*cx,v=y+dy*t+b*cy;
   const ax=dx+2*cx*(1-2*t),ay=dy+2*cy*(1-2*t);
   const k=.8*unit(t*d/3)/speed(t);
   c.moveTo(u-(ax-ay)*k,v-(ax+ay)*k);
   c.lineTo(u+(ax-ay)*k,v+(ax+ay)*k);
  }
  wash(c,null,'#a65b55',.74);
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
export function throwLine(c,hero,sx,sy,tx,ty,extension,slack,hit,after=.24,quiet=false){
 const hx=(hero.x+.5)*32,feet=(hero.y+.88)*32;
 const side=Math.sign(sx-hx)||1;
 const arc=castProfile(tx-sx,ty-sy,extension,after,side,quiet);
 const x=sx+(tx-sx)*extension+arc.x,y=sy+(ty-sy)*extension+arc.y;
 const behind=ty<feet-15&&Math.abs(tx-hx)<22;
 const vx=x-sx,vy=y-sy;
 const closest=unit(((hx-sx)*vx+(feet-26-sy)*vy)/Math.max(1,vx*vx+vy*vy));
 c.save();
 if(behind||Math.hypot(hx-sx-closest*vx,feet-26-sy-closest*vy)<19){
  // The first throw cel raises the fist level with the chin. Keep the
  // crown of the mask fixed, but clear the forward hand until it drops.
  // A line heading north or trailing behind still passes under the hair.
  const forward=!behind&&(ty>feet||(sx-hx)*(tx-sx)>0);
  const hand=forward&&Math.abs(sx-hx)<18&&sy>=feet-20&&sy<feet;
  const ry=hand?9.5:14,cy=feet-40+ry;
  c.beginPath();c.rect(hx-800,feet-600,1600,1200);
  c.moveTo(hx+15.8,cy);c.ellipse(hx,cy,15.8,ry,0,0,tau);c.clip('evenodd');
 }
 const clear=behind?side*extension*Math.min(17,Math.abs(vy)*.21):0;
 const scale=unit(Math.hypot(vx,vy)/28);
 braid(c,sx,sy,x,y,scale*(slack+arc.sag),clear+scale*arc.sway,arc.bias);
 if(extension>.12){
  if(arc.turn){c.translate(x,y);c.rotate(arc.turn);hitch(c,0,0,4.45,hit);}
  else hitch(c,x,y,hit?5.2:4.45,hit);
 }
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
