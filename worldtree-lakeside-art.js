import {skiff} from './worldtree-landmarks.js?v=bloom337';
import {brush} from './worldtree-field-miniatures.js?v=petal334';
import {grotto} from './worldtree-waterside-art.js?v=petal334';
import {environmentScenery} from './worldtree-environment-art.js?v=petal334';
import {drawWorldObject} from './worldtree-object-ink.js?v=round333';
import {polygon,stroke,rect,sample} from './worldtree-fieldcraft-art.js?v=bloom337';
import {LAKE_CHANNEL,lakeFloodCell} from './worldtree-journey-world.js?v=gather341';

const T=32,TAU=Math.PI*2;
const tile=(x,y)=>[(x+.5)*T,(y+.5)*T];
const reeds=[[3.1,5.85],[9.1,8.35],[16.4,8.3],[18.2,7.55],[21.5,5.6],[9,13.55],[4.1,9.45]];
const swim=[[18.3,8.2],[16.6,8.02],[14.2,7.7],[11.65,7.42],[11.12,5.6],[11.14,3.3],[10.25,2.16],[7.4,2.26]].map(([x,y])=>tile(x,y));
const lengths=swim.slice(1).map(([x,y],i)=>Math.hypot(x-swim[i][0],y-swim[i][1]));
const swimLength=lengths.reduce((a,b)=>a+b);
export function lakePiece(c,art,i,x,y,size=1){
 if(environmentScenery(c,art,['alder','oakLean','limestone','bulrush','sluicePost','sluiceBoard','reedBoat','bulrush'][i],x,y,size*(i===3||i===7?1.75:1)))return;
 const w=Math.round(96*size);
 drawWorldObject(c,art.lakeside,i%4*96,Math.floor(i/4)*96,96,96,Math.round(x-size*48),Math.round(y-size*82),w,w);
}
function ribbon(c,pts,col,width){c.save();c.lineCap='round';c.lineJoin='round';stroke(c,pts,col,width);c.restore();}
export function lakeDepth(c,id,view={x:0,y:0,w:800,h:544}){
 const lake=id==='lake',shore=lake?'#54bccc':'#48afd5',water=lake?'#3ea4cf':'#3e9bce',deep=lake?'#378ac0':'#417bbe';
 rect(c,view.x,view.y,view.w,view.h,shore);
 const bands=lake?[
  [[-40,86],[74,124],[179,131],[238,113],[307,137],[396,157],[522,174],[599,192],[687,181],[842,150]],
  [[-52,333],[62,313],[144,300],[223,315],[292,340],[363,345],[468,321],[572,300],[679,340],[835,326]],
  [[-40,525],[59,488],[145,470],[231,496],[329,518],[439,498],[533,473],[636,482],[719,466],[840,447]]
 ]:[
  [[-40,53],[130,72],[224,65],[303,98],[374,101],[435,119],[498,149],[553,200],[636,203],[852,178]],
  [[-48,330],[94,297],[190,307],[306,291],[354,246],[420,259],[441,333],[514,370],[613,376],[840,347]],
  [[-43,493],[88,469],[193,480],[304,450],[361,403],[402,402],[479,451],[572,475],[694,458],[843,429]]
 ];
 // Bend the depth contours between samples. A narrow intermediate band
 // joins each pair of flat water tones without touching the shoreline.
 for(const band of bands){
  // Let the same curves run beneath both shores and across the room
  // boundary. The camera can see well past the last walkable square.
  const pts=[[-480,band[0][1]],...band,[1280,band.at(-1)[1]]];
  c.save();c.lineCap='round';c.beginPath();c.moveTo(...pts[0]);
  for(let i=1;i<pts.length-1;i++){
   const [x,y]=pts[i],[a,b]=pts[i+1];
   c.quadraticCurveTo(x,y,(x+a)/2,(y+b)/2);
  }
  c.lineTo(...pts.at(-1));
  for(const [width,ink] of [[109,water+'70'],[92,water],[48,deep+'70'],[30,deep]]){
   c.lineWidth=width-(lake?0:5);c.strokeStyle=ink;c.stroke();
  }
  c.restore();
 }
 // Broken, low-contrast reflections leave the return stair unobstructed.
 if(lake)for(const [x,y,w]of [[375,118,42],[419,122,23],[455,139,37],[470,145,16],[488,133,24],[568,113,41]]){
  ribbon(c,[[x-w*.45,y],[x-4,y-1],[x+w*.4,y]],'#95dcd86b',2);
 }
 const firstX=Math.floor((view.x-28+8)/38)*38-8,firstY=Math.floor((view.y-12-4)/16)*16+4;
 for(let y=firstY;y<view.y+view.h+4;y+=16)for(let x=firstX;x<view.x+view.w+4;x+=38){
  if(view.outside&&x>=0&&x<760&&y>2&&y<532)continue;
  const n=sample(x+4,y);if(n%4===0)continue;
  const a=x+n%21,b=y+(n>>>8)%8;
  ribbon(c,[[a,b],[a+3,b-.5],[a+7,b]],n%5===0?'#cefff9':n%2?'#88d8eb':'#3b9dc9',1.05);
  if(n%5===0)ribbon(c,[[a+7,b-2],[a+10,b-2]],'#88d8eb',1);
  if(n%7===0)ribbon(c,[[a+13,b-1],[a+16,b-1]],'#caeee5',.87);
 }
}
export function lakeBeyond(c,left,top,width,height,id='lake'){
 const x=Math.floor(left*T)-2,y=Math.floor(top*T)-2,w=Math.ceil(width*T)+4,h=Math.ceil(height*T)+4;
 if(x>=0&&y>=0&&x+w<=800&&y+h<=544)return;
 c.save();c.beginPath();c.rect(x,y,w,h);c.rect(0,0,800,544);c.clip('evenodd');
 lakeDepth(c,id,{x,y,w,h,outside:true});
 c.restore();
}
export function lakeBotanics(c,map,art){
 const lake=map.id==='lake';
 if(lake){
  const [x,y]=tile(17.65,7.85);skiff(c,x,y);
  for(const [i,[cx,cy]] of reeds.entries()){const [a,b]=tile(cx,cy);lakePiece(c,art,i%2?7:3,a,b,.38+(i%3)*.07);}
 }else if(map.id==='foot'){
  for(const [cx,cy] of [[4.6,8.8],[13.6,7.6],[18.4,11.8]]){const [x,y]=tile(cx,cy);lakePiece(c,art,3,x,y,.37);}
 }
}
function fish(c,x,y,angle,t,near){
 c.save();c.translate(Math.round(x),Math.round(y));c.rotate(angle);
 const tail=Math.sin(t*9)*1.3;
 polygon(c,[[-3,0],[-7,-2+tail],[-6,tail],[-7,2+tail]],near?'#578f89':'#699e98');
 polygon(c,[[-4,0],[-2.5,-1.7],[1,-2],[4,-1],[5,0],[2,1.7],[-1,1.9]],near?'#82b9a7':'#99c6b4');
 stroke(c,[[-2,-1],[1,-1.4],[3,-.7]],'#c9ddba');rect(c,3,-.8,1,1,'#537f7e');c.restore();
}
function waterPoint(t){
 let d=Math.max(0,Math.min(1,t))*swimLength;
 for(let i=0;i<lengths.length;i++){
  if(d<=lengths[i]||i===lengths.length-1){
   const [x,y]=swim[i],[xx,yy]=swim[i+1],u=d/lengths[i];return [x+(xx-x)*u,y+(yy-y)*u,Math.atan2(yy-y,xx-x)];
  }
  d-=lengths[i];
 }
}
function wake(c,x,y,r,col){
 c.save();c.strokeStyle=col;c.lineWidth=1;c.beginPath();c.ellipse(x,y,r,Math.max(1,r*.27),0,.08*Math.PI,.90*Math.PI);c.stroke();c.restore();
}
export function school(c,s,quiet){
 const guide=s.events.findLast(e=>e.type==='spring');
 const unvisited=!s.seen.has('gabiaHall')&&s.owned.includes('bow');
 if(guide||unvisited){
  const elapsed=guide?s.clock-guide.t:(s.clock+1.35)%8.2;
  for(let i=0;i<3;i++){
   const t=(elapsed-.45-i*.64)/4.8;if(t<0||t>1)continue;
   const [x,y,angle]=waterPoint(t),sway=quiet?0:Math.sin(t*23+i)*2;
   fish(c,x,y+sway,angle,elapsed+i,i===0);wake(c,x-Math.cos(angle)*5,y+2,4+i,'#d0e4cf');
  }
 }
 // A ring of ripples breaks around the mooring when Naia gestures. It also marks the start for a second conversation.
 const idle=guide?s.clock-guide.t:(s.clock*.22)%1;
 if(idle<1.45){const [x,y]=swim[0];wake(c,x+3,y+2,4+idle*12,'#c5ded2');}
}
export function wetArch(c,s,art,door,locked,quiet){
 const [x,y]=tile(door.x,door.y),opened=s.events.findLast(e=>e.type==='spring'&&e.opened),age=opened?s.clock-opened.t:9;
 grotto(c,x,y);
 const alpha=locked?.84:Math.max(0,1-age/.82)*.84;
 if(alpha){
  c.save();c.globalAlpha=alpha;
  for(let j=0;j<3;j++){
   const split=locked?0:age*16,d=quiet?0:Math.sin(s.clock*.8+j)*2;
   for(const side of [-1,1]){
    const a=x+side*(17+split-d),b=x+side*split*.65,h=y-j*5;
    c.beginPath();c.moveTo(a,h);c.bezierCurveTo(a-side*5,h-3,b+side*6,h+2,b,h);
    c.lineCap='round';c.strokeStyle='#78ccc6';c.lineWidth=3.8;c.stroke();
    c.strokeStyle='#e1fff0';c.lineWidth=1.24;c.stroke();
   }
  }
  c.restore();
 }
}
// Trace the real flooded cells once. Round only exposed corners and preserve
// the western dry landing and all shared edges between neighbouring cells.
let channel;
function floodOutline(){
 if(channel)return channel;
 const path=new Path2D(),wet=(x,y)=>lakeFloodCell({x,y});
 const {west,east,top,bottom}=LAKE_CHANNEL;
 for(let y=top;y<=bottom;y++)for(let x=west;x<=east;x++)if(wet(x,y)){
  const corners=[[-1,-1],[1,-1],[1,1],[-1,1]].map(([a,b])=>!wet(x+a,y)&&!wet(x,y+b)?7:0);
  path.roundRect(x*T,y*T,T,T,corners);
 }
 return channel=path;
}
export function lakeChannel(c,s,lift,quiet){
 const {west,east,top,bottom}=LAKE_CHANNEL,x=west*T,y=top*T,w=(east-west+1)*T,h=(bottom-top+1)*T;
 c.save();c.clip(floodOutline());
 // Damp stones stay under the receding water, so the opened ford reads as a
 // continuous three-tile shore rather than a door floating over grass.
 rect(c,x,y,w,h,'#b5b497');
 for(let yy=y+5;yy<y+h;yy+=13)for(let xx=x+6;xx<x+w;xx+=17){
  const n=sample(xx,yy),a=xx+n%7,b=yy+(n>>>5)%5;
  c.beginPath();c.ellipse(a,b,4.8,2.65,n%2?.22:-.12,0,TAU);c.fillStyle=n%2?'#c9c4a3':'#a3ab91';c.fill();
  ribbon(c,[[a-3,b-1],[a-1,b-2],[a+1,b-2]],'#ddd4ae',.76);
 }
 const waterTop=y+h*lift;
 if(lift<1){
  c.beginPath();c.rect(x,waterTop,w,y+h-waterTop);c.clip();
  rect(c,x,waterTop,w,y+h-waterTop,'#52bccc');
  const b=brush(c);
  b.box(x+T+.5,y-2,T-1,h+4,12,'#409ccb');
  // Keep the far landing attached to the dry road, including during lift.
  b.box(x-8,y+T-1,T+8,T+4,7,'#78586a');
  b.box(x-8,y+T-2,T+8,T+3,7,'#c28d68');
  b.box(x-8,y+T-2,T+8,T+1,7,'#efca84');
  for(let i=0;i<7;i++){
   const yy=y+8+i*14+(quiet?0:Math.sin(s.clock*2+i)*1.5);if(yy<waterTop)continue;
   const xx=x+9+(i%3)*14;
   ribbon(c,[[xx-5,yy],[xx,yy+1],[xx+9,yy]],i%2?'#cefff5':'#86dae9',1.5);
  }
  if(lift>0)ribbon(c,[[x,waterTop],[x+17,waterTop+1],[x+38,waterTop-1],[x+w,waterTop]],'#dae2c7',2);
 }
 c.restore();
}
export function lakeLock(c,s,art,rail,lift){
 const x=(rail.gate.x+.5)*T,top=LAKE_CHANNEL.top*T,bottom=(LAKE_CHANNEL.bottom+1)*T;
 // Foundations sit beyond the walkable ford. All leaves retract to the north
 // bank; an open channel never contains a painted, non-colliding gatepost.
 c.save();const b=brush(c),edge='#663f4a';
 for(let i=0;i<6;i++){
  const yy=(top+8+i*16)*(1-lift)+(top-15)*lift;
  b.box(x-5,yy-9,10,18,2.5,'#bf7648',edge);
  b.box(x-3,yy-8,2.2,16,1.1,'#ffca77');
  b.box(x-5.5,yy+4,11,3.6,1.55,'#587186','#453950');
  b.oval(x,yy+5.5,1.14,1.14,'#ffd578');
 }
 for(const yy of [top-8,bottom+11]){
  b.oval(x,yy+2,10,5,'#45305055');
  b.box(x-7,yy-12,14,16,4,'#60627a',edge,1.1);
  b.box(x-8,yy-14,16,6,2.4,'#edbd77',edge);
  b.oval(x,yy-5,5.25,5.24,'#d58448',edge,1.2);
  b.oval(x,yy-5,3.88,3.88,lift===1?'#93ecbe':'#81bfd6','#ffeca1');
  b.oval(x-1,yy-6,1.3,1.2,'#fff6d2');
 }
 c.restore();
}
