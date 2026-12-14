// Ground-anchored environment cells. All parts use the same upper-left key
// light and a single-pixel silhouette, including the smallest working parts.
import {sprite,ink,white,butter,gold,bark,stone,plum,jade,cream,leaf} from './pixel.mjs';
const iron=['302841','464367','62668c','8c9fb5','bde0db','fffbd4'];
const brass=['4b2c43','954249','d77335','f5ab32','ffdf6a','fff8cc'];
const blue=['302658','444890','297bbb','4bb9db','90eff0','edffdf'];
const red=['582340','8c2c4c','c54251','f26a55','ffb375','ffedb2'];
const wood=[...bark,white];
let b,l,d,o,soft,rim;
function cell(name,w,h,pivot=h-1){
 ({box:b,line:l,dot:d,oval:o,softBox:soft,rim}=sprite(name,w,h,Math.floor(w/2),pivot));
}
function panel(x,y,w,h,p){
 const r=Math.min(4,Math.floor(Math.min(w,h)/3));
 soft(x,y,w,h,r,p[0]);soft(x+1,y+1,w-2,h-2,r-1,p[1]);soft(x+1,y+1,w-3,h-3,r-1,p[3]);
 const a=Math.max(1,r-1);
 b(x+a,y+1,w-2*a-1,1,p[4]);b(x+1,y+a+1,1,h-a-3,p[4]);
 b(x+a+1,y+h-3,w-2*a-2,1,p[2]);d(x+a,y+1,p[5]);
}
function orb(x,y,a,p){
 o(x,y,a,a,p[0]);o(x,y,a-1,a-1,p[2]);o(x,y-1,a-1,a-2,p[3]);o(x-1,y-1,Math.max(0,a-2),Math.max(0,a-3),p[4]);d(x-1,y-1,white);
}
function gem(x,y,r,p){
 for(let i=-r;i<=r;i++){
  const span=r-Math.abs(i);
  b(x-span,y+i,span*2+1,1,p[0]);
  if(span){b(x-span+1,y+i,span*2-1,1,p[i<0?4:2]);b(x-span+1,y+i,span,1,p[i<0?5:3]);}
 }
}
function plank(x,y,w,h,p=wood){
 panel(x,y,w,h,p);
 for(let j=y+4;j<y+h-3;j+=4){
  b(x+1,j,w-2,1,p[1]);b(x+2,j+1,w-5,1,p[4]);b(x+(j%3)+2,j-1,Math.floor(w/3),1,p[2]);
 }
 for(const a of [x+2,x+w-3]){d(a,y+2,white);d(a,y+h-3,p[0]);}
}
function flask(x,y,p){
 b(x-2,y-6,5,4,ink);b(x-1,y-6,3,4,p[4]);b(x-2,y-7,5,2,wood[1]);b(x-1,y-7,3,1,wood[4]);
 orb(x,y,4,p);b(x-2,y-1,5,1,p[5]);d(x-2,y-2,white);b(x-1,y+2,3,1,p[1]);
}
function candles(x,y){
 for(const [a,h]of [[-5,5],[0,8],[5,4]]){
  b(x+a-1,y-h,3,h,cream[3]);b(x+a-1,y-h,2,h,white);
  o(x+a,y-h-2,1,2,gold);b(x+a,y-h-3,1,3,white);
 }
 panel(x-8,y,17,4,brass);
}
function roof(x,y,w,h,p){
 const m=Math.floor(w/2);
 for(let i=0;i<h;i++){
  const a=Math.floor(m*(1-i/h)**.78);
  b(x+a,y+i,w-a*2,1,p[[4,3,3,2,1][i%5]]);
  b(x+m,y+i,Math.max(0,m-a),1,p[[3,2,2,1,0][i%5]]);
  b(x+a,y+i,2,1,p[4]);
  if(i%5===3)for(let j=a+3;j<w-a-2;j+=5)d(x+j,y+i,p[1]);
 }
 b(x,y+h,w,2,p[0]);b(x+1,y+h,w-2,1,p[3]);b(x+3,y+h+2,w-6,1,p[1]);
}
function arch(x,y,r,h,p){
 o(x,y,r,r,p[0]);b(x-r,y,2*r+1,h,p[0]);
 o(x,y,r-1,r-1,p[3]);b(x-r+1,y,2*r-1,h-1,p[3]);
 o(x,y,r-3,r-3,ink);b(x-r+3,y,2*r-5,h,ink);
 for(const j of [-1,1]){
  const a=x+j*(r-1);b(a-1,y,2,h-1,p[j<0?4:2]);
  panel(a-2,y-2,5,4,p);panel(a-2,y+h-4,5,4,p);
 }
 gem(x,y-r+1,3,brass);b(x-r+4,y+h-2,2*r-7,2,p[2]);b(x-r+4,y+h-2,2*r-7,1,p[4]);
}
function bell(x,y,p){
 b(x-1,y-10,3,3,p[2]);o(x,y-4,5,5,p[1]);o(x-1,y-4,4,4,p[3]);b(x-3,y-6,2,6,p[4]);
 b(x-5,y-4,11,5,p[2]);b(x-4,y-4,6,4,p[3]);b(x-3,y-5,2,5,p[5]);o(x,y+3,2,2,p[2]);panel(x-7,y,15,4,p);
}
function leafPair(x,y,p){
 for(let j=0;j<6;j++){
  b(x-j-1,y-j,Math.min(4,7-j),1,p[3]);b(x+j,y-j-1,Math.min(3,6-j),1,p[4]);
 }
 l(x,y,x-5,y-4,p[1]);l(x,y,x+5,y-5,p[2]);
}
function chipped(x,y,r,h,p){
 for(let j=0;j<h;j++){
  const t=(j+.5)/h,w=Math.max(1,Math.round(r*Math.sqrt(1-(2*t-1)**2)));
  const a=x-w,z=x+w;
  b(a,y+j,2*w,1,p[1]);b(a+1,y+j,w+Math.floor(w*.33),1,p[2]);
  if(j<h*.65)b(a+1,y+j,w-1,1,p[3]);
  if(j<h*.26)b(a+2,y+j,Math.max(1,w-1),1,p[4]);
  if(j<4)d(a+1,y+j,p[5]);
  if(j>h*.78)b(a,y+j,z-a,1,p[1]);
 }
}
function drum(x,y,w,h,p){
 b(x-w,y,2*w+1,h,p[1]);o(x,y+h,w,3,p[0]);o(x,y+h-1,w-1,3,p[2]);
 b(x-w+1,y,w+2,h,p[3]);b(x-w+2,y,2,h,p[4]);b(x+w-2,y,2,h,p[2]);
 o(x,y,w,4,p[0]);o(x,y,w-1,3,p[4]);o(x,y,w-3,2,p[1]);
}
function wheel(x,y,r,p){
 o(x,y,r,r,ink);o(x,y,r-1,r-1,p[2]);o(x,y-1,r-2,r-2,p[4]);o(x,y,r-3,r-3,p[0]);
 for(let i=0;i<8;i++){
  const a=i*Math.PI/4,X=x+Math.round(Math.cos(a)*(r-2)),Y=y+Math.round(Math.sin(a)*(r-2));
  l(x,y,X,Y,p[2]);l(x,y-1,X,Y-1,p[3]);d(X,Y,white);
 }
 orb(x,y,3,brass);
}

