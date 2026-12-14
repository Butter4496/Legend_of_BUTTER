import {sprite,ink,white,butter,gold,bark,leaf,stone,cream,jade,plum} from './pixel.mjs';
import {fruit} from './groves.mjs';
const iron=['37334d','455576','618197','8db2bd','bbdece','fffad4'];
const ruby='da4053';
for(let i=0;i<3;i++){
 const p=sprite('grass'+i,15,14);
 p.stamp(1,1,[
 '------4------/--5--453--54-/-453-453-453-/--454353453--/4-34545453--4/4533455543-45/-453455433453/--4345433453-/---33533453--/-43234233323-/--332232232--/----111111---',
 '--4-------4--/--54--4--54--/--453-54-453-/3--45543453--/4533455433-54/-45435434453-/--453544453--/--3453435323-/-43235333233-/--333233233--/---2221222---/-----111-----',
 '--------54---/---54--453---/----54-453-54/-54-45453453-/--453454453--/3--4545543--4/4533455433453/-45335433453-/--433543453--/---23343323--/---3223223---/-----111-----'
 ][i],['243948','356250','28845b','4cb04d','8ed957','def57f']);
 // Three overlapping leaves with a light-catching lip above the cut line.
 for(const [x,y] of [[3,8],[11,8],[7,9]]){
  const rise=(x+i)%3===0?1:0;
  p.oval(x,y-rise,2,2,'28845b');p.oval(x,y-1-rise,2,2,'4cb04d');
  p.oval(x-1,y-2-rise,1,1,'8ed957');p.dot(x-1,y-3-rise,'def57f');
 }
 p.rim('2b6050');
}
{
 const p=sprite('stubble',14,6);
 p.stamp(0,0,'--4--4---4---/-34--3-4-3-4-/-23-32-3-2-3-/--222222222--/----11111----',leaf);
}
for(const name of ['daisy','ashBloom','lilies']){
 const p=sprite(name,15,11),wet=name==='lilies',a=name==='ashBloom';
 if(wet){p.oval(6,7,6,3,leaf[2]);p.oval(5,6,5,2,leaf[4]);}
 for(const x of (wet?[8]:[3,10,7])){
  const y=x===7?2:x===10?5:4;
  p.stamp(x-2,y+1,'--2--/4-2-4/34243/-232-',a?plum:leaf);
  p.stamp(x-2,y-2,'--1--/-212-/11311/-212-/--1--',[null,a?'ffa047':wet?'ff8aa7':white,a?butter:cream[4],a?white:gold]);
 }
}
for(const name of ['bulrush','fern']){
 const p=sprite(name,15,18);
 for(const x of [2,5,8,13]){
  p.line(x,x===5?1:5,7,16,leaf[1]);p.line(x+1,x===5?2:6,8,16,leaf[4]);
  if((x===5||x===8)&&name==='bulrush')p.box(x-1,x===5?1:5,2,5,bark[2]);
 }
 p.stamp(0,10,'-44--------45--/--34--4---45---/---34-43-45----/----342344--54-/-----3232344---/------2222-----',leaf);p.rim(leaf[1]);
}
function loaf(p,x,y){
 p.oval(x,y,4,3,bark[1]);p.oval(x,y-1,4,2,gold);p.oval(x,y-2,3,1,butter);
 for(const dx of [-2,1])p.line(x+dx,y-1,x+dx+1,y-3,white);
}
function timber(p,x,y,w,h){
 p.softBox(x,y,w,h,3,bark[1]);p.softBox(x+1,y+1,w-2,h-2,2,bark[2]);
 p.box(x+2,y+1,w-4,1,bark[4]);p.box(x+2,y+h-2,w-4,1,bark[1]);
 for(const a of [x+1,x+w-2])p.dot(a,y+2,cream[4]);
}
for(const name of ['breadCart','breadServed']){
 const p=sprite(name,29,26);
 for(const x of [6,22]){
  p.oval(x,22,3,3,ink);p.oval(x,22,2,2,bark[2]);p.dot(x,22,bark[4]);p.box(x-1,6,2,15,bark[1]);
 }
 timber(p,2,14,25,8);p.softBox(3,14,23,3,2,cream[4]);p.box(4,18,21,1,bark[1]);
 if(name==='breadCart'){loaf(p,9,13);loaf(p,18,12);}
 else p.box(9,13,10,3,white);
 // A single arched canvas with alternating panels and rolled hems.
 for(let j=0;j<8;j++){
  const span=[5,8,10,11,12,12,12,12][j];
  for(let i=-span;i<=span;i++){
   const stripe=Math.min(4,Math.floor((i+span)*5/(span*2+1)));
   const lit=j<3&&i<5;
   p.dot(14+i,j+1,stripe%2?(j>5?cream[4]:white):j>5?ruby:lit?'ffad87':'f57869');
  }
 }
 for(let i=0;i<5;i++){
  const x=4+i*5;
  p.oval(x,8,2,2,i%2?cream[3]:'bd485a');
  p.oval(x,7,2,2,i%2?white:'fa7469');
 }
 p.rim(ink);
}
for(const name of ['appleTrug','oreCrate','freightCase','winchSpool','sluiceWeight','gearbox','tank','pipes','crystal']){
 const tall=name==='tank',p=sprite(name,tall?23:19,tall?27:17),{box,oval}=p;
 if(name==='appleTrug'){
  fruit(p,9,5);fruit(p,5,9);fruit(p,13,9);
  timber(p,2,10,15,6);box(1,10,17,2,bark[3]);box(4,14,10,1,bark[2]);
 }else if(name==='crystal'){
  for(const [x,y]of [[9,1],[4,6],[14,7]]){
   for(let i=0;i<5;i++)p.line(x+i-2,y+Math.abs(i-2),x+i-2,14,[plum[3],plum[5],white,plum[3],plum[2]][i]);
  }
 }else if(tall||name==='pipes'||name==='gearbox'||name==='sluiceWeight'){
  const w=p.w,h=p.h;
  box(2,5,w-4,h-7,iron[2]);box(3,4,3,h-6,iron[3]);box(w-5,4,3,h-6,iron[1]);
  oval(w>>1,5,(w>>1)-2,4,iron[1]);oval(w>>1,4,(w>>1)-2,3,iron[4]);oval(w>>1,4,(w>>1)-5,2,iron[2]);
  for(const y of [8,h-5]){box(1,y,w-2,3,iron[0]);box(2,y+1,w-4,1,gold);}
  if(name==='pipes')for(const x of [4,12]){
   box(x,1,4,13,iron[1]);box(x,2,2,11,iron[4]);box(x-1,2,6,2,gold);box(x,1,4,1,ink);
  }
  else{
   const x=w>>1,y=tall?15:10;oval(x,y,4,4,ink);oval(x,y,3,3,gold);oval(x,y,2,2,tall?white:iron[2]);
   if(tall)p.line(x,y+1,x+1,y-2,ruby);
   else box(x-1,y-1,3,2,iron[4]);
  }
 }else if(name==='winchSpool'){
  timber(p,1,12,17,4);box(3,4,12,8,bark[1]);
  for(let i=4;i<15;i+=2)box(i,4,1,7,bark[4]);
  for(const x of [3,15]){oval(x,8,2,6,iron[1]);oval(x,7,1,5,iron[3]);box(x-1,7,3,3,gold);}
 }else{
  timber(p,2,2,15,14);box(3,6,13,1,bark[0]);p.line(4,7,14,14,bark[4]);p.line(14,7,4,14,bark[4]);
  for(const x of [3,14])box(x,3,2,12,iron[2]);
  if(name==='oreCrate')for(const x of [5,9,12]){oval(x,4,2,2,iron[1]);box(x-1,3,2,1,iron[4]);}
 }
 p.rim(ink);
}
for(const open of [false,true]){
 const p=sprite(open?'chestOpen':'chestClosed',17,17),y=open?1:5;
 timber(p,1,8,15,8);p.softBox(1,y,15,7,3,bark[1]);p.softBox(2,y,13,6,3,ruby);p.box(5,y,7,1,gold);
 p.box(3,y+2,11,1,'ff9560');p.box(2,y+4,13,1,bark[1]);
 if(open)p.box(2,6,13,4,ink);
 for(const x of [2,13]){
  p.box(x,y+1,2,13-y,gold);p.box(x,y+1,1,12-y,butter);
  p.box(x,9,2,1,bark[0]);
 }
 p.oval(8,11,3,3,bark[1]);p.oval(8,11,2,2,gold);p.oval(8,10,2,1,butter);p.box(8,10,1,3,ink);p.rim(ink);
}
for(const lit of [false,true]){
 const p=sprite(lit?'lampOn':'lampOff',15,19);
 p.box(5,10,5,7,stone[2]);p.box(6,10,1,7,stone[4]);
 p.box(2,16,11,2,stone[1]);p.box(3,16,9,1,stone[4]);
 p.oval(7,8,5,5,ink);p.oval(7,8,4,4,lit?gold:plum[1]);
 p.stamp(5,4,'--1--/-11--/-111-/11112/11112/-121-',[null,lit?white:plum[3],lit?butter:plum[2]]);
 p.box(3,12,9,1,gold);p.box(4,3,7,1,gold);p.box(6,1,3,2,stone[2]);p.rim(ink);
}
for(const name of ['bread','pastry','till','oven','chair','flour','rack','campCot','bookbay','nightdesk']){
 const shelf=['bookbay','rack'].includes(name),p=sprite(name,name==='chair'||name==='flour'?15:25,shelf||name==='oven'?25:18);
 if(shelf){
  p.oval(12,8,11,7,bark[1]);p.oval(12,8,9,6,bark[3]);p.box(1,8,23,16,bark[1]);
  p.oval(12,5,4,3,bark[1]);p.stamp(9,3,'1-----1/-1---1-/--1-1--/---1---',[null,butter]);
  for(const y of [9,16]){
   if(name==='rack'){loaf(p,7,y+2);loaf(p,17,y+2);}
   else for(let i=0;i<6;i++){
    p.box(3+i*3,y+i%2,2,6,[ruby,jade[3],gold,plum[3]][i%4]);p.box(3+i*3,y+2,2,1,cream[4]);
   }
   p.box(1,y+6,23,1,bark[4]);
  }
 }else if(name==='oven'){
  timber(p,8,1,9,9);p.oval(12,15,11,9,bark[2]);p.oval(12,14,10,7,cream[3]);p.oval(12,17,7,6,ink);p.box(5,17,15,5,ink);
  for(const x of [8,12,16]){p.oval(x,19,2,2,ruby);p.oval(x,20,1,2,gold);}
  timber(p,1,21,23,3);
 }else if(name==='chair'){
  timber(p,2,1,11,15);p.box(4,9,7,4,jade[3]);p.box(4,14,7,3,null);
 }else if(name==='flour'){
  p.oval(7,10,6,6,cream[3]);p.oval(6,10,5,5,cream[5]);p.box(4,2,7,4,cream[4]);p.box(4,5,7,2,bark[2]);p.line(5,13,9,8,gold);
 }else{
  timber(p,3,10,19,7);timber(p,1,6,23,8);
  if(name==='bread'){loaf(p,7,7);loaf(p,17,6);}
  else if(name==='pastry'){
   p.oval(12,9,9,3,cream[5]);p.box(6,4,13,6,ruby);p.oval(12,4,6,2,white);p.box(6,7,13,2,butter);
   for(const x of [8,12,16])p.oval(x,3,1,1,ruby);
  }else if(name==='campCot'){p.box(2,4,21,9,jade[3]);p.box(2,4,7,9,white);p.box(9,4,2,9,butter);}
  else{
   p.box(5,5,12,6,white);p.box(11,5,1,6,cream[2]);p.box(6,7,4,1,bark[1]);p.box(13,8,3,1,bark[1]);
   p.oval(19,6,2,2,gold);p.dot(19,5,white);
  }
 }
 p.rim(ink);
}
for(const name of ['cooler','batteryBank','compressors','turret','witchGate','fallenLintel']){
 const p=sprite(name,41,39),{box,line,oval}=p;
 if(name==='cooler'){
  for(let y=6;y<34;y++){
   const r=12+Math.round((y-10)**2/87);
   box(20-r,y,r*2+1,1,iron[1]);box(21-r,y,r+5,1,iron[3]);
   box(23-r,y,3,1,iron[4]);box(21,y,r-4,1,iron[2]);
   if(y===17||y===18||y===30)box(20-r,y,r*2+1,1,y===17?butter:bark[2]);
  }
  oval(20,6,13,4,ink);oval(20,5,13,4,iron[4]);oval(20,5,10,2,iron[1]);
  for(const x of [5,11,17,23,29,35]){
   line(x,33,x-2,37,bark[1]);line(x+1,33,x-1,37,gold);line(x+2,33,x,37,bark[2]);
  }
  box(2,37,37,1,iron[0]);p.stamp(16,20,'----11-/---11--/--11---/-11111-/---11--/--11---/-1-----',[null,butter]);
 }else if(name==='compressors'){
  box(2,19,37,16,iron[1]);box(2,35,37,2,iron[3]);
  for(const [x,y] of [[8,15],[32,15],[20,11]]){
   box(x-6,y,13,35-y,ink);box(x-5,y,11,34-y,iron[2]);box(x-4,y,3,34-y,iron[3]);
   oval(x,y,6,3,iron[1]);oval(x,y-1,5,2,iron[4]);oval(x,y-2,3,1,iron[3]);
   for(const a of [y+5,30]){box(x-5,a,11,2,iron[0]);box(x-4,a,9,1,gold);}
  }
 }else if(name==='batteryBank'){
  box(2,16,37,21,iron[1]);box(3,17,33,18,iron[3]);box(2,15,37,2,iron[4]);
  for(const x of [9,20,31]){
   box(x-4,20,9,14,iron[0]);box(x-3,21,7,12,iron[2]);
   for(let i=0;i<3;i++)box(x-2,23+i*3,5,1,iron[4]);
   box(x-1,8,3,7,bark[1]);for(const y of [8,11,14])box(x-3,y,7,1,gold);
  }
 }else if(name==='turret'){
  for(let y=3;y<21;y++){
   const r=Math.ceil((y-2)*.65);
   box(20-r,y,r*2+1,1,jade[1]);box(21-r,y,r+3,1,jade[y%4===0?2:3]);
   box(22-r,y,1,1,jade[4]);
  }
  box(10,21,21,16,stone[3]);box(12,21,13,15,stone[4]);box(9,22,23,2,stone[2]);
  for(const x of [15,20,25]){box(x-1,28,3,5,stone[1]);box(x,27,1,5,stone[1]);}
  box(9,35,23,3,stone[1]);box(10,35,21,1,stone[5]);box(20,1,1,6,gold);box(21,1,6,3,ruby);
 }else if(name==='witchGate'){
  oval(20,24,18,16,plum[1]);oval(20,24,16,14,plum[3]);box(2,24,37,14,plum[2]);
  oval(20,24,11,11,ink);box(9,23,23,15,ink);
  for(let i=0;i<4;i++)box(12-i,29+2*i,17+2*i,1,stone[2]);
  for(const x of [5,35]){
   box(x-2,18,5,19,stone[1]);box(x-2,20,2,16,stone[3]);
   for(let y=8;y<19;y++)box(x-Math.floor((y-7)/3),y,1+Math.floor((y-7)/3)*2,1,plum[y%3?3:1]);
   oval(x,24,2,3,gold);box(x,22,1,4,white);
  }
  oval(20,10,6,6,ink);oval(20,10,5,5,gold);oval(20,10,4,4,plum[1]);
  line(17,8,20,13,butter);line(23,8,20,13,butter);
 }else{
  for(const [x,y]of [[12,27],[20,21],[28,28],[18,31]]){
   oval(x,y,6,5,ink);oval(x,y,5,4,stone[1]);oval(x-1,y-2,4,2,stone[3]);
  }
  for(const i of [0,1,2,3])line(7,33+i,32,24+i,bark[i+1]);
 }
 p.rim(ink);
}
