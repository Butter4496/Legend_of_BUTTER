import {sprite,ink,white,butter,gold,bark,jade,stone,plum,cream} from './pixel.mjs';

// One 16-dot coping course per solid tile. Front elevations alone carry
// the regional ornament. End caps and jambs face into the room.
const halls={
 staff:[stone,'382745','8357c2','dfbafc','---2---/--222--/-21312-/2113112/-21312-/--222--/---2---'],
 bow:[cream,'4a2638','9b4347','ffe879','---2---/--2-2--/-21112-/2113112/-21112-/--2-2--/---2---'],
 sword:[['402440','713747','ab5351','d67753','f9a950','ffe393'],'49243b','ff6537','ffec6d','----2--/---22--/-2-222-/-22232-/2233322/-23332-/--222--'],
 rope:[plum,'51254d','d869a8','ffdc57','-2---2-/222-222/-22222-/--232--/--232--/---2---/---2---'],
 shroud:[jade,'203449','53c5b0','affbcc','--222--/-23332-/2313132/2313132/2333332/-23232-/--2-2--'],
 crown:[cream,'9f444a','efa743','fff2aa','---3---/2--2--2/3232323/2323232/-23232-/-22222-/-33333-']
};
for(const [id,[m,shade,main,light,stamp]]of Object.entries(halls)){
 for(const face of ['wall','trim','jamb','sill','corner']){
  const p=sprite(id+'_'+face,16,16,8,16),{box,dot}=p;
  box(0,0,16,16,m[0]);
  box(0,1,16,13,m[1]);box(0,2,16,8,m[2]);
  for(const x of [0,8]){
   box(x+1,2,7,5,m[3]);box(x+1,2,6,1,m[4]);dot(x+1,3,m[4]);
  }
  for(const x of [-4,4,12]){
   box(x+1,8,7,4,m[2]);box(x+1,8,6,1,m[3]);
  }
  box(0,1,16,1,m[5]);box(0,5,16,2,m[1]);box(0,5,16,1,m[4]);
  box(0,13,16,1,m[3]);box(0,14,16,1,m[1]);
  if(id==='bow')for(const x of [1,9]){box(x,7,1,6,bark[1]);box(x+1,7,1,6,bark[3]);}
  if(id==='sword'){
   box(0,10,16,2,m[0]);box(0,10,16,1,main);box(2,10,4,1,light);
  }
  if(face==='trim'){
   box(2,2,12,13,m[0]);box(3,2,10,12,m[3]);box(3,2,10,1,m[5]);
   box(4,4,8,8,shade);p.stamp(4,4,stamp,[null,shade,main,light]);
   box(3,13,10,1,m[2]);box(2,14,12,1,m[4]);
  }else if(face==='jamb'||face==='corner'){
   box(0,0,16,16,m[0]);box(1,0,13,16,m[2]);box(2,0,9,16,m[3]);
   box(2,0,2,16,m[4]);box(11,0,1,16,m[1]);
   box(1,0,13,1,m[4]);box(2,15,12,1,m[1]);
   box(6,3,2,10,m[2]);box(8,3,1,9,m[4]);dot(7,2,m[2]);dot(6,13,m[2]);
   if(face==='corner'){
    // Chamfered caps with a recessed round boss.
    box(0,0,16,16,m[0]);box(2,1,12,14,m[1]);box(1,2,14,11,m[2]);
    box(2,2,12,10,m[3]);box(3,1,10,1,m[4]);box(1,3,1,8,m[4]);
    box(3,2,6,1,m[5]);box(3,12,10,1,m[2]);
    p.oval(8,7,4,4,m[2]);p.oval(8,7,3,3,m[3]);p.oval(7,6,2,2,m[4]);dot(7,5,m[5]);
   }
  }else if(face==='sill'){
   box(0,2,16,11,m[2]);box(0,2,16,7,m[3]);box(0,2,16,1,m[5]);
   box(0,2,1,8,m[2]);box(1,3,1,4,m[4]);dot(1,2,m[3]);dot(15,2,m[3]);dot(15,8,m[2]);box(0,8,16,1,m[4]);box(0,11,16,4,m[1]);
  }
 }
}
for(const name of ['archOpen','archLocked']){
 const p=sprite(name,18,18,9,9);
 const {box}=p;
 box(1,1,16,16,ink);box(3,2,12,12,'231933');
 if(name==='archLocked'){
  for(const x of [4,7,10,13]){box(x,2,2,12,stone[2]);box(x,2,1,12,stone[4]);}
  box(3,6,12,4,bark[1]);box(3,6,12,1,gold);
 }else{
  for(let i=0;i<3;i++)box(5-i,9+2*i,8+2*i,1,stone[i+1]);
  p.stamp(6,3,'--11--/-1111-/11--11',[null,white]);
 }
 for(const x of [1,14]){
  box(x,3,3,11,stone[2]);box(x,4,1,10,stone[4]);
  for(const y of [2,13]){box(x-1,y,5,3,ink);box(x,y,3,2,gold);box(x,y,2,1,white);}
 }
 box(4,15,10,1,cream[4]);
}

// Raised back-wall niches use the same small crest as the lintel below.
// Their lower edge ends at the top of a solid wall cell.
for(const [id,[m,shade,main,light,stamp]] of Object.entries(halls)){
 const p=sprite(id+'_niche',24,25,12,25),{box,dot,line}=p;
 for(let y=2;y<24;y++){
  const a=Math.max(3,12-Math.floor((y-1)*1.35));
  box(a,y,24-a*2,1,m[0]);
  if(a<10){box(a+1,y,22-2*a,1,m[2]);dot(a+1,y,m[3]);}
  if(y>6)box(6,y,12,1,shade);
 }
 for(const x of [2,18]){
  box(x,10,4,14,m[0]);box(x+1,10,2,13,m[2]);box(x+1,11,1,10,m[4]);
  for(const y of [9,20]){box(x-1,y,6,3,m[1]);box(x,y,4,1,m[4]);}
 }
 for(const side of [-1,1]){
  const x=side<0?2:21;
  line(11,1,x,8,m[0]);line(11,2,x,9,m[4]);line(11,3,x,10,m[1]);
 }
 box(8,8,8,11,m[0]);p.stamp(8,10,stamp,[null,shade,main,light]);
 box(5,19,14,2,m[1]);box(6,19,12,1,m[3]);box(1,23,22,2,m[0]);box(2,23,20,1,m[2]);
 dot(11,5,light);dot(12,5,main);
}