// Witch district, infirmary and the library
for(const [id,p] of [['herbalist',plum],['bellArch',plum],['stackDoor',plum],['portal',plum],['marshArch',jade]]){
 cell(id,43,41);
 if(id==='herbalist'){
  plank(3,19,37,20,cream);roof(1,4,41,16,p);roof(5,1,14,13,p);
  panel(29,23,8,10,wood);b(31,25,4,6,plum[1]);b(32,26,1,4,butter);b(34,26,1,4,butter);
  arch(15,30,9,10,wood);flask(33,19,jade);
 }else{
  arch(21,22,16,18,id==='marshArch'?wood:stone);
  if(id==='marshArch'){
   for(const [x,y]of [[5,13],[32,12],[10,9],[26,8]])leafPair(x,y,leaf);
   l(10,12,11,19,leaf[2]);l(32,14,32,23,leaf[1]);orb(11,19,2,brass);
  }else{
   roof(1,1,41,12,p);gem(21,10,4,brass);
   if(id==='bellArch')bell(21,27,brass);
   if(id==='stackDoor')for(const x of [5,34])panel(x,24,4,7,brass);
  }
 }
 rim(ink);
}
for(const [id,w,h]of [['shelves',45,30],['phials',40,23]]){
 cell(id,w,h);panel(1,4,w-2,h-5,wood);roof(1,1,w-2,4,plum);
 for(const y of [8,Math.floor(h/2)+3]){
  const t=Math.floor((h-10)/2);
  b(4,y,w-8,t,plum[0]);
  for(let i=0;i<5;i++){
   const a=6+i*Math.floor((w-8)/5),p=[red,blue,brass,jade,plum][(i+(y%3))%5];
   b(a+1,y+t-6,2,5,p[4]);b(a,y+t-4,4,4,p[2]);b(a+1,y+t-4,2,2,p[4]);d(a+1,y+t-4,white);b(a,y+t-7,3,1,cream[3]);
  }
  b(3,y+t,w-6,1,wood[4]);
 }
 rim(ink);
}
cell('retort',37,34);plank(2,24,33,8);drum(12,24,9,2,iron);
l(13,12,19,3,brass[3]);b(18,3,10,2,brass[2]);l(27,4,31,9,brass[4]);b(30,9,2,8,brass[3]);orb(12,17,8,plum);
o(12,19,6,3,red[2]);b(7,17,11,1,red[4]);b(8,13,2,5,white);b(10,7,4,5,blue[4]);flask(28,20,red);rim(ink);
cell('phial',14,19);flask(7,11,red);b(4,12,6,1,butter);rim(ink);
for(const [id,p]of [['medicine',jade],['phialCase',red]]){
 cell(id,31,24);plank(2,12,27,11);for(let i=0;i<3;i++)flask(7+i*8,10,i===1?plum:p);panel(2,14,27,8,wood);panel(13,14,5,6,brass);rim(ink);
}
for(const id of ['down','up','left','right']){
 cell('trolley_'+id,39,26);
 for(const i of [-1,1])orb(19+i*(id==='down'||id==='up'?10:4),21,3,iron);
 plank(7,11,25,10);for(let i=0;i<3;i++)flask(11+8*i,10,i===1?plum:red);
 panel(7,13,25,7,wood);
 if(id==='up'){
  for(const x of [10,27])panel(x,14,3,9,iron);
  b(10,21,20,2,iron[2]);b(14,21,12,1,brass[4]);
 }else gem(19,16,3,brass);
 if(id==='left'||id==='right'){const a=id==='left'?31:7;l(a,17,id==='left'?37:1,11,brass[3]);}rim(ink);
}
cell('press',34,29);plank(1,19,32,8);for(const x of [6,25])panel(x,6,4,16,wood);panel(4,5,27,5,brass);
b(16,3,3,15,iron[2]);panel(8,16,19,5,iron);b(11,2,12,2,wood[3]);orb(17,3,2,brass);rim(ink);
cell('basin',29,13);drum(14,5,12,3,stone);o(14,5,9,2,blue[3]);b(9,4,7,1,white);rim(ink);
cell('ruin',43,28);plank(3,9,33,16,plum);panel(7,3,6,21,stone);panel(25,12,12,12,wood);
for(const x of [8,27,36])chipped(x,18+(x%4),6,7,stone);l(3,7,37,21,wood[1]);l(3,6,37,20,wood[3]);rim(ink);
cell('ashHeap',39,17);chipped(18,3,10,11,stone);chipped(8,9,7,6,plum);chipped(29,7,8,8,stone);rim(ink);
cell('witchWindow',24,34);arch(12,12,9,20,plum);for(const x of [7,13]){b(x,12,5,16,plum[2]);gem(x+2,20,3,brass);}gem(12,11,4,plum);panel(2,28,20,4,wood);rim(ink);
cell('bell',25,24);bell(12,15,brass);b(11,2,3,5,brass[2]);rim(ink);
cell('ghostBell',25,34);l(8,30,5,11,wood[1]);l(10,30,7,11,wood[2]);l(6,12,14,6,wood[3]);l(14,6,21,8,wood[3]);
b(7,25,3,7,wood[2]);leafPair(9,12,jade);bell(16,19,brass);rim(ink);
cell('candles',25,19);candles(12,14);rim(ink);
cell('witchSeat',31,27);panel(5,7,21,17,wood);o(15,11,9,9,plum[1]);o(15,12,8,8,plum[3]);gem(15,10,4,brass);panel(2,18,27,6,plum);for(const x of [4,25])orb(x,16,3,brass);rim(ink);
cell('witchBanner',17,26);panel(1,1,15,4,brass);b(4,5,9,15,plum[2]);for(let i=0;i<5;i++)b(4+i,20+i,9-2*i,1,plum[1]);gem(8,12,4,brass);rim(ink);
cell('stove',26,27);drum(13,13,10,9,iron);o(13,13,7,2,red[2]);for(const i of [9,13,16]){l(i,13,i+2,8,red[3]);l(i,13,i+1,6-i%3,butter);}b(6,24,15,2,iron[0]);rim(ink);
for(const id of ['sconce','mineLamp']){
 cell(id,13,19);panel(3,9,7,8,brass);if(id==='mineLamp'){
  o(6,4,2,3,iron[2]);panel(1,5,11,9,iron);b(3,7,7,5,brass[3]);b(4,7,4,4,brass[5]);b(7,7,1,5,wood[2]);
 }else{orb(6,8,4,brass);b(6,3,1,5,white);}
 rim(ink);
}
cell('singedBooks',20,12);for(const [x,y,p]of [[1,6,red],[6,3,plum]]){b(x,y,12,5,p[1]);b(x+1,y+1,10,2,cream[4]);b(x,y,11,1,p[3]);}rim(ink);

