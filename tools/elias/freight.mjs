// A source dot spans two world units. Keep the wheels and the plates inside
// one tile, including the three-quarter view of the wooden lid.
import {sprite,ink,white,butter,gold,bark,jade,leaf,plum,stone} from './pixel.mjs';
const iron=['342743','534161','826586','b6a5ac','e6dcbd','fffad0'];
for(const [name,mark,palette] of [
 ['oreBox','--111--/-12321-/1234321/1231321/-12321-/--111--',[ink,bark[0],gold,butter,white]],
 ['pressBox','1--1---/21-21--/321321-/-32321-/321321-/21-21--/1--1---',[ink,ink,'e75539',butter]],
 ['orchardBox','---1-22/---122-/-33133-/3443333/3433331/3333311/-11311-',[ink,'8c2943',leaf[4],'e63741','ffeb8b']]
]){
 const {box,softBox,dot,line,stamp}=sprite(name,16,18,8,13);
 for(const x of [2,10]){
  box(x,13,4,5,ink);box(x+1,15,2,2,iron[2]);dot(x+1,15,iron[4]);
 }
 softBox(0,0,16,15,4,bark[0]);
 softBox(2,1,12,3,1,bark[4]);box(1,3,14,1,bark[2]);box(4,2,8,1,bark[3]);
 for(const a of [3,7,11])line(a+1,1,a,3,bark[1]);
 softBox(1,5,14,9,2,bark[1]);
 for(const x of [2,6,10]){
  box(x,5,3,8,bark[2]);box(x,6,1,6,bark[3]);dot(x+1,10,bark[3]);
 }
 for(const x of [1,12]){
  box(x,4,3,10,ink);box(x,5,2,8,iron[2]);box(x,5,1,6,iron[3]);
  box(x+1,1,1,3,iron[4]);
 }
 for(const y of [4,12]){
  box(1,y,14,2,iron[1]);box(1,y,14,1,iron[3]);box(4,y,7,1,iron[4]);
  for(const x of [2,12]){dot(x,y,butter);dot(x,y+1,bark[1]);}
 }
 stamp(5,name==='oreBox'?6:5,mark,palette);
}
for(const id of ['dock','relay','spring','done','power']){
 const {box,dot,stamp}=sprite('rail_'+id,16,14,8,7);
 const lit=id==='done'||id==='power',p=lit?jade:iron;
 box(0,3,16,9,ink);box(1,1,14,12,ink);box(2,0,12,14,ink);
 box(1,3,14,8,p[1]);box(2,1,12,11,p[3]);box(1,3,14,6,p[2]);
 box(3,2,10,9,ink);box(4,3,8,7,p[1]);box(4,11,8,1,lit?jade[5]:gold);
 for(const x of [2,13])for(const y of [3,8]){dot(x,y,p[5]);dot(x,y+1,p[0]);}
 const mark=id==='relay'||id==='power'?'---222-/--222--/-222---/1111111/---11--/--11---/-1-----':
  id==='spring'?'1111111/----11-/--11---/1111111/---11--/-11----/1111111':
  id==='done'?'------1/-----11/----11-/1--11--/1111---/-11----':'1111111/1-----1/1-----1/1-----1/1-----1/1-----1/1111111';
 stamp(5,3,mark,[ink,lit?white:butter,white]);
}
{
 const {stamp,rim}=sprite('brambleRail',18,16,9,10);
 stamp(1,1,'--56---------65-/--455---3--554--/-3-243--3-243--3/--3-22332333--3-/---33124214433--/223123321333122-/-3443154321344--/--32323-23223---/-4323-3--34434--/33-1-34--3--3333/-23-4455-3343--2/--2--66-3--355--/------33----46--',[ink,plum[1],plum[2],plum[3],'f98583',leaf[4],leaf[5]]);
 rim(ink);
}
{
 const {box,dot,line}=sprite('barredPlanks',18,17,9,12);
 for(const a of [1,13]){
  box(a,0,4,17,ink);box(a+1,2,2,14,iron[2]);box(a+1,2,1,12,iron[4]);
  box(a,1,4,2,gold);box(a+1,1,2,1,butter);
 }
 for(const y of [3,9]){
  box(0,y,18,6,ink);box(1,y+1,16,4,bark[1]);box(1,y+1,16,2,bark[2]);
  box(1,y+1,14,1,bark[4]);box(4,y+3,9,1,bark[2]);
  for(const x of [2,14]){box(x,y+2,2,2,ink);dot(x,y+2,white);}
 }
 for(const [a,b,x,y]of [[10,3,7,7],[7,7,10,10],[10,10,7,14]]){
  line(a+1,b,x+1,y,ink);line(a,b,x,y,ink);line(a-1,b,x-1,y,butter);
 }
}
// Jagged strata grow in overlapping clusters. Facets darken toward the
// foot, with occasional ore breaking through the seam.
const strata={
 amethyst:['201935','2e2045','402956','5c396a','865079','e69291'],
 magma:['26162f','391a36','54213d','782d47','b94142','ff9b48'],
 shale:['24233e','37304f','504363','75526b','ac7374','f7b979'],
 moss:['132837','153545','1c4850','2f5853','467566','87be6f'],
 clay:['573950','744353','985951','b06e53','cf915f','f1ba71']
};
for(const [id,p] of Object.entries(strata))for(let i=0;i<4;i++){
 const {box,line,dot}=sprite(id+i,44,29,22,28);
 const seed=i*157+137;
 for(const [cx,cy,w,h] of [[11,17,11,12],[31,15,12,13],[19,19,10,10],[34,23,8,6],[5,24,6,6]]){
  const k=(seed+cx*13)%7,t=cy-h+k-2;
  for(let y=t;y<=cy+3;y++){
   const j=y-t,curve=Math.sqrt(1-((j+.5)/(cy+4-t)*2-1)**2);
   const reach=Math.round(w*(.27+.73*curve));
   const left=cx-reach+Math.floor(j/7),right=cx+reach-Math.floor(j/8);
   const mid=cx+k-4-Math.floor(j/4);
   box(left,y,right-left,1,p[0]);
   if(j<1||y===cy+3)continue;
   box(left+1,y,right-left-2,1,p[j<=3?3:1]);
   box(left+1,y,mid-left,1,p[j<4?4:j<8?3:2]);
   if(j>4&&y<cy)box(right-4,y,3,1,p[2]);
   if(j===2)box(left+2,y,Math.max(2,w-5),1,p[4]);
   if(j===5)box(left+1,y,4,1,p[3]);
  }
  if(k===2&&w>8){line(cx-3,t+4,cx,t+7,p[0]);line(cx,t+7,cx-3,t+11,p[0]);dot(cx-2,t+8,p[5]);dot(cx-4,t+10,p[4]);}
 }
}
for(const [id,p] of [['mine',iron],['basalt',stone],['cinder',strata.magma]]){
 for(let k=0;k<3;k++){
  const {box,dot}=sprite(id+'Ledge'+k,16,13,8,13);
  for(let x=0;x<16;x++){
   const t=Math.max(1,Math.floor(Math.abs(x-7-k)/3));
   box(x,t,1,13-t,p[0]);box(x,t+1,1,11-t,p[1]);
   box(x,t+1,1,4,p[3]);box(x,t+1,1,1,p[4]);box(x,t+5,1,2,p[2]);
   if(x===5+k*2||x===13-k){box(x,t+3,1,6,p[1]);box(x+1,t+6,1,5,p[0]);}
  }
  box(2,4,3,1,p[4]);box(8,8,3,1,p[2]);dot(5,9,p[2]);
  if(k===1&&id==='mine'){
   box(4,1,5,12,ink);box(5,2,3,10,bark[2]);box(5,3,1,7,bark[3]);
   for(const y of [2,9]){box(4,y,5,2,iron[1]);box(4,y,4,1,iron[3]);dot(6,y,butter);}
  }
 }
}

