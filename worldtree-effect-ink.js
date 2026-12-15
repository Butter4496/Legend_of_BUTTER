// Small strokes in the same 32-unit space as the actors. Keep the centre of
// a contact readable on both pale stone and dark wood, without a glow filter.
export const unit=t=>Math.min(1,Math.max(0,t));
export const out=t=>1-(1-unit(t))**3;
export const honey=['#894a43','#ffbc60','#fff5ca'];
export const ember=['#843f4a','#f9815b','#ffe6a0'];
export const mint=['#426469','#7fcec4','#edffda'];
export const plum=['#674363','#d996c9','#ffe1dc'];
export const steel=['#53516a','#a1bfd0','#f3f3de'];
export const rose=['#813c52','#f37171','#ffe4b8'];

export function wash(c,fill,ink,width=.95){
 if(fill){c.fillStyle=fill;c.fill();}
 if(ink){c.lineJoin='round';c.lineCap='round';c.lineWidth=width;c.strokeStyle=ink;c.stroke();}
}
export function oval(c,x,y,rx,ry,fill,ink,width,angle=0){
 c.beginPath();c.ellipse(x,y,rx,ry,angle,0,Math.PI*2);wash(c,fill,ink,width);
}
// A tiny lozenge with a broad end at the impact and a tapered tail.
export function flick(c,x,y,dx,dy,r,fill,ink,width){
 const q=r/(Math.hypot(dx,dy)||1),a=dy*q,b=-dx*q;
 c.beginPath();c.moveTo(x-a,y-b);c.lineTo(x-a+dx*.24,y-b+dy*.24);
 c.lineTo(x+dx,y+dy);c.lineTo(x+a+dx*.24,y+b+dy*.24);
 c.lineTo(x+a,y+b);c.lineTo(x-dx*.08,y-dy*.08);c.closePath();
 wash(c,fill,ink,width);
}
export function glint(c,x,y,r,palette=honey,tilt=0){
 c.save();c.translate(x,y);c.rotate(tilt);
 c.beginPath();c.moveTo(0,-r);
 c.quadraticCurveTo(.13*r,-r*.14,.76*r,0);c.quadraticCurveTo(.13*r,r*.14,0,r);
 c.quadraticCurveTo(-.13*r,r*.14,-.76*r,0);c.quadraticCurveTo(-.13*r,-r*.14,0,-r);
 wash(c,palette[2],palette[0],.77);
 c.restore();
}
// Hits are anchored to the recorded target, never to Butter's later facing.
// Pressure travels forward. The centre collapses first, leaving open sides.
export function strike(c,x,y,dx,dy,u,quiet,palette=honey,heavy=false){
 const rise=quiet?.35:out(u/.72),fade=unit((1-u)*2.1);
 const [edge,mid,light]=palette;
 c.save();c.globalAlpha*=fade;
 const span=heavy?1.32:1;
 if(u<.74){
  const r=span*(quiet?6:7.5+2*Math.sin(Math.min(1,u*5)*Math.PI)-6*unit((u-.22)/.52));
  // Concave four-point core with a longer tip in the impulse direction.
  c.beginPath();
  for(let i=0;i<8;i++){
   const a=i*Math.PI/4+.14,s=i%2?.28:1;
   const vx=(dx*Math.cos(a)-dy*Math.sin(a))*s,vy=(dy*Math.cos(a)+dx*Math.sin(a))*s;
   c[i?'lineTo':'moveTo'](x+vx*r,y+vy*r);
  }
  c.closePath();wash(c,mid,edge,1);
  c.beginPath();
  for(let i=0;i<8;i++){
   const a=i*Math.PI/4+.14,s=(i%2?.29:.72)*r;
   c[i?'lineTo':'moveTo'](x+(dx*Math.cos(a)-dy*Math.sin(a))*s,y+(dy*Math.cos(a)+dx*Math.sin(a))*s);
  }
  c.closePath();wash(c,'#fff1cb');
 }
 const reach=(4+rise*6)*span,len=(1-u*.72)*span;
 for(const sign of [-1,1]){
  const ax=dx*.58-dy*sign*.86,ay=dy*.58+dx*sign*.86;
  flick(c,x+ax*reach,y+ay*reach,ax*7*len,ay*7*len,1.7*len,light,edge,.83);
  if(heavy)flick(c,x+ax*reach*.64+dx*4,y+ay*reach*.64+dy*4,dx*9*len,dy*9*len,2*len,mid,edge,.86);
 }
 c.restore();
}
// A blocked blow turns back on itself instead of showing the gold hit.
export function parry(c,x,y,dx,dy,u,quiet,chip=false){
 const ease=quiet?.25:out(u),r=chip?9:7;
 c.save();c.globalAlpha*=unit((1-u)*2);c.translate(x,y);c.rotate(Math.atan2(dy,dx));
 c.beginPath();c.moveTo(3,-r);c.quadraticCurveTo(-7,0,3,r);
 c.quadraticCurveTo(-13,0,3,-r);wash(c,chip?mint[2]:steel[2],chip?mint[0]:steel[0]);
 for(const side of [-1,1]){
  const a=4+ease*5;
  flick(c,-a,side*a*.55,-4,4*side,1.2,chip?mint[1]:steel[1],steel[0],.7);
 }
 c.restore();
}
// One low pair of pointed waves: the ground settles without hiding a drop.
export function settle(c,x,y,u,quiet,r=15,colors=honey){
 const v=quiet?.48:out(u);
 c.save();c.globalAlpha*=unit((1-u)*1.7);
 for(const side of [-1,1]){
  const spread=side*r*(.45+.55*v);
  const cx=x+spread*.8;
  c.beginPath();c.ellipse(cx,y,Math.abs(spread)*.66,2.4+v,side*-.18,
   side>0?-.89:Math.PI/2,side>0?Math.PI/2:Math.PI+.89);
  wash(c,colors[2],colors[0],.77);
 }
 c.restore();
}
