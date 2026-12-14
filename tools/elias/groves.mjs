import {sprite,ink,white,butter,gold,bark,leaf,jade,stone,plum} from './pixel.mjs';

const mint=['354852','32665b','3b896c','59ad6c','81cd6b','b0e882','e2fca2'];
const pond=['354556','385c6a','39807c','50ac90','79c593','ace19c','e4f995'];
const ash=['46324d','563c5c','6e496e','854367','b15b73','e58979'];
// A bough is a single curved mass. Interrupted leaf tips along the lower rim,
// broad midtones in the centre, a few paired lights only on the sun-facing side.
function bough(p,x,y,r,b,pal,tone,flip=false){
 const {oval,stamp}=p;
 oval(x,y,r,b,pal[tone-2]);
 oval(x-1,y-1,r-1,b-1,pal[tone-1]);
 oval(x-1,y-2,r-2,b-2,pal[tone]);
 const light=pal[Math.min(tone+1,pal.length-1)];
 // Short overlapping sprays break up the round, concentric bands.
 const wide=r>=8;
 stamp(x-r+2,y-4,wide?'---11--/11-111-/111--1-/-1-----':'--11-/111--/11---',[null,light],flip);
 if(tone>=4)stamp(x+1,y-2,'-11-/11--',[null,light],!flip);
 stamp(x-r+1,y,'-11---/111-1-/--122-/---2--',[null,pal[tone],pal[tone-1]],flip);
 for(const i of [-1,0,1]){
  const k=x+i*(r-3)-2,a=y+b-(i===0?3:5);
  stamp(k,a,i===0?'-1---/1112-/-122-/--2--':'-112-/1122-/-22--',[null,pal[tone-1],pal[tone-2]],i===1);
 }
}
function trunk(p,x,y,lean=0){
 const {line,box,stamp}=p;
 for(let i=-4;i<=4;i++)line(x+i,y-1,x+i+lean,y-14,bark[[1,2,3,2,2,2,1,1,0][i+4]]);
 stamp(x-10,y-7,'------222232111------/------322232111------/-----33211221111-----/----3321122211111----/---3321123211112211--/-2322112321111112211-/22111123211-----11221/------211-----------1',bark);
}
export function fruit(p,x,y){
 p.stamp(x-3,y-4,'---0-11/-11o11-/-23223-/2433321/2333221/1322211/-11111-/-0--0--',{0:ink,1:'9c3140',2:'f34a39',3:'ff8a48',4:white,o:bark[2]});
}
function tree(name,pal,lean=0,apples=false){
 const p=sprite(name,39,42),{oval,stamp,rim}=p;
 trunk(p,19,40,lean);
 oval(19,19,16,11,pal[1]);
 // Lower lobes hang over the trunk, so the canopy reads as a cluster
 // rather than a flat row of leaf stamps.
 for(const [x,y,r] of [[7,22,5],[13,26,6],[23,27,6],[31,23,5]]){
  oval(x,y,r,r,pal[1]);oval(x-1,y-1,r-1,r-1,pal[2]);
 }
 // Clustered shoulders break the silhouette. Keep the overlap shadows cool.
 for(const [x,y,r,b,t] of [[8,23,7,7,3],[19,25,8,8,3],[30,22,7,7,3],[8,15,7,7,4],[29,15,8,8,4],[18,19,9,8,4],[11,10,7,7,4],[25,11,8,8,4],[18,8,8,7,5]]){
  bough(p,x+Math.round(lean*(20-y)/18),y,r,b,pal,t,x>17);
 }
 if(apples)for(const [x,y]of [[6,20],[15,13],[28,18],[20,26]])fruit(p,x,y);
 if(name==='willow')for(const [x,y,h] of [[3,19,11],[6,21,14],[10,23,8],[27,21,10],[31,17,16],[34,19,10]]){
  for(let i=0;i<h;i+=3)stamp(x-1,y+i,'-3-/342/32-/-2-',pal,i%2);
 }
 rim(pal[0]);
}
tree('oak',leaf);tree('oakLean',mint,3);tree('alder',pond,-2);
tree('orchard',leaf,-1,true);tree('willow',pond,1);
for(const name of ['youngOak','orchardLow','hedge','hedgeBloom','heath','roundBush']){
 const young=name==='youngOak',fruiting=name==='orchardLow',tall=young||fruiting;
 const p=sprite(name,tall?29:27,tall?31:15),pal=name==='heath'?ash:leaf;
 if(tall)trunk(p,14,29,1);
 for(const [x,y,r,b,t]of (tall?[[9,14,8,7,3],[19,15,8,7,3],[18,10,8,6,4],[10,10,8,6,4],[14,8,8,7,5]]:[[7,8,6,5,4],[19,8,6,5,4],[13,7,7,6,5]]))bough(p,x,y,r,b,pal,Math.min(t,pal.length-1),x>14);
 if(fruiting){fruit(p,9,13);fruit(p,21,16);}
 if(name==='hedgeBloom')for(const x of [5,12,20])p.stamp(x-2,x===12?4:7,'--1--/-111-/11211/-111-/--1--',[null,white,gold]);
 p.rim(pal[0]);
}
for(const name of ['fir','firLean','ashfir','ashLean']){
 const dead=name.startsWith('ash'),lean=name.endsWith('Lean')?1:0,p=sprite(name,31,44),pal=dead?ash:pond;
 trunk(p,15,42,0);
 for(let layer=0;layer<4;layer++){
  const y=21-layer*6,r=13-layer*2,x=15+lean*layer;
  // Drooping tips in staggered fans. The lower tier carries the shadow.
  for(let i=-r;i<=r;i++){
   const d=Math.abs(i),t=y+Math.floor(d*.72),tip=(d+(i>0?1:3)+layer)%6;
   const bottom=y+10+(tip<2?1:tip===4?-1:0)-Math.max(0,d-r+2);
   const length=bottom-t+1;if(length<1)continue;
   p.box(x+i,t,1,length,pal[1]);
   p.box(x+i,t,1,length-1,pal[i>3?2:3]);
   if(length>3)p.box(x+i,t,1,Math.min(length-2,i<=1?4:2),pal[i<=1?4:3]);
  }
  // Round off the tips of each skirt while leaving a tapered treetop.
  if(!dead){
   for(const j of [-1,0,1]){
    const a=x+j*Math.round(r*.62),b=y+(j?8:7);
    p.oval(a,b,Math.floor(r*.32),3,pal[1]);
    p.oval(a,b-1,Math.floor(r*.32),3,pal[j>0?2:3]);
    p.oval(a-1,b-2,Math.floor(r*.24),2,pal[j>0?3:4]);
   }
  }
  if(!dead)for(const offset of [-r+4,-2,3]){
   const a=x+offset,b=y+Math.floor(Math.abs(offset)*.72)+1;
   p.stamp(a-1,b,'--1-/-11-/11--',[null,pal[offset<0?5:4]]);
  }
 }
 p.rim(pal[0]);
}
for(const name of ['snag','splitSnag']){
 const p=sprite(name,31,37),s=name==='snag'?1:-1;
 trunk(p,15,35,-3*s);
 for(const [x,y,u,v,w]of [[0,30,-4,16,7],[-4,16,0,6,5],[0,7,-2,2,3],[-3,20,-11,15,4],[-11,15,-12,10,2],[-3,18,7,12,4],[7,12,10,5,3],[7,12,13,12,2],[0,7,4,4,2]]){
  for(let i=0;i<w;i++)p.line(15+s*x+i-w/2,y,15+s*u+i-w/2,v,[ash[4],ash[3],ash[2],ash[1]][Math.min(3,i)]);
 }
 p.rim(ash[0]);
}
for(const name of ['limestone','basalt','crag','basaltCrag']){
 const big=name.toLowerCase().includes('crag'),p=sprite(name,big?31:19,big?21:14),pal=name.toLowerCase().includes('basalt')?stone:['454055','786478','a58177','caaa80','f3d697','fff6c1'];
 function rock(x,y,r){
  const h=Math.ceil(r*.53);
  p.oval(x,y+h,r,h,pal[1]);
  p.oval(x-1,y+h-1,r-1,h-1,pal[2]);
  p.oval(x-1,y+Math.floor(h*.68),r-2,Math.floor(h*.68),pal[3]);
  p.oval(x-2,y+Math.floor(h*.53),Math.max(1,r-4),Math.max(1,Math.floor(h*.36)),pal[4]);
  if(r>=7){
   p.line(x+1,y+2,x-1,y+h,pal[2]);p.line(x-1,y+h,x+1,y+h+1,pal[2]);
   p.box(x+3,y+h+1,2,1,pal[1]);
  }
  p.box(x-Math.floor(r*.52),y+1,Math.ceil(r*.46),1,pal[5]);
  if(r>5){p.dot(x-2,y+2,pal[5]);p.box(x+2,y+h,2,1,pal[3]);}
 }
 if(big){rock(13,1,10);rock(22,10,7);rock(6,13,5);}else{rock(8,2,7);rock(13,7,4);}
 p.rim(pal[0]);
}
for(const name of ['stump','log','rootMass','rootArch']){
 const arch=name==='rootArch',p=sprite(name,arch?45:29,arch?33:17);
 if(arch){
  for(const side of [-1,1])for(let i=0;i<10;i++){
   const col=bark[[1,2,2,3,2,1,1,3,2,1][i]];
   p.line(22+side*(10+i),31,22+side*(8+i),13,col);
   p.line(22+side*(8+i),13,22,10-i,col);
  }
  for(const x of [7,16,30,36])bough(p,x,11,6,5,leaf,4);
 }else{
  trunk(p,14,15);p.oval(14,5,9,4,bark[1]);p.oval(14,4,8,3,bark[4]);p.oval(14,4,5,2,bark[2]);p.oval(14,4,4,1,bark[3]);
 }
 p.rim(ink);
}
