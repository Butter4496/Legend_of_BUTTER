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
const lifts={5:3,6:6,7:7,8:3,9:-1,10:-2,11:-5};
function hand(face,pose){
 const d=lifts[pose]??0;
 return face==='down'?[36-d*.43,51-d*.4]:face==='left'?[34-d*.85,50-d*.43]:face==='right'?[59+d*.70,49-d*.43]:[58+d*.48,50-d*.48];
}
export function thornfork(c,art,x,y,angle,width,tension=0){
 c.save();c.translate(x,y);c.rotate(angle);c.scale(width/96,width/96);c.translate(-46,-64);
 const pull=[44-tension*7,39+tension*10];
 stroke(c,[[19,12],pull,[67,6]],'#aa788880',1.15);
 if(art.uros?.naturalWidth===1152)c.drawImage(art.uros,0,384,96,96,0,0,96,96);
 else{
  stroke(c,[[44,83],[46,61],[46,48],[32,34],[19,12]],'#8e7884',5);
  stroke(c,[[44,82],[46,62],[46,48],[32,34],[19,12]],'#e7d6cb',2.6);
  stroke(c,[[46,49],[57,34],[66,20],[67,6]],'#eadbcf',3.7);
 }
 if(tension>.35){jewel(c,pull[0],pull[1],2.5+tension);rect(c,pull[0]-1,pull[1]-1,2,1,'#ffe3ad');}c.restore();
}
export function frontierFrame(c,art,x,feet,size,face,pose,options={}){
 const armed=options.armed!==false,clock=options.clock??0,quiet=options.quiet??true;
 if(art.uros?.naturalWidth!==1152){
  const sx=!armed&&art.cast?.naturalWidth===256?160:face==='left'?80:0;
  if(art.uros)c.drawImage(art.uros,pose*80,facingColumn[face]*80,80,80,Math.round(x-size/2),Math.round(feet-size*.8),size,size);
  else c.drawImage(art.cast,sx,384,80,80,Math.round(x-size/2),Math.round(feet-size*.8),size,size);
  return;
 }
 const k=size/96,left=Math.round(x-size*.5),top=Math.round(feet-size*86/96),[hx,hy]=hand(face,pose);
 const back=face==='up'||face==='right',angle=face==='up'?.27:face==='right'?.34:face==='left'?-.39:-.36;
 const fork=()=>thornfork(c,art,left+hx*k,top+hy*k,angle+(options.throwing?-.46:(pose===5||pose===6?-.15:0)),size*.80,options.tension??0);
 if(options.gems!==false){
  const d=face==='left'?-1:1,time=quiet?0:clock;
  jewel(c,x+d*(30+Math.sin(time*.9)*1.8)*k,top+(25+Math.sin(time*1.3)*2)*k,3.3*k);
  jewel(c,x+d*(39+Math.sin(time*.8+.8)*1.4)*k,top+(39+Math.sin(time+1.6)*2.2)*k,2.4*k,false);
 }
 if(armed&&back)fork();
 drawActorFrame(c,art.uros,pose*96,facingColumn[face]*96,96,96,left,top,size,size,{clock,quiet});
 if(armed&&!back)fork();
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
 const p=pixel(at),h=quiet?0:Math.sin(Math.PI*u)*18;
 const scale=bossScale('uros'),seated=2.76,gripHeight=41*scale,bodyWidth=83*scale,k=bodyWidth/96;
 const [hx,hy]=hand(b.face,7),castX=(hx-48)*k,castY=(86-hy)*k;
 let lift=gripHeight,rotation=seated,dx=-2;
 if(b.phase==='forkAir'){
  lift=castY*(1-u)+gripHeight*u+h;dx=castX*(1-u)-2*u;rotation=-.36+(seated+.36)*u;
 }else if(b.phase==='forkBack'){
  lift=gripHeight*(1-u)+castY*u+h*.5;dx=-2*(1-u)+castX*u;rotation=seated-(seated+.36)*u;
 }else rotation+=(quiet?0:Math.sin(s.clock*17)*.035)*(pin.hooked?.45:1);
 ring(c,p,b.phase==='forkAir'||b.phase==='forkBack'?5:4,'#846e742f');
 thornfork(c,art,p.x+dx,p.y-lift,rotation,64*scale,pin.hooked?.5:0);
}
// Run after the carried item is painted so the moving end follows the
// animated hand. On tying it, transfer that end to the actual stump.
const forkGrip=p=>[p.x-2,p.y-41*bossScale('uros')];
function forkCord(c,s,hero,palm,quiet){
 const b=s.uros,pin=b?.pin;
 if(!pin||!(b.phase==='forkPull'||b.phase==='forkGround'&&pin.hooked))return;
 const [x,y]=forkGrip(pixel(pin.at));
 if(pin.hooked){
  const p=pixel(hero),[sx,sy]=palm??[p.x,p.y-13];
  throwLine(c,hero,sx,sy,x,y,1,quiet?2:Math.min(11,Math.hypot(x-sx,y-sy)*.067),true);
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
  else catchPull(c,...forkGrip(p),age,quiet,e.type==='forkCatch');
 }
}
