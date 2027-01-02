// Fixture positions used by both the old rooms and the light pass. The
// base is in world pixels. Height is the centre of the flame above its base.
import {archiveRooms,FERRY} from './worldtree-archive.js?v=dungeons293';
import {DARK_ROOMS,lampLit,lampPath} from './worldtree-lantern.js?v=weave339';

export const hearthSconces=[[7.45,3.25],[14.65,3.25],[18.7,5.1],[19.3,10.75]];
export const refugeSconces=[351,435],courtSconces=[428,537];
export const archiveCandles=[[6,5.4],[18,5.4],[7.5,11.3],[16.5,11.3]];
export function archiveBay(map,x,y){
 if(map.exits.some(e=>Math.abs(e.x-x)<=1&&Math.abs(e.y-y)<=1))return;
 if((x+y)%3===1&&map.id!=='rainStacks')return 'book';
 if(x%3===0)return 'lamp';
}
const T=32,rooms=new WeakMap();
function fixtureList(map){
 const room=map.id,points=[];
 const add=(x,foot,height,r,brightness,source)=>{
  points.push({x:x/T,y:foot/T,lift:height/T,r,brightness,source,fixture:source?.fixture!==false});
 };
 for(const lamp of DARK_ROOMS[room]?.lamps??[])
  add(lamp.x*T,lamp.y*T,lamp.fixture===false?0:15,lamp.r+.34,lamp.fixture===false?.48:1,lamp);
 for(const prop of map.props){
  const x=(prop.x+.5)*T,y=prop.y*T+27;
  if(prop.kind==='bakeOven')add(x,y,16,3.4,1);
  if(prop.kind==='ferryLamp')add(x+8,y,26,2.6,.78);
  if(prop.kind==='lampNote'||prop.kind==='bellNotice'){
   const k=prop.kind==='bellNotice'?.85:1;add(x-k*14,y,k*29,2.36,.85);
  }
 }
 if(room==='refuge')for(const x of refugeSconces)add(x,189,21,2.4,.8);
 if(room==='witchCourt')for(const x of courtSconces)add(x,149,21,2.5,.73);
 if(room==='hearth')for(const [x,y]of hearthSconces)add((x+.5)*T,(y+.79)*T,23,2.43,.82);
 if(archiveRooms.has(room)){
  if(room==='firstLeaf')for(const [x,y]of archiveCandles)add((x+.5)*T,(y+.5)*T,11,2.18,.68);
  for(let y=1;y<16;y++)for(let x=1;x<24;x++){
   if(map.tiles[y][x]!=='.'||map.tiles[y-1][x]==='.')continue;
   if(room==='rainStacks'&&x>=FERRY.left&&x<=FERRY.right&&y>=FERRY.high&&y<=FERRY.low)continue;
   if(archiveBay(map,x,y)==='lamp')add(x*T+14,y*T+2,14,2.45,.61);
  }
 }
 return points;
}
export function fixtures(map){
 if(!rooms.has(map))rooms.set(map,fixtureList(map));
 return rooms.get(map);
}
// Only permanent geometry is cached. Recheck every flame against this run,
// including the three secret lamps, and ease up from the actual ignition.
export function flameStrength(s,f,quiet){
 const lamp=f.source;
 if(!lamp)return f.brightness;
 if(!lampLit(s,lamp))return 0;
 if(quiet||lamp.lit)return f.brightness;
 const spark=s.events.findLast(e=>e.type==='lampLit'&&e.id===lamp.id);
 return spark?f.brightness*Math.min(1,Math.max(0,(s.clock-spark.t)/.18)):f.brightness;
}
// Continuous falloff and vector addition. Two equally bright wicks on
// opposite sides must not flip the shadow by 180° on a single footstep.
export function incident(s,map,p,quiet=false){
 let dx=0,dy=0,total=0;
 const x=p.x+.5,y=p.y+.45;
 for(const f of fixtures(map)){
  const ax=f.x-x,ay=f.y-y,d=Math.hypot(ax,ay);
  if(d>=f.r)continue;
  const a=flameStrength(s,f,quiet);
  if(!a||!lampPath(map,{x,y},f))continue;
  const u=d/f.r,k=a*(1-u*u*(3-2*u));
  const h=ay-f.lift+.35,n=k/Math.hypot(ax,h,.46);
  dx+=n*ax;dy+=n*h;total+=k;
 }
 if(total<=.009)return;
 return {dx:dx/total,dy:dy/total,power:Math.min(1,total)};
}
