import {sprite,ink,white,butter,gold,bark,jade,stone,cream,plum,leaf} from './pixel.mjs';

function arch(p,x,y,r,h,col){
 p.oval(x,y,r,r,col);p.box(x-r,y,r*2+1,h,col);
}
function portal(p,x,base,r,frame){
 const y=base-r-3;
 for(const [i,col]of [ink,frame[3],frame[5],frame[1],ink,'2b2136'].entries())arch(p,x,y,r+4-i,base-y,col);
 for(let j=0;j<3;j++){
  p.box(x-r-4-j,base+j,r*2+9+2*j,1,[frame[2],frame[4],frame[1]][j]);
 }
 for(const u of [x-r-3,x+r+3]){
  p.box(u-2,y,5,2,frame[1]);p.box(u-2,y,5,1,frame[5]);
  p.box(u-2,base-2,5,2,frame[2]);p.box(u-1,base-2,3,1,frame[5]);
 }
}
function pane(p,x,y,r,h,trim=stone){
 arch(p,x,y,r+1,h,trim[1]);arch(p,x,y,r,h-1,'43839d');
 arch(p,x,y,r-1,h-2,'81e5dc');p.box(x-r+1,y,1,h-2,'e5fff0');
 for(let a=0;a<r;a++)p.line(x-r+a+1,y+4,x+a,y+1,'c5fff4');
 p.box(x,y-r,1,h+r-1,trim[1]);p.box(x-r,y+2,2*r+1,1,trim[1]);
 p.box(x-r-2,y+h-1,2*r+5,1,trim[5]);p.box(x-r-1,y+h,2*r+3,1,trim[2]);
}
function wall(p,x,y,w,h,m=stone){
 p.box(x,y,w,h,m[2]);p.box(x+1,y+1,w-3,h-3,m[4]);
 p.box(x+1,y+1,w-3,3,m[3]);p.box(x+1,y+h-4,w-3,2,m[3]);
 for(let i=0;i<3;i++)p.box(x+i,y+2,1,h-4,[m[1],m[3],m[5]][i]);
 p.box(x-1,y+h-2,w+2,2,m[1]);p.box(x,y+h-2,w,1,m[4]);
}
function spire(p,x,y,r,h,pal){
 // Scalloped tile courses widen towards the flared eaves.
 for(let i=0;i<h;i++){
  const span=Math.max(1,Math.round(r*Math.sin((i/h)**.82*Math.PI*.58)));
  for(let j=-span;j<=span;j++){
   const n=j/span,tone=n<-.7?3:n<-.35?4:n<.13?3:n<.65?2:1;
   const seam=(i+(j%3===0?1:0))%4===0;
   p.dot(x+j,y+i,pal[Math.max(0,tone-(seam?1:0))]);
  }
 }
 p.box(x-r,y+h,2*r+1,2,pal[0]);p.box(x-r+1,y+h,2*r-2,1,pal[4]);
 p.box(x,y-4,1,5,ink);p.oval(x,y-2,1,1,gold);p.dot(x,y-3,butter);
}
function gable(p,x,y,r,h,pal){
 for(let i=0;i<=h;i++){
  const span=r-Math.round(h*.52*(1-Math.sqrt(1-(1-i/h)**2)));
  for(let j=-span;j<=span;j++){
   const seam=(j+64+((i>>2)%2)*3)%6,edge=(i%4===3&&seam>0)||(i%4===2&&seam===0);
   const shade=j>span-6?1:j<-span+5?3:2;
   p.dot(x+j,y+i,pal[edge?shade-1:i%4===0||seam===1?shade+1:shade]);
  }
 }
 p.softBox(x-r,y+h,r*2+1,4,2,pal[1]);
 for(let u=x-r+3;u<x+r-1;u+=6){
  p.oval(u,y+h+1,3,2,pal[1]);p.oval(u,y+h,3,2,pal[2]);p.box(u-2,y+h-1,3,1,pal[4]);
 }
 p.box(x-r+Math.ceil(h/2),y,2*r-h,1,pal[4]);
}
function planter(p,x,y){
 p.box(x-4,y-3,9,4,bark[1]);p.box(x-3,y-2,6,2,bark[2]);
 for(const i of [-3,0,3]){
  p.oval(x+i,y-4,2,2,leaf[2]);p.oval(x+i-1,y-5,1,1,leaf[5]);
  p.oval(x+i,y-6+(i===0?-1:0),1,1,i?'ff7385':butter);
 }
}
{
 // Erpien's white colonnades, pale gold trim, green onion spires and a
 // split leaf in a diadem over the actual palace threshold.
 const p=sprite('palaceFront',85,55,42,52);
 wall(p,6,25,73,25);gable(p,42,11,34,13,jade);
 for(const x of [22,62])pane(p,x,34,3,9);
 for(const x of [10,74]){
  wall(p,x-7,22,15,29);pane(p,x,33,3,9);spire(p,x,5,9,18,jade);
  p.box(x-8,46,17,2,stone[2]);p.box(x-8,46,17,1,stone[5]);
  p.box(x-7,26,15,1,gold);
 }
 wall(p,26,21,33,31);
 for(let i=0;i<17;i++){
  const a=Math.round(16*Math.sqrt(1-(1-i/16)**2));
  p.box(42-a,5+i,1+a*2,1,jade[1]);
  if(i>1)p.box(44-a,5+i,2*a-3,1,stone[5]);
 }
 for(const d of [-1,1]){
  p.line(42+d*6,10,42+d*11,14,stone[3]);p.line(42+d*11,14,42+d*13,20,stone[3]);
  p.oval(42+d*11,17,1,1,gold);
 }
 p.box(24,22,37,2,stone[2]);p.box(25,22,35,1,white);
 portal(p,42,51,8,stone);
 for(const x of [28,56]){
  p.box(x-1,26,3,22,stone[2]);p.box(x-1,26,2,22,white);
  for(const y of [25,46]){p.box(x-2,y,5,2,gold);p.box(x-2,y,5,1,butter);}
 }
 p.oval(42,20,8,8,ink);p.oval(42,20,7,7,gold);p.oval(42,20,6,6,jade[1]);
 p.stamp(37,15,'-----1-----/----131----/----131----/1---131---1/111--1--111/-131-1-131-/-113111311-/--1111111--/--2333332--/---22222---',[null,butter,gold,white]);
 for(const x of [19,65])planter(p,x,50);
 p.rim(ink);
}
{
 const p=sprite('chapelFront',69,69,34,66);
 wall(p,4,31,61,34);gable(p,34,15,32,16,jade);
 for(const x of [10,58])pane(p,x,42,4,17);
 for(let i=0;i<=29;i++){
  const r=Math.round(21*Math.sqrt(1-(1-i/29)**2));
  p.box(34-r,3+i,r*2+1,1,jade[1]);
  if(r>2)p.box(36-r,3+i,r*2-3,1,stone[4]);
 }
 for(const d of [-1,1]){
  p.line(34+d*7,7,34+d*13,12,stone[3]);p.line(34+d*13,12,34+d*17,20,stone[3]);
  p.oval(34+d*12,12,1,1,gold);
 }
 wall(p,15,31,39,35);
 for(const x of [16,52]){
  wall(p,x-2,26,5,40);spire(p,x,15,4,13,jade);
  for(const y of [32,56,61])p.box(x-3,y,7,1,stone[1]);
 }
 for(const [i,color]of [stone[2],white,ink,'58426d','547cc4','63c5ed'].entries())p.oval(34,27,15-i,15-i,color);
 for(const x of [27,34,41])p.box(x,20,1,15,'fff8fb');
 for(const side of [-1,1]){
  for(const [a,b]of [[5,2],[8,0],[5,-5]]){
   p.line(34,33,34+side*a,26+b,butter);p.oval(34+side*a,26+b,2,2,'88ffde');
   p.dot(33+side*a,25+b,white);
  }
 }
 p.box(33,20,3,17,gold);p.box(33,20,1,17,butter);p.oval(34,19,2,2,white);
 p.box(32,6,5,2,gold);p.box(34,1,1,10,butter);
 portal(p,34,65,8,stone);
 for(const x of [21,47])planter(p,x,65);
 p.rim(ink);
}
for(const hut of [false,true]){
 const p=sprite(hut?'oldHumanHouse':'bakeryFront',65,61,32,58);
 wall(p,6,24,53,34,cream);
 for(const x of [7,21,42,55]){
  p.box(x,25,3,31,bark[0]);p.box(x,26,1,29,bark[2]);
 }
 for(const x of [15,49])pane(p,x,41,4,9,hut?cream:jade);
 if(!hut){
  wall(p,45,6,8,20,cream);p.box(44,5,10,3,bark[1]);p.box(44,5,10,1,bark[3]);
  gable(p,32,9,30,20,jade);
  for(let i=0;i<25;i++){
   const r=Math.round(19*Math.sqrt(1-(1-i/24)**2));p.box(32-r,2+i,2*r+1,1,bark[1]);
   if(r>1)p.box(34-r,2+i,r*2-3,1,bark[2]);
   if(r>3)p.box(36-r,2+i,r*2-7,1,cream[4]);
  }
  // A paired wheat sprig in the round transom over the bakery.
  for(const d of [-1,1]){
   p.line(32,16,32+6*d,9,bark[3]);
   for(let i=0;i<3;i++){
    p.oval(32+d*(2*i+1),13-i*2,1,2,gold);
    p.oval(32+d*(4+i*2),14-2*i,2,1,bark[3]);
   }
  }
  p.softBox(13,27,39,3,2,bark[1]);p.box(15,27,35,1,bark[3]);
  p.oval(32,24,12,7,bark[0]);p.oval(32,24,11,6,bark[2]);p.oval(32,24,10,5,bark[1]);
  p.oval(32,24,8,3,gold);p.oval(31,23,7,2,butter);
  for(const x of [27,31,35])p.line(x,24,x+2,21,bark[2]);
  for(const a of [8,44])for(let i=0;i<4;i++){
   const x=a+i*4;p.box(x,32,4,4,i%2?white:'ee7951');p.oval(x+1,36,2,1,i%2?cream[4]:'c45046');
  }
 }else{
  for(let x=-30;x<=30;x++){
   const y=2+Math.round(24*(1-Math.sqrt(1-(x/30)**2))),e=35+Math.round((x+32)%5*.5);
   p.box(x+32,y,1,e-y,bark[1]);p.box(x+32,y+1,1,e-y-5,gold);
   p.box(x+32,y+1,1,3+(x+32)%5,butter);
   p.box(x+32,e-8,1,3,bark[3]);if(x%3)p.box(x+32,e-4,1,3,bark[2]);
  }
  for(const x of [10,19,45,54]){
   const t=4+Math.round(24*(1-Math.sqrt(1-((x-32)/30)**2)));p.box(x,t,2,34-t,bark[2]);p.box(x,t,1,33-t,bark[4]);
  }
  for(let i=0;i<21;i++){
   const a=Math.round(15*Math.sqrt(1-(1-i/20)**2));p.box(32-a,9+i,2*a+1,1,bark[1]);
   if(a>2)p.box(34-a,9+i,2*a-3,1,white);
  }
  pane(p,32,22,3,5,cream);
 }
 portal(p,32,57,7,hut?cream:jade);
 for(const x of [11,53])planter(p,x,57);
 p.rim(ink);
}
{
 const p=sprite('witchspire',25,40);
 wall(p,5,18,15,20,plum);spire(p,12,5,11,16,plum);
 p.oval(12,28,6,6,ink);p.oval(12,28,5,5,gold);p.oval(12,27,4,4,butter);
 for(const d of [-1,1])p.line(12+d*4,24,12,33,ink);
 p.box(3,36,19,2,plum[1]);p.rim(ink);
}
{
 // Inlaid sprout at the crossroads. Low contrast, flush with the paving.
 const p=sprite('plazaInlay',61,33,30,16);
 for(const [a,b,col]of [[30,16,'b88c73'],[29,15,'fff2c9'],[28,14,'d5a574'],[26,13,'f6db99'],[23,11,'d3ae80'],[22,10,'ffe9bc']])p.oval(30,16,a,b,col);
 for(const side of [-1,1]){
  p.oval(30+side*17,16,2,2,'d5965d');p.dot(30+side*17,15,white);
  for(const [dx,dy]of [[7,11],[18,8],[24,4]]){
   for(const v of [-1,1])p.line(30+side*dx,16+dy*v,30+side*(dx+2),16+(dy+1)*v,'ca9a66');
  }
 }
 p.stamp(21,10,'--------------1111/1111--------112221/122211-----122211-/1122211---122211--/-1122211-122211---/---11221122211----/-----1111221------/--------121-------/--------121-------/-------11211------/------1111111-----',[null,'b28262','98b277']);
}
{
 const p=sprite('turf',16,9,8,7);
 p.stamp(0,0,'-----1----1-----/--1-12111121-1--/-12122223222121-/--223232223222--/1222232222222221/-12222444422221-/--122444444221--/---1122222211---/-----111111-----',[null,'b1dc59','8dc949','cfeb62','679d49']);
}
{
 const p=sprite('pane',33,53);
 for(const [i,col]of [stone[1],stone[5],stone[3],stone[2],'485381','66c1ed','99e8ed'].entries()){
  const r=15-i;arch(p,16,21,r,29,col);
  for(let j=0;j<16-i;j++){const a=Math.floor((j+1)*.8);p.box(16-a,1+i+j,2*a+1,1,col);}
 }
 for(const a of [10,16,22]){
  p.box(a,22,1,27,'779ab9');p.box(a+1,23,1,24,'d1fff7');
 }
 for(const y of [29,40])p.box(6,y,21,1,stone[1]);
 for(const d of [-1,1]){
  p.line(16,30,16+d*9,20,stone[1]);p.line(16,30,16+d*9,21,white);
  p.line(16,11,16+d*7,19,stone[1]);p.line(16,11,16+d*7,18,white);
 }
 p.oval(16,20,5,6,stone[1]);p.oval(16,20,4,5,jade[2]);
 p.stamp(13,16,'---2---/--212--/-21112-/2111112/-21112-/--212--/---2---',[null,butter,gold]);
 p.box(1,48,31,4,stone[2]);p.box(2,48,29,2,stone[5]);p.rim(stone[1]);
}
{
 const p=sprite('column',19,41,9,39);
 p.box(4,4,11,33,stone[2]);p.box(5,5,7,32,stone[4]);
 for(const x of [5,9]){p.box(x,6,1,28,stone[5]);p.box(x+2,6,1,28,stone[3]);}
 for(const y of [1,34]){
  p.box(1,y,17,5,stone[2]);p.box(1,y,17,2,stone[5]);p.box(3,y+2,12,2,stone[4]);
  p.box(3,y+4,13,1,gold);p.dot(5,y+4,butter);
 }
 p.rim(stone[1]);
}
{
 const p=sprite('throne',35,48);
 for(const [i,col]of [bark[1],gold,butter,'ac3749','dc4450'].entries())arch(p,17,19,13-i,21,col);
 for(let i=0;i<3;i++)for(let j=0;j<3;j++)p.dot(11+i*6,17+j*5,cream[4]);
 p.stamp(11,2,'------2------/1----232----1/21--12321--12/2211233321122/-23333333332-/-22222222222-/-11111111111-',[null,gold,butter,white]);
 p.box(4,34,27,8,bark[1]);p.box(4,34,27,5,'b92444');p.box(5,34,25,2,'ff836b');
 for(const x of [4,30]){
  p.box(x-2,29,5,17,bark[2]);p.box(x-1,29,2,17,gold);
  p.oval(x,29,3,3,gold);p.oval(x-1,28,1,1,white);
  p.box(x-3,44,7,2,butter);
 }
 p.rim(ink);
}
{
 const p=sprite('rose',17,20);
 p.box(4,12,9,6,bark[2]);p.box(3,11,11,3,bark[3]);p.box(5,12,3,5,cream[4]);
 for(const [x,y]of [[4,9],[10,9],[8,5],[12,6]]){
  p.oval(x,y,3,2,leaf[2]);p.oval(x-1,y,1,1,leaf[4]);
 }
 for(const [x,y]of [[4,7],[11,7],[8,3]]){
  p.oval(x,y,2,2,'b12a4a');p.oval(x,y-1,2,1,'ff657a');p.dot(x-1,y-1,'fff7e2');
 }
 p.rim(ink);
}
for(const live of [false,true]){
 const p=sprite(live?'liveRoot':'sleepingRoot',33,29);
 for(let i=-10;i<=10;i++){
  const x=16+i,d=Math.round(i*.46);
  p.line(x,11,x+d,26-Math.abs(i%4),bark[[1,2,3,2,2,1][(i+12)%6]]);
  p.line(x,8,x,22,bark[[2,3,2,1,1,2][(i+12)%6]]);
 }
 p.oval(16,10,11,5,bark[1]);p.oval(16,9,10,4,bark[4]);p.oval(16,9,7,3,bark[2]);p.oval(16,9,5,2,bark[3]);p.oval(16,9,3,1,bark[2]);
 if(live){
  p.box(15,3,2,7,jade[1]);p.stamp(9,1,'------------5--/55--------554--/4554-----5443--/34554---5443---/-33443-5443----/---333333------',leaf);
  for(const x of [5,24,28])p.oval(x,24,2,1,leaf[4]);
 }else p.line(17,8,21,12,bark[1]);
 p.rim(ink);
}
