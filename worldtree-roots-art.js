import {petalPair} from './worldtree-gear-light.js?v=ink368';
import {lockClick} from './worldtree-device-art.js?v=ink368';
import {flower} from './worldtree-expedition-art.js?v=grove367';
import {brush} from './worldtree-field-miniatures.js?v=petal334';
import {strata} from './worldtree-strata.js?v=petal334';
import {environmentScenery} from './worldtree-environment-art.js?v=petal334';
import {environmentRegional} from './worldtree-environment-art.js?v=petal334';
import {materialFill,materialPattern} from './worldtree-environment-tiles.js?v=petal334';
import {drawWorldObject,OBJECT_EDGE} from './worldtree-object-ink.js?v=round333';
import {banks,bankRim,polygon,rect,sample,stroke,sideDoor} from './worldtree-fieldcraft-art.js?v=bloom337';
import {movingSpan} from './worldtree-witch-art.js?v=bounce356';
import {DECKS} from './worldtree-witch.js?v=gather341';
import {SUMP,THROAT,VENTS,ventStage,rootGap,RETURN_RING,retreatOpening,emberContact} from './worldtree-roots.js?v=cycles308';
import {SCENES} from './worldtree-journey-world.js?v=gather341';
import {crownFlight} from './worldtree-projectile-art.js?v=clear402';
import {dangerGround,shotFoot,shotCharge,chargeBud,fallingContact} from './worldtree-danger-art.js?v=ink368';
import {glint,wash,settle,mint,honey,rose,steel,flick} from './worldtree-effect-ink.js?v=ink368';
import {urosPosition,coverBetween,SEED_RADIUS,ARROW_RADIUS,WAVE_PAD} from './worldtree-uros.js?v=gather341';
import {bossWalkFrame} from './worldtree-boss-walk.js?v=walk306';
import {bossPose,bossScale} from './worldtree-boss-feedback.js?v=weave339';
import {twinkle} from './worldtree-journey-scenery.js?v=gather341';
import {frontierFrame,airborneFork,forkUnder,forkBursts,eclipse} from './worldtree-frontier-art.js?v=weave339';
import {groundPixel} from './worldtree-patrol.js?v=volley252';
import {forkPosition,FORK_RADIUS} from './worldtree-thorn.js?v=weave339';
import {fieldHitAlpha} from './worldtree-foe-hurt.js?v=combat201';

