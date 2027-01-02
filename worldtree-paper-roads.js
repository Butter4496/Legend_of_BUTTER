// The journal is a projection of the campaign graph. No new game exits,
// pathfinding, procedural locations or save state live on this page.
import {ATLAS,CONNECTIONS,SCENES,roadKey} from './worldtree-journey-world.js?v=gather341';
import {knownRegion} from './worldtree-atlas.js?v=vault360';
import {TRAILS} from './worldtree-journey-trails.js?v=gather341';
import {friends,trips} from './worldtree-promises.js?v=promise407';

export const sheetWidth=312,sheetHeight=262;
export const places=new Map(ATLAS.map(([id,name,x,y])=>[id,{id,name,x,y}]));
const bends={
 'hub~witch':[92,84],'hub~works':[162,124],'falls~works':[98,146],
 'falls~lake':[20,131],'foot~lake':[56,70],'foot~hub':[95,77],
 'hub~marsh':[168,63],'hub~palace':[132,42],'chapel~hub':[201,121],
 'chapel~palace':[262,25],'dig~works':[169,161],'belitien~witch':[75,176],
 'belitien~witchpalace':[51,194],'cellar~chapel':[242,145],
 'cellar~root':[237,189],'chapel~root':[326,164]
};
const lanes=new Map(TRAILS.map(t=>[roadKey(...t.ends),t]));
const short=roadKey('southwall','works');
const curve=(a,b,[cx,cy],t)=>{
 const r=1-t;
 return {x:r*r*a.x+2*r*t*cx+t*t*b.x,y:r*r*a.y+2*r*t*cy+t*t*b.y};
};
function path(a,b,control,n){
 return Array.from({length:n+1},(_,i)=>curve(a,b,control,i/n));
}
// Banks on the surface. Decks are placed at real intersections of the ink
// paths, not painted as disconnected knots at guessed screen coordinates.
export const rivers=[
 [[35,81],[18,89],[14,102],[18,117],[5,124]],
 [[197,91],[191,111],[178,122],[156,126],[139,125],[124,131],[111,145],[103,164],[98,182]],
 [[273,71],[284,76],[292,92],[309,99]]
].map(row=>row.map(([x,y])=>({x,y})));
function crosses(a,b,c,d){
 const dx=b.x-a.x,dy=b.y-a.y,ex=d.x-c.x,ey=d.y-c.y;
 const det=dx*ey-dy*ex;if(Math.abs(det)<1e-6)return;
 const t=((c.x-a.x)*ey-(c.y-a.y)*ex)/det;
 const u=((c.x-a.x)*dy-(c.y-a.y)*dx)/det;
 if(t>=0&&t<1&&u>=0&&u<1)return {x:a.x+dx*t,y:a.y+dy*t,angle:Math.atan2(dy,dx)};
}
function bridges(points){
 const result=[];
 for(let i=1;i<points.length;i++)for(const water of rivers)for(let j=1;j<water.length;j++){
  const cross=crosses(points[i-1],points[i],water[j-1],water[j]);
  if(cross)result.push(cross);
 }
 return result;
}
function makeRoad(key,below,points,past){
 return {key,below,points,past,bridges:below?[]:bridges(points)};
}

export function paperRoads(s){
 const known=new Map(),roads=[],stops=[],bells=[],notes=[];
 for(const id of s.seen){
  const region=SCENES[id].region;
  if(!known.has(region)||id===s.scene)known.set(region,id);
 }
 const nodes=[...places.values()].filter(n=>knownRegion(n.id,known));
 const allowed=new Set(nodes.map(n=>n.id));
 for(const [a,b,below]of CONNECTIONS){
  if(!allowed.has(a)||!allowed.has(b)||below==='return'&&!s.root.ending)continue;
  const key=roadKey(a,b),past=s.roads.has(key);
  if(below==='bells'){
   if(past)bells.push(a,b);
   continue;
  }
  const start=places.get(a),end=places.get(b),lane=lanes.get(key);
  if(!lane){
   roads.push(makeRoad(key,below,path(start,end,bends[key],24),past));
   continue;
  }
  // A walked shortcut must not fill the parallel freight route. Only old
  // saves with no individual step records fall back to the whole road.
  const steps=s.trails.steps,shortcut=key==='hub~works'&&steps.has(short);
  const legacy=past&&!shortcut&&!lane.steps.some(k=>steps.has(k));
  const points=path(start,end,bends[key],lane.steps.length*12);
  lane.steps.forEach((segment,i)=>{
   const arc=points.slice(i*12,i*12+13);
   roads.push(makeRoad(segment,null,arc,legacy||steps.has(segment)));
   if(i){
    const id=lane.stops[i];
    stops.push({...arc[0],id,known:s.seen.has(id)});
    if(shortcut&&id==='southwall')roads.push(makeRoad(short,null,path(arc[0],end,[116,135],24),true));
   }
  });
 }
 for(const id of friends){
  const key=s.promises?.[id]?.plan,room=trips[key]?.room;
  if(!room||!s.seen.has(room))continue;
  const stop=stops.find(t=>t.id===room),centre=stop??places.get(SCENES[room].region);
  if(!centre)continue;
  const flip=notes.some(note=>note.room===room)?-1:1;
  notes.push({key,room,x:centre.x+(stop?1:16)*flip,y:centre.y-(stop?13:19)});
 }
 const here=stops.find(t=>t.id===s.scene)??places.get(SCENES[s.scene].region);
 return {known,nodes,roads,stops,bells,notes,here};
}
// World points remain in paper coordinates at any CSS size or magnification.
// Unknown dots are allowed on the paper, never in the list of destinations.
export function paperHit(marks,x,y){
 let best=Infinity,room;
 for(const m of marks){
  const d=Math.hypot((x-m.x)/m.rx,(y-m.y)/m.ry);
  if(d<=1&&d<best){room=m.room;best=d;}
 }
 return room;
}
