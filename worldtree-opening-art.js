import {fragments} from './worldtree-interior-details.js?v=bloom337';
import {masonryDepth} from './worldtree-room-backdrop.js?v=bloom337';
import {environmentProp} from './worldtree-environment-art.js?v=petal334';
import {materialFill} from './worldtree-environment-tiles.js?v=petal334';
// Story scenes are painted at native resolution. The library desk, the refuge
// door and the fallen arch each keep one fixed contact point for their actors.
import {frontierFrame as frontierPose} from './worldtree-frontier-art.js?v=weave339';
import {drawButter} from './worldtree-sprites.js?v=bounce356';
import {mistletoe,scenery,twinkle} from './worldtree-journey-scenery.js?v=gather341';
import {rect,polygon,stroke,craft} from './worldtree-fieldcraft-art.js?v=bloom337';
import {npcFrame} from './worldtree-npc-art.js?v=duels295';

const W=352,H=146,TAU=Math.PI*2;
const unit=v=>Math.min(1,Math.max(0,v));
function groundShadow(c,x,y,width){
 c.fillStyle='#53455243';c.beginPath();c.ellipse(x,y,width,3,0,0,TAU);c.fill();
}
function book(c,t){
 const x=202,y=105;
 polygon(c,[[x-23,y-2],[x-9,y-6],[x,y-3],[x+10,y-7],[x+22,y-3],[x+20,y+2],[x,y+5],[x-20,y+3]],'#926763','#694f51');
 polygon(c,[[x-22,y-4],[x-11,y-9],[x-4,y-8],[x,y-4],[x+7,y-9],[x+17,y-9],[x+21,y-5],[x+9,y-3],[x,y+2],[x-9,y-1]],'#e8d6a4','#a58c70');
 stroke(c,[[x-17,y-4],[x-10,y-6],[x-6,y-5]],'#b7a080');
 stroke(c,[[x+4,y-4],[x+13,y-7],[x+16,y-6]],'#bd9b7b');
 const u=unit(t/1.35),lift=Math.sin(Math.PI*u)*10;
 if(lift>1){
  const edge=x+14-25*u;
  polygon(c,[[x,y-4],[edge,y-10-lift],[edge+8,y-8-lift],[x+4,y-3],[x,y]],'#f2dfb2','#ba9d7b');
 }
}
function library(c,art,t){
 const arrival=unit((t-.40)/1.48),float=Math.round(Math.sin(t*1.65)*1.5);
 if(arrival>0){
  c.save();c.globalAlpha=.24+.76*arrival;
  frontierPose(c,art,203,100-arrival*18+float,65,'left',arrival<.76?2:Math.floor(t*2)%2,{clock:t,quiet:false});
  c.restore();
 }
 groundShadow(c,138,126,14);
 mistletoe(c,art,138,126,56,'right',t);
 book(c,t);
 for(let i=0;i<6;i++){
  const u=(t*.24+i*.171)%1;
  const xx=202+Math.sin(i*1.6+u*3.5)*(4+u*13),yy=100-u*29;
  if(u>.12&&u<.85)twinkle(c,xx,yy,i%3===0?2:1,'#f5d797');
 }
}
// A handful of low-contrast frames give each roof fire a separate rhythm.
function fire(c,x,y,h,t){
 const sway=Math.round(Math.sin(t*3.1+x)*2),tip=Math.round(Math.sin(t*4.2+x)*2);
 polygon(c,[[x-6,y],[x-8,y-5],[x-6,y-12],[x-3,y-8],[x+sway,y-h+tip],[x+3,y-h+5],
  [x+2,y-8],[x+6,y-12],[x+8,y-5],[x+5,y],[x,y+2]],'#c08075');
 polygon(c,[[x-4,y],[x-4,y-6],[x-1,y-5],[x+1+sway,y-h*.69],[x+3,y-4],[x+5,y-5],[x+4,y]],'#e3a474');
 rect(c,x-2,y-3,4,3,'#f3c988');
}
function refugee(c,art,x,y,id,t,progress){
 if(progress>=1)return;
 const walking=progress>0,pose=walking?Math.floor(t*5)%2:0,size=id===0?31:28;
 const bob=walking&&pose?1:0;
 groundShadow(c,x,y,7);
 npcFrame(c,art,id===0?'belita':'posher',x,y-bob,'right',walking?2:0,size);
}
function street(c,art,t){
 for(const [x,y,h] of [[38,49,17],[56,54,14],[99,61,13],[238,54,16],[282,46,19],[337,42,15]])fire(c,x,y,h,t);
 const draw=unit((t-.22)/1.15),pose=draw<.6?5:draw<1?6:9;
 groundShadow(c,145,82,12);
 frontierPose(c,art,145,83+Math.round(Math.sin(t*2)*1.4),79,'right',pose,{clock:t,quiet:false});
 const fall=unit((t-1.35)/.63);
 if(fall>0&&fall<1){
  const x=161+fall*65,y=50+fall*32;
  stroke(c,[[x-12,y-6],[x,y]],'#f5d294',2);rect(c,x-1,y-1,3,3,'#ffe5ad');
 }
 for(const [i,from,speed] of [[0,245,3],[1,267,2.4]]){
  const u=unit((t-(i?.25:.6))/speed);
  refugee(c,art,from+(323-from)*u,96-8*u,i,t,u);
 }
 groundShadow(c,223,126,13);mistletoe(c,art,223,126,52,'left',t);
 for(let i=0;i<5;i++){
  const step=(t*.34+i*.2)%1,xx=229+step*49,yy=108-Math.sin(step*Math.PI)*23;
  if(step>.06&&step<.92)twinkle(c,xx,yy,i%2?1:2,'#dfd8a3');
 }
 for(let i=0;i<9;i++){
  const u=(t*.19+i*.113)%1,x=33+i*34+Math.sin(u*4+i)*3,y=60-(i%3)*8-u*27;
  if(u<.8)rect(c,x,y,i%4===0?2:1,2,i%3?'#c99789':'#e2b38d');
 }
}
function hillside(c,art,t){
 for(const [name,x,y,k] of [['oakLean',170,64,.35],['youngOak',184,64,.28],['orchard',268,56,.37],['oakLean',334,47,.48]])scenery(c,art,name,x,y,k);
 craft(c,art,'witchGate',72,110,1.26);
 fragments(c,72,110,1.22);
 const arrival=unit((t-.1)/1.60),walking=arrival>0&&arrival<1,x=238-29*arrival,y=132-5*arrival;
 groundShadow(c,143,125,13);mistletoe(c,art,143,125,55,'right',t);
 // Her grip stays on the shaft and the mallet head remains clear of her cheek.
 c.drawImage(art.staff,150,86,22,40);
 groundShadow(c,x,y,13);drawButter(c,art.butter,x,y,'left',t,{size:55,sourceLayout:art.butterLayout,quiet:art.actorQuiet,moving:walking,stepSheet:art.steps,walkPhase:arrival*6});
 for(let i=0;i<4;i++){
  const u=(t*.10+i*.24)%1;
  if(u<.1||u>.82)continue;
  const px=198+i*28-u*16,py=74+(i%2)*16+u*22+Math.sin(u*6+i)*2;
  stroke(c,[[px,py],[px+2,py-1],[px+3,py-1]],i%2?'#a2ae7f':'#c4c99a');
 }
}
const plates=new WeakMap();
function storyPlate(art,part){
 const atlas=art.eliasAtlas;
 if(!plates.has(atlas))plates.set(atlas,[]);
 const cached=plates.get(atlas);
 if(cached[part])return cached[part];
 const cv=document.createElement('canvas');cv.width=W;cv.height=H;
 const q=cv.getContext('2d');q.imageSmoothingEnabled=false;
 const paint=(key,x,y,k=.5)=>environmentProp(q,art,key,x,y,k);
 const floor=(name,at=0)=>{
  q.save();q.scale(.5,.5);materialFill(q,art,name,0,at*2,W*2,(H-at)*2);q.restore();
 };
 if(part===0){
  q.save();q.scale(.5,.5);masonryDepth(q,'archive');q.restore();
  floor('archive',66);
  for(const x of [19,64,109,245,290,335]){
   paint('shelves',x,46);paint('shelves',x,72);
  }
  paint('leafWindow',177,56,1.08);
  for(const x of [133,220])paint('goldLantern',x,51,.67);
  rect(q,0,66,W,9,'#28163050');
  for(const [size,ink] of [[50,'#4e2748'],[48,'#d79765'],[46,'#892f52'],[43,'#ef9954'],[42,'#902d53']])rect(q,178-size,76,size*2,H-76,ink);
  for(const x of [14,42,313,341])paint('bookbay',x,137,.62);
  rect(q,0,0,W,H,'#25134140');
  rect(q,164,110,79,13,'#33173874');
  // Reading desk. Its top meets the turning book at (202,105).
  for(const [x,y,w,h,col] of [[166,101,72,21,'#40233d'],[169,105,66,14,'#7e3942'],[173,106,58,9,'#a75744'],[163,96,78,14,'#512745'],[165,97,74,10,'#df8956'],[165,97,74,2,'#ffca6e'],[165,106,74,2,'#ae5045']])rect(q,x,y,w,h,col);
  for(const x of [171,232])paint('candles',x,101,.4);
 }else if(part===1){
  for(const [y,col] of [[0,'#3c254c'],[13,'#65305c'],[23,'#a84667'],[35,'#e37262'],[43,'#ffaf65']])rect(q,0,y,W,80,col);
  for(let i=0;i<15;i++)paint('witchspire',12+i*24,56-(i*7)%14,.42);
  floor('ash',52);
  for(const [x,y,key] of [[4,77,'stackDoor'],[49,79,'herbalist'],[96,83,'ruin'],[234,78,'stackDoor'],[284,76,'herbalist'],[333,70,'bellArch']])paint(key,x,y,.57);
  for(let i=0;i<9;i++)paint('slag'+i%3,(i*83+7)%W,88+(i*41)%51,.45);
  for(const x of [12,48,294,344])paint('ruin',x,148,.75);
  rect(q,0,0,W,H,'#48173250');rect(q,0,51,W,24,'#ff734224');
 }else{
  floor('grass');
  for(const [y,col] of [[0,'#72cddd'],[19,'#a2ead9'],[26,'#fff1b3']])rect(q,0,y,W,34-y,col);
  for(let i=0;i<17;i++)paint(i%3?'oakLean':'alder',i*23,52+(7*i)%16,.39);
  rect(q,0,0,W,57,'#6fb99b42');
  q.save();q.beginPath();
  for(let y=96;y<H;y++){
   const x=Math.floor((y-96)*1.65);
   q.rect(64+x,y,91+x*2,1);
  }
  q.clip();floor('dirt');q.restore();
  for(const x of [9,36,285,313,340])paint(x<40?'fir':'alder',x,96+x%17,.68);
  for(let i=0;i<8;i++)paint('bramble'+i%3,16+i*19,72+(i*17)%15,.7);
  for(const [x,y] of [[27,115],[58,141],[267,114],[309,129],[323,127]])paint('daisy',x,y,.49);
 }
 return cached[part]=cv;
}
const scenes=[library,street,hillside],poster=[2.16,1.78,2.05];
export function prologueArt(canvas,art,part,elapsed=0,quiet=false){
 const c=canvas.getContext('2d'),age=quiet?poster[part]:elapsed;
 art.actorClock=age;art.actorQuiet=quiet;
 c.imageSmoothingEnabled=false;
 if(art.eliasAtlas)c.drawImage(storyPlate(art,part),0,0);
 else c.drawImage(art.opening,0,part*H,W,H,0,0,W,H);
 scenes[part](c,art,age);
}