// Foundry and field machinery
function brace(x,y,w,h,p){
 for(const a of [x+2,x+w-6]){
  panel(a,y,5,h,p);panel(a-2,y+h-5,9,5,iron);d(a+2,y+h-3,butter);
 }
 for(const i of [0,1,2]){
  l(x+5,y+13-i,x+14,y+4-i,p[i+1]);l(x+w-5,y+13-i,x+w-14,y+4-i,p[i+1]);
 }
 panel(x,y,w,6,p);for(let a=x+3;a<x+w-2;a+=6)d(a,y+2,white);
}
for(const id of ['lift','brace','wicket','stair']){
 cell(id,43,35);
 if(id==='stair'){
  arch(21,19,16,15,iron);
  for(let i=0;i<5;i++){b(11-i,18+3*i,21+2*i,3,stone[1]);b(11-i,18+3*i,21+2*i,1,stone[4]);}
 }else{
  brace(1,5,41,28,id==='wicket'?wood:iron);
  if(id==='lift'){
   panel(4,27,36,6,iron);orb(21,6,5,brass);
   for(let x=10;x<35;x+=6)l(x,28,x-3,31,butter);
  }
  if(id==='wicket'){plank(7,12,29,20);for(const x of [10,29])panel(x,13,4,18,wood);l(10,28,30,14,wood[1]);l(10,27,30,13,wood[4]);orb(21,19,3,brass);}
 }
 rim(ink);
}
cell('gate',31,16);for(const a of [2,11,20]){l(a,2,a+8,12,iron[3]);l(a,12,a+8,2,iron[4]);d(a+4,7,butter);}for(const y of [1,11])panel(1,y,29,4,iron);rim(ink);
cell('hopper',38,33);for(const x of [4,29])panel(x,7,5,24,iron);
for(let i=0;i<16;i++){let a=Math.floor(i*.59);b(2+a,7+i,34-2*a,1,iron[2]);b(4+a,7+i,17-a,1,iron[3]);}
for(const x of [8,14,21,29])chipped(x,2+x%4,5,6,cream);panel(1,8,36,5,iron);panel(12,22,14,5,brass);rim(ink);
cell('ore',23,16);for(const [x,y]of [[8,3],[15,5],[6,9]])chipped(x,y,5,6,brass);rim(ink);
cell('bucket',39,23);for(const x of [9,29])orb(x,18,3,iron);panel(6,15,27,4,iron);
for(let i=0;i<10;i++){let a=Math.floor(i*.6);b(2+a,5+i,35-2*a,1,wood[1]);b(4+a,5+i,30-2*a,1,red[2]);b(8+a,5+i,2,1,iron[3]);}
panel(1,2,37,5,iron);gem(20,10,3,brass);rim(ink);
cell('brake',33,25);plank(2,17,29,6);panel(4,7,21,11,iron);
for(let i=0;i<5;i++)panel(5+i*3,6,4,13,cream);wheel(23,12,8,iron);rim(ink);
cell('gauge',29,36);panel(10,20,9,14,iron);panel(5,30,19,5,iron);orb(14,13,12,brass);o(14,13,9,9,cream[5]);
for(let i=-3;i<=3;i++)d(14+8*Math.sin(i*.5),13-8*Math.cos(i*.5),ink);
l(14,14,19,8,red[2]);orb(14,14,2,iron);rim(ink);
cell('hangingLamp',32,36);panel(2,8,5,26,iron);l(3,9,10,2,iron[2]);l(4,9,11,2,iron[4]);b(10,2,13,3,iron[2]);b(21,4,2,9,brass[2]);
orb(22,18,6,brass);o(22,18,4,5,butter);b(21,15,2,6,white);panel(15,11,15,5,iron);panel(18,22,9,4,brass);rim(ink);
cell('desk',35,22);for(const x of [4,26])panel(x,9,5,12,wood);plank(1,4,33,11);b(10,2,15,8,cream[4]);b(11,3,13,6,white);b(13,5,9,1,wood[3]);b(13,7,6,1,wood[3]);rim(ink);
for(const active of [false,true]){
 cell(active?'bowLit':'plate',18,12);panel(1,1,16,10,iron);panel(3,2,12,7,active?jade:brass);
 for(const a of [6,10]){l(a,4,a+2,5,white);l(a+2,5,a,6,white);}rim(ink);
}
cell('insulators',36,21);panel(1,15,34,5,iron);for(const x of [7,18,29]){b(x-1,3,3,14,brass[3]);for(const y of [6,10,14]){o(x,y,4,1,iron[1]);b(x-3,y-1,7,1,blue[4]);}orb(x,4,3,brass);}rim(ink);
for(const id of ['cabinet','battery']){
 cell(id,24,26);panel(1,2,22,22,iron);panel(4,4,16,12,iron);for(const x of [6,10,14])b(x,7,3,7,x===14?jade[4]:iron[0]);
 panel(3,17,18,5,brass);if(id==='battery')gem(12,11,6,blue);rim(ink);
}
cell('pylon',22,34);panel(6,3,10,26,stone);panel(1,1,20,6,stone);panel(3,27,16,6,stone);b(10,9,2,16,stone[4]);rim(ink);
cell('riverMill',35,38);plank(5,7,26,29);roof(1,1,33,10,jade);wheel(17,23,13,wood);rim(ink);
cell('millCup',20,16);drum(10,7,8,4,jade);o(10,7,5,2,blue[4]);l(2,2,11,5,wood[2]);rim(ink);
cell('reedBoat',44,19);o(22,10,20,7,wood[1]);o(22,9,18,6,wood[3]);o(22,9,15,4,wood[0]);
for(const a of [11,19,27])panel(a,5,4,9,wood);l(5,16,36,2,cream[4]);l(5,15,36,1,wood[2]);rim(ink);
cell('mooring',17,22);drum(8,5,5,11,wood);for(let j=8;j<14;j+=2)b(2,j,12,1,cream[4]);orb(12,14,4,iron);o(12,14,2,2,ink);rim(ink);
cell('turnoutBody',22,12);chipped(11,3,10,8,iron);orb(11,6,3,brass);rim(ink);
cell('trackInlay',20,8);for(let i=0;i<4;i++)b(5-i,2+i,14,1,wood[2]);l(5,4,14,4,butter);d(14,3,white);rim(wood[0]);
for(const id of ['workDocket','docketPaid','orchardTag','royalFinger','fordGauge','ridgeCairn']){
 cell(id,22,25);
 if(id==='ridgeCairn')for(let i=0;i<3;i++)chipped(11,7+i*5,4+i*3,6,stone);
 else{
  panel(8,9,6,15,wood);plank(1,3,20,13);
  if(id==='orchardTag'){orb(11,10,4,red);leafPair(10,6,leaf);}
  else if(id==='fordGauge'){for(const y of [6,10]){l(5,y,11,y+2,blue[4]);l(11,y+2,16,y,blue[4]);}}
  else if(id==='royalFinger'){l(5,9,16,9,white);l(13,6,16,9,white);l(13,12,16,9,white);}
  else{b(6,4,10,10,cream[5]);for(const y of [6,8,10])b(8,y,5,1,wood[2]);if(id==='docketPaid')orb(14,12,3,jade);}
 }
 rim(ink);
}
for(const id of ['letterOpen','letterFold']){
 cell(id,18,14);panel(1,3,16,10,cream);
 if(id==='letterOpen'){
  b(3,1,12,8,white);b(5,3,8,1,wood[2]);b(5,5,6,1,wood[2]);
  l(2,6,9,10,wood[1]);l(9,10,15,6,wood[1]);
 }else{l(2,4,9,9,wood[1]);l(9,9,15,4,wood[1]);orb(9,8,2,red);}
 rim(ink);
}
cell('gateMass',27,22);panel(4,5,19,15,iron);panel(1,15,25,6,iron);gem(13,9,5,brass);rim(ink);
for(const side of [false,true]){
 cell(side?'coinSide':'coinFace',9,10);o(4,5,side?1:3,4,brass[2]);o(4,4,side?1:3,3,brass[4]);b(3,2,2,4,brass[3]);d(4,3,white);rim(ink);
}