const rooms=new Set(['rootCellar','rootLift','emberway','heartwell']),tau=Math.PI*2,T=32;
export const rootScene=id=>rooms.has(id);
const pieces=['spring','valve','cup','grip','winch','vent','stump','liveStump','bud','liveBud','arch'];
const tile=p=>[(p.x+.5)*T,(p.y+.5)*T];
const feet=p=>{const q=groundPixel(p);return [q.x,q.y];};
function piece(c,art,key,x,y,scale=1){
 if(key==='arch'&&environmentRegional(c,art,'rootArch',x,y,scale*.72))return;
 if(environmentScenery(c,art,key,x,y,scale))return;
 const i=pieces.indexOf(key),size=Math.round(96*scale);
 drawWorldObject(c,art.roots,i%4*96,Math.floor(i/4)*96,96,96,Math.round(x-size/2),Math.round(y-81*scale),size,size);
}
function oval(c,x,y,rx,ry,fill,edge){
 c.beginPath();c.ellipse(x,y,rx,ry,0,0,tau);c.fillStyle=fill;c.fill();
 if(edge){c.lineWidth=OBJECT_EDGE;c.lineJoin='round';c.strokeStyle=edge;c.stroke();}
}
function leaf(c,x,y,dx,dy,fill){
 polygon(c,[[x,y],[x+dx*.35-dy*.22,y+dy*.35+dx*.22],[x+dx,y+dy],[x+dx*.54+dy*.15,y+dy*.54-dx*.15]],fill);
}
// The outline and continuous taper distinguish a branching root from a straight beam.
function tendril(c,points,thick,bark,glint){
 const a=[],b=[],n=points.length;
 for(let i=0;i<n;i++){
  const prev=points[Math.max(0,i-1)],next=points[Math.min(n-1,i+1)],dx=next[0]-prev[0],dy=next[1]-prev[1],d=Math.hypot(dx,dy)||1;
  const r=thick*(1-i/(n-1))*(i===1?1.18:i%2?.79:1),[x,y]=points[i];
  a.push([x-dy/d*r,y+dx/d*r]);b.push([x+dy/d*r,y-dx/d*r]);
 }
 const curve=arr=>{
  for(let i=1;i<arr.length-1;i++){
   const [x,y]=arr[i],[u,v]=arr[i+1];
   c.quadraticCurveTo(x,y,(x+u)/2,(y+v)/2);
  }
  c.lineTo(...arr.at(-1));
 };
 c.save();c.beginPath();c.moveTo(...a[0]);curve(a);curve(b.reverse());
 const [x,y]=points[0],[u,v]=points[1],d=Math.hypot(u-x,v-y)||1;
 c.quadraticCurveTo(x+(x-u)*thick*1.6/d,y+(y-v)*thick*1.6/d,...a[0]);
 c.fillStyle=bark;c.fill();c.lineWidth=1.1;c.strokeStyle='#513548';c.stroke();
 c.clip();c.beginPath();c.moveTo(...a[0]);curve(a);c.strokeStyle=glint;c.lineWidth=thick*.34;c.stroke();
 c.restore();
}
function ceiling(c,alive){
 const stone=alive?'#53735d':'#803c54',light=alive?'#a4b76d':'#ce7854';
 for(let i=0;i<9;i++){
  const x=-40+i*109,y=i%2===0?-14:7,k=sample(i,4),flow=i%2?-1:1;
  const pts=[[x,y],[x+flow*11,y+35],[x+flow*5,y+62],[x+flow*24,y+90],[x+flow*20,y+115],[x+flow*(37+k%13),y+138+k%39]];
  const high=[[x+flow*16,y-162],[x-flow*8,y-83],[x-flow*10,y-51]];
  tendril(c,[...high,...pts],13+k%8,stone,light);
  tendril(c,[pts[2],[x-flow*5,y+82],[x-flow*17,y+91],[x-flow*26,y+117]],4,stone,light);
 }
}
// Paint through the exact outer clip. Boss framing and the playable
// silhouette stay fixed, including on a tall phone after purification.
export function rootBeyond(c,map,art,view,alive){
 strata(c,art,map,alive?'moss':'amethyst',view);
 if(view.y<0||view.x<0||view.x+view.w>800)ceiling(c,alive);
 if(map.id==='heartwell')chamberRoots(c,alive);
 outerShade(c,view,alive);
}
function outerShade(c,view,alive){
 const shade=c.createRadialGradient(400,263,268,400,263,603);
 shade.addColorStop(0,'#15102600');
 shade.addColorStop(1,alive?'#0e2531d9':'#150c23dc');
 rect(c,view.x,view.y,view.w,view.h,shade);
}
function grotto(c,map,alive,art){
 const stone=alive?'#777a70':'#8c3d56',light=alive?'#a09a85':'#eb944c';
 strata(c,art,map,alive?'moss':'amethyst');
 const cellar=map.id==='rootCellar',arena=map.id==='heartwell';
 ceiling(c,alive);
 const land=(x,y)=>map.tiles[y]?.[x]==='.'&&!(map.id==='rootLift'&&y===8&&x>10&&x<15)&&!(map.id==='emberway'&&rootGap({x,y}));
 // Cellar courses terminate on the real edge of the floor, with each archivolt seated on its sill.
 for(let y=1;y<17;y++)for(let x=0;x<25;x++){
  if(!land(x,y)||land(x,y-1))continue;
  let end=x+1;while(land(end,y)&&!land(end,y-1))end++;
  const X=x*T,Y=y*T,w=(end-x)*T,h=cellar?42:arena?29:18;
  polygon(c,[[X-3,Y+3],[X-3,Y-h+6],[X+5,Y-h],[X+w-7,Y-h+2],[X+w+3,Y-h+8],[X+w+3,Y+3]],cellar?'#716c7b':stone,'#574e5c');
  for(let j=0;j<3;j++){
   const yy=Y-h+6+j*(h-4)/3;
   for(let xx=X+3;xx<X+w-4;xx+=24){
    const wd=Math.min(22,X+w-xx-2),k=sample(xx,j);
    polygon(c,[[xx,yy+2],[xx+3,yy],[xx+wd,yy+1],[xx+wd-1,yy+h/3-2],[xx+2,yy+h/3-1]],cellar?['#7c7580','#827b83','#77727d'][k%3]:stone);
    if(k%3===0)stroke(c,[[xx+4,yy+1],[xx+wd-3,yy+1]],light);
   }
  }
  if(cellar&&w>=80)for(let a=X+31;a<X+w-18;a+=55){
   polygon(c,[[a-12,Y-4],[a-12,Y-23],[a-8,Y-30],[a,Y-34],[a+8,Y-30],[a+12,Y-22],[a+12,Y-4]],'#565662','#635e6c');
   stroke(c,[[a-15,Y-5],[a-15,Y-23],[a-9,Y-33],[a,Y-37],[a+10,Y-32],[a+15,Y-23]],'#969092',2);
   rect(c,a-15,Y-6,31,3,'#928b8c');
  }
  x=end-1;
 }
 return land;
}
function floorSkin(c,map,clip,alive,art){
 const cellar=map.id==='rootCellar',arena=map.id==='heartwell',colors=cellar?['#a59c9d','#ada29e','#aaa29f','#a2999c']:alive?['#b1ae97','#b6b29b','#b5ad97','#aca991']:arena?['#b39f94','#b6a196','#af9c93','#aa9892']:['#a39089','#a79489','#9e8c87','#a89288'];
 c.save();c.clip(clip);rect(c,0,0,800,544,colors[0]);
 const material=materialFill(c,art,alive?'mire':'roots');
 if(!material)for(let row=0;row<29;row++){
  const y=row*20-3,offset=(row%3)*15;
  for(let x=-48+offset;x<804;x+=49){
   const k=sample(x,y),j=k%4;
   polygon(c,[[x+1,y+4],[x+6,y+1],[x+33,y],[x+47,y+2],[x+49,y+11],[x+43,y+17+j],[x+11,y+19],[x+1,y+15]],colors[k%4]);
   if(k%(cellar?3:8)===0)stroke(c,[[x+1,y+4],[x+7,y+1],[x+20,y+1]],cellar?'#b8aca7':alive?'#c3baa0':'#bba799');
   if(k%11===0)stroke(c,[[x+30,y+13],[x+32,y+15],[x+39,y+15],[x+42,y+18]],cellar?'#918a92':'#96847f');
  }
 }
 if(arena){
  growth(c,alive);
  // The lighter growth rings follow the original cave's concave floor. Their
  // low contrast leaves the actual attack silhouettes legible above them.
  for(let i=0;i<3;i++){
   c.beginPath();c.ellipse(392+i*2,253+i,118+i*23,55+i*13,-.078,.7+i*.32,4.54+i*.23);c.strokeStyle=i%2?(alive?'#bcb79d':'#c0a99a'):(alive?'#a3a38a':'#a38f8c');c.lineWidth=i%2?2:3;c.stroke();
  }
 }
 c.restore();
}
// Long strands anchor the landings in the parent tree. Their smaller forks
// grow unevenly along the same strand and never stand in a walkable cell.
function rootMass(c,points,width,alive){
 const bark=alive?'#538756':'#844150',lip=alive?'#97c057':'#d27a4d',deep=alive?'#2c5755':'#4c2844';
 tendril(c,points,width,bark,lip);
 for(let i=1;i<points.length-1;i+=2){
  const [x,y]=points[i],[u,v]=points[i+1],r=width*(1-i/points.length);
  c.save();c.translate(x,y);c.rotate(Math.atan2(v-y,u-x));c.scale(r/10,r/10);
  const b=brush(c);
  b.path('M-9 -4Q0 3 17 0Q3 5 -9 -4Z',deep);
  b.path('M-7 3Q0 7 8 5',null,lip,1.2);
  if(i===1)b.oval(1,-3,4,1.8,deep,lip,1);
  c.restore();
 }
 const n=points.length-3,[x,y]=points[n],[xx,yy]=points[n+1],dx=xx-x,dy=yy-y,dir=x<400?-1:1;
 tendril(c,[[x,y],[x+dx*.4+dir*5,y+dy*.6-5],[xx+dir*8,yy-8],[xx+dir*16,yy-14]],width*.32,bark,lip);
 if(alive)leaf(c,xx+dir*8,yy-8,dir*8,-10,'#9faa86');
}
function growth(c,alive){
 const shade=alive?'#aba88f':'#a89089',light=alive?'#c4bd9d':'#c1a594';
 const contours=[
  [[164,258],[185,270],[196,287],[229,308],[261,312],[275,328],[312,335],[339,335]],
  [[612,247],[605,271],[580,292],[551,302],[532,322],[505,328],[493,336],[463,338]],
  [[246,178],[266,174],[287,160],[318,149],[355,148],[375,142]],
  [[562,193],[546,176],[519,167],[498,150],[465,147],[451,137]],
  [[331,384],[348,376],[372,374],[395,363],[416,361],[437,349]]
 ];
 for(const [i,pts] of contours.entries()){
  stroke(c,pts,shade,3);stroke(c,pts.map(([x,y])=>[x,y+2]),light,1);
  const [x,y]=pts[2];stroke(c,[[x,y],[x+(i%2?8:-7),y+2],[x+(i%2?12:-14),y+9]],shade,2);
 }
 for(let i=0;i<13;i++){
  const k=sample(i,107),x=229+k%346,y=146+(k>>>8)%233;
  if(k%3===0)continue;
  stroke(c,[[x-7,y+1],[x-2,y-1],[x+2,y],[x+6,y-3]],shade);
 }
}
// Keep the centre and width of cover on the original stump cell. The
// tapered flares share the colour and direction of the underlying roots.
function stump(c,x,y,mirror,alive){
 c.save();c.translate(x,y);if(mirror)c.scale(-1,1);
 const b=brush(c),edge='#633949',pale='#ffd591';
 b.oval(0,0,28,6,'#35223963');
 const bark=c.createLinearGradient(-20,0,19,0);
 bark.addColorStop(0,'#904851');bark.addColorStop(.26,'#d97c57');
 bark.addColorStop(.56,'#ac5651');bark.addColorStop(1,'#773c4b');
 b.path('M-19 -21Q-18 -9 -26 -2Q-25 2 -17 0L-18 3Q-10 4 -5 0Q0 3 6 1Q11 6 16 4L15 1Q21 3 25 0Q18 -7 19 -21Z',bark,edge,1.35);
 b.path('M-14 -20Q-12 -2 -20 -1Q-6 -3 -10 -19M-5 -16Q-3 -6 -6 0Q0 -4 -1 -17M7 -18Q6 -2 14 3Q10 -6 11 -19','#f4a461');
 b.path('M-7 -16Q-6 -6 -8 -4M4 -16Q3 -9 6 -3M15 -17Q13 -7 18 -3',null,'#6b3649',1.25);
 b.oval(-5,-8,2.85,3.7,'#8c4651','#ef9460',.95,.27);
 b.path('M-6 -7Q-4 -8 -5 -10',null,edge,1.25);
 b.oval(0,-21,19.2,8.86,'#ce7650',edge,1.42);
 b.oval(-.3,-21.5,16.8,7.48,'#f9b76a',pale,1.13);
 b.path('M-13 -21C-9 -29 16 -26 12 -20Q8 -15 -6 -17Q-16 -20 -6 -23Q6 -25 7 -21Q6 -18 0 -20Q-3 -20 -1 -21',null,'#ac614a',1.42);
 b.path('M-14 -16L-10 -20M12 -23L17 -25',null,'#80404a',1.15);
 if(alive){
  b.oval(0,-21,4.6,1.5,'#87564291');
  b.path('M0 -21Q-1 -26 3 -31',null,'#3b6654',3);
  b.path('M0 -22Q-1 -26 3 -31',null,'#ddec82',1.4);
  for(const d of [-1,1]){
   c.save();c.scale(d,1);c.translate(0,d<0?1:-2);
   b.path('M1 -27 Q4 -36 14 -35Q12 -24 1 -27Z',d<0?'#89bc61':'#abda71','#42664e',1.14);
   b.path('M2 -27L10 -32',null,'#f5ed98',1.1);c.restore();
  }
  for(const d of [-1,1]){
   b.oval(20*d,.14,6,2.5,'#68965c','#445657',.92,-d*.22);
   b.oval(20*d,-1,3,1.56,'#b0d865');
  }
 }
 c.restore();
}
function stumpBed(c,x,y,dir,alive){
 oval(c,x+3,y+3,30,9,alive?'#99998465':'#95807969');
 const strands=[
  [[x,y],[x-7*dir,y+4],[x-19*dir,y+6],[x-24*dir,y+12],[x-36*dir,y+15],[x-42*dir,y+21]],
  [[x+4*dir,y],[x+11*dir,y+6],[x+25*dir,y+9],[x+36*dir,y+15],[x+54*dir,y+17]],
  [[x+2*dir,y-1],[x+13*dir,y-4],[x+24*dir,y-5],[x+34*dir,y-13],[x+47*dir,y-14]]
 ];
 for(const [i,pts] of strands.entries())rootMass(c,pts,i===1?5:3,alive);
}
function chamberRoots(c,alive){
  const curls=[
   [[-91,60],[-16,38],[61,51],[132,56],[183,73],[214,107],[250,117],[258,139],[283,147],[303,145]],
   [[591,-126],[543,-78],[493,-36],[490,32],[485,57],[456,76],[455,91],[437,108],[416,116],[402,124]],
   [[176,-121],[220,-74],[258,-30],[275,40],[306,62],[327,74],[343,102],[359,114],[377,119],[388,131]],
   [[897,-18],[824,25],[767,34],[699,68],[647,83],[608,117],[586,128],[564,132],[552,147],[536,153]],
   [[-119,515],[-52,443],[12,418],[76,400],[109,381],[150,366],[165,346],[191,340],[207,326],[217,322]],
   [[968,426],[889,408],[816,396],[744,395],[696,371],[665,366],[629,341],[606,341],[588,334],[579,323]],
   [[69,692],[128,612],[160,548],[185,491],[220,466],[259,455],[275,430],[301,413],[313,395],[333,386]],
   [[789,674],[744,604],[690,552],[649,489],[615,449],[572,440],[547,414],[510,407],[487,393],[475,387]]
  ];
  c.save();c.globalAlpha*=.71;
  for(const [i,pts] of curls.entries())rootMass(c,pts,i===1||i===2?22:28,alive);
  c.restore();
}
function wallsAndLandings(c,map,alive){
 if(map.id==='heartwell'){
  eclipse(c,alive);chamberRoots(c,alive);
  stumpBed(c,272,315,1,alive);stumpBed(c,528,315,-1,alive);
 }else if(map.id==='rootLift'){
  rootMass(c,[[38,81],[88,112],[102,142],[150,151],[188,173],[218,178],[231,191]],16,alive);
  rootMass(c,[[511,21],[535,54],[533,99],[552,123],[552,154],[568,167],[581,171]],19,alive);
  rootMass(c,[[730,414],[690,411],[656,386],[637,385],[614,373],[606,373]],16,alive);
  for(let i=0;i<=18;i++){
   const u=i/18,xx=270+u*98,yy=202+u*54+Math.sin(u*Math.PI)*14;
   c.save();c.translate(xx,yy);c.rotate(Math.atan2(54+44*Math.cos(u*Math.PI),98));
   const b=brush(c);
   b.oval(0,0,4.6,i%2?1.1:2.7,null,'#49374f',3.2);
   b.oval(0,0,4.6,i%2?1.1:2.7,null,'#a59aa6',1.5);
   b.oval(-2,i%2?-1:-2.6,1.6,.75,'#fff0c8');c.restore();
  }
 }else if(map.id==='emberway'){
  for(const pts of [[[54,481],[99,417],[134,402],[153,374],[173,361],[183,340]],[[612,72],[589,122],[545,137],[537,162],[514,166],[508,177]],[[613,471],[606,435],[629,395],[627,372],[639,355]]])rootMass(c,pts,17,alive);
 }else{
  // The burned roots emerge from the masonry on both sides of the stopped arch.
  for(const pts of [[[260,46],[305,57],[327,76],[353,85],[363,104],[379,121],[377,139]],[[515,43],[487,66],[462,76],[454,96],[434,108],[427,128],[419,136]]])rootMass(c,pts,12,alive);
 }
}
function channel(c,points){
 const p=points.map(tile);
 c.save();c.lineJoin='round';
 stroke(c,p,'#594963',14);stroke(c,p,'#c5b3ac',12);stroke(c,p,'#f1d6b9',9);stroke(c,p,'#645776',7);stroke(c,p,'#808098',4);c.restore();
 for(let i=1;i<p.length;i++){
  const [ax,ay]=p[i-1],[bx,by]=p[i],len=Math.hypot(bx-ax,by-ay),dx=(bx-ax)/len,dy=(by-ay)/len;
  for(let n=12;n<len-5;n+=19){const x=ax+n*dx,y=ay+n*dy;
   for(const side of [-1,1]){const px=x-dy*side*4,py=y+dx*side*4;stroke(c,[[px-dy*1.5,py+dx*1.5],[px+dy*1.5,py-dx*1.5]],'#8f8585');}
  }
 }
}
// Reuse the room's rounded bank silhouette for the travelling fire.
const waveClips=new WeakMap();
export function rootFloor(c,map,art,alive){
 c.canvas.rootAlive=alive;
 const land=grotto(c,map,alive,art),frame=banks(c,map,land,{dark:'#524a55',rock:'#77656d',lip:'#aa998c'},map.id==='rootCellar'?4:11);
 if(map.id==='heartwell')waveClips.set(map,frame.clip);
 floorSkin(c,map,frame.clip,alive,art);bankRim(c,frame,alive?'#c2b99d':'#bdab9a');
 wallsAndLandings(c,map,alive);
 if(map.id==='rootCellar'){
  for(const [x,y,sx,sy] of [[172,274,23,7],[211,178,19,6],[401,136,27,6]]){
   oval(c,x,y+3,sx,sy,'#8e8f8b');oval(c,x-4,y+2,sx-5,sy-2,'#9a9f94');
   for(let j=0;j<4;j++){const xx=x-sx+j*9;stroke(c,[[xx,y+3],[xx+3,y+2],[xx+5,y+2]],'#a4ae9a');}
  }
  channel(c,[SUMP.source,SUMP.pivot,{x:12,y:6},SUMP.arch]);
  channel(c,[{x:12,y:6},{x:6,y:6},SUMP.cup]);
 }else if(map.id==='emberway'){
  for(const x of [THROAT.west,THROAT.east]){
   const sign=x===THROAT.west?1:-1,xx=(x+.5)*T,y=(THROAT.row+.5)*T;
   polygon(c,[[xx-10*sign,y+7],[xx-9*sign,y-4],[xx+3*sign,y-9],[xx+14*sign,y-6],[xx+13*sign,y+7],[xx+3*sign,y+10]],'#cdb89f','#91847e');
   stroke(c,[[xx-5*sign,y-3],[xx+2*sign,y-6],[xx+10*sign,y-4]],'#e4cfa7',2);
  }
 }
 if(map.id==='heartwell'){
  for(const [x,y,dir] of [[186,226,-1],[600,229,1],[232,140,-1],[557,139,1],[268,380,-1],[515,381,1]]){
   tendril(c,[[x+dir*42,y+22],[x+dir*26,y+11],[x+dir*14,y+10],[x+dir*7,y+1],[x,y-2]],6,alive?'#837866':'#82676b','#a58b77');
   if(alive)leaf(c,x+dir*9,y+3,-dir*10,-11,'#a8b48a');
  }
 }
 outerShade(c,{x:0,y:0,w:800,h:544},alive);
}
function steps(c,x,y,face){
 c.save();c.translate(x,y);c.rotate(({right:-1,left:1,down:2,up:0}[face])*Math.PI/2);
 for(let i=0;i<4;i++){const w=12+i*2;rect(c,-w,i*3-4,w*2,3,i%2?'#aaa096':'#89838a');rect(c,-w,i*3-4,w*2,1,'#c9ba9f');}
 c.restore();
}
export function rootDoor(c,s,art,e,locked){
 if(e.root==='retreat'){
  const [x,y]=tile(e),lift=retreatOpening(s);
  if(e.face==='left'){
   c.save();c.translate(x*2,0);c.scale(-1,1);rootDoor(c,s,art,{...e,face:'right'},locked);c.restore();return true;
  }
  if(e.face==='right'){
   sideDoor(c,x,y,e.face,false,{floor:'#c7bca1',stone:'#b8aa8d',edge:'#807a6d',light:'#e1cfaa',shade:'#696959'});
   c.save();c.beginPath();c.moveTo(x+1,y+1);c.lineTo(x+2,y-18);c.lineTo(x+17,y-27);c.lineTo(x+17,y+1);c.closePath();c.clip();
   for(const offset of [3,8,13])stroke(c,[[x+offset,y-19-lift*31],[x+offset,y+8-offset/2-lift*31]],'#78776c',3);
   stroke(c,[[x,y-lift*31],[x+18,y-8-lift*31]],'#a4997e',3);c.restore();
   if(locked){stroke(c,[[x+7,y-5-lift*31],[x+13,y-8-lift*31]],'#d6ba80',3);}
  }else{
   polygon(c,[[x-17,y+8],[x-17,y-17],[x-10,y-29],[x+1,y-34],[x+13,y-25],[x+18,y-15],[x+18,y+8]],'#8c817b','#655e68');
   polygon(c,[[x-12,y+6],[x-12,y-15],[x-6,y-24],[x+1,y-28],[x+10,y-19],[x+12,y+6]],'#494d50');
   stroke(c,[[x-16,y-16],[x-9,y-28],[x+1,y-33],[x+12,y-25]],'#c3b69e',2);
   steps(c,x,y+2,'up');
   c.save();c.beginPath();c.rect(x-12,y-24,25,31);c.clip();
   for(const offset of [-8,-1,6])stroke(c,[[x+offset,y-23-lift*35],[x+offset,y+8-lift*35]],'#8f8d82',3);
   stroke(c,[[x-13,y-3-lift*35],[x+13,y-3-lift*35]],'#baa788',4);c.restore();
   // A small chapel lamp and the continuous chain distinguish this return
   // stair from the route to Uros. Neither adds a new collectible or lock type.
   rect(c,x+21,y-16,8,13,'#726e69');rect(c,x+23,y-14,4,8,'#e0c38a');rect(c,x+20,y-18,10,2,'#a39985');
  }
  return true;
 }
 if(s.scene==='nave'&&e.to==='rootCellar'){
  if(!locked){const [x,y]=tile(e);oval(c,x,y+2,17,8,'#65636a');steps(c,x,y-1,'down');}
  return true;
 }
 if(!rootScene(s.scene))return false;
 const [x,y]=tile(e);
 if(e.to==='nave'&&s.scene==='heartwell'){
  if(!locked){
   polygon(c,[[x-16,y+8],[x-15,y-17],[x-8,y-29],[x+3,y-33],[x+12,y-25],[x+16,y-14],[x+15,y+8]],'#7f8879','#687166');
   polygon(c,[[x-12,y+5],[x-11,y-14],[x-5,y-24],[x+2,y-27],[x+9,y-19],[x+11,y+4]],'#dfddad');
   stroke(c,[[x-12,y-13],[x-7,y-23],[x+1,y-28],[x+7,y-24]],'#fff0c4',2);
   steps(c,x,y+3,e.face);twinkle(c,x-5,y-15,3,'#f7e9b2');
  }
  return true;
 }
 if(e.face==='left'||e.face==='right'){
  sideDoor(c,x,y,e.face,locked,{floor:'#a0998c',stone:'#918780',edge:'#665e68',light:'#c5b79d',shade:'#504e59'});
  return true;
 }
 if(e.face==='up'){
  polygon(c,[[x-13,y+4],[x-13,y-18],[x-8,y-24],[x,y-28],[x+10,y-22],[x+14,y-16],[x+14,y+4]],'#514f5a');
  piece(c,art,'arch',x,y+5,1);
 }else{oval(c,x,y+2,17,8,'#77717a');}
 if(!locked)steps(c,x,y+2,e.face);
 else if(e.face==='up'){
  stroke(c,[[x-13,y-9],[x-5,y-4],[x+3,y-5],[x+13,y+2]],'#716066',5);
  stroke(c,[[x-12,y+2],[x-4,y-2],[x+4,y-4],[x+11,y-12]],'#927d6e',4);
 }else{
  stroke(c,[[x-13,y],[x+13,y]],'#8a7266',5);
 }
 return true;
}
function vents(c,s){
 for(const vent of VENTS){
  const stage=ventStage(vent,s.clock),hot=stage==='fire'&&!s.root.defeated,warn=stage==='warn'&&!s.root.defeated;
  for(const [x,y] of vent.tiles){
   if(s.expedition&&x===THROAT.west&&y===THROAT.row)continue;
   const [a,b]=tile({x,y}),k=sample(x,y),ox=k%8-3,oy=(k>>>6)%7-3;
   const path=[[a-9+ox,b+4+oy],[a-4+ox,b+oy],[a+1+ox,b+2+oy],[a+7+ox,b-4+oy]];
   stroke(c,path,hot?'#b76d6a':warn?'#a04b55':'#85767a88',hot?4:2);
   if(hot||warn){
    const halo=c.createRadialGradient(a+ox,b+oy,1,a+ox,b+oy,16);
    halo.addColorStop(0,hot?'#ffbe43':'#fa7041');halo.addColorStop(1,'#ea324100');
    oval(c,a+ox,b+oy,16,16,halo);
    stroke(c,path,hot?'#fff29a':'#ffab56',2);
    for(let i=0;i<(hot?4:2);i++){
     const pulse=(s.clock*(hot?2.3:1.45)+i*.25+k%9*.16)%1,xx=a+ox-6+i*3+pulse*3,base=b+oy+(i%2)*2;
     if(hot)leaf(c,xx,base,2+(i%2)*2,-4-10*pulse,i%2?'#f3c18e':'#db9982');
     rect(c,xx,base-3-pulse*(hot?15:6),2,hot?3:2,hot?'#ffe1a2':'#d5a184');
    }
   }
   if(s.root.defeated&&k%2===0)leaf(c,a+4,b+2,5,-6,'#92a47f');
  }
 }
}
function sumpFlow(c,s){
 if(!s.root.shown)return;
 const [sx,sy]=tile(SUMP.source);
 stroke(c,[[sx,sy-10],[sx,sy-1],[sx+4,sy]],'#a2c2bc',2);
 if(!s.waterFront)return;
 const f=s.waterFront;
 const route=f.branch?[SUMP.source,...f.path.slice(0,f.leg),f.p]:[SUMP.source,f.p];
 const wet=route.map(tile);stroke(c,wet,'#809d9f',3);stroke(c,wet,'#a4c0b8',1.5);
 const [x,y]=tile(f.p),q=f.path[f.leg],dx=Math.sign(q.x-f.p.x),dy=Math.sign(q.y-f.p.y);
 for(let i=4;i>=0;i--)oval(c,x-i*dx*2.5,y-i*dy*2.5,3.6-i*.43,2.6-i*.28,i>1?'#9bbabb':'#c7ded0');
}
// Trace just the live band, with the same cover query as the damage pass.
// Batch the arcs into a single stroke so the ends don't flash through cover.
function waveFront(c,wave,map,tile,ranges){
 const [x,y]=feet(wave.origin),r=wave.radius*T;
 if(!(r>0))return;
 const count=Math.max(40,Math.ceil(r*tau/8)),step=tau/count;
 c.save();
 const clip=waveClips.get(map);
 if(clip)c.clip(clip);
 c.lineCap='butt';c.beginPath();
 let drawing=false;
 for(let i=0;i<count;i++){
  const a=i*step,ux=Math.cos(a+step/2),uy=Math.sin(a+step/2);
  const at={x:wave.origin.x+ux*wave.radius,y:wave.origin.y+uy*wave.radius};
  if(coverBetween(map,wave.origin,at)){drawing=false;continue;}
  if(!drawing)c.moveTo(x+Math.cos(a)*r,y+Math.sin(a)*r);
  drawing=true;c.arc(x,y,r,a,a+step);
 }
 if(wave.hit){c.strokeStyle='#c5a38770';c.lineWidth=2;c.stroke();}
 else{
  // The moving flame is the attack itself. Show the full collision width
  // only on request and keep the hot core visible at phone zoom.
  if(ranges){c.strokeStyle='#dd485951';c.lineWidth=2*T*WAVE_PAD;c.stroke();}
  const pen=Math.max(1,Math.min(1.55,25/tile));
  for(const [width,ink] of [[5.6,'#80364a'],[3.5,'#ff854e'],[1.65,'#fff2b5']]){
   c.strokeStyle=ink;c.lineWidth=width*pen;c.stroke();
  }
 }
 c.restore();
}
function aiming(c,s,quiet,hero,tile,ranges){
 const b=s.uros;if(!b?.hp)return;
 const at=urosPosition(s),left=b.until-s.clock;
 if(b.phase==='aim'&&b.aim)shotCharge(c,at,b.aim.x-at.x,b.aim.y-at.y,left,true);
 if(ranges){
  const pending=[];
  for(const m of b.marks)if(!m.fell&&m.fire-s.clock<=.81)
   pending.push({at:m,radius:SEED_RADIUS,left:m.fire-s.clock});
  if(b.phase==='forkAir'&&b.pin)pending.push({at:b.pin.at,radius:FORK_RADIUS,left});
  dangerGround(c,pending,quiet,tile,hero);
 }
 seedRain(c,s,hero,tile,true);
 for(const shot of b.shots)shotFoot(c,shot,ARROW_RADIUS);
 if(b.wave&&b.phase==='rootWave'){
  c.save();
  // Only a spent wave can be met by a counter. Let its thin rim
  // dissolve into the short recovery before the next gold shot.
  if(b.wave.answered)c.globalAlpha*=cap01(left/.36);
  waveFront(c,b.wave,SCENES[s.scene],tile,ranges);c.restore();
 }
 if(ranges&&b.phase==='rootWind'){
  const [x,y]=feet(at),r=23+Math.max(0,left)*13;
  for(let i=0;i<6;i++){
   const a=tau*i/6;
   c.beginPath();c.arc(x,y,r,a,a+.66);wash(c,null,rose[0],2.4);wash(c,null,rose[2],1.12);
  }
 }
}
export function rootUnder(c,s,quiet=false,hero=s.p,tile=T,ranges=false){
 if(s.scene==='rootCellar')sumpFlow(c,s);
 else if(s.scene==='rootLift')movingSpan(c,s,DECKS.rootspan,quiet);
 else if(s.scene==='emberway'){
  vents(c,s);
  const lift=retreatOpening(s),x=(RETURN_RING.x+.5)*T,y=RETURN_RING.y*T+27,sway=!quiet&&lift>0&&lift<1?Math.sin(lift*Math.PI*6)*(1-lift)*2:0;
  const gate=SCENES.emberway.exits.find(e=>e.root==='retreat'),gx=(gate.x+.5)*T,gy=gate.y*T+14;
  const points=[[x,y-15],[x-18,y-15+sway],[x-18,gy],[gx+12,gy]];
  for(let n=1;n<points.length;n++){
   const [ax,ay]=points[n-1],[bx,by]=points[n],len=Math.hypot(bx-ax,by-ay),dx=(bx-ax)/len,dy=(by-ay)/len;
   for(let i=2;i<len;i+=6){
    const xx=ax+dx*i,yy=ay+dy*i;c.beginPath();c.ellipse(xx,yy,dy?2:3,dy?3:2,0,0,tau);c.strokeStyle='#716c70';c.lineWidth=1.5;c.stroke();rect(c,xx-1,yy-2,2,1,'#b9a78b');
   }
  }
 }
 else if(s.scene==='heartwell'){aiming(c,s,quiet,hero,tile,ranges);forkUnder(c,s,SCENES.heartwell,quiet);}
}
export function rootProp(c,s,art,o,x,y){
 if(o.kind==='retreatRing'){
  const lift=retreatOpening(s),pull=lift>0&&lift<1?Math.sin(lift*Math.PI)*5:0;
  oval(c,x,y+2,12,4,'#71697055');
  polygon(c,[[x-9,y+3],[x-8,y-9],[x-3,y-14],[x+6,y-12],[x+10,y+3]],'#908278','#625d65');
  rect(c,x-5,y-8,3,9,'#b3a18b');
  oval(c,x,y-16-pull,6,7,'#777477','#d3b989');oval(c,x,y-16-pull,3.5,4.5,'#706d70');
  if(s.root.retreat){
   stroke(c,[[x-2,y-12-pull],[x-6,y-9],[x+4,y-7],[x-4,y-4],[x+4,y-1]],'#cfb08c',3);
   stroke(c,[[x-4,y-6],[x-7,y-2],[x-6,y+2]],'#dfc197',2);
  }else stroke(c,[[x-3,y-10],[x-6,y-6],[x-5,y-2]],'#c1a184',2);
  return true;
 }
 const key={rootStump:s.root.defeated?'liveStump':'stump',rootValve:'valve',rootSpring:'spring',rootGrip:'grip',rootWinch:'winch',cellarCup:'cup',coolCup:'cup',rootRest:'cup',emberVent:'vent',heartBud:s.root.defeated?'liveBud':'bud'}[o.kind];
 if(!key)return false;
 const scale=key==='grip'?1.22:1;
 if(o.kind==='rootStump'){stump(c,x,y,o.x>12,s.root.defeated);return true;}
 if(key==='cup'&&art.eliasAtlas){
  c.save();c.translate(x,y);const b=brush(c);
  b.oval(0,0,16,4,'#47395370');
  b.box(-14,-6,28,7,3,'#bdb2b3','#493651',1.5);
  b.box(-8,-17,16,13,3,'#e4d4bd','#65485e',1.5);
  b.path('M-17 -21Q-16 -5 0 -10Q15 -7 17 -21Z','#ab99a3','#4d3859',1.5);
  b.oval(0,-21,16.6,6,'#f9cf88','#4d3859',1.5);
  b.oval(0,-21,14,4.8,'#665575');
  c.restore();
 }else piece(c,art,key,x,y,scale);
 if(key==='valve'){
  const event=s.events.findLast(e=>e.type==='turnSump'),dir={shut:.43,side:-1.57,north:0};
  const u=event?Math.min(1,(s.clock-event.t)/.36):1,a=event?dir[event.old]+(dir[event.next]-dir[event.old])*(u*u*(3-2*u)):dir[s.root.valve];
  const xx=x+Math.sin(a)*12,yy=y-17-Math.cos(a)*7;
  stroke(c,[[x,y-18],[xx,yy]],'#654657',4.7);stroke(c,[[x,y-18],[xx,yy]],'#ebbd85',3.1);
  oval(c,x,y-17,3,2,'#d3bd94','#8c766b');
 }
 if(key==='spring'&&s.root.shown){
  stroke(c,[[x,y-20],[x+1,y-17],[x,y-12],[x+1,y-10]],'#b7cdc5',2);
  const u=(s.clock*1.6)%1;oval(c,x,y-8,3+u*6,1.5,'#99b6b4');rect(c,x-3,y-9,3,1,'#c6d8ce');
 }
 if(key==='spring'&&!s.root.shown){
  polygon(c,[[x-11,y-7],[x-8,y-14],[x-3,y-15],[x+1,y-19],[x+6,y-15],[x+11,y-13],[x+12,y-7]],'#767373','#57565b');
  stroke(c,[[x-8,y-13],[x-3,y-12],[x+1,y-15],[x+6,y-12]],'#a19a91',2);
  oval(c,x-8,y-5,5,1.5,'#98b4b0');rect(c,x-10,y-6,3,1,'#ced8c8');
 }
 if(key==='spring'&&s.expedition)flower(c,x-1,y-23,s.root.shown,!s.root.shown||s.events.some(e=>e.type==='rootSource'),.86);
 if(key==='cup'&&(o.kind!=='cellarCup'||s.root.cup)){
  oval(c,x,y-21,14,4,'#54c4df');
  stroke(c,[[x-5,y-18],[x-5,y-11],[x-6,y-4]],'#7adbea',3.5);
  oval(c,x-7,y-3,5,1.5,'#c9fff5');rect(c,x-10,y-23,7,1.5,'#ecfff6');
 }
 if(key==='liveBud')twinkle(c,x+5,y-39,2+Math.sin(s.clock*2), '#f2e2a9');
 return true;
}
export function drawUros(c,s,art,quiet=false){
 const b=s.uros;if(!b)return;
 const [x,y]=feet(urosPosition(s)),age=s.clock-b.since,fall=b.phase==='fall',hurt=s.clock-b.hitAt<.21;
 const prepare=['aim','rootWind','forkWind'].includes(b.phase),hauling=b.phase==='forkPull'||b.phase==='forkGround'&&b.pin?.hooked;
 const pose=fall||b.phase==='stun'?11:hurt?10:hauling?6:prepare?age>.44?6:5:b.phase==='loose'||b.phase==='forkAir'?age<.26?8:9:b.phase==='rain'||b.phase==='rootWave'?7:b.phase==='open'?9:b.phase==='float'?2:Math.floor(s.clock*2.5)%2;
 const rise=b.phase==='rise'?Math.min(1,age/.65):1,alpha=fall?Math.max(0,1-age/1.38):.4+.6*rise;
 const bob=fall?age*10:(quiet?0:Math.sin(s.clock*2.4)*1.5)-(b.phase==='float'?Math.sin(Math.min(1,age/.79)*Math.PI)*5:0),size=83;
 c.save();bossPose(c,s,b,x,y,quiet);c.globalAlpha=alpha*fieldHitAlpha(b,s.clock,quiet);oval(c,x,y+1,14,3.7,'#65546778');
 const armed=!['forkAir','forkGround','forkBack','forkPull'].includes(b.phase)&&!fall;
 c.shadowColor='#351338ee';c.shadowBlur=3;c.shadowOffsetY=1.5;
 if(!bossWalkFrame(c,s,b,art,'uros',x,y+bob-6,quiet,{shadow:false}))
  frontierFrame(c,art,x,y+bob-6,size,b.face,pose,{armed,clock:s.clock,quiet,tension:b.phase==='aim'?Math.min(1,age/.84):0,throwing:b.phase==='forkWind'});
 c.restore();
}
export function forkActor(c,s,art,hero,quiet){
 const p=forkPosition(s);if(!p||s.uros.phase==='forkWind')return null;
 // The prongs reach into the next tile, and the high grip overlaps
 // a hero one row north. Only the cord needs to cross that silhouette.
 const near=Math.abs(p.x-hero.x)<1.64&&Math.abs(p.y-hero.y)<1.42;
 return {y:near?Math.min(hero.y-.015,p.y):p.y+.015,paint:()=>airborneFork(c,s,art,hero,quiet)};
}
const cap01=value=>Math.max(0,Math.min(1,value));
function shelteredEmbers(c,s,quiet){
 if(!s.worn||s.motion||s.leap)return;
 const contact=emberContact(s,s.p);if(!contact?.hot||!contact.sheltered)return;
 const [x,y]=feet(s.p);
 // The closed hem parts the embers at the same grounded foot as Butter.
 // Keep the original body and cloth untouched; this is local heat feedback.
 c.save();oval(c,x,y+1,18,3,'#d9d6c22b');
 for(const side of [-1,1]){
  const rim=[[x+side*10,y-1],[x+side*17,y-3],[x+side*20,y-8]];
  stroke(c,rim,'#796e77',3.2);stroke(c,rim,'#e6dcc5',1.6);
  for(let i=0;i<(quiet?1:2);i++){
   const u=(s.clock*2.3+i*.5+(side<0?.17:0))%1,xx=x+side*(20+7*u),yy=y-6-9*Math.sin(u*Math.PI);
   c.globalAlpha=1-u*.65;
   stroke(c,[[xx-side*3,yy+1.5],[xx,yy]],'#c6b9a7',1);
   leaf(c,xx,yy,side*2,-3,i?'#e1b18b':'#f3cc94');
  }
  c.globalAlpha=1;
 }
 c.restore();
}
function fallingSeed(c,u){
 // Close two red petals around the pale thorn as it descends.
 const spread=9-5*u;
 for(const side of [-1,1]){
  c.beginPath();c.moveTo(0,-2);
  c.quadraticCurveTo(side*(spread+1),-5,side*spread,-15);
  c.quadraticCurveTo(side*2,-12,0,-9);c.closePath();
  wash(c,rose[1],rose[0],1.2);
 }
 c.beginPath();c.moveTo(0,0);c.quadraticCurveTo(-8,-9,0,-13);
 c.quadraticCurveTo(8,-9,0,0);wash(c,rose[2],rose[0],1.3);
 flick(c,0,-8,0,5,1.6,'#d3404a');
}
function seedRain(c,s,hero,tile,behind){
 const b=s.uros;
 if(!b?.hp||b.phase!=='rain')return;
 const feetY=(hero??s.p).y;
 for(const m of b.marks){
  if(m.fell||(m.y<feetY-SEED_RADIUS)!==behind)continue;
  // A later seed one row closer would pass through the first in projection.
  // Choose both angles from the full volley, even after its first impact.
  const pair=b.marks.find(n=>n.x===m.x&&Math.abs(n.y-m.y)===1&&(n.y-m.y)*(n.fire-m.fire)>0);
  const drift=!pair?0:m.y<pair.y?-12:22;
  fallingContact(c,m,m.fire-s.clock,tile,fallingSeed,drift);
 }
}
export function rootOver(c,s,quiet=false,hero=s.p,palm,tile=T,tells){
 shelteredEmbers(c,s,quiet);
 const b=s.uros;
 if(b?.hp&&['aim','forkWind','rain','rootWind'].includes(b.phase)){
  const until=b.phase==='rain'?b.marks.find(m=>!m.fell)?.fire:b.until;
  if(until!=null)chargeBud(c,urosPosition(s),until-s.clock,quiet,true,b,hero,tile,tells);
 }
 seedRain(c,s,hero,tile,false);
 if(b)for(const shot of b.shots){
  const [x,y]=feet(shot),a=Math.atan2(shot.vy,shot.vx);
  const d=Math.hypot(shot.x-shot.origin.x,shot.y-shot.origin.y),u=cap01(d/(shot.span||1)),hand=33*bossScale('uros');
  const lift=shot.turned?30+u*(hand-30):hand-u*(hand-(s.focus?30:10));
  c.save();c.translate(x,y-lift);c.rotate(a);
  crownFlight(c,shot.turned,tile);c.restore();
 }
 forkBursts(c,s,quiet,hero,palm);
 const bursts={urosStagger:mint,urosCrack:rose,urosDown:honey,urosThorn:rose,arrowBark:steel,
  coolArch:mint,epilogue:honey,rootSip:mint};
 for(const e of s.events){
  const age=s.clock-e.t;
  if(e.type==='rootSource')petalPair(c,(e.at.x+.5)*32-1,e.at.y*32,age,quiet);
  if(e.type==='turnSump'||e.type==='fillCup'){
   const [x,y]=feet(e.at),turn=e.type==='turnSump';
   lockClick(c,x,y-(turn?16:21),age-(turn?.36:0),quiet,true,18);
  }
  const colors=bursts[e.type];if(!colors||age<0||age>=.65)continue;
  const [x,y]=feet(e.at),u=age/.65;
  if(e.type==='urosThorn'||e.type==='arrowBark'){
   if(age<.31)settle(c,x,y,age/.31,quiet,e.type==='urosThorn'?14:9,colors);
   continue;
  }
  const large=e.type.startsWith('uros'),d=large?22:10,h=large?28:13;
  if(large)settle(c,x,y,u,quiet,21,colors);
  c.save();c.globalAlpha*=Math.min(1,(1-u)*2.4);
  for(const side of [-1,1]){
   const xx=x+side*(d+(quiet?0:8*u)),yy=y-h-(quiet?0:u*13);
   if(e.type==='epilogue'){
    flick(c,xx,yy,side*5,-7,2.5,'#dbeb99','#677250',.8);
    flick(c,xx,yy,-side*3,-5,1.7,honey[2],honey[0],.7);
   }else glint(c,xx,yy,quiet?4:6-3*u,colors,side*.15);
  }
  c.restore();
 }
}