// The two cups and the empty impression in the tray are story clues.
{
 const {box,dot,stamp,rim}=sprite('bowDresser',22,35,11,33);
 box(3,2,16,31,bark[1]);box(4,2,14,28,bark[2]);
 box(5,4,12,10,bark[0]);box(5,6,12,7,bark[1]);
 box(2,1,18,3,bark[1]);box(2,1,18,1,bark[4]);box(4,2,14,1,bark[3]);
 for(const x of [3,17]){box(x,4,2,13,bark[3]);box(x,5,1,10,bark[4]);}
 for(const y of [9,14,23,30]){box(3,y,16,2,bark[0]);box(3,y,16,1,bark[4]);}
 box(5,25,12,5,bark[1]);box(6,25,10,4,bark[3]);box(7,26,8,2,bark[2]);
 box(9,26,4,2,bark[1]);box(9,26,3,1,butter);
 box(8,31,6,2,ink);
 stamp(6,5,'-11---33--/222--1331-/232---11--/111--2222-',[ink,stone[4],jade[3],butter]);
 stamp(6,10,'22-11--22-/12-13-3223/33-22-1331/22-33-2222',[ink,plum[3],bark[3],butter]);
 box(2,17,18,7,bark[0]);box(1,20,20,4,bark[0]);box(2,21,18,2,bark[3]);
 box(3,16,16,6,plum[2]);box(2,19,18,3,plum[3]);box(4,17,14,3,plum[3]);
 box(5,17,11,2,plum[5]);box(14,18,3,2,plum[5]);dot(16,20,plum[5]);box(2,22,18,1,butter);
 rim(ink);
}
{
 const {box,dot,stamp,rim}=sprite('starCoverlet',18,23,9,21);
 box(2,1,14,20,bark[1]);box(3,2,12,4,bark[3]);box(2,2,14,1,bark[4]);
 box(3,5,12,12,plum[2]);box(4,5,10,4,stone[3]);box(5,4,8,4,white);
 box(3,9,12,8,plum[3]);box(3,9,12,2,plum[5]);box(3,9,12,1,white);
 stamp(6,11,'--1--/-121-/12221/-121-/--1--',[ink,gold,butter]);
 box(1,17,16,3,bark[2]);box(2,17,14,1,bark[4]);box(5,20,8,1,ink);
 for(const x of [1,14]){box(x,16,3,6,bark[1]);box(x,16,2,4,bark[3]);dot(x,16,butter);}
 rim(ink);
}
{
 const {box,dot,oval,rim}=sprite('cupStand',20,22,10,21);
 for(const x of [3,14]){box(x,8,3,13,bark[1]);box(x,10,1,9,bark[3]);box(x,18,3,1,bark[4]);}
 box(4,12,12,2,bark[1]);box(1,6,18,6,bark[1]);box(2,4,16,6,bark[3]);box(1,9,18,1,bark[4]);
 box(4,7,9,1,bark[2]);box(11,6,6,1,bark[4]);
 for(const x of [6,13]){
  oval(x,6,3,1,bark[1]);box(x+2,2,2,3,butter);dot(x+2,3,bark[1]);
  box(x-2,2,5,3,x===6?jade[4]:plum[4]);box(x-1,5,3,1,white);
  box(x-2,1,5,2,white);box(x-1,1,3,1,bark[1]);dot(x-1,3,white);
 }
 box(7,15,6,2,bark[2]);box(7,15,6,1,bark[4]);box(8,17,1,3,bark[1]);box(11,17,1,3,bark[1]);
 rim(ink);
}

