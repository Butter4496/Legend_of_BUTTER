// Decorative silhouettes follow collision, never the painted path. Walkable
// grass remains open. A new road inherits exactly its usable exit lanes.
import {DIRECTIONS} from './worldtree-world.js?v=relic23';
import {roadVergeAt,distanceToEdge} from './worldtree-passages.js?v=secrets194b';
import {streamDistance,streamWidth} from './worldtree-journey-trails.js?v=purpose316';
import {environmentProp} from './worldtree-environment-art.js?v=apple322';

const outsideCarve={
 hub:(x,y)=>y<=5&&x>=7&&x<=9||y<=4&&x>=10&&x<=18||y<4&&x>=19,
 southwall:(x,y)=>y<2,
 palaceGarden:(x,y)=>y<3||x>=20&&y>=5&&y<=7||x>=9&&x<=13&&y>=7&&y<=8,
 witch:(x,y)=>y<=2&&x>=9&&x<=13,
 switchyard:(x)=>x>=16&&x<=18
};
function reserved(map){
 const clear=new Set();
 for(const door of map.exits){
  const [a,b]=DIRECTIONS[door.face];
  for(const off of [-1,0,1]){
   const x=door.x+b*off,y=door.y-a*off;
   if(off&&roadVergeAt(map,{x,y})!==door)continue;
   for(let step=1;step<=(door.road?distanceToEdge(map,door):1);step++){
    clear.add((y+b*step)*32+x+a*step);
   }
  }
 }
 return clear;
}
const directions=[[0,-1],[1,0],[0,1],[-1,0]];
export function vergePlan(map,stand=[]){
 const {id,tiles}=map,clear=reserved(map),pieces=[];
 const industrial=['works','switchyard','freightCut'].includes(id);
 for(const [y,row] of tiles.entries())for(let x=0;x<row.length;x++){
  if(row[x]!=='#'||clear.has(y*32+x)||outsideCarve[id]?.(x,y))continue;
  if(map.openField&&map.openField.terrain[y][x]!=='F')continue;
  if((id==='millRace'||id==='freightCut')&&streamDistance(id,x,y)*32<streamWidth[id]/2+20)continue;
  const sides=directions.filter(([a,b])=>tiles[y+b]?.[x+a]==='.');
  if(!sides.length)continue;
  // The factory floor drops to a service trench. Only its accessible
  // edges carry railings, with uninterrupted openings at the road mouths.
  if(industrial){
   for(const [a,b] of sides)pieces.push({x,y,a,b,kind:'rail'});
   continue;
  }
  const seed=((x+7)*71^(y+13)*131)>>>0;
  const south=sides.some(([,b])=>b===1);
  const feet=y*32+(south?30:22+seed%5*2),cx=x*32+16;
  if(stand.some(([,u,v])=>Math.abs(u-cx)<20&&Math.abs(v-feet)<21))continue;
  const family=id==='witch'?((seed>>3)%3?'slag':'briar'):id==='palaceGarden'?'boxwood':
   id==='foot'&&(seed>>4)%5<3?'scree':'bramble';
  pieces.push({x,y,feet,kind:family+seed%3});
 }
 return pieces;
}
function rail(c,{x,y,a,b}){
 const px=x*32+16+a*12,py=y*32+16+b*10;
 const bar=(x,y,w,h,col)=>{c.fillStyle=col;c.fillRect(x,y,w,h);};
 if(b){
  bar(px-16,py-10,32,8,'#383349');bar(px-16,py-8,32,4,'#957580');
  bar(px-16,py-8,32,2,'#ffe59d');
  for(let i=-14;i<16;i+=12)bar(px+i,py-8,6,4,'#cb633e');
 }else{
  bar(px-4,py-16,8,32,'#383349');bar(px-2,py-16,4,32,'#946572');bar(px-2,py-16,2,32,'#ffe59d');
 }
 const u=px-(b?12:0),v=py-(b?0:8);
 bar(u-4,v-14,8,16,'#39314f');bar(u-2,v-12,4,10,'#63678a');bar(u-2,v-12,4,4,'#ffbf45');
}
export function drawVerges(c,map,art,stand){
 if(!art?.eliasAtlas)return;
 c.save();
 for(const piece of vergePlan(map,stand)){
  if(piece.kind==='rail')rail(c,piece);
  else environmentProp(c,art,piece.kind,piece.x*32+16,piece.feet);
 }
 c.restore();
}
