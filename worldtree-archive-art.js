import {dangerGround} from './worldtree-danger-art.js?v=ink368';
import {unit,out,wash,glint,flick,parry,settle,mint,steel,rose,honey} from './worldtree-effect-ink.js?v=ink368';
import {lockClick} from './worldtree-device-art.js?v=ink368';
import {chime} from './worldtree-tether-art.js?v=ink368';
import {brush} from './worldtree-field-miniatures.js?v=petal334';
import {environmentProp} from './worldtree-environment-art.js?v=petal334';
import {masonryDepth} from './worldtree-room-backdrop.js?v=bloom337';
import {materialFill,materialPattern} from './worldtree-environment-tiles.js?v=petal334';
import {rect,stroke,polygon,sample,craft} from './worldtree-fieldcraft-art.js?v=bloom337';
import {town} from './worldtree-witch-art.js?v=bounce356';
import {archiveRooms,archiveOpen,ARCHIVE_STAIR,STAIR_UNROLL_SECONDS,FERRY,ferryRow,CLASPS,PRESS_DIE,PRESS_IMPACT_RADIUS,PAGE_SWEEP,pressPosition,fanX} from './worldtree-archive.js?v=dungeons293';
import {archiveBody} from './worldtree-archive-body.js?v=dungeons293';
import {DIRECTIONS} from './worldtree-world.js?v=relic23';
import {pageLane} from './worldtree-page-view.js?v=shed342';

