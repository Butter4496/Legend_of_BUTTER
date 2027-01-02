import {roadVergeAt} from './worldtree-passages.js?v=lane336';
import {butterBounds} from './worldtree-actor-density.js?v=focus187';
import {WINDOWS} from './worldtree-crown.js?v=dungeons293';
import {CROWN_TRIAL} from './worldtree-secret-fields.js?v=secrets313';
import {spans} from './worldtree-relic-trials.js?v=flow331';

const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
// The garden and the alcove can send light further than a normal dash.
// Reserve room to follow a real reflection without telegraphing a solution.
const glassReach={
 palaceGarden:Math.abs(WINDOWS.palaceGarden.socket.x-WINDOWS.palaceGarden.inlay.x),
 secretCrown:Math.max(...CROWN_TRIAL.sockets.map(p=>Math.abs(p.x-CROWN_TRIAL.inlay.x)))
};
// Fixed meeting points of the two orchard patrols and of the ore and
// charging lookout. Give them room beside the sling on a small phone.
// Do not track live targets or pan when the player turns or swaps.
const sideContacts={southwall:{x:7,y:8},works:{x:10,y:7}};
function roomSpan(room){
 if(room?.trial==='rope')return spans[0];
 if(room?.passage?.frame)return room.passage.frame;
 return room?.lanes?.[0]??room?.passage??(room?.trial?null:room?.device);
}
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
 if(!pad?.width||!thumb)return space;
 if(w<480&&h<=420&&w<=h*1.5){
  // Near-square touch windows can have virtually no space between the
  // default top and bottom rows. Use the measured compact controls.
  const top=Math.max(hud?.bottom??0,start?.bottom??0)+8;
  const bottom=Math.min(pad.top,thumb.top??h)-4;
  if(bottom>top&&(w<=h*1.25||bottom-top>space.right-space.left))
   return {...space,left:12,right:w-12,top,bottom};
 }
 if(w<=h*1.25||w<480)return space;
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
// A reflection can settle behind a thumb or push the receipt out of
// its gap during the return pan. Hold only the pane that actually lit,
// while standing on the inlay and reading that same result.
export function createLightFrame(){
 let held=null;
 return (s,p)=>{
  const lights=reflectedLight(s);
  const inlay=s.scene==='secretCrown'?CROWN_TRIAL.inlay:WINDOWS[s.scene]?.inlay;
  if(!inlay||p.x!==inlay.x||p.y!==inlay.y||s.clock>=s.messageUntil||lights.some(r=>r.turned)){
   held=null;return lights;
  }
  if(held&&(held.state!==s||held.scene!==s.scene||held.notice!==s.notice))held=null;
  const hit=lights.find(q=>s.scene==='sunPorch'||q.y===inlay.y&&q.x!==inlay.x);
  if(hit&&!held)held={state:s,scene:s.scene,notice:s.notice,hit};
  if(held&&!lights.includes(held.hit))lights.push(held.hit);
  return lights;
 };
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
  const room=map.relicDungeon;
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
   // Size for the longest device in this room once, including repeat
   // crossings after the tutorial. Never zoom on input or a change of seal.
   if(space.controls.pad?.width){
    const span=roomSpan(room),end=span&&(span.target??span.hook);
    const length=span&&span.from.y===end.y?Math.abs(end.x-span.from.x):0;
    const reach=glassReach[map.id];
    if(length>4||w>h*1.25&&(reach||length>=3)){
     // The first rail is visible from its doorway two tiles before takeoff.
     const approach=room?.trial==='bow'?2:0;
     const fit=width/(reach?reach+1.9:length+(approach?approach+2:length>4?1.95:1.55));
     scale=Math.min(scale,Math.max(scale*(reach||length>4 ? .55 : .68),fit));
    }
   }
   roadMargins(map,bounds,width/scale,height/scale);
  }
  const vw=width/scale,vh=height/scale;
  let x=axis(p.x+.5,bounds.left,bounds.right,vw),y=axis(p.y+.12,bounds.top,bounds.bottom,vh);
  const contact=space.header&&!space.score&&sideContacts[map.id];
  let padInset=0;
  // The southern shelf on the west bank runs below the road. Frame the
  // fork from the approach, even when the guard is absent. Never chase a
  // target, move the picture on a finger drag or reduce the actor scale.
  let bank=0;
  const upright=w<h;
  if(map.id==='falls'&&space.controls.pad?.width&&(upright||space.header?.right<=space.left+.5)){
   // The road lands at (2,6). Keep its first step level, then gradually
   // expose the pocket as the path bends southeast towards (5,7).
   const approach=upright?(p.x-3)/2:(p.x-3+2*(p.y-6))/4;
   bank=clamp(approach,0,1)*clamp(Math.min((12-p.x)/5,(p.y-4)/3,(12-p.y)/3),0,1);
   if(upright){
    // Frame the far end of the patrol. When the guard turns on the
    // lower shelf its right hand also needs to clear the 48px swap key.
    const edge=Math.max(10.11,9.15+52/scale);
    x+=bank*clamp(edge-vw-x,0,1.4);
    y+=bank*clamp(13.64-vh-y,0,3.1);
   }else{
    x+=bank*clamp(9.94-vw-x,0,1.2);
    y+=bank*clamp(13.04-vh-y,0,2.26);
   }
  }
  if(contact&&vw<7.5){
   const distance=contact.x-p.x;
   const weight=clamp((5-distance)/2,0,1)*clamp(1-Math.abs(contact.y-p.y)/2,0,1);
   const right=contact.x+1.2;
   // Spend up to eight pixels of the usual twelve-pixel gap. The pad,
   // Butter's full footprint and the point of impact remain separate.
   padInset=weight*Math.max(0,space.left-space.controls.pad.right-4)/scale;
   x+=Math.max(0,Math.min(right-vw,butterBounds(p).left+padInset)-x)*weight;
  }
  // A narrow portrait shot can crop the landing even on the launch tile.
  // Slide the fixed-scale window along this gap, never ahead of ordinary
  // walking. The offset fades over the two tiles behind each bank.
  if(room?.passage&&vw<12){
   // Both the first landing and the threshold should fit a portrait view.
   const reach=clamp(1-Math.max(0,Math.abs(p.x-12)-.5)/2,0,1)*clamp((p.y-8)/2,0,1);
   x+=(clamp(x,17.35-vw,11.2)-x)*reach;
  }
  // Frame the physical span at rest, independent of the held tool or seal.
  // In particular the crown receiver used to sit behind the sling button.
  const lane=room?.trial==='rope'&&p.y<8?spans[2]:roomSpan(room);
  const end=lane&&(lane.target??lane.hook);
  const span=lane&&lane.from.y===end.y?Math.abs(lane.from.x-end.x):0;
  if(room?.trial==='bow'&&space.header&&span){
   const reach=clamp(1-Math.abs(p.y-lane.from.y)/2,0,1)*clamp(end.x+1-p.x,0,1);
   x+=Math.max(0,end.x+1.2-vw-x)*reach;
  }else if(span&&vw>=Math.max(4.35,span+1.35)&&vw<Math.max(10,2*span+1.4)){
   const a=Math.min(lane.from.x,end.x),b=Math.max(lane.from.x,end.x);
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
   const b=butterBounds(p),headroom=Math.max(0,(space.header?.bottom??space.top-8)+8-space.top);
   // Keep eight pixels above the full body even on the shortest upright bank.
   const ceiling=space.top+(outside?0:headroom*(1-bank))-(upright?4*bank:0);
   const loX=b.right-width/scale,hiX=b.left+padInset,loY=b.bottom-height/scale,hiY=b.top+(space.top-ceiling)/scale;
   if(loX<=hiX&&(!optical||w>=h))x=clamp(x,loX,hiX);
   if(loY<=hiY)y=clamp(y,loY,hiY);
  }
  if(prior){const step=CAMERA_SPEED*Math.max(0,Math.min(.1,dt));x=prior.x+clamp(x-prior.x,-step,step);y=prior.y+clamp(y-prior.y,-step,step);}
  prior={x,y};return {tile:scale,left:x-space.left/scale,top:y-space.top/scale};
 },reset(){key='';prior=null;}};
}