// A spoke moves through one eighth of a turn in eight frames. Drawing the
// paddles at source resolution keeps the outline stable while it turns.
for(let frame=0;frame<8;frame++){
 const {oval,line,dot,box}=sprite('millWheel'+frame,30,34,15,17);
 for(const [r,col]of [[13,ink],[12,bark[1]],[11,bark[4]],[10,bark[2]],[9,ink],[8,jade[1]]])oval(15,17,r,r+2,col);
 for(let i=0;i<8;i++){
  const a=(i+frame/8)*Math.PI/4,dx=Math.cos(a),dy=Math.sin(a);
  const x=15+dx*12,y=17+dy*14;
  for(const [offset,col]of [[1,ink],[0,bark[3]],[-1,bark[2]]])line(15,17+offset,x,y+offset,col);
  for(const [r,col]of [[0,ink],[1,bark[1]],[2,bark[3]]]){
   line(x-3*dy+r*dx,y+3*dx+r*dy,x+3*dy+r*dx,y-3*dx+r*dy,col);
  }
  line(x-dy+2*dx,y+dx+2*dy,x+2*dy+2*dx,y-2*dx+2*dy,butter);
  dot(x,y,iron[4]);
 }
 oval(15,17,4,4,ink);oval(15,17,3,3,bark[2]);oval(15,16,2,2,gold);box(14,15,2,2,white);
}