const T=32,ink='#402844',wood='#98504d',oak='#de8b55',cream='#fff7cc',copper='#c47745',brass='#ffcb68',blue='#5dd1cb',red='#c8445d';
const px=(x,y)=>[(x+.5)*T,(y+.5)*T],pnt=p=>[(p.x+.5)*T,(p.y+.85)*T];
// The cloth branch and floor runner share the real doorway. Its move to the
// north stair must not leave either visual clue pointing at the old east wall.
export function archiveHallLinks(map){
 const east=map.exits.find(e=>e.to==='letterpress'),[dx,dy]=DIRECTIONS[east.face];
 const end=[east.x-dx*.35,east.y-dy*.35];
 return {
  runner:[[4,8],[8,8],[10,9.5],[12,9.5],[14,9.5],[16,8],[end[0],8],end],
  linen:[end,[end[0],8.28],[17.8,8.28],[16.1,7.3],[16.1,6.35],[14.1,6.35],[12.5,4.5]]
 };
}
function oval(c,x,y,rx,ry,col){c.fillStyle=col;c.beginPath();c.ellipse(x,y,rx,ry,0,0,Math.PI*2);c.fill();}
function oct(c,x,y,w,h,fill,edge){
 const a=w/2,b=h/2,k=Math.min(5,b/2);
 polygon(c,[[x-a+k,y-b],[x+a-k,y-b],[x+a,y-b+k],[x+a,y+b-k],[x+a-k,y+b],[x-a+k,y+b],[x-a,y+b-k],[x-a,y-b+k]],fill,edge);
}
function brassWheel(c,x,y,r,angle){
 oval(c,x,y+2,r+1,r+1,ink);oval(c,x,y,r,r,copper);oval(c,x,y,r-2,r-2,'#69636a');
 for(let i=0;i<4;i++){const a=angle+i*Math.PI/2;stroke(c,[[x,y],[x+Math.cos(a)*(r-2),y+Math.sin(a)*(r-2)]],brass,1.5);}
 rect(c,x-1,y-1,3,3,cream);
}
function copperLine(c,pts,wet=false){
 c.save();const b=brush(c);
 stroke(c,pts,'#5a394e',11);stroke(c,pts,'#d09a77',9);
 stroke(c,pts,'#584459',6);stroke(c,pts,wet?blue:'#86625e',4);
 stroke(c,pts.map(([x,y])=>[x,y-1]),wet?'#c5fff1':'#a68070');
 for(const [x,y] of pts.slice(1,-1)){
  b.oval(x,y,6,6,'#d99661',ink,.84);
  b.oval(x-2.85,y-3,1.7,.84,'#ffdb91',null,0,-.61);
  b.oval(x,y,3,3,wet?'#98e3e5':'#7a5566',ink,1.1);
 }
 c.restore();
}
function pressRail(c,pt,on){
 c.save();const b=brush(c);
 stroke(c,pt,'#543544',8);stroke(c,pt,on?'#f9c47a':'#bc8971',6);stroke(c,pt,'#694d5d',3);
 for(const [x,y] of pt){
  b.box(x-4,y-5,8,10,2.5,on?'#e3af65':'#8c8190',ink,.87);
  b.box(x-3,y-4,6,1.9,.94,on?'#ffda89':'#c8ac96');
 }
 c.restore();
}
function rosette(c,x,y,size,col){
 c.save();c.translate(x,y);c.scale(size/7,size/7);
 const b=brush(c);
 for(let i=0;i<4;i++){
  b.path('M0 0C-7 -4 0 -7 0 -7C0 -7 7 -4 0 0Z',col,'#9f6663',.55);
  b.path('M-1 -3Q-1.5 -4 0 -5',null,'#f9d094',.76);
  c.rotate(Math.PI/2);
 }
 b.oval(0,0,1.78,1.78,brass,'#8e4756',.64);c.restore();
}
function archiveSocket(c,x,y,side,on,small=false){
 c.save();c.translate(x,y);if(small)c.scale(.88,.88);
 const b=brush(c),trim=on?'#ffdc85':'#d99968';
 b.box(-12,-8,24,17,5.5,'#995658','#593452',.84);
 b.box(-11.9,-9,23.8,16.4,5.5,trim,'#693c52',.77);
 b.box(-10,-7.1,20,12.9,4.5,on?'#644761':'#725163','#ae675b',.76);
 b.path('M-10 -5Q-9 -8 -6 -8H1',null,cream,.89);
 if(side<0){
  b.path('M0 -6C-1 -4 -5 -1 -4 1C-3.5 6 4 5 4 1Q4 -1 0 -6Z',on?'#91ede0':'#94adb6','#43304d',.75);
  b.path('M-2 .5Q-2 -1 -.5 -2',null,on?'#ffffd5':'#c7d8d5',1.06);
 }else{
  b.path('M-5 -4H5V.5Q5 2 7 3H-4Q-6 1 -5 -4Z',on?'#ffecb3':'#c68e8e',ink,.63);
  b.box(-6,-5,12,2.7,1.32,trim,ink,.69);
  b.path('M-3 -.9H3M-2 1H1',null,on?'#9b5751':'#8c5a69',.74);
 }
 c.restore();
}
function lamp(c,x,y,t,lit=true){
 stroke(c,[[x-6,y-9],[x-6,y-3],[x,y-1]],ink,2);
 polygon(c,[[x-6,y],[x-4,y-5],[x+3,y-5],[x+6,y],[x+4,y+6],[x-3,y+6]],lit?'#c08b6e':'#827375',ink);
 rect(c,x-3,y-3,6,6,lit?cream:'#aaa395');if(lit)rect(c,x-1,y-2+Math.floor(t)%2,2,4,'#fff0ba');rect(c,x-5,y+5,10,2,copper);
}
const tiles={
 archiveHall:['#a18a82','#957e7c','#c4a69a'],rainStacks:['#a6a295','#8b938c','#c6bf9f'],
 letterpress:['#b19980','#9c826f','#c8ac89'],firstLeaf:['#97838c','#836f7b','#b9a0a4']
};
function pondFloor(map,x,y){return map.id==='rainStacks'&&x>=FERRY.left&&x<=FERRY.right&&y>=FERRY.high&&y<=FERRY.low;}
function mural(c,x,y){
 oct(c,x,y,72,47,'#514857','#695461');oct(c,x,y,63,39,'#706275','#ac917d');
 polygon(c,[[x-22,y+4],[x-9,y+1],[x,y+6],[x+9,y+1],[x+22,y+4],[x+20,y+12],[x+7,y+10],[x,y+13],[x-8,y+10],[x-20,y+12]],'#b09c8a');
 for(const side of [-1,1]){
  stroke(c,[[x,y+5],[x+side*7,y-1],[x+side*15,y-4],[x+side*20,y-11]],'#cfb28b',2);
  polygon(c,[[x+side*11,y-3],[x+side*11,y-10],[x+side*15,y-13],[x+side*17,y-10],[x+side*15,y-6]],'#8da7a1');
 }
 rosette(c,x,y-9,5,'#ceb18a');
}
export function archiveFloor(c,map,art){
 const [floor,joint,light]=tiles[map.id],indoor=map.id!=='rainStacks';
 if(indoor)masonryDepth(c,'archive');else if(!materialFill(c,art,'mire'))rect(c,0,0,800,544,'#34617a');
 for(let y=0;y<17;y++)for(let x=0;x<25;x++){
  const ax=x*T,ay=y*T,r=sample(x+22,y+6);
  if(map.tiles[y][x]!=='.'||pondFloor(map,x,y)){
   if(!indoor){for(let k=0;k<2;k++){const bx=ax+(r>>>(k*8))%24,by=ay+(r>>>(k*7+3))%26;stroke(c,[[bx,by],[bx+4,by+1],[bx+9,by]],k?'#4c999d':'#337e87');}}
   else if(r%6===0)stroke(c,[[ax+3,ay+19],[ax+10,ay+17],[ax+18,ay+19]],'#41253e');
   continue;
  }
  rect(c,ax,ay,T,T,floor);
  const material=materialFill(c,art,'archive',ax,ay,T,T);
  if(!material)for(let k=0;k<2;k++){
   const py=ay+k*16,l=map.id==='letterpress'?9:4,bx=ax+(y+k)%2*14;
   rect(c,ax,py,T,1,joint);rect(c,ax,py+1,T,1,light);rect(c,bx,py+2,1,14,joint);
   if((r+k)%4===0)stroke(c,[[ax+9,py+10],[ax+9+l,py+9],[ax+12+l,py+10]],light);
  }
  if(x===0||map.tiles[y][x-1]!=='.')rect(c,ax,ay,2,32,'#5c364d');
  if(y===16||map.tiles[y+1]?.[x]!=='.'||pondFloor(map,x,y+1)){rect(c,ax,ay+27,T,5,'#673956');rect(c,ax,ay+26,T,2,light);}
 }
 // Shelves sit against the back of the actual walkable tiles. Their feet do
 // not cover a crossing, and the stair arches have their own clear bays.
 for(let y=1;y<16;y++)for(let x=1;x<24;x++){
  if(map.tiles[y][x]!=='.'||map.tiles[y-1][x]==='.'||pondFloor(map,x,y))continue;
  const ax=x*T,ay=y*T;
  rect(c,ax,ay-26,T,26,'#76395b');rect(c,ax,ay-25,T,4,'#c27464');rect(c,ax,ay-5,T,5,'#472945');rect(c,ax,ay-6,T,2,oak);
  for(const a of [ax+2,ax+26]){
   rect(c,a,ay-24,4,22,'#532747');rect(c,a,ay-24,2,19,'#a44858');
   rect(c,a-2,ay-6,8,4,'#442742');rect(c,a,ay-6,4,2,'#ffbc63');
  }
  rect(c,ax+8,ay-20,16,12,'#512541');rect(c,ax+10,ay-18,12,8,'#8c3e54');
  rect(c,ax+14,ay-16,4,4,'#dd8754');
  if(map.exits.some(e=>Math.abs(e.x-x)<=1&&Math.abs(e.y-y)<=1))continue;
  if((x+y)%3===1&&map.id!=='rainStacks')craft(c,art,'bookbay',ax+14,ay+1,.69);
  else if(x%3===0)lamp(c,ax+14,ay-12,0);
 }
 const carpet=(points,w,col)=>{
  const p=points.map(([x,y])=>px(x,y));
  c.save();c.lineJoin='round';stroke(c,p,'#582946',w+4);stroke(c,p,brass,w+2);stroke(c,p,col,w);
  stroke(c,p,'#ffca7973',w-4);stroke(c,p,col,w-5.6);
  c.restore();
 };
 if(map.id==='archiveHall'){
  carpet([[12,13.5],[12,9.5],[12,4.4]],34,'#9f3d61');
  carpet(archiveHallLinks(map).runner,13,'#a54763');
  for(const [x,y] of [[9,10.4],[15,10.4]]){const [a,b]=px(x,y);rosette(c,a,b,7,'#c1a18a');}
  for(const x of [7,17]){const [a,b]=px(x,5);craft(c,art,'witchBanner',a,b-10,.85);}
 }else if(map.id==='rainStacks'){
  for(const x of [9.65,12.35]){const [a,b]=px(x,5.2),[,end]=px(x,10.6);
   rect(c,a-2,b,4,end-b,'#555b63');rect(c,a,b,1,end-b,'#a8aea0');
   for(let y=b+8;y<end;y+=17)rect(c,a-2,y,5,2,'#9a9989');
  }
  // Volumes still stand in the submerged racks. Keep the line between both landings free.
  for(const [x,y] of [[4,6.8],[14.6,9.1],[17.4,9],[19.8,9.5]]){
   const [a,b]=px(x,y);c.save();c.globalAlpha=.53;
   polygon(c,[[a-19,b],[a+13,b-3],[a+19,b+1],[a-11,b+5]],'#737c77','#526b72');
   for(let j=0;j<5;j++){const yy=b-(j%2)*2;rect(c,a-12+j*5,yy-5,3,6,['#979785','#939c90','#ab9b84'][j%3]);}
   stroke(c,[[a-19,b+4],[a-12,b+5],[a+4,b+3],[a+17,b+3]],'#b5c5af',1);c.restore();
  }
  for(const [x,y] of [[6,12],[9,10],[9,6],[13,6]]){const [a,b]=px(x,y);stroke(c,[[a-8,b+3],[a-5,b],[a+6,b],[a+9,b+3]],brass,2);}
 }else if(map.id==='letterpress'){
  const [x,y]=px(12,6);
  rect(c,x-155,y-32,322,5,'#79666a');rect(c,x-155,y-32,322,2,'#c6aa87');
  for(const dx of [-144,-70,0,94,154]){rect(c,x+dx-2,y-34,4,10,ink);rect(c,x+dx-1,y-34,2,3,brass);}
  carpet([[12,13.5],[12,10.8]],24,'#887e82');
 }else{
  carpet([[12,13.55],[12,10],[12,5]],42,'#825e6e');
  for(const x of [8,16]){const [a,b]=px(x,4);mural(c,a,b-25);}
  for(const [x,y] of [[6,5.4],[18,5.4],[7.5,11.3],[16.5,11.3]]){const [a,b]=px(x,y);town(c,art,'candles',a,b,.53);}
 }
}

