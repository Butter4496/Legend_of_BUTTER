import {roadVergeAt} from './worldtree-passages.js?v=lane336';
import {butterBounds} from './worldtree-actor-density.js?v=focus187';

const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
// Four original pixels per 60 Hz frame, with sixteen pixels per map tile.
// Ordinary walking follows immediately; a discontinuous target has a speed cap.
export const CAMERA_SPEED=15;
export function cameraBounds(map){
 let left=25,right=0,top=17,bottom=0;
 for(let y=0;y<map.tiles.length;y++)for(let x=0;x<map.tiles[y].length;x++)if(map.tiles[y][x]==='.'){
  left=Math.min(left,x);right=Math.max(right,x+1);top=Math.min(top,y);bottom=Math.max(bottom,y+1);
 }
 return right?{left:Math.max(0,left-1.5),right:Math.min(25,right+1.5),top:Math.max(0,top-1.5),bottom:Math.min(17,bottom+1.5)}:{left:0,right:25,top:0,bottom:17};
}
export function explorationScale(w,h){
 // Retain the existing ordinary actor size. Encounters and inventory do not
 // participate in scale selection; only a changed viewport establishes a fit.
 return Math.max(w/25,h/17,Math.min(w/7.7,h/7.9,Math.max(w/15,h/10.3)));
}
export function unobstructedFrame(w,h,{hud,start,pad,thumb,boss,inspect}={}){
 const touch=!!pad&&pad.width>0;
 const measured={viewport:{width:w,height:h},controls:{hud,start,pad,thumb,...(boss?{boss}:{}),...(inspect?{inspect}:{})}};
 if(touch&&w>h*1.25)return {...measured,left:pad.right+12,right:Math.min(start?.left??w,thumb?.left??w)-12,top:24,bottom:h-14,header:hud};
 return {...measured,left:12,right:w-12,top:Math.max(hud?.bottom??0,start?.bottom??0)+12,bottom:touch?pad.top-12:h-30};
}
function axis(target,min,max,span){
 return max-min<=span?(min+max-span)/2:clamp(target-span/2,min,max-span);
}
// Rooms use independent local coordinates. Give both ends of a road enough
// camera margin to keep its cross-axis at the centre of the usable screen.
// Compute this once per room so walking along a straight approach never pans
// sideways, including when the player crosses from a walkable shoulder.
function roadMargins(map,bounds,vw,vh){
 for(const door of map.exits??[]){
  if(!door.road)continue;
  const horizontal=door.face==='left'||door.face==='right';
  for(const d of [-1,0,1]){
   const x=door.x+(horizontal?0:d),y=door.y+(horizontal?d:0);
   if(d&&roadVergeAt(map,{x,y})!==door)continue;
   if(horizontal){
    bounds.top=Math.min(bounds.top,y+.12-vh/2);
    bounds.bottom=Math.max(bounds.bottom,y+.12+vh/2);
   }else{
    bounds.left=Math.min(bounds.left,x+.5-vw/2);
    bounds.right=Math.max(bounds.right,x+.5+vw/2);
   }
  }
 }
}
export function createRoomCamera(){
 let key='',bounds,scale,prior=null;
 return {read(map,p,w,h,space,dt){
  const width=Math.max(1,space.right-space.left),height=Math.max(1,space.bottom-space.top);
  const next=map.id+','+w+','+h+','+width+','+height;
  if(key!==next){
   key=next;bounds=cameraBounds(map);scale=explorationScale(w,h);prior=null;
   // A boss arena is established as one fixed shot on entry. Its changing
   // phase, cast target and living/dead state can never zoom the room again.
   const fit=Math.min(scale,(space.right-space.left)/(bounds.right-bounds.left),(space.bottom-space.top)/(bounds.bottom-bounds.top));
   const small=bounds.right-bounds.left<=15&&bounds.bottom-bounds.top<=10.5&&fit>=scale*.75;
   if(small||map.relicDungeon?.part==='boss'||map.id==='heartwell')scale=fit;
   roadMargins(map,bounds,width/scale,height/scale);
  }
  const vw=width/scale,vh=height/scale;
  let x=axis(p.x+.5,bounds.left,bounds.right,vw),y=axis(p.y+.12,bounds.top,bounds.bottom,vh);
  // A narrow portrait shot can crop the landing even on the launch tile.
  // Slide the fixed-scale window along this gap, never ahead of ordinary
  // walking. The offset fades over the two tiles behind each bank.
  const room=map.relicDungeon;
  if(room?.passage&&vw<12){
   // Both the first landing and the threshold should fit a portrait view.
   const reach=clamp(1-Math.max(0,Math.abs(p.x-12)-.5)/2,0,1)*clamp((p.y-8)/2,0,1);
   x+=(clamp(x,17.35-vw,11.2)-x)*reach;
  }
  const lane=room?.lanes?.[0]??(room?.passage?.tool==='bow'?room.passage:null)??(room?.device?.tool==='bow'?room.device:null);
  if(lane&&vw>=5.4&&vw<10&&lane.from.y===lane.target.y){
   const a=Math.min(lane.from.x,lane.target.x),b=Math.max(lane.from.x,lane.target.x);
   const weight=clamp(1-Math.max(Math.abs(p.y-lane.from.y),a-p.x,p.x-b,0)/2,0,1);
   x+=(clamp(x,b+1.2-vw,a-.2)-x)*weight;
  }
  // Reserve the same complete body at a mobile map edge, without pulling
  // back or changing the room's scale when an action button appears.
  if(space.controls.pad?.width){
   const b=butterBounds(p),ceiling=Math.max(space.top,(space.header?.bottom??space.top-8)+8);
   const loX=b.right-width/scale,hiX=b.left,loY=b.bottom-height/scale,hiY=b.top+(space.top-ceiling)/scale;
   if(loX<=hiX)x=clamp(x,loX,hiX);
   if(loY<=hiY)y=clamp(y,loY,hiY);
  }
  if(prior){const step=CAMERA_SPEED*Math.max(0,Math.min(.1,dt));x=prior.x+clamp(x-prior.x,-step,step);y=prior.y+clamp(y-prior.y,-step,step);}
  prior={x,y};return {tile:scale,left:x-space.left/scale,top:y-space.top/scale};
 },reset(){key='';prior=null;}};
}
