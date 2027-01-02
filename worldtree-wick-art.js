// Work in native screen pixels on two small reusable surfaces. Nothing
// reads pixels back from the game or stores another full set of animation
// frames. A missing/slow allocation falls back to the original drawing.
import {incident,fixtures,flameStrength} from './worldtree-wicks.js?v=promise407';
import {isDark,lanternLit} from './worldtree-lantern.js?v=weave339';

const T=32,span=160,up=96;
function halo(c,x,y,r,power){
 const g=c.createRadialGradient(x,y,0,x,y,r);
 g.addColorStop(0,'#ffda8d88');g.addColorStop(.46,'#ffb64d49');g.addColorStop(1,'#ff995000');
 c.save();c.globalAlpha*=power;c.fillStyle=g;c.fillRect(x-r,y-r,r*2,r*2);c.restore();
}
export function firelight(c,s,map,quiet){
 for(const f of fixtures(map)){
  if(!f.fixture)continue;
  const intensity=flameStrength(s,f,quiet);if(!intensity)continue;
  const x=f.x*T,y=(f.y-f.lift)*T;
  halo(c,x,y,Math.min(49,f.r*17),intensity*.75);
  c.save();c.translate(x,f.y*T);c.scale(1,.44);
  halo(c,0,0,Math.min(39,f.r*17),intensity*.53);c.restore();
 }
}
// Match the pale seam already painted on the staff head. Called inside its
// actual mirrored, rotated grip transform so an attack never sheds the ember.
export function litSeam(c,grip){
 const x=-13.55,y=7.2-grip;
 halo(c,x,y,9.6,.76);
 c.save();c.translate(x,y);
 c.lineCap='round';c.lineJoin='round';c.beginPath();
 c.moveTo(-1,-4.85);c.quadraticCurveTo(1.15,-2.85,.12,-.7);
 c.quadraticCurveTo(-.78,.53,.23,2.04);c.lineTo(1.08,4.59);
 c.strokeStyle='#ffa65a';c.lineWidth=2.45;c.stroke();
 c.strokeStyle='#fff3ba';c.lineWidth=1.35;c.stroke();c.restore();
 return [x,y];
}
const direct=paint=>paint;
// Project a two-dimensional silhouette onto a foreshortened ground plane.
// A horizontal light must still cast a full-width shadow, not a hairline.
export function shadowAxes(dx,dy){
 const n=Math.max(.04,Math.hypot(dx,dy));
 return [dy*.68/n,-dx*.34/n,dx*.61,dy*.32];
}
function page(old,side){
 let ctx=old;
 if(!ctx||ctx.isContextLost?.())ctx=document.createElement('canvas').getContext('2d');
 if(!ctx||ctx.isContextLost?.())return;
 if(ctx.canvas.width!==side||ctx.canvas.height!==side){ctx.canvas.width=side;ctx.canvas.height=side;}
 else ctx.clearRect(0,0,side,side);
 return ctx;
}
// Project the actual outline onto the ground opposite the flame. Fade at
// the hair, compress vertically, and let the original sole shade anchor it.
function cast(c,mask,body,foot,size,light,map,p){
 const {dx,dy,power}=light;
 const weight=Math.min(1,Math.hypot(dx,dy))*power;
 if(weight<.04)return;
 mask.save();mask.drawImage(body,0,0);
 const shade=mask.createLinearGradient(0,foot.y-size*53,0,foot.y);
 shade.addColorStop(0,'#54304428');shade.addColorStop(.65,'#4e2938a0');shade.addColorStop(1,'#402539c9');
 mask.globalCompositeOperation='source-in';mask.fillStyle=shade;mask.fillRect(0,0,body.width,body.height);
 mask.restore();
 c.save();c.translate(foot.x,foot.y+size*.83);
 // The cave ledge, not the darkness below it, receives the projection.
 const x=p.x+.5,y=p.y+.88,cell=T*size;
 c.beginPath();
 for(let j=Math.floor(y)-1;j<=Math.floor(y)+1;j++){
  for(let i=Math.floor(x)-2;i<=Math.floor(x)+2;i++){
   if(map.tiles[j]?.[i]==='.')c.rect((i-x)*cell,(j-y)*cell,cell,cell);
  }
 }
 c.clip();c.imageSmoothingEnabled=true;
 c.transform(...shadowAxes(dx,dy),0,0);
 c.globalAlpha*=.49*weight;
 c.drawImage(mask.canvas,-foot.x,-foot.y);c.restore();
 mask.clearRect(0,0,body.width,body.height);
}
// A finite difference of the cel's alpha along the light vector gives the
// facing edge. Interior colours stay continuous across hair, ears and hem.
function shadeBody(layer,mask,foot,size,light){
 const {dx,dy,power}=light,x=foot.x,y=foot.y-23*size,side=layer.canvas.width;
 const d=Math.max(.01,Math.hypot(dx,dy)),r=23*size/d;
 if(d<.02)return;
 const grad=layer.createLinearGradient(x-dx*r,y-dy*r,x+dx*r,y+dy*r);
 grad.addColorStop(0,'#412d6284');grad.addColorStop(.42,'#60386028');grad.addColorStop(.6,'#ffac5424');grad.addColorStop(1,'#ffdb86bb');
 layer.save();layer.globalAlpha=power*d*.61;layer.globalCompositeOperation='source-atop';
 layer.fillStyle=grad;layer.fillRect(0,0,side,side);
 layer.restore();
 mask.save();mask.drawImage(layer.canvas,0,0);
 mask.globalCompositeOperation='destination-out';
 mask.drawImage(layer.canvas,-dx*size*1.44,-dy*size*1.44);
 mask.globalCompositeOperation='source-in';
 mask.fillStyle='#ffeb9f';mask.fillRect(0,0,side,side);mask.restore();
 layer.save();layer.globalAlpha=power*.66;layer.globalCompositeOperation='source-atop';
 layer.drawImage(mask.canvas,0,0);layer.restore();
}
export function wickPainter(){
 let layer,mask;
 return (c,s,map,p,quiet,paint,hero=false)=>{
  const lit=hero&&s.equipped==='staff'&&isDark(map.id)&&lanternLit(s);
  const light=incident(s,map,p,quiet);
  if(!light&&!lit)return paint(c,direct);
  const original=()=>paint(c,direct,lit?litSeam:null);
  if(!c.getTransform)return original();
  const {a:size,e:ox,f:oy}=c.getTransform(),side=Math.ceil(size*span);
  if(!(size>0&&side<=1024))return original();
  try{
   layer=page(layer,side);mask=page(mask,side);
  }catch{return original();}
  if(!layer||!mask)return original();
  // Integer origin, fractional foot preserves the camera's exact pixel grid.
  const x=(p.x+.5)*T*size+ox,y=(p.y+.88)*T*size+oy;
  const left=Math.floor(x-size*span*.5),top=Math.floor(y-size*up);
  const foot={x:x-left,y:y-top};
  let hand;
  function wick(context,grip){
   const [u,v]=litSeam(context,grip),m=context.getTransform();
   const a=(m.a*u+m.c*v+m.e-foot.x)/size,b=(m.b*u+m.d*v+m.f-foot.y)/size+22;
   const d=Math.hypot(a,b,8);
   hand={dx:a/d,dy:b/d,power:.25};
  }
  function present(part,late){
   if(late){
    layer.clearRect(0,0,side,side);mask.clearRect(0,0,side,side);
   }
   layer.save();layer.setTransform(size,0,0,size,ox-left,oy-top);layer.imageSmoothingEnabled=c.imageSmoothingEnabled;
   const result=part(layer,fn=>()=>present(fn,true),lit?wick:null);
   layer.restore();
   c.save();c.setTransform(1,0,0,1,left,top);
   if(light&&!late)cast(c,mask,layer.canvas,foot,size,light,map,p);
   if(light)shadeBody(layer,mask,foot,size,light);
   if(hand){
    if(light)mask.clearRect(0,0,side,side);
    shadeBody(layer,mask,foot,size,hand);
   }
   c.drawImage(layer.canvas,0,0);c.restore();
   return result;
  }
  // A downward weapon can be drawn later, above a foe. Reuse the same
  // sprite coordinates and layer at that depth, without a second shadow.
  return present(paint,false);
 };
}
