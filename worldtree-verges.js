// Decorative silhouettes follow collision, never the painted path. Walkable
// grass remains open. A new road inherits exactly its usable exit lanes.
import {brush} from './worldtree-field-miniatures.js?v=petal334';
import {DIRECTIONS} from './worldtree-world.js?v=relic23';
import {roadVergeAt,distanceToEdge} from './worldtree-passages.js?v=lane336';
import {streamDistance,streamWidth} from './worldtree-journey-trails.js?v=gather341';
import {environmentProp} from './worldtree-environment-art.js?v=petal334';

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
 const pen=brush(c);
 const ink='#543c50';
 c.save();c.translate(px,py);
 if(b){
  pen.box(-16,-9.5,32,6.5,1,'#854d4f',ink,.96);
  pen.box(-16,-9,32,4.3,.9,'#f6bc71');
  for(let i=-13;i<14;i+=12)pen.path('M'+i+' -5l3 -4h5l-3 4Z','#cb6450');
  pen.path('M-16 -9H16',null,'#ffe4a0',1.22);
 }else{
  pen.box(-2.6,-17,5.2,34,1.5,'#924f48',ink,.87);
  pen.box(-2.2,-17,2.6,34,1.1,'#f0ad68');
  pen.path('M-2 -16V16',null,'#ffe698',.94);
 }
 // A capped iron foot at the joint. The repeated bars have no end cap
 // across the road, so the original clear shoulder stays easy to spot.
 c.translate(b?-12:0,b?0:-8);
 pen.oval(1,.4,6,1.85,'#50364864');
 pen.box(-4.1,-12,8.2,13.1,1.8,'#656079',ink,1);
 pen.path('M-2.3 -9V-2M0 -9V-5',null,'#aca2ae',1.15);
 pen.box(-4.85,-14.7,9.7,5.9,2.15,'#cb804c',ink,.86);
 pen.box(-4.4,-14,8.8,3.4,1.6,'#ffcb70');
 pen.path('M-3 -13H1.4',null,'#fff1bc',1.15);
 pen.box(-4.8,-2,9.6,3.5,1.16,'#ae8190',ink,.75);
 c.restore();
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
