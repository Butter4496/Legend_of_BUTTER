import {roadVergeAt} from './worldtree-passages.js?v=lane336';
import {butterBounds} from './worldtree-actor-density.js?v=focus187';

const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
// Four original pixels per 60 Hz frame, with sixteen pixels per map tile.
// Ordinary walking follows immediately; a discontinuous target has a speed cap.
export const CAMERA_SPEED=15;
export const isArena=map=>map.relicDungeon?.part==='boss'||map.id==='heartwell';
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
// The whole arena has to stay in view, including the northernmost head.
// Reclaim the empty strips either side of the fight once, at room entry.
// Never chase a particular attack or move a control under a held thumb.
export function arenaSpace(space){
 const {controls:{pad,thumb,hud,start},viewport:{width:w,height:h}}=space;
 if(!pad?.width||!thumb||w<=h*1.25||w<480)return space;
 const left=Math.max(pad.right,hud?.right??0)+4;
 const right=Math.min(thumb.left,start?.left??w)-4;
 if(right<=left)return space;
 return {...space,left,right,top:Math.max(14,start?.top??0),bottom:h-8};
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
// Give moving light a little space at the rim of narrow displays. Never
// reveal an unlit destination or pan for aiming, a hint, or an incoming ray.
export function reflectedLight(s){
 if(s.scene!=='palaceGarden'&&s.scene!=='sunPorch'&&s.scene!=='secretCrown')return null;
 const lights=[];
 for(const ray of [s.ray,s.leafRay,s.secretRay,s.secretLeafRay])if(ray?.turned)lights.push(ray);
 for(const e of s.events){
  if((e.type==='leafGlow'||e.type==='litWindow')&&e.t<=s.clock&&s.clock-e.t<.75)lights.push(e.at);
 }
 return lights;
}
export function frameLight(lights,x,y,vw,vh){
 let dx=0,dy=0;
 for(const q of lights){
  // The crest of the stained glass sits above its tile. Account for it
  // even when a small part of the ray overlaps a second lit pane.
  const horizontal=q.x+.5-x,vertical=q.y+.5-y;
  const a=horizontal-clamp(horizontal,1.05,vw-1.05);
  const b=vertical-clamp(vertical,1.56,vh-.86);
  if(Math.abs(a)>Math.abs(dx))dx=a;
  if(Math.abs(b)>Math.abs(dy))dy=b;
 }
 return {dx,dy};
}
export function createRoomCamera(){
 let key='',bounds,scale,prior=null,driftX=0,driftY=0;
 return {read(map,p,w,h,space,dt,lights=null){
  const width=Math.max(1,space.right-space.left),height=Math.max(1,space.bottom-space.top);
  const next=map.id+','+w+','+h+','+width+','+height;
  if(key!==next){
   key=next;bounds=cameraBounds(map);scale=explorationScale(w,h);prior=null;driftX=driftY=0;
   // On touch screens spend the decorative wall margin on the fight.
   // Leave room outside the playable floor for the entire standing body,
   // including the tallest head at the north edge.
   if(isArena(map)&&space.controls.pad?.width){
    bounds.left+=.74;bounds.right-=.74;bounds.top+=.20;bounds.bottom-=1;
   }
   // A boss arena is established as one fixed shot on entry. Its changing
   // phase, cast target and living/dead state can never zoom the room again.
   const fit=Math.min(scale,(space.right-space.left)/(bounds.right-bounds.left),(space.bottom-space.top)/(bounds.bottom-bounds.top));
   const small=bounds.right-bounds.left<=15&&bounds.bottom-bounds.top<=10.5&&fit>=scale*.75;
   if(small||isArena(map))scale=fit;
   // In the shortest practice rooms both ends of a four-step device need
   // to fit between thumbs. Establish the scale once, before any input.
   const lesson=map.relicDungeon?.device;
   if(map.relicDungeon?.part==='practice'&&space.controls.pad?.width&&w>h*1.25&&
      lesson&&lesson.from.y===lesson.target.y&&Math.abs(lesson.target.x-lesson.from.x)===4)
    scale=Math.min(scale,Math.max(scale*.68,width/5.55));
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
  // Frame the physical span at rest, independent of the held tool or seal.
  // In particular the crown receiver used to sit behind the sling button.
  const lesson=room?.part==='practice'?room.device:null;
  const lane=room?.lanes?.[0]??(room?.passage?.tool==='bow'?room.passage:null)??lesson??(room?.device?.tool==='bow'?room.device:null);
  if(lane&&vw>=5.4&&vw<10&&lane.from.y===lane.target.y){
   const a=Math.min(lane.from.x,lane.target.x),b=Math.max(lane.from.x,lane.target.x);
   const weight=clamp(1-Math.max(Math.abs(p.y-lane.from.y),a-p.x,p.x-b,0)/2,0,1);
   x+=(clamp(x,b+1.2-vw,a-.2)-x)*weight;
  }
  const optical=!!(lights?.length||driftX||driftY);
  if(optical){
   const {dx,dy}=frameLight(lights??[],x,y,vw,vh);
   // The glass moves at 4.9 tiles/s. Ease back more slowly after contact,
   // including the gap between two leaves going out in the same window.
   const follow=(v,target)=>{
    const limit=prior?clamp(dt,0,.1)*(Math.abs(target)>Math.abs(v)?5.8:2.6):Infinity;
    return v+clamp(target-v,-limit,limit);
   };
   const b=butterBounds(p);
   // In portrait the side gutters have no buttons. The head and feet stay
   // fully on screen even while the far gem comes into view.
   const inset=w<h?Math.max(0,Math.min(space.left,w-space.right)-1)/scale:0;
   driftX=clamp(follow(driftX,dx),Math.min(0,b.right-vw-x-inset),Math.max(0,b.left-x+inset));
   driftY=clamp(follow(driftY,dy),Math.min(0,b.bottom-vh-y),Math.max(0,b.top-y));
   x+=driftX;y+=driftY;
  }
  // Reserve the same complete body at a mobile map edge, without pulling
  // back or changing the room's scale when an action button appears.
  if(space.controls.pad?.width){
   const outside=isArena(map)&&space.header?.right<=space.left;
   const b=butterBounds(p),ceiling=outside?space.top:Math.max(space.top,(space.header?.bottom??space.top-8)+8);
   const loX=b.right-width/scale,hiX=b.left,loY=b.bottom-height/scale,hiY=b.top+(space.top-ceiling)/scale;
   if(loX<=hiX&&(!optical||w>=h))x=clamp(x,loX,hiX);
   if(loY<=hiY)y=clamp(y,loY,hiY);
  }
  if(prior){const step=CAMERA_SPEED*Math.max(0,Math.min(.1,dt));x=prior.x+clamp(x-prior.x,-step,step);y=prior.y+clamp(y-prior.y,-step,step);}
  prior={x,y};return {tile:scale,left:x-space.left/scale,top:y-space.top/scale};
 },reset(){key='';prior=null;}};
}
