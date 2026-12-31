import {codex} from './worldtree-archive-cast.js?v=cast374';
import {fragments} from './worldtree-interior-details.js?v=bloom337';
import {brush} from './worldtree-field-miniatures.js?v=petal334';
import {memoryPlate,pool} from './worldtree-memory-plates.js?v=lantern406';
import {glint} from './worldtree-effect-ink.js?v=ink368';
// Story scenes are painted at native resolution. The library desk, the refuge
// door and the fallen arch each keep one fixed contact point for their actors.
import {frontierFrame as frontierPose} from './worldtree-frontier-art.js?v=weave339';
import {drawButter} from './worldtree-sprites.js?v=bounce356';
import {mistletoe} from './worldtree-journey-scenery.js?v=gather341';
import {craft} from './worldtree-fieldcraft-art.js?v=bloom337';
import {npcFrame,residentStride} from './worldtree-npc-art.js?v=duels295';

const W=352,H=146,DENSITY=2,TAU=Math.PI*2;
const unit=v=>Math.min(1,Math.max(0,v));
function groundShadow(c,x,y,width){
 c.fillStyle='#53455243';c.beginPath();c.ellipse(x,y,width,3,0,0,TAU);c.fill();
}
function book(c,t){
 const x=202,y=105;
 const u=unit(t/1.35),lift=Math.sin(Math.PI*u);
 pool(c,x,y-8,25+lift*12,'#ffbb6d5a');
 c.save();c.translate(x,y-4);c.scale(.86,.57);
 codex(c,0,0,.83,.14,0);
 c.restore();
 if(lift>.03){
  c.save();c.translate(x,y-4);c.scale(Math.cos(u*Math.PI),1+lift*1.24);
  const b=brush(c);
  b.path('M0 0Q6-10 15-8L16-2Q7-4 0 1Z','#fff1b7','#a66456',.88);
  b.path('M4-2Q9-6 14-5',null,'#dba873',.73);
  c.restore();
 }
}
function library(c,art,t){
 const arrival=unit((t-.40)/1.48),float=Math.round(Math.sin(t*1.65)*1.5);
 if(arrival>0){
  c.save();c.globalAlpha=.24+.76*arrival;
  frontierPose(c,art,203,100-arrival*18+float,65,'left',arrival<.76?2:Math.floor(t*2)%2,{clock:t,quiet:art.actorQuiet});
  c.restore();
 }
 mistletoe(c,art,138,126,56,'right',t);
 book(c,t);
 for(let i=0;i<6;i++){
  const u=(t*.24+i*.171)%1;
  const xx=202+Math.sin(i*1.6+u*3.5)*(4+u*13),yy=100-u*29;
  if(u>.12&&u<.85)glint(c,xx,yy,(i%3===0?3:1.8)*Math.sin((u-.12)/.73*Math.PI));
 }
}
// Soft pools stay local to the burning timber. The body of each flame
// stays fixed while its tip bends. Never flash the whole story plate.
function fire(c,x,y,h,t){
 c.save();c.translate(x,y);
 const b=brush(c),phase=t*4+x;
 const a=Math.sin(phase)*2;
 pool(c,0,-5,h*1.7,'#fe85374e');
 c.scale(h/17,h/17+.08*Math.cos(phase*1.35));
 b.path('M-6 0Q-9-4-6-10Q-6-6-4-7Q-6-12 '+a+'-19Q-1-14 4-8Q5-9 5-13Q11-6 6-1Q0 2-6 0Z','#e56447','#c2524e',.8);
 b.path('M0-14Q8-5 4-1Q-6 1-5-7Q-2-3-2-8Z','#ffa64b');
 b.path('M0-8Q5-2 1 0Q-4 0 0-8Z','#ffe28b');
 c.restore();
}
function lastStand(c,t){
 const flight=unit((t-1.35)/.63),impact=unit((t-1.98)/.48);
 if(!flight||impact===1)return;
 c.save();
 if(flight<1){
  c.translate(161+flight*50,50+flight*35);
  c.rotate(.61);const b=brush(c);
  b.path('M-23 0L-7-1L-4-3L2 0L-4 3L-7 1Z','#ffb169','#8d4049',.91);
  b.path('M-19 0H-2',null,'#fff8cc',1.4);
 }else{
  const b=brush(c);
  c.globalAlpha*=1-impact;
  pool(c,211,85,22,'#ffde8177');
  b.path('M211 60Q199 80 210 105Q205 87 214 65Z','#ffd88a');
  glint(c,211,85,9-4*impact);
 }
 c.restore();
}
function refugee(c,art,x,y,id,progress){
 if(progress>=1)return;
 const size=id===0?31:28,walk=id===0?art.walkBelita:art.walkPosher;
 if(progress>0&&walk)residentStride(c,art,walk,x,y,'right',Math.floor(progress*(id===0?18:14))%4,size,false,id===0?'belita':'posher');
 else npcFrame(c,art,id===0?'belita':'posher',x,y,'right',0,size);
}
function street(c,art,t){
 for(const [x,y,h] of [[12,57,14],[34,34,21],[55,43,13],[74,45,13],[212,48,16],[258,40,22],[279,34,13],[340,38,14]])fire(c,x,y,h,t);
 const draw=unit((t-.22)/1.15),pose=draw<.6?5:draw<1?6:9;
 groundShadow(c,145,82,12);
 frontierPose(c,art,145,83+Math.round(Math.sin(t*2)*1.4),79,'right',pose,{clock:t,quiet:art.actorQuiet});
 lastStand(c,t);
 for(const [i,from,speed] of [[0,245,3],[1,267,2.4]]){
  const u=unit((t-(i?.25:.6))/speed);
  refugee(c,art,from+(323-from)*u,96-8*u,i,u);
 }
 mistletoe(c,art,223,126,52,'left',t);
 const b=brush(c);
 for(let i=0;i<7;i++){
  const u=(t*.29+i*.143)%1,x=36+i*46+Math.sin(u*4+i)*3,y=56-(i%3)*7-u*31;
  if(u<.86)b.oval(x,y,.85,1.8,'#ffca72ad',null,0,.64);
 }
}
function hillside(c,art,t){
 craft(c,art,'witchGate',72,110,1.26);
 fragments(c,72,110,1.22);
 const arrival=unit((t-.1)/1.60),walking=arrival>0&&arrival<1,x=238-29*arrival,y=132-5*arrival;
 mistletoe(c,art,143,125,55,'right',t,true);
 groundShadow(c,x,y,13);drawButter(c,art.butter,x,y,'left',t,{size:55,sourceLayout:art.butterLayout,quiet:art.actorQuiet,moving:walking,stepSheet:art.steps,walkPhase:arrival*6});
 for(let i=0;i<4;i++){
  const u=(t*.10+i*.24)%1;
  if(u<.1||u>.82)continue;
  const px=198+i*28-u*16,py=74+(i%2)*16+u*22+Math.sin(u*6+i)*2;
  brush(c).oval(px,py,2.2,.78,i%2?'#f1b37f':'#ffe4a1',null,0,Math.cos(t*2+i));
 }
}
const plates=new WeakMap();
function storyPlate(art,part){
 const atlas=art.eliasAtlas;
 if(!plates.has(atlas))plates.set(atlas,[]);
 const cached=plates.get(atlas);
 if(cached[part])return cached[part];
 const cv=document.createElement('canvas');cv.width=W*DENSITY;cv.height=H*DENSITY;
 const q=cv.getContext('2d');q.scale(DENSITY,DENSITY);q.imageSmoothingEnabled=true;
 memoryPlate(q,art,part);
 return cached[part]=cv;
}
const scenes=[library,street,hillside],poster=[2.16,1.78,2.05];
export function prologueArt(canvas,art,part,elapsed=0,quiet=false){
 const c=canvas.getContext('2d'),age=quiet?poster[part]:elapsed;
 art.actorClock=age;art.actorQuiet=quiet;
 c.save();c.scale(canvas.width/W,canvas.height/H);
 c.imageSmoothingEnabled=true;c.imageSmoothingQuality='high';
 if(art.eliasAtlas)c.drawImage(storyPlate(art,part),0,0,W,H);
 else c.drawImage(art.opening,0,part*H,W,H,0,0,W,H);
 scenes[part](c,art,age);c.restore();
}
