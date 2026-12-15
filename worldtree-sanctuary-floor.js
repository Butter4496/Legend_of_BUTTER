// Painted once on the room's existing 2x surface. The walkable cells are
// always the source of the rim, including inside corners and islands.
import {brush} from './worldtree-field-miniatures.js?v=petal334';
import {sample} from './worldtree-fieldcraft-art.js?v=bloom337';

const T=32;
const glazes={
 // shadow, cut edge, grout, three faces, reflected light, rim
 staff: ['#403655','#675b84','#8679a5','#a598c5','#ab9dca','#a294c1','#e7d9f3','#cfb9dd'],
 bow:   ['#593943','#955c49','#a46950','#c89360','#d59d68','#c58a5c','#ffe3a3','#f1c280'],
 sword: ['#592f44','#905052','#a75f56','#c57b69','#cd836d','#bf7465','#ffc89a','#f5b278'],
 rope:  ['#613753','#8b5473','#ad7094','#c98bab','#cf91af','#c483a6','#fdd5cf','#efbbbc'],
 shroud:['#253750','#386168','#508d89','#70b7a6','#78bdac','#6cb3a4','#c4ebc8','#a8d5b2'],
 crown: ['#6a4655','#ae7366','#caab82','#e8ce9c','#edd6a7','#e3c796','#fff4c7','#f7dfb2']
};
const directions=[[1,0],[0,1],[-1,0],[0,-1]];
const open=(rows,x,y)=>rows[y]?.[x]==='.';

// Clockwise outside, counterclockwise around holes. At a diagonal touch,
// turn right first so two separate corners never make a false bridge.
export function pavingLoops(rows){
 const edges=new Map(),stride=rows[0].length+1;
 for(let y=0;y<rows.length;y++)for(let x=0;x<rows[y].length;x++){
  if(!open(rows,x,y))continue;
  for(const [d,[dx,dy]] of directions.entries()){
   if(open(rows,x+dy,y-dx))continue;
   const v=(y+Number(d>=2))*stride+x+Number(d===1||d===2);
   edges.set(v*4+d,v+dx+dy*stride);
  }
 }
 const rings=[];
 for(const key of edges.keys()){
  const start=key>>2,points=[];
  let v=start,d=key&3;
  do{
   points.push([v%stride,Math.floor(v/stride)]);
   const i=v*4+d;
   v=edges.get(i);edges.delete(i);
   if(v===start)break;
   d=[(d+1)%4,d,(d+3)%4].find(turn=>edges.has(v*4+turn));
   if(d===undefined)throw Error('Open paving contour');
  }while(v!==start);
  rings.push(points);
 }
 return rings;
}

function contour(tiles){
 const outline=new Path2D();
 for(const row of pavingLoops(tiles)){
  const n=row.length;
  outline.moveTo((row[n-1][0]+row[0][0])*T/2,(row[n-1][1]+row[0][1])*T/2);
  for(let i=0;i<n;i++){
   const [x,y]=row[i],[a,b]=row[(i+n-1)%n],[u,v]=row[(i+1)%n];
   const cross=(x-a)*(v-y)-(y-b)*(u-x);
   if(!cross)continue;
   const r=cross>0?6.8:2;
   outline.lineTo(x*T+(a-x)*r,y*T+(b-y)*r);
   outline.quadraticCurveTo(x*T,y*T,x*T+(u-x)*r,y*T+(v-y)*r);
  }
  outline.closePath();
 }
 return outline;
}

// Keep the tile pitch legible without repeating a bevel, nick and shine on
// every cell. A pair of stones can share a face, never across a gap.
export function pavingCourses(rows,id,layer=0){
 const pieces=[];
 for(let y=0;y<rows.length;y++)for(let x=0;x<rows[y].length;){
  if(!open(rows,x,y)){x++;continue;}
  const n=sample(x+id.length*5,y+id.charCodeAt(0)+layer*131);
  const span=id==='bow'?2+n%3:n%4===0?2:1;
  let w=1;
  while(w<span&&open(rows,x+w,y))w++;
  pieces.push({x,y,w,n});
  x+=w;
 }
 return pieces;
}

