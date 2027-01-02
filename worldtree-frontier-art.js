import {nativeName} from './worldtree-native-cast.js?v=cast382';
import {UROS_GRIP as palms} from './worldtree-cast-grips.js?v=cast375';
import {brush} from './worldtree-field-miniatures.js?v=petal334';
import {drawActorFrame} from './worldtree-actor-ink.js?v=ground205';
import {facingColumn} from './worldtree-facing.js?v=turn11';
import {polygon,stroke,rect} from './worldtree-fieldcraft-art.js?v=bloom337';
import {groundPixel} from './worldtree-patrol.js?v=volley252';
import {throwLine,braid,hitch,catchPull} from './worldtree-tether-art.js?v=ink368';
import {settle,steel,flick} from './worldtree-effect-ink.js?v=ink368';
import {forkPosition,drawnTowardRoot} from './worldtree-thorn.js?v=weave339';
import {bossScale} from './worldtree-boss-feedback.js?v=weave339';

const TAU=Math.PI*2,cap=n=>Math.min(1,Math.max(0,n));
const rgb={ink:'#74586b',ruby:'#a34059',red:'#c95d6b',light:'#edb3a4',milk:'#f6e6cf'};
function jewel(c,x,y,r,bright=true){
 polygon(c,[[x,y-r*1.45],[x+r*.83,y-r*.24],[x+r*.50,y+r*.55],[x-r*.12,y+r*1.18],[x-r*.78,y+r*.05]],bright?'#a23f58':'#a96e7c',rgb.ink);
 polygon(c,[[x,y-r*1.4],[x+r*.45,y-r*.28],[x-r*.1,y+r*.43],[x-r*.53,y]],bright?'#da6976':'#bc8993');
 rect(c,x-r*.10,y-r*.65,Math.max(1,r*.25),1,bright?'#f6c6aa':'#d4b49e');
}
// The release and the return use the same palm as the corresponding
// complete poses in the twelve-column drawing, including the arm lift.
const lifts={5:3,6:6,7:7,8:3,9:-1,10:-2,11:-5};
function originalHand(face,pose){
 const d=lifts[pose]??0;
 return face==='down'?[36-d*.43,51-d*.4]:face==='left'?[34-d*.85,50-d*.43]:face==='right'?[59+d*.70,49-d*.43]:[58+d*.48,50-d*.48];
}
// Palm locations in the 160 px paintings, indexed by front, left and back.
// The thorn and flight share a grip so release cannot spawn a second weapon.
function hand(face,row){
 const [x,y]=palms[row][face==='up'?2:face==='down'?0:1];
 return [face==='right'?160-x:x,y];
}
function branchAngle(face,row,throwing=false){
 const sign=face==='right'||(face==='up'&&row!==2)?1:-1;
 return sign*(throwing?.92:row===1?.76:face==='down'?.63:.55);
}
export function thornfork(c,art,x,y,angle,width,tension=0){
 c.save();c.translate(x,y);c.rotate(angle);c.scale(width/96,width/96);c.translate(-46,-64);
 const pull=[44-tension*7,39+tension*10],b=brush(c);
 stroke(c,[[19,12],pull,[67,6]],'#bd7c91',1.25);
 const edge='#865065';
 // Carved ivory twigs and the garnet on the white headdress use the same light.
 b.path('M42 85Q45 68 43 49L34 39Q27 31 19 33L26 29L17 21L25 24Q19 19 18 9Q27 12 32 24L31 17Q40 26 42 36L46 42Q54 30 50 14Q58 20 57 27Q65 17 66 4Q73 11 67 24L75 20Q71 30 62 32L58 37L68 34Q64 40 55 41L49 50L47 82L44 86Z','#ead1d2',edge,1.6);
 b.path('M19 11Q31 16 31 27L44 45L23 22L28 24ZM46 45Q69 20 66 7Q71 18 60 30L65 28L49 45L46 70Z','#fff6e7');
 b.path('M31 32L39 38L45 46M52 38L57 32M45 74L45 81',null,'#bc8899',1.5);
 b.path('M41 54L50 51L49 56L42 59ZM42 68L48 66L48 70L42 72Z','#d4a06c',edge,1.3);
 jewel(c,46,49,4.3);
 if(tension>.35)jewel(c,pull[0],pull[1],2.5+tension);
 c.restore();
}
export function frontierRow(pose,float){
 if(float!=null)return [4,0,5,1][float];
 if(pose>=10)return 3;
 if(pose>=7&&pose<=8)return 2;
 return pose===5||pose===6?1:0;
}
export function frontierFrame(c,art,x,feet,size,face,pose,options={}){
 if(!art.uros)return;
 const {armed=true,clock=0,quiet=true,tension=0,throwing=false}=options;
 if(nativeName(art.uros)==='uros'){
  const k=size/96,left=Math.round(x-size/2),top=Math.round(feet-86*k);
  const [hx,hy]=originalHand(face,pose),back=face==='up'||face==='right';
  const angle=branchAngle(face,pose===5||pose===6?1:0,throwing);
  const fork=()=>thornfork(c,art,left+hx*k,top+hy*k,angle,size*.77,tension);
  if(armed&&back)fork();
  drawActorFrame(c,art.uros,pose*96,facingColumn[face]*96,96,96,left,top,size,size,{clock,quiet});
  if(armed&&!back)fork();
  return;
 }
 const row=frontierRow(pose,options.float),k=size/144,[hx,hy]=hand(face,row);
 const left=Math.round(x-80*k),top=Math.round(feet-134*k);
 const fork=()=>thornfork(c,art,left+hx*k,top+hy*k,branchAngle(face,row,throwing),size*.77,tension);
 // Keep the white hair between the viewer and the branch for a rear pose.
 if(armed&&face==='up')fork();
 drawActorFrame(c,art.uros,facingColumn[face]*160,row*160,160,160,left,top,160*k,160*k,{clock,quiet,smooth:true});
 if(armed&&face!=='up')fork();
}
export function eclipse(c,restored){
 const x=401,y=111,r=34;
 c.save();
 const glow=c.createRadialGradient(x,y,r*.80,x,y,r*1.8);
 glow.addColorStop(0,restored?'#d4ddb55c':'#aa5b666f');glow.addColorStop(1,'#a8888800');c.fillStyle=glow;c.fillRect(x-r*2,y-r*2,r*4,r*4);
 c.beginPath();c.arc(x,y,r,0,TAU);c.fillStyle=restored?'#bbc2a0':'#674b63';c.fill();
 for(let i=0;i<4;i++){
  c.strokeStyle=restored?['#d2d3ad','#e4d9b1','#a8b49a','#dde3c0'][i]:['#ad6b70','#d39084','#915968','#e7b196'][i];
  c.lineWidth=i===0?2.8:1.3;c.beginPath();c.arc(x,y,r+i*.95,i*.88+.13,i*.88+3.82);c.stroke();
 }
 for(const [dx,dy,h] of [[-23,9,9],[-12,16,13],[8,19,9],[24,11,7]]){
  stroke(c,[[x+dx-5,y+dy+2],[x+dx,y+dy-1],[x+dx+4,y+dy-h]],restored?'#c7d0ab':'#79576b',1.4);
 }
 c.restore();
}
const pixel=p=>groundPixel(p);
function ring(c,p,r,col,dashed=false){
 c.save();if(dashed)c.setLineDash([3,4]);c.beginPath();c.ellipse(p.x,p.y,r,r*.49,0,0,TAU);
 c.strokeStyle=col;c.lineWidth=1.7;c.stroke();c.restore();
}
export function forkUnder(c,s,map,quiet){
 const b=s.uros,pin=b?.pin;if(!pin)return;
 if(b.phase==='forkGround'||b.phase==='forkPull'){
  const p=pixel(pin.at);stroke(c,[[p.x-12,p.y+5],[p.x-5,p.y+2],[p.x-1,p.y+4],[p.x+4,p.y-1],[p.x+11,p.y-3]],'#756370',1.7);
 }
}
export function airborneFork(c,s,art,hero,quiet){
 const b=s.uros,pin=b?.pin;if(!pin||b.phase==='forkWind')return;
 const u=cap((s.clock-b.since)/(b.until-b.since)),at=forkPosition(s);if(!at)return;
 const p=pixel(at);
 // On a short lob the grip used to rise through the face before the tip
 // reached the floor. Keep the near arc out by the casting arm instead.
 const span=Math.hypot(pin.at.x-pin.origin.x,pin.at.y-pin.origin.y);
 const long=cap((span-1.5)/2.5),arc=quiet?0:Math.sin(Math.PI*u);
 const h=arc*(2+16*long);
 const original=nativeName(art.uros)==='uros';
 const scale=bossScale('uros'),seated=2.76,gripHeight=41*scale,k=83*scale/(original?96:144);
 const release=b.phase==='forkAir',row=release?1:0,angle=branchAngle(b.face,row,release);
 // Take the outside arc to and from the ground. A positive full turn
 // from her left hand would swing the head of the branch across her eyes.
 const landing=angle<0?seated-TAU:seated;
 const [hx,hy]=original?originalHand(b.face,release?6:0):hand(b.face,row);
 const castX=(hx-(original?48:80))*k;
 const castY=((original?86:134)-hy)*k+scale*(6-(quiet?0:Math.sin(s.clock*2.4)*1.5));
 let lift=gripHeight,rotation=seated,dx=-2;
 if(b.phase==='forkAir'){
  lift=castY*(1-u)+gripHeight*u+h;dx=castX*(1-u)-2*u;rotation=angle+(landing-angle)*u;
 }else if(b.phase==='forkBack'){
  lift=gripHeight*(1-u)+castY*u+h*.5;dx=-2*(1-u)+castX*u;rotation=landing+(angle-landing)*u;
 }else rotation+=(quiet?0:Math.sin(s.clock*17)*.035)*(pin.hooked?.45:1);
 if(b.phase==='forkAir'||b.phase==='forkBack')dx+=Math.sign(castX)*arc*12*(1-long);
 ring(c,p,b.phase==='forkAir'||b.phase==='forkBack'?5:4,'#846e742f');
 thornfork(c,art,p.x+dx,p.y-lift,rotation,64*scale,pin.hooked?.5:0);
}
// Run after the carried item is painted so the moving end follows the
// animated hand. On tying it, transfer that end to the actual stump.
function forkGrip(p,hero){
 // Near the north side of the pin the high grip is behind the face.
 // Let the loop slide to the junction of the two prongs there.
 const dx=Math.abs(p.x-hero.x),dy=p.y-hero.y;
 const bend=cap((38-dx)/30)*cap((dy-5)/24)*cap((59-dy)/22);
 return [p.x-2+6*bend,p.y-41*bossScale('uros')+18*bend];
}
function forkCord(c,s,hero,palm,quiet){
 const b=s.uros,pin=b?.pin;
 if(!pin)return;
 const cast=b.phase==='forkAir'&&s.buffer?.fork===pin?s.buffer:null;
 if(!cast&&b.phase!=='forkPull'&&!(b.phase==='forkGround'&&pin.hooked))return;
 const [x,y]=forkGrip(pixel(pin.at),pixel(hero));
 if(cast||pin.hooked){
  const p=pixel(hero),[sx,sy]=palm??[p.x,p.y-13];
  const reach=cast?cap((s.clock-cast.start)/Math.max(.001,cast.readyAt-cast.start)):1;
  const caught=s.events.findLast(e=>e.type==='forkCatch');
  const after=cast?s.clock-cast.readyAt:caught?s.clock-caught.t:1;
  throwLine(c,hero,sx,sy,x,y,reach,quiet?2:Math.min(4,Math.hypot(x-sx,y-sy)*.04),!cast,after,quiet);
 }else{
  const post=pixel(pin.post),target=drawnTowardRoot(s);
  if(target){
   const at=pixel(target);
   braid(c,x,y,at.x,at.y-23,1);
  }
  throwLine(c,hero,post.x,post.y-9,x,y,1,0,true);
  hitch(c,post.x,post.y-9,9,true);
 }
}
export function forkBursts(c,s,quiet,hero=s.p,palm){
 forkCord(c,s,hero,palm,quiet);
 for(const e of s.events){
  if(!['forkLands','forkCatch','forkKnot','forkSlip','forkMiss'].includes(e.type))continue;
  const age=s.clock-e.t;if(age<0||age>.41)continue;
  const p=pixel(e.at);
  if(e.type==='forkLands')settle(c,p.x,p.y,age/.41,quiet,20,steel);
  else if(e.type==='forkMiss'){
   const [dx,dy]={up:[0,-1],down:[0,1],right:[1,0],left:[-1,0]}[e.face];
   const r=quiet?20:17+13*age/.41;
   c.save();c.globalAlpha*=1-age/.41;
   flick(c,p.x+r*dx,p.y-13+r*dy,7*dx,7*dy,1.7,steel[2],steel[0]);c.restore();
  }else if(e.type==='forkKnot')catchPull(c,p.x,p.y-9,age,quiet);
  else catchPull(c,...forkGrip(p,pixel(hero)),age,quiet,e.type==='forkCatch');
 }
}