// Palace glass, ceremonial furniture and the chambers beneath the tree
for(const id of ['font','socket','fountain','altar','spring','cup']){
 const big=id==='fountain'||id==='altar',w=big?41:25,m=Math.floor(w/2);
 cell(id,w,33);
 if(id==='altar'){
  panel(3,10,35,19,stone);panel(1,8,39,6,cream);panel(1,26,39,6,stone);
  for(const x of [5,35]){b(x,3,2,6,white);d(x,2,gold);}
  b(14,10,13,17,jade[2]);gem(20,18,5,brass);leafPair(20,17,leaf);
 }else if(id==='socket'||id==='spring'){
  arch(m,14,9,17,stone);b(m-6,14,13,14,jade[1]);o(m,14,6,5,jade[1]);gem(m,16,5,id==='spring'?blue:brass);
  if(id==='spring'){drum(m,27,10,1,stone);o(m,27,7,2,blue[3]);b(m,20,2,7,blue[4]);}
 }else{
  if(big){drum(m,23,18,5,stone);o(m,23,15,3,blue[3]);b(m-9,22,13,1,white);}
  else panel(m-8,27,17,5,stone);
  panel(m-4,15,9,big?9:14,stone);drum(m,13,10,3,cream);
  o(m,13,7,2,blue[3]);if(id!=='cup'){leafPair(m,12,jade);gem(m,8,3,brass);}
  if(big)for(const i of [-1,1]){l(m+i*7,14,m+i*9,22,blue[4]);d(m+i*10,24,white);}
 }
 rim(ink);
}
cell('teaTable',31,23);for(const x of [5,22])panel(x,12,4,10,wood);drum(15,11,14,3,cream);o(15,11,12,3,white);orb(18,7,4,jade);orb(24,8,2,brass);b(6,9,6,3,plum[2]);b(7,8,4,2,white);rim(ink);
cell('seat',21,13);panel(2,4,17,8,wood);panel(1,2,19,7,red);rim(ink);
cell('lyre',23,27);panel(4,21,15,5,cream);b(10,14,3,9,brass[2]);for(let x=6;x<=16;x+=2)b(x,8,1,8,cream[4]);
for(const i of [-1,1]){l(11+i*9,3,11+i*5,16,gold);l(11+i*8,4,11+i*4,16,butter);orb(11+i*8,4,2,brass);}
panel(4,6,15,4,brass);panel(6,14,11,5,brass);rim(ink);
for(const id of ['leafWindow','seedWindow']){
 cell(id,32,36);arch(16,16,13,19,stone);panel(1,30,30,5,stone);
 for(let y=7;y<30;y++){const a=Math.max(0,14-y);b(7+a,y,19-2*a,1,blue[y%5===0?3:2]);d(8+a,y,blue[4]);}
 if(id==='seedWindow')gem(16,17,8,brass);
 else{leafPair(16,22,leaf);l(13,26,20,12,white);}
 rim(ink);
}
for(const id of ['glassCart','crest']){
 cell(id,37,id==='crest'?17:39);const y=id==='crest'?14:23;
 if(id==='glassCart'){for(const x of [7,29])orb(x,35,3,iron);panel(3,28,31,6,brass);panel(16,14,5,16,brass);}
 for(const i of [-1,1]){
  const p=i===1?plum:jade;
  for(let j=0;j<12;j++){
   const a=18+i*(j+3),h=Math.min(j,11-j,4);
   b(a,y-j-h,1,2*h+1,p[2]);b(a,y-j-h,1,h,p[4]);d(a,y-j,white);
  }
 }
 gem(18,y-3,5,brass);rim(ink);
}
cell('valve',26,20);drum(13,13,11,2,stone);wheel(13,9,8,brass);rim(ink);
cell('winch',32,25);panel(2,15,28,8,wood);for(let x=7;x<23;x+=3)panel(x,7,4,12,cream);wheel(23,10,8,brass);rim(ink);
for(const id of ['grip','bud','liveBud','vent','watchTree']){
 const watch=id==='watchTree',bud=id==='bud'||id==='liveBud',x=watch?21:16,y=watch?37:23;
 cell(id,2*x+1,y+2);
 for(const i of [-1,1]){
  for(let a=0;a<5;a++){
   l(x+i*(12+a),y,x+i*a,y-7,wood[a%4]);
   l(x+i*a,y-7,x+i*(a+2),y-16,wood[a%4]);
   if(!bud){l(x+i*(a+1),y-8,x+i*(a+11),y-19,wood[a%4]);l(x+i*(a+11),y-19,x+i*(a+10),y-23,wood[a%4]);}
   if(watch){l(x+i*a,23,x+i*(a+9),11,wood[a%4]);l(x+i*(a+8),13,x+i*(a+6),4,wood[a%4]);}
  }
 }
 if(bud)leafPair(x,y-15,id==='liveBud'?leaf:plum);
 if(watch){orb(x-1,y-13,7,wood);o(x-1,y-13,5,3,wood[0]);leafPair(x+7,10,jade);leafPair(x-12,16,leaf);}
 if(id==='grip')l(6,8,26,17,red[3]);rim(ink);
}

