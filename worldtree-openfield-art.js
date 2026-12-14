import {environmentGrove} from './worldtree-environment-art.js?v=elias319';
import {SOUTH_FIELD} from './worldtree-openfield-layout.js?v=purpose316';
import {rootedScenery,sceneryVariant} from './worldtree-journey-scenery.js?v=elias319';
import {clearSceneryRoot} from './worldtree-field-dressing.js?v=field315';
import {craft,rect,stroke,sample} from './worldtree-fieldcraft-art.js?v=elias319';
import {materialFill,materialPattern,terrainEdge} from './worldtree-environment-tiles.js?v=elias319';
const T=32;
// Trace only the outside edges of a terrain region. Internal tile boundaries
// never become cliff faces, grass plinths or lines across the stream.
export function terrainContours(terrain,accept){
 const edges=[],at=(x,y)=>accept(terrain[y]?.[x]);
 for(let y=0;y<terrain.length;y++)for(let x=0;x<terrain[y].length;x++)if(at(x,y)){
  if(!at(x,y-1))edges.push([[x,y],[x+1,y]]);
  if(!at(x+1,y))edges.push([[x+1,y],[x+1,y+1]]);
  if(!at(x,y+1))edges.push([[x+1,y+1],[x,y+1]]);
  if(!at(x-1,y))edges.push([[x,y+1],[x,y]]);
 }
 const key=p=>p.join(','),next=new Map();
 for(const edge of edges){const k=key(edge[0]),list=next.get(k)??[];list.push(edge);next.set(k,list);}
 const loops=[];
 while(next.size){
  const first=next.values().next().value[0][0],loop=[],start=key(first);let point=first;
  do{
   loop.push(point);const k=key(point),list=next.get(k);if(!list)throw Error('Open terrain outline');
   const edge=list.pop();if(!list.length)next.delete(k);point=edge[1];
  }while(key(point)!==start);
  // Collinear grid vertices do not need another curve or a random notch.
  loops.push(loop.filter((p,i)=>{const a=loop[(i+loop.length-1)%loop.length],b=loop[(i+1)%loop.length];return (p[0]-a[0])*(b[1]-p[1])!==(p[1]-a[1])*(b[0]-p[0]);}));
 }
 return loops;
}
function shape(loops,radius=6){
 const path=new Path2D();
 for(const loop of loops){
  const points=loop.map(([x,y])=>[x*T,y*T]);
  for(let i=0;i<points.length;i++){
   const p=points[i],a=points[(i+points.length-1)%points.length],b=points[(i+1)%points.length],d=Math.hypot(p[0]-a[0],p[1]-a[1]),e=Math.hypot(b[0]-p[0],b[1]-p[1]),r=Math.min(radius,d/3,e/3);
   const before=[p[0]+(a[0]-p[0])*r/d,p[1]+(a[1]-p[1])*r/d],after=[p[0]+(b[0]-p[0])*r/e,p[1]+(b[1]-p[1])*r/e];
   if(i===0)path.moveTo(...before);else path.lineTo(...before);
   path.quadraticCurveTo(...p,...after);
  }
  path.closePath();
 }
 return path;
}
function road(c,points,width,ink){
 const p=points.map(([x,y])=>[(x+.5)*T,(y+.5)*T]);c.beginPath();c.moveTo(...p[0]);
 for(let i=1;i<p.length-1;i++)c.quadraticCurveTo(...p[i],(p[i][0]+p[i+1][0])/2,(p[i][1]+p[i+1][1])/2);
 c.lineTo(...p.at(-1));c.lineCap='round';c.lineJoin='round';c.lineWidth=width;c.strokeStyle=ink;c.stroke();c.lineCap='butt';
}
function trees(c,map,art){
 const terrain=map.openField.terrain,orchard=new Set(SOUTH_FIELD.orchardTrees.map(p=>p.join(','))),stands=[];
 const nearGround=(x,y)=>{for(let dy=-2;dy<=2;dy++)for(let dx=-2;dx<=2;dx++)if(['G','B'].includes(terrain[y+dy]?.[x+dx]))return true;return false;};
 for(let y=1;y<17;y++)for(let x=0;x<25;x++){
  if(terrain[y][x]!=='F')continue;
  const fruit=orchard.has(x+','+y);
  if(!fruit&&((x+Math.floor(y/2))%2||y%2===0||!nearGround(x,y)))continue;
  const xx=(x+.5)*T,feet=(y+.86)*T,scale=fruit?.88:.88+(sample(x,y)%3)*.055;
  let kind=fruit?'orchard':sceneryVariant('oak',x,y);
  if(kind==='youngOak'&&[[0,-1],[0,1],[1,0],[-1,0]].some(([dx,dy])=>['G','B'].includes(terrain[y+dy]?.[x+dx])))kind='oak';
  if(clearSceneryRoot(map.id,xx,feet,scale))stands.push({x:xx,feet,scale,kind});
 }
 stands.sort((a,b)=>a.feet-b.feet||a.x-b.x);
 for(const p of stands)rootedScenery(c,art,p.kind,p.x,p.feet,p.scale);
}
function fences(c){
 for(const [x,y]of SOUTH_FIELD.fence){
  const left=x*T,foot=(y+.78)*T;
  for(const h of [12,5]){stroke(c,[[left,foot-h],[left+T,foot-h]],'#78634e',4);stroke(c,[[left,foot-h-1],[left+T,foot-h-1]],'#c2a577',2);}
  for(const px of [left,left+T]){rect(c,px-2,foot-20,5,23,'#79644e');rect(c,px-1,foot-20,3,20,'#b5986c');rect(c,px-2,foot-22,5,3,'#d7bc89');}
 }
}
export function openFieldFloor(c,map,art,{walls,bridge}){
 if(!map.openField)return false;
 const {terrain}=map.openField;
 rect(c,0,0,800,544,'#a8bd83');
 const meadow=materialFill(c,art,'grass');
 const forest=shape(terrainContours(terrain,t=>t==='F'),10),water=shape(terrainContours(terrain,t=>t==='W'||t==='B'),12);
 c.fillStyle=meadow?(environmentGrove(c,art)??'#426d60'):'#95ac7f';c.fill(forest);
 if(meadow){
  c.save();c.clip(forest);
  for(let y=1;y<17;y++)for(let x=0;x<25;x++)if(terrain[y][x]==='F'&&[[0,-1],[0,1],[1,0],[-1,0]].some(([dx,dy])=>terrain[y+dy]?.[x+dx]==='G'))rootedScenery(c,art,'hedge',(x+.5)*T,(y+.85)*T,.76);
  c.restore();
 }
 // A single level of grass surrounds the river. Only the shoreline has a rim.
 if(!terrainEdge(c,art,'water',q=>q.fill(water))){
 c.lineWidth=5;c.strokeStyle=meadow?'#b4be77':'#b4bc91';c.stroke(water);c.fillStyle='#81aa9b';c.fill(water);
 c.lineWidth=1.2;c.strokeStyle=meadow?'#497b70':'#739b89';c.stroke(water);
 c.save();c.clip(water);
 const pond=materialFill(c,art,'water');
 if(!pond)for(let y=5;y<544;y+=17)for(let x=3;x<800;x+=31){
  const n=sample(x,y);if(n%4===0)continue;const a=x+n%15,b=y+(n>>>5)%9;
  stroke(c,[[a-5,b],[a,b-1],[a+6,b-1]],n%3?'#a9c7af':'#709d92',1);
 }
 c.restore();
 }
 walls();
 // Water leaves the city through a culvert, rather than passing over a wall.
 const cx=16.5*T;c.fillStyle='#667d72';c.beginPath();c.moveTo(cx-12,69);c.lineTo(cx-12,60);c.quadraticCurveTo(cx,43,cx+12,60);c.lineTo(cx+12,69);c.fill();
 for(const d of [-7,0,7])stroke(c,[[cx+d,57],[cx+d,69]],'#a8af93',1.5);
 const paving=shape(terrainContours(terrain,t=>t==='G'),4);
 c.save();c.clip(paving);
 if(!terrainEdge(c,art,'dirt',q=>{for(const [w,pts]of SOUTH_FIELD.routes)road(q,pts,w,'black');})){
 for(const [width,points]of SOUTH_FIELD.routes)road(c,points,width+3,'#bdaf86');
 for(const [width,points]of SOUTH_FIELD.routes)road(c,points,width,materialPattern(c,art,'dirt')??'#d8c49a');
 }
 if(!meadow)for(let y=11;y<544;y+=19)for(let x=9;x<800;x+=25){
  const n=sample(x,y),a=x+n%13,b=y+(n>>>7)%10;
  if(n%5===0)stroke(c,[[a-2,b],[a-1,b-3],[a+1,b],[a+3,b-2]],'#8fa674',1);
  else if(n%7===0)rect(c,a,b,2,1,'#c6cd9c');
 }
 // Parallel cart wear leads from the real crossing to the freight-road mouth.
 c.setLineDash([6,8,2,6]);for(const dy of [-.17,.17])road(c,[[16,9.8+dy],[18.2,10.8+dy],[21,12+dy],[25,12+dy]],2,'#d59b54');
 c.restore();bridge();fences(c);trees(c,map,art);return true;
}
export function openFieldProp(c,s,art,o,x,y){
 if(o.id!=='orchard-hamper')return false;
 craft(c,art,'appleTrug',x,y,.79);
 if(!s.purse.caches.has(o.id)){
  stroke(c,[[x-10,y-5],[x+10,y-5]],'#dfcf9e',1.4);
  stroke(c,[[x-2,y-5],[x-4,y-8],[x,y-6],[x+4,y-8],[x+2,y-5]],'#dfcf9e',1.4);
 }else{
  stroke(c,[[x+9,y-6],[x+12,y-2],[x+10,y+1]],'#dfcf9e',1.4);
 }
 return true;
}
