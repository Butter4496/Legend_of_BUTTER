// Independent fan-game field plan. Terrain, river, routes and crossings share
// one authored layout; the walkable mask no longer doubles as an elevation map.
export const SOUTH_FIELD={
 exits:{city:{x:12,y:0},freight:{x:24,y:12},plaza:{x:12,y:16}},
 river:[[17,-2],[16,2],[14.8,4.4],[12.5,6.3],[11.5,8],[11.5,10.5],[12.3,13.5],[14,18]],
 width:80,
 meadow:[[3,3],[9,2],[15,2],[22,3],[23,8],[24,11],[23,13],[20,14],[15,14],[12,15],[8,14],[3,13],[2,9],[2,6]],
 orchardTrees:[[20,4],[22,6],[17,7]],
 fence:[[20,8],[21,8]],
 routes:[
  [48,[[12,-1],[12,3.7],[10.6,4.5],[8.2,5.5],[7.8,7.4],[8.2,8],[10,8],[14,8],[15,8.8],[17,10],[19,11],[21,12],[25,12]]],
  [27,[[7.9,8],[6.7,9],[6,11],[6,13],[6,17]]],
  [23,[[16.5,9.9],[17.1,8],[18.8,7.1],[19,7]]],
  [18,[[18,7],[18,5.7],[18,4]]]
 ]
};
export function distanceToCourse(points,x,y){
 let best=Infinity;
 for(let i=1;i<points.length;i++){
  const [a,b]=points[i-1],[c,d]=points[i],dx=c-a,dy=d-b;
  const t=Math.max(0,Math.min(1,((x-a)*dx+(y-b)*dy)/(dx*dx+dy*dy)));
  best=Math.min(best,Math.hypot(x-a-dx*t,y-b-dy*t));
 }
 return best;
}
function inside(polygon,x,y){
 let on=false;
 for(let i=0,j=polygon.length-1;i<polygon.length;j=i++){
  const [a,b]=polygon[i],[c,d]=polygon[j];
  if((b>y)!==(d>y)&&x<(c-a)*(y-b)/(d-b)+a)on=!on;
 }
 return on;
}
const vectors={up:[0,-1],right:[1,0],down:[0,1],left:[-1,0]};
function pair(scenes,from,to,a,b){
 const first=scenes[from].exits.find(e=>e.to===to&&e.road),second=scenes[to].exits.find(e=>e.to===from&&e.road);
 Object.assign(first,a);Object.assign(second,b);
 const inward=e=>{const [dx,dy]=vectors[e.face];return {x:e.x-dx,y:e.y-dy};};
 first.arrive=inward(second);second.arrive=inward(first);first.arriveFace=first.face;second.arriveFace=second.face;
}
export function addOpenField(scenes){
 const map=scenes.southwall,old=map.tiles.map(row=>[...row]);
 const terrain=old.map((row,y)=>row.map((_,x)=>inside(SOUTH_FIELD.meadow,x,y)?'G':'F'));
 for(let y=0;y<17;y++)for(let x=0;x<25;x++)if(distanceToCourse(SOUTH_FIELD.river,x,y)<SOUTH_FIELD.width/64)terrain[y][x]='W';
 // Three real northern lanes, the cart-road mouth and the gated southern spur.
 for(let y=0;y<=3;y++)for(let x=11;x<=13;x++)terrain[y][x]='G';
 for(const y of [2,3])for(const x of [10,14])terrain[y][x]='G';
 for(let y=11;y<=13;y++)for(let x=21;x<25;x++)terrain[y][x]='G';
 for(let y=11;y<=13;y++)for(let x=5;x<=7;x++)terrain[y][x]='G';
 // One stone crossing carries the field road. There is no parallel crossing.
 for(let x=9;x<=13;x++)if(terrain[8][x]==='W')terrain[8][x]='B';
 for(const [x,y]of SOUTH_FIELD.orchardTrees)terrain[y][x]='F';
 for(const [x,y]of SOUTH_FIELD.fence)terrain[y][x]='H';
 map.tiles=terrain.map(row=>row.map(t=>t==='G'||t==='B'?'.':'#'));
 map.openField={...SOUTH_FIELD,terrain};
 // The retired plank can exist in an old save. Its cells now recover onto
 // the nearest dry bank, without recreating a bridge from the saved flag.
 map.solidCells=[...(map.solidCells??[]),[10,10],[11,10],[12,10],...old.flatMap((row,y)=>row.flatMap((t,x)=>t==='.'&&map.tiles[y][x]==='#'?[[x,y]]:[]))];
 map.props=map.props.filter(p=>p.kind!=='fruitCrate');
 const cityPost=map.props.find(p=>p.kind==='roadSign'&&p.x===14&&p.y===4);cityPost.x=10;
 // Move the grass as intact saved collectibles, keeping every original ID,
 // reward and harvested/collected record while forming a deliberate resource bed.
 for(const p of map.props.filter(p=>p.kind==='grass'&&p.x>=8&&p.x<=10&&p.y>=5&&p.y<=7)){p.x-=4;p.y-=1;}
 // A north-facing sign gives the city bearing from the actual arrival point.
 pair(scenes,'hub','southwall',SOUTH_FIELD.exits.plaza,SOUTH_FIELD.exits.city);
 for(let y=14;y<17;y++)for(let x=11;x<=13;x++)scenes.hub.tiles[y][x]='.';
 pair(scenes,'southwall','freightCut',SOUTH_FIELD.exits.freight,{x:0,y:12});
 for(let y=11;y<=13;y++)for(let x=0;x<=5;x++)scenes.freightCut.tiles[y][x]='.';
}