// The mill roof and water wheel have different outlines at camera distance.
cell('windmill',47,42);plank(7,19,33,21,cream);roof(2,12,43,14,jade);
panel(16,4,15,16,cream);roof(12,1,23,9,jade);arch(24,33,7,8,wood);
for(const x of [9,34]){panel(x,27,5,8,wood);b(x+1,28,3,5,butter);}
orb(23,13,4,brass);rim(ink);
for(const [id,p]of [['madder',plum],['indigo',blue]]){
 cell(id,31,24);for(const x of [2,26])panel(x,1,4,22,wood);
 b(1,4,29,2,wood[2]);b(7,5,18,12,p[2]);
 for(let j=0;j<18;j++){const h=12+j%4;b(7+j,5,1,h,p[2+Number(j%6<3)]);d(7+j,4,cream[5]);d(7+j,h+4,p[4]);}
 gem(16,11,4,brass);rim(ink);
}
for(const id of ['clamp','shears','pedal']){
 cell(id,35,20);plank(1,6,33,12);
 if(id==='clamp'){panel(6,1,5,14,iron);panel(23,2,5,13,iron);panel(9,6,16,8,plum);}
 if(id==='shears'){l(12,12,26,5,white);l(13,8,27,13,iron[4]);orb(10,7,3,brass);orb(10,13,3,brass);}
 if(id==='pedal'){panel(7,4,21,10,brass);b(10,7,15,4,wood[1]);for(const x of [11,14,17,20])b(x,7,1,4,brass[4]);}
 rim(ink);
}
cell('sluicePost',19,28);drum(9,20,8,3,stone);panel(4,6,11,16,stone);panel(1,2,17,6,cream);orb(9,13,4,brass);rim(ink);
cell('sluiceBoard',44,21);plank(1,2,42,17);l(2,15,39,4,wood[1]);l(2,14,39,3,wood[4]);for(const x of [3,37])panel(x,1,4,19,iron);rim(ink);

