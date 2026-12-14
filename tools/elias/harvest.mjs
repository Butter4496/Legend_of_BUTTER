import {sprite,ink,white,bark,stone,plum,jade,cream,leaf} from './pixel.mjs';

// One ripe fruit in the bough, the falling pickup and the food slot.
{
 const p=sprite('apple',13,14,6,13);
 p.stamp(0,0,'------o---ooo/-----obo-oggo/-----oboggggo/--ooo-ooogoo-/-orrroorrooo-/orhhhrhrrrdo-/ohwwhrrrrrddo/orwhrrrrrrddo/orrrrrrrrdddo/odrrrrrrdddso/-odrrrddddso-/-osddddddsoo-/--oossoooso--/----oo--oo---',
  {o:ink,b:bark[3],g:leaf[4],r:'f34241',s:'852746',d:'bd2944',h:'ff9353',w:white});
}
const iron=['322843','544963','847292','baa9ab','f1d492','fff4b5'];
function ledge(p,x,y,w,h,ramp){
 p.box(x,y,w,h,ramp[0]);p.box(x+1,y+1,w-2,h-2,ramp[2]);
 p.box(x+1,y+1,w-3,1,ramp[4]);p.box(x+1,y+2,1,h-3,ramp[3]);
}
function stairs(p,x,y,w){
 for(let i=0;i<3;i++){
  p.box(x-i,y+i*3,w+2*i,3,'3a2a4a');
  p.box(x-i,y+i*3,w+2*i,1,stone[i+2]);
  p.box(x-i+1,y+i*3+1,w+2*i-2,1,stone[i+1]);
 }
}
// The cellar's outline stays fixed as the planks disappear.
for(const open of [false,true]){
 const p=sprite(open?'cellarOpen':'cellarShut',23,18,11,14);
 p.oval(11,14,10,2,'52864b');
 for(let i=0;i<13;i++){
  const d=Math.floor(i/5);
  p.box(3-d,3+i,17+d*2,1,ink);p.box(4-d,3+i,15+d*2,1,bark[2]);
  p.box(5-d,3+i,13+d*2,1,'261e39');
 }
 ledge(p,2,2,19,4,bark);
 if(open){
  stairs(p,7,7,9);
  for(const x of [3,18])p.box(x,5,2,4,iron[2]);
 }else{
  for(let i=0;i<4;i++){
   const x=5+i*3;
   p.box(x,5,3,10,bark[1]);p.box(x,5,2,10,bark[2+i%2]);
   p.dot(x,7+i,bark[4]);
  }
  p.line(5,12,16,7,bark[0]);p.line(5,11,16,6,bark[3]);
  for(const x of [5,15])ledge(p,x,3,3,5,iron);
  p.oval(12,12,2,2,ink);p.oval(12,12,1,1,cream[4]);p.dot(12,12,bark[1]);
 }
 for(const x of [1,19]){
  p.line(x,13,x+1,15,leaf[2]);p.line(x+1,15,x+2,12,leaf[3]);p.dot(x+2,12,leaf[5]);
 }
 p.rim(ink);
}
for(const open of [false,true]){
 const p=sprite(open?'grateOpen':'grateShut',19,15,9,11);
 ledge(p,1,1,17,13,iron);p.box(3,3,13,9,'261f3b');
 if(open)stairs(p,6,4,7);
 else{
  for(let x=4;x<=14;x+=3){p.box(x,3,2,9,iron[1]);p.box(x,3,1,8,iron[3]);}
  ledge(p,6,5,7,6,cream);p.box(9,7,1,3,ink);
 }
 p.rim(ink);
}
const tints={staff:stone,sword:['443047','764047','bc6042','e58442','ffbe66'],rope:plum,shroud:jade,crown:cream};
for(const [id,palette] of Object.entries(tints))for(const open of [false,true]){
 const p=sprite(id+(open?'Passage':'Cover'),23,25,11,22);
 p.oval(11,10,10,9,palette[0]);p.oval(11,10,9,8,palette[3]);p.oval(11,10,8,7,palette[2]);
 p.oval(11,11,7,7,'251d39');p.box(4,11,15,12,'251d39');
 for(const x of [1,17]){
  for(let i=0;i<3;i++)ledge(p,x,8+5*i,5,6,palette);
  ledge(p,x-1,20,7,4,palette);
 }
 ledge(p,8,1,7,5,palette);
 if(open)stairs(p,7,15,9);
 else if(id==='staff'||id==='sword'){
  const glow=id==='staff'?'ffdc87':'4f2b45';
  for(let j=0;j<4;j++)ledge(p,5,6+4*j,13,5,palette);
  p.line(13,5,10,11,glow);p.line(10,11,12,14,glow);p.line(12,14,9,21,glow);
  if(id==='sword'){
   p.line(10,11,7,10,glow);p.line(11,17,16,14,glow);
   for(const u of [5,9,17])ledge(p,u-1,20-u%3,4,4,palette);
  }else p.box(11,12,2,2,white);
 }else if(id==='rope'){
  for(const x of [6,10,14])ledge(p,x,6,4,16,bark);
  p.box(6,14,11,3,bark[0]);p.box(6,14,11,1,iron[3]);
  p.box(10,4,3,10,bark[1]);p.box(11,4,1,10,cream[4]);
  p.oval(11,15,4,4,ink);p.oval(11,15,3,3,cream[4]);p.oval(11,15,2,2,bark[1]);p.dot(10,12,white);
 }else if(id==='shroud'){
  p.box(6,6,11,14,plum[1]);
  for(const x of [6,10,14]){
   p.box(x,6,3,15-(x===10?2:0),plum[3]);p.box(x,6,1,11,plum[4]);
  }
  for(const x of [3,18])for(let y=6;y<19;y+=4){
   p.oval(x+y%3-1,y,2,2,leaf[1]);p.box(x-1,y-1,3,1,leaf[4]);
  }
 }else{
  ledge(p,5,5,13,16,cream);
  for(const x of [7,12])for(const y of [7,13]){
   p.box(x,y,4,5,'39659c');p.box(x,y,4,3,'59b7c3');p.line(x,y+2,x+2,y,'acf6d2');p.dot(x,y,white);
  }
 }
 p.rim(ink);
}