// The shallow cuts have a thin lower catchlight. No floating flecks or
// isolated bright centres that could be mistaken for drops or sockets.
const cuts={
 staff:'M-8 0Q-2 0 0 -8Q1 -2 8 0M-4 2Q-1 3 0 6Q1 3 4 2',
 sword:'M-7 3Q-8 -1 -4 -4Q-4 1 -2 0Q2 -3 0 -8Q7 -4 6 2M1 -1Q4 2 2 5',
 rope:'M0 0C-6 -11 -13 2 -5 2Q-2 2 0 0C6 -11 13 2 5 2Q2 2 0 0Q-1 5 -5 6M1 1Q2 5 6 6',
 shroud:'M-8 4Q-2 3 2 -2Q5 -5 9 -5M-4 2Q-4 -4 -8 -5Q-7 1 -4 2M0 1Q5 -1 8 2Q4 4 0 1',
 crown:'M-8 4Q-7 -1 -3 -3Q-1 -4 0 -8Q1 -4 4 -3Q8 0 8 4M-3 3Q0 1 0 -2Q0 1 3 3'
};
function engrave(c,b,p,id,n){
 c.save();c.scale(n&1?-1:1,1);c.rotate(((n>>>8)%5-2)*.08);
 c.translate(0,.74);b.path(cuts[id],null,p[6]+'72',1.05);
 c.translate(0,-.74);b.path(cuts[id],null,p[1]+'6c',.92);c.restore();
}
function stone(c,b,id,p,w,n,carved){
 b.box(.36,.34,w-.8,30.45,2.8,p[3+(n>>>8)%3]);
 // A soft plane of reflected light and a narrow bevel, lit from the left.
 if(n%3===1){
  b.path('M2 4Q2 1.4 5 1.4H25Q14 6 10 12L2 17Z',p[6]+'22');
 }else if(n%3===2){
  c.save();c.translate(w-32,0);
  b.path('M31 15V27Q31 30 27 30H10Q22 23 31 15',p[1]+'1a');c.restore();
 }
 c.strokeStyle=p[6]+'89';c.lineWidth=.81;c.beginPath();
 c.moveTo(1.1,6+(n>>>6)%14);c.lineTo(1.1,3.7);c.quadraticCurveTo(1.1,1.1,4,1.1);
 c.lineTo(w*(.42+((n>>>11)%5)*.09),1.1);c.stroke();
 if(carved){
  c.save();c.translate(w*.48,15);engrave(c,b,p,id,n);c.restore();
 }else if(n%7===3){
  b.path('M10 30Q13 28 13 26L16 24L17 21M13 26L10 25',null,p[1]+'58',.72);
 }else if(n%5===4){
  b.path('M4 10Q9 8 10 5M6 12Q8 12 10 9',null,p[6]+'65',.72);
 }
}
function board(c,b,p,w,n){
 b.box(.35,.35,w-.7,15.25,1.9,p[3+(n>>>8)%3]);
 b.box(1.4,1,w-3,.85,.42,p[6]+'88');
 b.box(2,14,w-4,.85,.42,p[1]+'52');
 if(n&1){c.translate(w,0);c.scale(-1,1);}
 b.path(n%3===0?'M6 11Q12 9 26 11M13 6Q19 7 25 5':'M5 6Q10 4 16 6T27 6',null,p[1]+'49',.76);
 if(w<45)return;
 c.translate(w*(.54+(n>>>4)%4*.06),(n>>>14)%4-1);
 if(n%5===1){
  b.path('M-12 5C0 5 -3 12 9 10M-4 5C1 7 5 12 9 7Q11 4 4 4',null,p[1]+'70',.79);
  b.oval(5,6.4,2.85,1.05,p[1]+'63');
 }else{
  b.path('M-9 7Q-1 6 12 7M-6 10Q-1 9 6 10',null,p[6]+'41',.82);
 }
}

function plinth(c,b,path,p,items){
 c.save();
 for(const [offset,color,line] of [[12,p[0],1.8],[10,p[1],.8],[4,p[2],1.5],[2,p[7],.8]]){
  c.save();c.translate(0,offset);c.fillStyle=color;c.fill(path);
  c.strokeStyle=color;c.lineWidth=line;c.stroke(path);c.restore();
 }
 // Carved front edge follows the same slabs as the walking surface.
 c.translate(0,9);c.clip(path);c.translate(0,-9);
 for(const {x,y,w} of items){
  c.save();c.translate(x*T,(y+1)*T);
  b.path('M0 2L0 6Q0 8 3 10M1 2L1 6',null,p[0]+'b3',.9);
  b.box(3.4,6.5,w*T-8,.9,.45,p[7]+'49');c.restore();
 }
 c.restore();
}

export function sanctuaryFloor(c,map,id){
 const p=glazes[id],rows=map.tiles,layers=[pavingCourses(rows,id)];
 if(id==='bow')layers.push(pavingCourses(rows,id,1));
 c.save();
 const b=brush(c),rim=contour(rows),floor=map.secret?rim:new Path2D();
 if(map.secret)plinth(c,b,rim,p,layers[layers.length-1]);
 else for(const {x,y,w}of layers[0])floor.rect(x*T,y*T,w*T,T);
 c.clip(floor);
 c.fillStyle=p[2];c.fill(floor);
 const carvings=[];
 for(const [i,items]of layers.entries())for(const {x,y,w,n} of items){
  c.save();c.translate(x*T,y*T+i*16);
  if(id==='bow')board(c,b,p,w*T,n);
  else{
   const carved=n%11===1&&!carvings.some(([a,b])=>Math.abs(a-x)<=1&&Math.abs(b-y)<=1);
   if(carved)carvings.push([x,y]);
   stone(c,b,id,p,w*T,n,carved);
  }
  c.restore();
 }
 const trim=map.secret?
  [[p[1]+'94',8],[p[7]+'cb',5.7],[p[2],4],[p[6]+'b8',1.9]]:
  [[p[6]+'5b',9.8],[p[0]+'66',8.1],[p[1]+'b2',6.5]];
 for(const [color,width]of trim){
  c.lineWidth=width;c.strokeStyle=color;c.stroke(rim);
 }
 c.restore();
}