// Spirit Mountain caverns and the six interactive mechanisms
for(const id of ['stoneIdol','basaltPillar','hotPillar','basaltGroup','flatSlab','mountainSpring','cairn']){
 cell(id,43,39);
 if(id==='flatSlab'){drum(21,27,20,6,stone);o(21,27,17,3,cream[3]);gem(21,27,3,cream);}
 else if(id==='cairn'){for(let j=0;j<4;j++)chipped(21+j%2*3,8+7*j,5+j*3,8,stone);}
 else if(id==='mountainSpring'){chipped(22,15,7,14,stone);drum(21,30,18,3,stone);o(21,30,15,3,jade[3]);l(23,21,25,30,blue[4]);b(14,31,10,1,white);}
 else if(id==='basaltGroup'){for(const [a,k]of [[4,8],[14,4],[25,16],[11,20]]){panel(a,k,11,36-k,iron);o(a+5,k,5,2,stone[3]);b(a+7,k+3,1,28-k,plum[2]);}}
 else{
  const idol=id==='stoneIdol';chipped(21,idol?11:3,idol?17:10,idol?26:34,stone);
  if(idol){o(21,22,10,9,stone[2]);o(20,21,9,8,stone[3]);for(const x of [13,22]){b(x,20,6,2,stone[1]);b(x+2,22,2,2,ink);}b(18,26,5,1,stone[1]);leafPair(20,14,leaf);}
  else if(id==='hotPillar'){l(21,12,17,25,red[3]);l(17,25,24,33,butter);}
  for(const x of [8,34])chipped(x,30,7,7,stone);
 }
 rim(ink);
}
for(const id of ['caveMouth','fireMouth']){
 cell(id,45,36);arch(22,21,18,14,stone);
 for(const x of [6,37])chipped(x,24,6,10,stone);
 for(let j=0;j<4;j++)b(12-j,24+j*3,21+j*2,2,id==='fireMouth'?red[4-j%2]:stone[3-j%2]);rim(ink);
}
for(const lit of [false,true]){
 const tag=lit?'Lit':'Idle',p=lit?jade:brass;
 cell('seal'+tag,17,17);drum(8,11,7,2,iron);gem(8,7,6,p);rim(ink);
 cell('eye'+tag,17,18);chipped(8,4,7,13,iron);o(8,9,6,4,ink);o(8,9,5,lit?1:3,lit?jade[4]:brass[4]);if(!lit)b(7,6,2,7,ink);rim(ink);
 cell('prism'+tag,15,21);panel(1,14,13,6,stone);gem(7,8,7,lit?brass:blue);rim(ink);
 cell('cleat'+tag,17,19);panel(5,8,7,10,wood);o(8,6,6,6,p[1]);o(8,5,6,5,p[3]);o(8,5,5,4,p[4]);o(8,6,4,4,p[1]);o(8,6,4,3,ink);b(5,1,4,1,white);if(lit)for(const y of [10,12,14])b(2,y,13,1,butter);rim(ink);
 cell('rock'+tag,19,19);
 if(lit){for(const [x,y]of [[5,11],[13,9],[11,15]])chipped(x,y,3,3,stone);}
 else{chipped(9,2,8,15,stone);l(11,2,7,8,ink);l(7,8,11,10,ink);l(11,10,8,16,ink);d(8,8,butter);}
 rim(ink);
}
cell('pedestal',19,13);panel(2,2,15,10,stone);panel(1,1,17,5,brass);panel(1,9,17,3,stone);gem(9,6,3,jade);rim(ink);
cell('relicSign',18,17);panel(7,8,4,8,wood);plank(1,1,16,10);b(5,4,9,1,white);b(5,6,6,1,butter);rim(ink);