function flame(c,x,y,t,h=14){
 const v=Math.round(Math.sin(t*4+x)*2);
 polygon(c,[[x-6,y+1],[x-7,y-5],[x-4,y-h*.8],[x-2,y-5],[x+v,y-h-2],[x+4,y-h*.58],[x+6,y-7],[x+5,y],[x+1,y+3]],'#ac6669',ink);
 polygon(c,[[x-4,y],[x-1,y-5],[x+v,y-h*.63],[x+3,y-4],[x+2,y+1]],'#e2a477');rect(c,x-1,y-3,2,4,'#f6d696');
}
function grate(c,x,y,vertical=false){
 c.save();c.translate(x,y);if(vertical)c.rotate(Math.PI/2);
 const b=brush(c);
 b.box(-16,-12,32,24,4.8,'#a77966',ink,.86);
 b.box(-14,-10,28,20,3.8,'#534559','#edbf89',.93);
 for(const dx of [-10,-3.3,3.3,10]){
  b.box(dx-1.8,-9.9,3.6,19.8,1.6,'#ae8980',ink,.8);
  b.box(dx-1,-9,1,16,.5,'#f1cf9c');
 }
 c.restore();
}
export function archiveDoor(c,s,e,locked,quiet,art){
 if(!archiveRooms.has(s.scene)&&!archiveRooms.has(e.to)&&!e.archive)return false;
 const [x,y]=px(e.x,e.y);const horizontal=e.face==='left'||e.face==='right';
 if(e.archive==='stair'){
  c.save();const b=brush(c);
  b.box(x-16.5,y-12,33,24,4.5,locked?'#78655f':'#514858',ink,.93);
  const unroll=!locked&&s.events.findLast(a=>a.type==='shelfUnroll'&&a.at.x===e.x&&a.at.y===e.y);
  const opening=unroll?Math.min(1,Math.max(0,(s.clock-unroll.t)/STAIR_UNROLL_SECONDS)):1;
  for(let j=0;j<4;j++){
   const u=locked?1:Math.min(1,Math.max(0,opening*5-j)),row=e.face==='up'?3-j:j;
   if(!u)continue;
   const w=locked?17:3+24*u;
   b.box(x-w/2,y-9+row*5,w,4.4,1.4,locked?wood:oak,ink,.7);
   b.box(x-w/2+.7,y-8.6+row*5,w-1.4,1.35,.63,locked?'#cb8665':'#ffdb98');
  }
  if(locked)stroke(c,[[x-11,y-9],[x+9,y+9]],brass,3);
  c.restore();
  // The lower doorway carries its own ring; upstairs the winch is beside
  // the landing, so do not advertise a second unusable ring on that door.
  if(s.scene==='refuge'){oval(c,x+8,y-8,4,4,copper);oval(c,x+8,y-8,2,2,ink);}return true;
 }
 c.save();c.translate(x,y);c.rotate({up:0,down:Math.PI,left:-Math.PI/2,right:Math.PI/2}[e.face]);
 if(!environmentProp(c,art,locked?'archLocked':'archOpen',0,0)){
  rect(c,-16,-16,32,32,ink);
  for(const j of [1,6,11])rect(c,-10,j,20,2,oak);
  for(const dx of [-16,12])rect(c,dx,-14,4,28,brass);
 }
 c.restore();
 if(locked){
  if(e.archive==='ready'||e.archive==='sealed'){
   grate(c,x,y,horizontal);const t=quiet?0:s.clock;
   if(e.archive==='ready'&&s.archive.water){rect(c,x-15,y-7,4,14,blue);}
   for(const d of [-9,5])flame(c,x+d,y+5,t+d,10+Math.abs(d));
  }else grate(c,x,y,horizontal);
 }
 if(s.scene==='archiveHall'&&e.to==='firstLeaf'&&archiveOpen(s,'ready')){
  c.save();c.translate(x,y-17);const b=brush(c);
  b.path('M-14 -1Q-8 1 0 -2Q8 1 14 -1Q10 7 0 2Q-10 7 -14 -1Z','#add7c3','#60495c',.77);
  b.path('M0 -4L4 0L0 4L-4 0Z',brass,'#684452',.8);c.restore();
 }
 return true;
}
function die(c,x,y,on,book=false){
 oct(c,x,y,29,21,on?'#9fb5a4':'#b39474','#67575c');
 oct(c,x,y,23,16,on?'#748d88':'#8e7169',on?'#c3c7aa':brass);
 if(book){
  stroke(c,[[x-6,y-2],[x-6,y+3],[x-3,y+5],[x+4,y+5],[x+6,y+3],[x+6,y-2]],on?'#cdd1ae':'#eed397',3);
  for(const d of [-6,5])rect(c,x+d,y-4,3,3,on?blue:cream);
 }else{
  for(const [a,b,w,h] of [[-6,-5,12,2],[-3,-3,2,8],[3,-3,2,8],[-7,2,13,2]])rect(c,x+a,y+b,w,h,on?'#d0cfac':cream);
 }
}
function floatingShelf(c,s,quiet){
 const row=ferryRow(s),[x,y]=px(11,row),t=quiet?0:s.clock;
 oval(c,x,y+7,48,10,'#4a6876');stroke(c,[[x-52,y+9],[x-41,y+12],[x-29,y+11]],'#aac3b8',1.5);
 oct(c,x,y+2,95,27,'#6e5d63',ink);oct(c,x,y-2,94,24,'#ba977b','#705e60');
 for(let d=-38;d<43;d+=10){rect(c,x+d,y-12,1,21,'#987a69');rect(c,x+d+1,y-11,1,20,'#cfac8c');}
 for(const dx of [-39,39]){rect(c,x+dx-2,y-11,4,20,'#7d8680');rect(c,x+dx-2,y+7,4,2,brass);}
 // A few lashed book spines below the step identify the stranded shelf from either shore.
 rect(c,x-32,y+7,61,5,'#725e64');
 for(let i=0;i<12;i++){const a=x-31+i*5;rect(c,a,y+7,4,4,['#b99083','#9ba68b','#c19a75','#8d9aa0'][i%4]);rect(c,a,y+8,3,1,'#cfb997');}
 for(const dx of [-32,28]){rect(c,x+dx,y+6,3,7,'#725d59');rect(c,x+dx,y+7,1,5,cream);}
 for(const dx of [-44,45])brassWheel(c,x+dx,y+5,4,row*.6);
 const sx=x+31;stroke(c,[[sx-5,y-5],[sx,y],[sx+5,y-5]],ink,2);rect(c,sx-1,y,2,6,ink);
 if(!s.archive.water){for(let i=0;i<3;i++)rect(c,sx-1,y-10-i*6,2,2,i===Math.floor(t*3)%3?cream:'#bc9e7c');}
}
function sight(c,q,locked,u,left,quiet){
 const [x,y]=pnt(q),r=locked?17:19+Math.round((1-u)*8);
 if(locked)dangerGround(c,[{at:q,radius:PRESS_IMPACT_RADIUS,left}],quiet);
 const col=locked?'#965c63':'#a78474';
 oval(c,x,y+4,locked?17:12,5,'#8c767b');
 for(const dx of [-1,1])for(const dy of [-1,1]){
  const sx=x+dx*r,sy=y+dy*(r*.66);
  stroke(c,[[sx-dx*7,sy],[sx,sy],[sx,sy-dy*5]],ink,3);
  stroke(c,[[sx-dx*7,sy-1],[sx,sy-1],[sx,sy-dy*5-1]],locked?cream:col,1.5);
 }
 if(locked)glint(c,x,y,3.6,honey);
}
function sheet(c,x,y,tilt,shade){
 c.save();c.translate(x,y);c.rotate(-.15+tilt*.12);
 c.beginPath();c.moveTo(-8,1);c.quadraticCurveTo(-3,-4,6,-3);c.lineTo(8,1);
 c.quadraticCurveTo(3,6,-5,4);c.closePath();wash(c,shade,ink,.85);
 c.beginPath();c.moveTo(-5,1);c.quadraticCurveTo(1,-1,4,-1);wash(c,null,'#ae8068',.85);
 c.beginPath();c.moveTo(4,-2);c.lineTo(5,1);c.lineTo(7,1);wash(c,cream);
 c.restore();
}
// The warning stays at the launch edge until the actual sweep starts.
// After the one hit is spent the pages travel without the danger rim.
const sweepX=s=>s.compositor.phase==='fan'?fanX(s):s.archive.clasps===1?5:19;
export function pageStrips(s){
 const e=s.compositor;
 if(!e||e.swept||!['ruffle','fan'].includes(e.phase))return [];
 const {low,high,opening,reach}=PAGE_SWEEP;
 const x=sweepX(s)+.5;
 return [[low,e.gap-opening],[e.gap+opening,high]].map(([a,b])=>({
  left:x-reach,right:x+reach,top:a+.88,bottom:b+.88
 }));
}
function paperWave(c,s,u,quiet){
 const e=s.compositor,live=e.phase==='fan',side=s.archive.clasps===1?1:-1;
 const x=(sweepX(s)+.5)*T;
 c.save();
 for(const band of pageStrips(s)){
  const left=band.left*T,right=band.right*T,y=band.top*T,bottom=band.bottom*T;
  const a=side===1?right:left;
  c.beginPath();c.rect(left,y,right-left,bottom-y);
  wash(c,live?'#cf425349':'#cf42532e',live?'#88414da8':'#99566ca1',.85);
  c.beginPath();c.moveTo(a-side*10,y);c.lineTo(a,y);c.lineTo(a,bottom);c.lineTo(a-side*10,bottom);
  wash(c,null,rose[0],2.7);wash(c,null,live?'#ffc26f':'#ff9090',1.35);
  const size=quiet?5:live?7:3+4*u;
  for(const h of [y+.27*(bottom-y),y+.73*(bottom-y)]){
   flick(c,a-side*size,h,side*size,0,2.35,rose[2],rose[0],.8);
  }
 }
 if(e.swept)c.globalAlpha*=.52;
 for(let row=5;row<=11;row++){
  if(row===e.gap)continue;
  const y=(row+.88)*T;
  if(!quiet)flick(c,x-side*6,y,-side*(live?13:7*u),2,1.5,cream,'#99586b',.7);
  sheet(c,x,y,quiet?0:Math.sin(s.clock*6+row)*2,'#ffe6b5');
 }
 c.restore();
}
const clampEcho=age=>Math.max(0,Math.min(.9,age*5,(2.2-age)*2));
export function archiveUnder(c,s,quiet,map){
 const t=quiet?0:s.clock;
 const lane=pageLane(s);
 if(lane){
  // Paper dust reveals the existing empty row before the sweep. The narrow
  // light sits inside the real safe width, at Butter's rendered foot height.
  c.save();c.setLineDash([5,9]);c.lineDashOffset=quiet?0:-lane.direction*s.clock*10;
  for(const y of [lane.top,lane.bottom]){
   const line=[[lane.left*T,y*T],[lane.right*T,y*T]];
   stroke(c,line,'#647b7c',2.5);stroke(c,line,'#d1d8bd',1.25);
  }
  c.restore();
 }
 for(const e of s.events)if(e.type==='inkEcho'){
  const age=s.clock-e.t,from=pnt(e.at),to=pnt(e.to);
  c.save();c.globalAlpha=clampEcho(age);
  for(let i=1;i<=5;i++){const f=i/6;if(!quiet&&age<.08*i)continue;
   const x=from[0]+(to[0]-from[0])*f,y=from[1]+(to[1]-from[1])*f-Math.sin(f*Math.PI)*6;
   oval(c,x,y,3+i%2,1.7,'#815f6f');
  }
  const [x,y]=to;for(const d of [-1,1])stroke(c,[[x+d*17,y-5],[x+d*17,y+5],[x+d*11,y+8]],'#efd7a6',2);
  c.restore();
 }
 if(s.scene==='archiveHall'){
  copperLine(c,[[3.7,8.35],[6.7,8.35],[7.9,7.2],[7.9,6.4],[10,6.4],[11.5,4.5]].map(a=>px(...a)),s.archive.water);
  const pt=archiveHallLinks(map).linen.map(a=>px(...a));
  pressRail(c,pt,s.archive.print);
  const [x,y]=px(12,4.6);
  for(const side of [-1,1]){
   const on=side<0?s.archive.water:s.archive.print;
   archiveSocket(c,x+side*12,y,side,on,true);
   archiveSocket(c,...px(12+side*2.25,8.5),side,on);
  }
 }
 if(s.scene==='rainStacks'){
  copperLine(c,[[18,5],[19,5.4],[19,6.6],[16.7,6.6]].map(a=>px(...a)),s.archive.water);
  floatingShelf(c,s,quiet);
  for(let i=0;i<4;i++){const [a,b]=px(9.55+(i%2)*3.1,6.9+i*.73);stroke(c,[[a,b],[a+4,b+1],[a+10,b+(quiet?0:Math.sin(t*2+i))]],'#a4bfaf');}
 }
 if(s.scene==='letterpress'){
  const [x,y]=pnt(PRESS_DIE);die(c,x,y,s.archive.print);
  // Two old test impressions make the heavy plate's footprint readable before the first strike.
  if(!s.archive.print)for(const [dx,dy] of [[-1.65,1.2],[-2.7,.55]]){
   const [a,b]=px(PRESS_DIE.x+dx,PRESS_DIE.y+dy);c.save();c.globalAlpha=.5;
   for(const k of [-1,1]){stroke(c,[[a+k*7,b-4],[a+k*7,b+3],[a+k*3,b+3]],'#796769',2);}
   rect(c,a-2,b-2,4,2,'#796769');c.restore();
  }
  pressRail(c,[[x+15,y],[x+33,y],[x+46,y-8],[18.5*T,y-8]],s.archive.print);
  if(s.archive.print){for(let i=0;i<4;i++)rect(c,x-9+i*5,y+4,3,2,'#676273');}
 }
 if(s.scene==='firstLeaf'){
  const {ring,door}=ARCHIVE_STAIR.firstLeaf;
  const cord=[[ring.x,ring.y],[ring.x,ring.y+.8],[door.x+.4,door.y-.65]].map(a=>px(...a));
  stroke(c,cord,ink,4);stroke(c,cord,s.archive.stair?'#cba58b':'#9b7d73',1.5);
  for(const [i,q] of CLASPS.entries()){const [x,y]=pnt(q);die(c,x,y,!!(s.archive.clasps&(1<<i)),true);}
  if(s.archive.clasps===3){const [x,y]=px(12,6);for(let i=0;i<5;i++)sheet(c,x-25+i*12,y+(i%2?5:-2),i%3,'#d7c8ab');}
 }
 const e=s.compositor;
 if(e){
  const loc=pressPosition(s),[x,y]=pnt(loc);oval(c,x,y+3,e.book?20:16,7,'#796672');
  const u=Math.min(1,(s.clock-e.since)/(e.until-e.since));
  if(['track','poise'].includes(e.phase))sight(c,e.aim,e.phase==='poise',u,e.until-s.clock,quiet);
  if(['ruffle','fan'].includes(e.phase))paperWave(c,s,u,quiet);
 }
}
function codex(c,x,y,open,flap,mask,tap=false,spread=16+open*11,arch=4+flap*6){
 for(const d of [-1,1]){
  const pts=[[x,y+5],[x+d*8,y+1],[x+d*(spread-4),y-4-arch],[x+d*(spread+2),y+arch*.35],[x+d*(spread-5),y+9],[x+d*8,y+13],[x,y+11]];
  polygon(c,pts,'#8f5b61',ink);stroke(c,[[x+d*(spread-5),y-4-arch],[x+d*spread,y+arch*.35],[x+d*(spread-5),y+7]],brass,2);
  polygon(c,[[x,y+3],[x+d*7,y-2],[x+d*(spread-5),y-7-arch],[x+d*(spread-2),y+1],[x+d*9,y+6],[x,y+9]],'#c0a68c',ink);
  polygon(c,[[x,y+2],[x+d*7,y-4],[x+d*(spread-6),y-9-arch],[x+d*(spread-3),y-2],[x+d*8,y+4],[x,y+7]],'#eddbaf','#b39782');
  for(let j=0;j<3;j++)stroke(c,[[x+d*6,y-1+j*2],[x+d*11,y-4+j*2],[x+d*(spread-9),y-7+j*2-arch*.6]],j===1?'#ad8880':'#c9ae91');
  if(!(mask&(d<0?1:2))){
   const k=8+flap*3;stroke(c,[[x+d*4,y+4],[x+d*8,y+10],[x+d*(9+k),y+12],[x+d*(12+k),y+17]],ink,4);
   stroke(c,[[x+d*4,y+3],[x+d*8,y+9],[x+d*(9+k),y+11],[x+d*(12+k),y+16]],tap?'#f3b49a':'#d47c76',2);
  }
 }
 if(open>.85){stroke(c,[[x-2,y+4],[x,y-3],[x+1,y-9]],'#ad555f',3);rect(c,x-1,y-7,2,5,'#f2b39b');}
}
function pressBlock(c,x,y,angle){
 const pts=[[x-17,y+1],[x+7,y-5],[x+20,y],[x-4,y+9]];
 polygon(c,pts,'#b99c78',ink);polygon(c,[[x-17,y+1],[x-4,y+9],[x-4,y+19],[x-17,y+10]],'#8a7070',ink);
 polygon(c,[[x-4,y+9],[x+20,y],[x+20,y+10],[x-4,y+19]],'#9c8274',ink);
 for(const [dx,dy] of [[-11,8],[-5,12],[5,10],[13,7]])rect(c,x+dx,y+dy,3,3,brass);
 brassWheel(c,x,y-5,7,angle);rect(c,x-1,y-17,3,10,copper);
}
export function archiveActor(s,hero=null,quiet=false){
 const body=archiveBody(s);if(!body)return null;
 const {actor:e,p,lift,flap,open,spread,arch}=body,[x,y]=pnt(p);
 const hit=s.events.findLast(h=>h.type==='archiveHit'&&h.book===e.book&&s.clock-h.t<.18);
 let depth=p.y+.25;
 if(hero&&depth>hero.y){
  const [hx,hy]=pnt(hero);
  // Keep the original body visible under overlapping pages or the metal plate.
  // Only actor order changes; the impact still uses its model ground position.
  const [left,right,top,bottom]=e.book?[-30,30,-28,18]:[-17,20,-27,9];
  if(x+right>hx-26&&x+left<hx+26&&y-lift+bottom>hy-58&&y-lift+top<hy+5)depth=hero.y-.001;
 }
 return {y:depth,paint(c){
  c.save();
  if(hit&&!quiet){const [dx,dy]=DIRECTIONS[hit.face],kick=2*(1-(s.clock-hit.t)/.18);c.translate(dx*kick,dy*kick);}
  if(e.book){
   if(e.phase==='poise'||e.phase==='track')for(let i=0;i<3;i++)sheet(c,x-19+i*17,y-lift-14+(i%2?4:0),i, i%2?'#c4b197':'#d8c7ab');
   codex(c,x,y-lift,open,flap,s.archive.clasps,!!hit,spread,arch);
   if(e.phase==='open')glint(c,x+1,y-7,2+flap*2,honey);
  }else{
   stroke(c,[[x-3,y-lift-50],[x-3,y-lift-12]],'#786969',2);stroke(c,[[x+2,y-lift-50],[x+2,y-lift-12]],brass);
   pressBlock(c,x,y-lift-10,s.clock*.7);
  }
  c.restore();
 }};
}
export function archiveProp(c,s,art,o,x,y,quiet){
 const t=quiet?0:s.clock;
 switch(o.kind){
  case 'rainBasin':case 'rainCork':{
   const full=o.kind==='rainCork'?!s.archive.water:s.archive.water;
   oct(c,x,y-2,30,19,wood,ink);oct(c,x,y-6,31,15,'#9b897a',ink);oct(c,x,y-7,24,10,full?blue:'#786b70','#c3ac92');
   if(full)stroke(c,[[x-8,y-7],[x-4,y-8],[x+1,y-8]],'#d3dfc3',1.5);
   if(o.kind==='rainCork'){rect(c,x+7,y-1,10,4,s.archive.water?blue:ink);if(!s.archive.water){
     polygon(c,[[x+6,y+3],[x+9,y-2],[x+15,y-7],[x+17,y-5],[x+14,y+1]],'#bc865e',ink);
     stroke(c,[[x+9,y],[x+15,y-5]],'#f2d093',2);
    }else{stroke(c,[[x+9,y+2],[x+13,y+4],[x+15,y+8]],'#a2ccc0',2); }}return true;
  }
  case 'linenRoll':{
   c.save();c.translate(x,y);const b=brush(c);
   b.oval(0,.6,16,3.3,'#45223b48');
   for(const d of [-12,12]){
    b.box(d-1.9,-23,3.8,23,1.68,'#d09862',ink,.8);
    b.box(d-3,-3,6,3.45,1.2,'#ffce85',ink,.78);
   }
   b.box(-14,-24,28,5.3,2.43,'#a05a51',ink,.84);
   b.box(-12,-23,24,1.2,.58,'#e6996d');
   c.translate(0,-20);c.scale(1,s.archive.print?1:.38);
   b.path('M-10 0L-11 17Q-7 21 -3 18Q1 22 5 18Q8 20 11 17L10 0Z','#efd6a5','#754759',.84);
   b.path('M-6 0L-6 14L-3 18L-4 0M4 0L3 15L5 18L6 0','#c89075');
   b.path('M-9 15Q-5 17 -3 15Q1 18 5 15L9 16',null,'#996162',.86);
   if(s.archive.print)b.path('M0 3L3 8L0 12L-3 8Z','#b66d70','#743d51',.68);
   c.restore();return true;
  }
  case 'archiveTable':
   oct(c,x,y-2,34,19,wood,ink);oct(c,x,y-6,36,17,'#c0a18b',ink);
   // A small working model repeats both wings' shapes and the central fire.
   for(const side of [-1,1])stroke(c,[[x+side*13,y-7],[x+side*8,y-7],[x,y-12]],side<0?blue:red,2);
   oct(c,x,y-14,10,11,'#756370',brass);if(!archiveOpen(s,'ready'))flame(c,x,y-13,t,7);
   oval(c,x-12,y-7,6,3,'#625e68');oval(c,x-12,y-8,5,2,s.archive.water?'#a1d0c2':blue);
   polygon(c,[[x-14,y-14],[x-12,y-18],[x-10,y-14],[x-10,y-12],[x-13,y-12]],'#b8d7c7');
   rect(c,x+8,y-13,9,8,s.archive.print?'#e8d2b0':'#c88585');for(const d of [8,12,16])rect(c,x+d,y-7,1,4,brass);
   return true;
  case 'typeCase':
   craft(c,art,'bookbay',x,y,.65);
   for(let i=0;i<3;i++)rect(c,x-10+i*7,y-5,5,3,'#a89984');return true;
  case 'lowPull':case 'highPull':
   rect(c,x-3,y-26,5,24,wood);rect(c,x-4,y-27,13,3,brass);stroke(c,[[x+6,y-25],[x+7,y-8]],ink,2);
   oval(c,x+7,y-7,4,3,brass);oval(c,x+7,y-7,2,1,ink);return true;
  case 'floatBell':
   rect(c,x-11,y-30,4,30,wood);rect(c,x-12,y-31,23,4,copper);stroke(c,[[x+2,y-28],[x+2,y-17]],ink,2);
   c.save();c.translate(x+2,y-14);if(s.ferryTrip)c.rotate(Math.sin((s.clock-s.ferryTrip.since)*19)*.21);
   polygon(c,[[-7,3],[-5,0],[-4,-6],[0,-9],[4,-6],[5,0],[7,3]],brass,ink);rect(c,-7,2,14,3,wood);rect(c,-1,5,3,3,cream);c.restore();return true;
  case 'bookCradle':
   oct(c,x,y-2,38,18,wood,ink);oct(c,x,y-6,41,17,'#b48c73',ink);
   if(s.archive.clasps===3){c.save();c.translate(x,y-12);c.scale(.68,.68);codex(c,0,0,.05,0,3);c.restore();}
   else{for(const d of [-1,1]){rect(c,x+d*11-2,y-11,4,5,'#846e69');}}return true;
  case 'stairRing':
   rect(c,x-8,y-7,17,8,wood);oval(c,x,y-7,8,7,brass);oval(c,x,y-7,5,4,ink);
   if(s.archive.stair)stroke(c,[[x-4,y-5],[x-10,y+1],[x-18,y+2]],'#ba7f76',3);return true;
  default:return false;
 }
}
function spill(c,x,y,t,quiet){
 if(t<0||t>=.72)return;
 const u=t/.72,k=quiet?.52:out(u),h=quiet?6:Math.sin(u*Math.PI)*11;
 c.save();c.globalAlpha*=unit((1-u)*2.5);
 for(const side of [-1,1]){
  const dx=side*(5+8*k);
  c.beginPath();c.moveTo(x+side*2,y);c.quadraticCurveTo(x+dx,y-h,x+1.35*dx,y+4);
  c.quadraticCurveTo(x+dx,y-h+5,x+side*2,y+5);c.closePath();wash(c,mint[1],mint[0],.79);
  flick(c,x+dx,y-h*.43,side*3,-3,1.25,mint[2]);
 }
 c.restore();
}
export function archiveEffects(c,s,quiet){
 for(const e of s.events){
  const age=s.clock-e.t;
  if(age<0||!e.at)continue;
  const [x,y]=pnt(e.at);
  if(e.type==='archiveHit'&&e.cause!=='sling'&&age<.23){
   // Projectiles already have a surface contact at this height.
   parry(c,x,(e.at.y+e.height)*T,...DIRECTIONS[e.face],age/.23,quiet,e.book);
  }else if(e.type==='pressFall'&&age<.32){
   settle(c,x,y+2,age/.32,quiet,23,steel);
  }else if(e.type==='shelfBell')chime(c,x+2,y-14,age,quiet);
  else if(e.type==='runoff')spill(c,x,y-8,age,quiet);
  else if(e.type==='shelfUnroll')lockClick(c,x,y-9,age-STAIR_UNROLL_SECONDS,quiet);
  else if(e.type==='bookSnag'||e.type==='unspool')lockClick(c,x,y+8,age,quiet,true,e.type==='unspool'?17:23);
  else if(e.type==='cutBinding'&&age<.32){
   const u=age/.32,dx=quiet?6:out(u)*11;
   c.save();c.globalAlpha*=unit((1-u)*2);
   for(const d of [-1,1])flick(c,x+dx*d,y+2,-4*d,-10,2.58,rose[1],rose[0],.78);
   glint(c,x,y-4,4*(1-u),honey);c.restore();
  }else if(e.type==='bookShut'&&age<1.1){
   const u=age/1.1,dy=quiet?0:Math.sin(Math.min(1,age/.7)*Math.PI)*9;
   c.save();c.globalAlpha*=unit((1-u)*5);
   codex(c,x,y-dy,Math.max(0,1-age*2),0,3);
   if(!quiet)for(const side of [-1,1]){
    const f=out(u);
    sheet(c,x+side*(16+f*17),y-7-18*Math.sin(Math.PI*u),side*4*u,'#f2dbb1');
   }
   c.restore();
  }
 }
}
