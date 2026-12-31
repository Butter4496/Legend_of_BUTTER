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
// Six uneven tips for contact. Keep the four-point glint for openings.
// The small shoulder either side of each point makes a hollow little
// scallop. Opposite points agree, so the heart stays on the struck cell.
const burst=[[1,0],[.62,.08],[.42,.17],[.39,.36],[.48,.92],[.14,.56],
 [-.04,.45],[-.29,.5],[-.78,.79],[-.43,.31],[-.41,.17],[-.57,.09]];
function impactCore(c,x,y,dx,dy,r,fill,edge){
 c.beginPath();
 for(const sign of [1,-1])for(let i=0;i<burst.length;i++){
  const [a,b]=burst[i];
  c[sign===1&&!i?'moveTo':'lineTo'](x+sign*(dx*a-dy*b)*r,y+sign*(dy*a+dx*b)*r);
 }
 c.closePath();wash(c,fill,edge,.89);
}
// A curved fleck of ink, wider where the point of contact pushed into
// the target. Both ends taper. dx,dy are from the impact, never the
// current facing (the actor can already be turning for the next input).
function pressure(c,x,y,dx,dy,side,reach,k,fill,edge,outer){
 const start=outer?4.5:1.2;
 c.beginPath();
 for(let i=0;i<12;i++){
  const t=(i<=6?i:12-i)/6,bulge=t*(1-t);
  const a=(start+6.5*t+bulge*(outer?10:6))*k+reach*.48;
  const b=side*(reach+(t*(outer?3:7)+(i<=6?6:-5)*bulge)*k);
  c[i?'lineTo':'moveTo'](x+dx*a-dy*b,y+dy*a+dx*b);
 }
 c.closePath();wash(c,fill,edge,.78);
}
export function strike(c,x,y,dx,dy,u,quiet,palette=honey,heavy=false){
 const rise=quiet?.35:out(u/.79),fade=unit((1-u)*2.4);
 const [edge,mid,light]=palette;
 c.save();c.globalAlpha*=fade;
 const span=heavy?1.32:1;
 if(u<.74){
  const r=span*(quiet?6:8.4+1.55*Math.sin(unit(u/.23)*Math.PI)-6.4*unit((u-.23)/.51));
  impactCore(c,x,y,dx,dy,r,mid,edge);
  impactCore(c,x,y,dx,dy,r*.68,'#fff1cb');
 }
 const reach=(3+rise*5.5)*span,len=(quiet?.84:1-u*.68)*span;
 for(const side of [-1,1]){
  pressure(c,x,y,dx,dy,side,reach,len,light,edge,false);
  if(heavy)pressure(c,x,y,dx,dy,side,reach*.42,len,mid,edge,true);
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
