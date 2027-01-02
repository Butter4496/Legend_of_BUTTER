import {libraryArch} from './worldtree-library-arch.js?v=lantern406';
import {brush} from './worldtree-field-miniatures.js?v=petal334';
import {hearthSconces,refugeSconces} from './worldtree-wicks.js?v=promise407';
import {bed,letterTable,bookcase,wallHanging,wallCandle} from './worldtree-interior-details.js?v=bloom337';
import {masonryDepth} from './worldtree-room-backdrop.js?v=bloom337';
import {materialFill} from './worldtree-environment-tiles.js?v=petal334';
import {environmentProp,environmentFurniture,environmentRegional} from './worldtree-environment-art.js?v=petal334';
import {drawWorldObject,OBJECT_EDGE} from './worldtree-object-ink.js?v=round333';
import {alongPassage,distanceToEdge,roadVergeAt} from './worldtree-passages.js?v=lane336';
// All field objects share Butter's top-left light and a pivot on the collision cell.
const T=32, CELL=64, PIVOT=58;
const pieces='grass0 grass1 grass2 stubble daisy ashBloom bulrush lilies campCot nightdesk stove bookbay witchBanner sconce gearbox winchSpool oreCrate mineLamp sluiceWeight mooring breadCart bun coinFace coinSide witchGate fallenLintel singedBooks royalFinger orchardTag fordGauge ridgeCairn workDocket appleTrug freightCase turnoutBody trackInlay letterOpen breadServed ferryShade ferryGlow letterFold docketPaid gateMass'.split(' ');
const index=new Map(pieces.map((key,i)=>[key,i]));
export function craft(c,art,key,x,feet,scale=1){
 if(key==='witchGate')return libraryArch(c,x,feet,scale);
 if(key==='singedBooks'){
  c.save();c.translate(x,feet);c.scale(scale,scale);const b=brush(c);
  b.oval(0,0,17,3.6,'#49263940');
  for(const [u,v,r] of [[-5,-4,.19],[6,-11,-.27]]){
   c.save();c.translate(u,v);c.rotate(r);
   b.path('M-11 -5Q-10 -6 -8 -6H10V5Q10 6 9 6H-9Q-12 6 -12 3Z','#713855','#59304a',.97);
   b.path('M-9 1L9 .7L9 4L-9 4.5Q-10 3 -9 1','#f4cc94');
   b.path('M-7 2.7H6',null,'#b56f58',.51);
   b.path('M-11 2Q-12 0 -10 -6Q-9 -7 -7 -7H10Q11 -7 11 -5L10 .4Q10 1 8 1H-10Z',v===-4?'#835478':'#ac4e5b','#5d3149',.94);
   b.path('M-8 -6L-9 1M8 -5H-5L-6 -.5M1 -5L4 -3L1 -1L-2 -3Z',null,'#ffd68d',.65);
   b.path('M-6 3H-3L-2 9L-4 7L-6 9Z',v===-4?'#b94860':'#497f78','#6d4453',.55);
   b.oval(1,-3,1,.72,'#ffea99');c.restore();
  }
  c.restore();return;
 }
 if(key==='bookbay')return bookcase(c,x,feet,scale);
 if(key==='witchBanner')return wallHanging(c,x,feet,scale);
 if(key==='sconce')return wallCandle(c,x,feet,scale);
 if(key==='campCot')return bed(c,x,feet,true);
 if(key==='nightdesk')return letterTable(c,x,feet,scale);
 if(key==='bun'&&environmentProp(c,art,'bread',x,feet,scale))return;
 if(environmentProp(c,art,key,x,feet,scale)||environmentFurniture(c,art,key,x,feet,scale)||environmentRegional(c,art,key,x,feet,scale))return;
 const i=index.get(key),size=Math.round(CELL*scale);
 // Light pools and track markings remain part of the ground/effects treatment.
 const paint=key==='ferryGlow'||key==='ferryShade'||key==='trackInlay'?(...args)=>c.drawImage(...args):(...args)=>drawWorldObject(c,...args);
 paint(art.craft,i%8*CELL,Math.floor(i/8)*CELL,CELL,CELL,Math.round(x-size/2),Math.round(feet-PIVOT*scale),size,size);
}
const fieldGoods={
 sign:['royalFinger',.91],orchardPost:['orchardTag',.91],fordSign:['fordGauge',.89],falls:['fordGauge',.93],
 foot:['ridgeCairn',.92],trailCairn:['ridgeCairn',.92],fruitCrate:['appleTrug',.79],
 ferryRing:['mooring',.9],cot:['campCot',1],breadCart:['breadCart',.95]
};
export function fieldProp(c,s,art,kind,x,feet,scale){
 const prop=fieldGoods[kind];if(!prop)return false;
 let [key,size]=prop;
 if(kind==='breadCart'&&s.purse.bun)key='breadServed';
 craft(c,art,key,x,feet,scale??size);return true;
}
export function rect(c,x,y,w,h,fill){c.fillStyle=fill;c.fillRect(Math.round(x),Math.round(y),w,h);}
// A side opening shows the floor between its jambs. The visible tread ends
// at the lip of the wall in the same direction as the step that crosses it.
export function sideDoor(c,x,y,face,locked,pal){
 c.save();c.translate(Math.round(x),Math.round(y));c.scale(face==='left'?-1:1,1);
 const b=brush(c),ink='#523c52',trim='#efb46d',lit='#fff2bc';
 // The angled sill is one inset slab. Short joints lean with the doorway.
 b.oval(4,9,22,6.3,'#36213d4a');
 b.path('M-17 5L16 -5L22 1V6L-12 17Q-17 18 -18 15L-19 8Z',pal.shade,ink,.9);
 b.path('M-18 6L15 -5Q19 -6 20 -3L21 3L-12 14Q-18 15 -18 12L-19 8Z',pal.floor,ink,.88);
 b.path('M-17 7L5 .5M-13 13L16 3.6',null,pal.light,1.15);
 b.path('M-10 4L-8 12M-2 1L0 9M6 -1L8 7',null,pal.edge,.77);
 b.path('M.3 4V-13Q-.4 -29 13 -34Q24 -34 23 -20V1Z',pal.stone,ink,1.04);
 b.path('M4 -13Q3 -24 13 -28Q19 -29 19 -18V.2L5 5Z','#392939',ink,.82);
 b.path('M0 -16Q2 -30 13 -34Q22 -35 23 -21L18 -19Q18 -30 11 -26Q6 -23 6 -15Z',pal.light,ink,.86);
 b.path('M1.5 -18Q4 -30 12 -32',null,lit,1.28);
 b.path('M8 -33Q12 -36 15 -34L14 -28L10 -26Z',trim,ink,.76);
 b.path('M10 -33L13 -34L12 -30Z',lit);
 for(const [a,y]of [[3,-16],[20,-21]]){
  b.box(a-3,y,6.5,23,1.9,pal.stone,ink,.9);
  b.box(a-2.15,y+2,1.9,17,.9,pal.light);
  for(const v of [y-2,y+18]){
   b.box(a-4.6,v,9.2,5.3,1.67,trim,ink,.94);
   b.box(a-3.55,v+.71,6.6,1.52,.76,lit);
  }
 }
 if(locked){
  for(const a of [9,14])b.box(a-1.2,-20,2.4,22,1.15,'#d4bdb4',ink,.76);
  b.box(3,-10,18,5.5,1.9,'#cc565b',ink,.96);
  b.path('M12 -12L16 -7L12 -3L8 -7Z','#ffdc78',ink,.8);
 }
 c.restore();
}
export function polygon(c,points,fill,edge){
 c.beginPath();c.moveTo(...points[0]);for(const p of points.slice(1))c.lineTo(...p);c.closePath();c.fillStyle=fill;c.fill();
 if(edge){c.lineWidth=OBJECT_EDGE;c.lineJoin='round';c.strokeStyle=edge;c.stroke();}
}
export function stroke(c,points,color,width=1){
 c.beginPath();c.moveTo(...points[0]);for(const p of points.slice(1))c.lineTo(...p);c.strokeStyle=color;c.lineWidth=width;c.stroke();
}
export function sample(x,y){const n=Math.imul(x+57,374761393)+Math.imul(y+89,668265263);return Math.imul(n^(n>>>13),1274126177)>>>0;}
const sides=[[0,-1],[1,0],[0,1],[-1,0]];
function edgePoint(x,y,side,along,inset){
 if(side===0)return [x+along,y+inset];
 if(side===1)return [x+T-inset,y+along];
 if(side===2)return [x+T-along,y+T-inset];
 return [x+inset,y+T-along];
}
// Corners curve only on the exposed pair of edges. Neighbouring walkable tiles
// still share the complete edge. The player always stands inside this silhouette.
export function banks(c,map,solidGround,col,depth,passages=[]){
 const extensions=new Set();
 for(const e of passages){
  const length=e.road?distanceToEdge(map,e):4;
  for(let i=1;i<=length;i++){
   const p=alongPassage(e,i);extensions.add(p.x+','+p.y);
   // A walkable shoulder continues across the seam too. Keep the rocky lip
   // on the sides of a wide road, out of all three crossing lanes.
   if(e.road&&length===1)for(const side of [-1,1]){
    const dx=(p.y-e.y)*side,dy=(p.x-e.x)*side;
    if(roadVergeAt(map,{x:e.x+dx,y:e.y+dy})===e)extensions.add((p.x+dx)+','+(p.y+dy));
   }
  }
 }
 const land=(x,y)=>solidGround(x,y)||extensions.has(x+','+y);
 const clip=new Path2D(),edges=[];
 for(let ty=-1;ty<=map.tiles.length;ty++)for(let tx=-1;tx<=map.tiles[0].length;tx++){
  if(!land(tx,ty))continue;const x=tx*T,y=ty*T;
  const exposed=sides.map(([a,b])=>!land(tx+a,ty+b));
  if(!exposed.some(Boolean)){clip.rect(x,y,T,T);continue;}
  const loop=[];
  for(let side=0;side<4;side++){
   const k=sample(tx+side*19,ty),start=exposed[side]&&exposed[(side+3)%4]?9+k%3:0,end=exposed[side]&&exposed[(side+1)%4]?T-9-k%3:T;
   const pts=[edgePoint(x,y,side,start,0)];
   if(exposed[side]){
    const left=start+3+(k>>>2)%2,right=end-3-(k>>>4)%2,mid=Math.floor((left+right)/2);
    pts.push(edgePoint(x,y,side,left,1),edgePoint(x,y,side,mid,1+(k>>>7)%2),edgePoint(x,y,side,right,(k>>>9)%2));
   }
   pts.push(edgePoint(x,y,side,end,0));loop.push({side,pts,start});
   if(exposed[side])edges.push({pts,side,k});
  }
  clip.moveTo(...loop.at(-1).pts.at(-1));
  for(const {side,pts,start} of loop){
   if(start)clip.quadraticCurveTo(...edgePoint(x,y,side,0,0),...pts[0]);
   for(let i=1;i<pts.length;i++)clip.lineTo(...pts[i]);
  }
  clip.closePath();
 }
 c.save();c.translate(0,depth+1.15);c.fillStyle=col.dark;c.fill(clip);c.translate(0,-1.15);c.fillStyle=col.rock;c.fill(clip);
 c.translate(0,-depth+1.35);c.fillStyle=col.lip;c.fill(clip);c.restore();
 for(const {pts,side,k} of edges){
  if(side!==2)continue;
  const [x,y]=pts[2];
  if(k%3!==0)stroke(c,[[x+3,y+3],[x+1,y+Math.max(4,depth-2)],[x-3,y+depth]],col.dark,.74);
  if(k%3===1)stroke(c,[[x+5,y+3],[x+9,y+2],[x+13,y+3]],col.lip);
  if(col.foam&&k%4!==0)stroke(c,[[x-9,y+depth+4],[x-4,y+depth+5],[x+2+(k>>>3)%8,y+depth+5]],col.foam);
 }
 return {clip,edges,foam:col.foam,lip:col.lip};
}
export function bankRim(c,{edges,foam,lip},color){
 for(const {pts,side,k} of edges){
  const [x,y]=pts[2],[a,b]=sides[side];
  if(foam){
   // A thin unbroken grass lip follows the real contour. Cut-in tufts and
   // glints vary by bank segment without extending the walkable floor.
   c.save();c.lineCap='round';c.lineJoin='round';
   stroke(c,pts.map(([u,v])=>[u-a*.5,v-b*.5]),lip,1.3);
   stroke(c,pts.slice(1,4).map(([u,v])=>[u-a*1.6,v-b*1.6]),color,1.05);
   if(side%2){
    const flank=pts.map(([u,v],i)=>[u+a*(i===2?2+k%3:i===0||i===pts.length-1?1.35:2),v+1.2]);
    stroke(c,flank,'#57445694',3.5);
    stroke(c,flank.slice(1,4),'#be8465',2.2);
    stroke(c,pts,lip,1.4);
    if(k%3)stroke(c,[[x+a*6,y-5],[x+a*7,y+1],[x+a*6,y+5]],foam,.92);
   }
   c.restore();
  }
  if(k%5!==1)continue;
  c.save();c.translate(x-a*2,y-b*2);c.rotate(side*Math.PI/2);
  const pen=brush(c);
  pen.path('M-5 1Q-2 2 3 .5',null,color,.91);
  if(k&1)pen.path('M-2 3Q1 3 4 2',null,color,.73);
  c.restore();
 }
}
const wildflowers={
 witch:[['ashBloom',[[8.1,4.8],[14.8,5],[7.5,9.7],[14.1,11.4],[18.2,8.55]]],['singedBooks',[[10.5,5.25],[12.45,4.65]]]],
 hub:[['daisy',[[4.3,6.8],[8.2,8.9],[10.2,4.4],[14.2,5.25],[16.3,7.15],[13.25,12.6],[20.5,6.5]]],['bulrush',[[21.9,2],[22.6,2.5]]]],
 works:[['gearbox',[[17.1,4.15],[8.45,4.2]]],['winchSpool',[[17.5,13.8],[9.2,9.45]]]],
 falls:[['bulrush',[[14.4,7.45],[14.2,9.25],[11.7,8.55],[11.65,10.9],[15.05,12.5],[6.5,11.25]]],['lilies',[[12.05,12.75],[11.9,9.1],[13,4.75]]],['daisy',[[16.2,5.5],[9.5,5.1],[8,10.5]]]],
 lake:[['bulrush',[[11.8,8.6],[5.55,7.4],[20.3,13.8]]],['lilies',[[9.5,7.5],[12.6,7.65],[18.1,7.9],[17.75,13.8],[4.85,8.4]]],['daisy',[[13,12.7],[8.1,10.6]]],['mooring',[[18.3,7.8]]]],
 foot:[['daisy',[[7.1,7.5],[8.2,5.4],[13.6,4.6],[15.3,7.8],[20.2,10.6]]]],
 hearth:[['sconce',hearthSconces]]
};
export function localDetails(c,map,art){
 for(const [piece,places] of wildflowers[map.id]||[])for(const [x,y] of places){
  craft(c,art,piece,(x+.5)*T,(y+.79)*T,piece==='winchSpool'?.83:1);
 }
}
export function shaft(c,map,door,locked){
 const x=(door.x+.5)*T,y=(door.y+.5)*T;c.save();c.translate(x,y);
 const open=map.id==='works',across=door.face==='left'||door.face==='right',side=door.face==='left'?-1:1;
 if(across)c.scale(side,1);
 if(open){
  polygon(c,[[-20,-6],[-14,-14],[11,-16],[20,-11],[20,10],[13,15],[-16,15],[-20,10]],'#847866','#585951');
  polygon(c,[[-15,-6],[-10,-11],[11,-12],[16,-8],[16,9],[10,12],[-14,11]],'#42494a','#716c60');
  for(const dx of [-17,16]){
   rect(c,dx-2,-14,4,26,'#665a51');rect(c,dx-1,-14,2,23,'#c8ab7e');
   rect(c,dx-3,-15,6,4,'#7e7b69');rect(c,dx-2,-15,4,2,'#e1c396');
  }
 }else{
  // A recessed gallery cut into a wall; the feet of its jambs flank the traversable cell.
  polygon(c,[[-21,9],[-21,-10],[-17,-20],[-9,-25],[8,-25],[17,-21],[21,-12],[21,9],[15,13],[-14,13]],'#827b70','#424c4c');
  polygon(c,[[-14,9],[-14,-9],[-11,-16],[-6,-20],[7,-20],[12,-16],[15,-9],[15,9]],'#394447');
  for(const [dx,dy] of [[-19,-9],[-16,-18],[-7,-23],[5,-23],[14,-18],[17,-9]]){
   rect(c,dx,dy,5,3,'#a59a85');rect(c,dx+1,dy,3,1,'#c5b898');
  }
  for(const dx of [-18,16]){rect(c,dx,-8,4,18,'#756f63');rect(c,dx,-8,2,16,'#a0947d');}
 }
 if(locked){
  for(let i=0;i<4;i++){
   const py=-11+i*6;rect(c,-13,py,27,5,'#738384');rect(c,-12,py,25,1,'#a8af99');rect(c,-11,py+2,2,1,'#b5b69e');
  }
  stroke(c,[[-12,9],[12,-7]],'#675e55',4);stroke(c,[[-12,8],[12,-8]],'#b4926d',2);
  rect(c,-3,-3,7,7,'#795e54');rect(c,-2,-3,5,3,'#dbb779');
 }else if(across){
  polygon(c,[[-14,10],[-4,1],[11,1],[17,5],[6,12]],'#998d76');
  for(let i=0;i<3;i++)stroke(c,[[-8+i*6,10],[-3+i*6,4]],'#c3b395',2);
 }else{
  for(let i=0;i<5;i++){const py=-8+i*4,w=8+i;rect(c,-w,py,w*2+1,4,['#505959','#686f66','#878877','#a6a18a','#b5ab8f'][i]);
   rect(c,-w,py,w*2+1,1,['#767d72','#8d9483','#a7aa91','#bcbaa0','#d6c8a6'][i]);}
 }
 c.restore();
}
function timber(c,clip,art){
 c.save();c.clip(clip);rect(c,0,0,800,544,'#a88874');
 const material=materialFill(c,art,'wood');
 if(!material)for(let row=0;row<46;row++){
  const y=row*12;rect(c,0,y,800,1,'#8a7066');rect(c,0,y+1,800,1,'#b9987e');
  for(let x=(row%3)*19-57;x<800;x+=57){const k=sample(x,row);rect(c,x,y+1,1,11,'#927569');
   if(k%3===0)stroke(c,[[x+7,y+6],[x+14,y+5],[x+22,y+5],[x+27,y+6]],'#b7977f');
   if(k%5===0)stroke(c,[[x+34,y+7],[x+39,y+6],[x+45,y+6]],'#987d6f');}
 }
 c.restore();
}
function runner(c,x,y,w,h,color,trim){
 c.save();c.translate(x,y);
 const b=brush(c);
 b.box(1,2,w,h,5,'#61394748');
 for(let a=5;a<w-2;a+=4)for(const v of [-2,h-2])b.box(a-1,v,2,a%3?4:5,1,'#e8ba93');
 b.box(0,0,w,h,5,'#754b63','#644457',1.05);
 b.box(2,2,w-4,h-4,3.8,color);
 b.box(4.5,4.5,w-9,h-9,3,null,trim,1.25);
 for(const edge of [1,-1]){
  c.save();c.translate(w/2,edge>0?7:h-7);c.scale(1,edge);
  b.path('M-10-3Q-2-3 0 2Q2-3 10-3M0 0V6',null,'#f3c495',1.1);
  b.path('M-8 3Q-4 1-1 5Q-6 7-8 3 M1 5Q6 0 8 3Q5 6 1 5','#e7b292');
  c.restore();
 }
 c.restore();
}
export function refugeHouse(c,map,art){
 const floor=(x,y)=>map.tiles[y]?.[x]==='.',clip=new Path2D();
 masonryDepth(c,'timber');
 for(let y=0;y<map.tiles.length;y++)for(let x=0;x<map.tiles[0].length;x++)if(floor(x,y)){
  const a=x*T,b=y*T;clip.rect(a,b,T,T);
  if(!floor(x,y-1)){
   rect(c,a,b-29,T,31,'#745e68');rect(c,a,b-31,T,4,'#514653');
   rect(c,a,b-27,T,3,'#b09080');rect(c,a,b-23,T,16,'#937782');
   for(let i=0;i<2;i++){
    const xx=a+i*16;rect(c,xx,b-22,1,13,'#806672');
    if((x+i)%4===0)stroke(c,[[xx+4,b-11],[xx+8,b-16],[xx+11,b-12]],'#a88a90');
   }
   rect(c,a,b-8,T,8,'#86695f');rect(c,a,b-8,T,2,'#bd9b7d');rect(c,a,b-2,T,3,'#5c5158');
   if(x%3===1){rect(c,a+3,b-29,5,28,'#6d5759');rect(c,a+4,b-27,2,25,'#b19178');}
  }
  if(!floor(x-1,y)){rect(c,a-5,b-2,5,34,'#705d63');rect(c,a-3,b,2,32,'#bd9b7d');}
  if(!floor(x+1,y)){rect(c,a+32,b-2,5,34,'#65535c');rect(c,a+32,b,2,32,'#a98b77');}
  if(!floor(x,y+1)){rect(c,a,b+32,T,10,'#5f5158');rect(c,a,b+32,T,2,'#bc9b80');rect(c,a,b+36,T,2,'#82685f');}
 }
 timber(c,clip,art);
 runner(c,206,176,89,55,'#945f79','#deb28e');runner(c,470,165,91,58,'#945f79','#deb28e');
 runner(c,379,288,42,125,'#a56879','#e4b38a');
 for(const [piece,x,feet,scale] of [['bookbay',219,126,.86],['bookbay',266,126,.86],['witchBanner',316,121,1.05],...refugeSconces.map(x=>['sconce',x,189,.9]),['bookbay',493,125,.88],['witchBanner',553,119,1.05],['stove',176,179,.9]]){
  craft(c,art,piece,x,feet,scale);
 }
}