for(const lit of [false,true]){
 cell(lit?'ferryGlow':'ferryShade',25,31);panel(3,5,5,25,wood);
 for(let j=0;j<2;j++){l(5,6+j,12,1+j,wood[2+j]);l(12,1+j,19,7+j,wood[2+j]);}
 b(17,7,2,6,iron[1]);panel(13,11,10,12,iron);b(15,13,6,8,lit?butter:jade[2]);b(16,14,2,6,lit?white:jade[4]);panel(1,26,9,4,iron);rim(ink);
}
cell('quilt',35,21);plank(1,2,33,17);panel(2,3,31,13,cream);panel(3,4,9,10,stone);b(4,5,6,7,white);
b(13,4,19,12,jade[2]);b(13,4,19,9,jade[3]);b(14,4,2,12,butter);gem(23,9,4,jade);
for(const x of [2,30])panel(x,12,4,8,wood);rim(ink);
cell('goldLantern',16,24);panel(6,1,4,7,brass);orb(8,13,6,brass);o(8,13,4,5,butter);b(7,9,2,7,white);panel(2,5,12,5,wood);panel(3,17,10,4,brass);d(8,22,gold);rim(ink);

// Interlocking undergrowth and battered scree at the edge of the walkable
// ground. At 2x the widest footprint fits inside a single blocked tile.
for(const [name,p] of [['bramble',leaf],['boxwood',jade],['briar',plum]]){
 for(let n=0;n<3;n++){
  cell(name+n,16,13);
  for(const [x,y,a,h] of [[4,7,3,3],[10,6-n,4,4],[7-n,5+n,3,3],[5,9,4,2],[12,9,2,2]]){
   o(x,y,a,h,p[1]);o(x,y-1,a,h-1,p[2]);o(x-1,y-2,a-1,h-2,p[3]);
   l(x-2,y-h+1,x-1,y-h,p[4]);d(x+1,y-h+1,p[4]);
  }
  if(n===2&&name==='boxwood'){b(4,4,3,1,'ffd3ae');b(5,3,1,3,'ffe8ac');d(5,4,'ff7c64');}
  if(name==='briar'){l(3,10,4,6,p[0]);l(4,6,2,4,p[0]);l(4,7,7,4,p[0]);d(3,4,p[4]);}
  rim(p[0]);
 }
}
for(const [name,p] of [['scree',stone],['slag',plum]]){
 for(let n=0;n<3;n++){
  cell(name+n,16,13);
  for(const [x,y,w,h] of [[1,11,13,3],[2+n,10,9,7+n],[8,11,6,4-n],[1,11,5,3+n]]){
   soft(x,y-h+2,w,h-1,3,p[1]);soft(x+1,y-h+1,w-2,h-1,3,p[2]);
   b(x+2,y-h,w-4,1,p[4]);b(x+1,y-h+1,w-3,1,p[3]);
   l(x+1,y-h+2,x,y-h+3,p[3]);d(x+3,y-1,p[1]);
  }
  rim(p[0]);
 }
}