// The fence spans the two blocked tiles. End posts and rails share one
// silhouette, with darker feet and a chipped cap on the right.
{
 const p=sprite('orchardFence',35,16,17,14);
 for(const y of [5,10]){
  p.box(2,y,31,4,ink);p.box(2,y+1,31,2,bark[2]);p.box(2,y+1,31,1,bark[4]);
  for(const x of [7,13,23,29])p.box(x,y+1,2,1,bark[3]);
 }
 for(const x of [3,17,31]){
  p.box(x-2,3,5,12,bark[0]);p.box(x-1,3,3,10,bark[2]);p.box(x-1,3,1,10,bark[3]);
  p.box(x-2,2,5,2,bark[4]);p.box(x-1,1,3,2,cream[5]);p.dot(x,7,ink);
  p.dot(x-2,13,leaf[4]);p.dot(x+1,14,leaf[3]);
 }
 p.rim(ink);
}
for(const empty of [false,true]){
 const p=sprite(empty?'trugEmpty':'trugFull',19,17,9,16);
 p.oval(9,9,8,5,bark[1]);p.oval(9,9,7,4,bark[0]);
 if(!empty)for(const [x,y]of [[8,6],[13,8],[5,8]]){
  p.oval(x,y,3,3,'982349');p.oval(x,y-1,2,2,'f44238');
  p.dot(x-1,y-2,'ffea9a');p.line(x,y-3,x+2,y-4,leaf[2]);p.dot(x+1,y-4,leaf[4]);
 }
 for(let j=0;j<6;j++){
  const edge=1+Math.floor(j/2);
  p.box(edge,10+j,19-edge*2,1,j===0?cream[4]:bark[j%2?2:3]);
  if(j>1)for(const x of [5,12])p.box(x+j%2,10+j,2,1,bark[1]);
 }
 if(!empty){p.box(9,9,1,7,cream[5]);p.line(9,10,6,8,cream[5]);p.line(9,10,12,8,cream[5]);}
 p.rim(ink);
}
