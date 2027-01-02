// A fold-out atlas in the same ink as the notebook. The coastline grows
// from the fixed surface towns, never from an underground room. Only the
// decorative relief uses a hex grid. Geography and travel remain authored.
import {paperRoads,places,rivers,sheetWidth as W,sheetHeight as H} from './worldtree-paper-roads.js?v=promise407';
import {oval,wash} from './worldtree-effect-ink.js?v=ink368';
import {souvenir,tints} from './worldtree-souvenirs.js?v=promise407';
import {trips} from './worldtree-promises.js?v=promise407';
import {uiSurface} from './worldtree-render-density.js?v=quality314';

const radius={foot:43,lake:34,falls:33,hub:64,witch:45,works:40,palace:43,marsh:57,chapel:46};
const mainland=Object.entries(radius).map(([id,r])=>({...places.get(id),r}));
const water='#aed5cd',earth='#f3d9a7',sand='#ffebbc';
const dx=3.15,dy=dx/Math.sqrt(3);
function dry(x,y){
 if(x<7||x>W-7||y<6||y>189)return false;
 let edge=67-Math.hypot((x-161)*.48,(y-97)*.9);
 for(const t of mainland)edge=Math.max(edge,t.r-Math.hypot((x-t.x)*.88,(y-t.y)*1.09));
 return edge+3*Math.sin(x*.12+y*.17)+2*Math.cos(x*.3-y*.23)+2*Math.sin(y*.53)>0;
}
// Neighbouring cells cancel their shared edge. Round the remaining rings
// as a single coastline. No canvas pixels are sampled or generated at random.
let coast;
function shore(){
 if(coast)return coast;
 const edges=new Map(),val=(i,j)=>i*256+j;
 for(let j=1;j<36;j++)for(let i=j%2;i<100;i+=2){
  const v=j*3;if(!dry(i*dx,v*dy))continue;
  const corners=[val(i,v-2),val(i+1,v-1),val(i+1,v+1),val(i,v+2),val(i-1,v+1),val(i-1,v-1)];
  for(let k=0;k<6;k++){
   const a=corners[k],b=corners[(k+1)%6];
   if(edges.get(b)===a)edges.delete(b);else edges.set(a,b);
  }
 }
 coast=new Path2D();
 const unpack=n=>[Math.floor(n/256)*dx,n%256*dy];
 while(edges.size){
  let at=edges.keys().next().value;
  const ring=[];
  while(edges.has(at)){
   ring.push(unpack(at));const next=edges.get(at);edges.delete(at);at=next;
  }
  if(ring.length<5)continue;
  // Filter the small even scallops of the lattice without straightening bays.
  const raw=ring.slice();
  for(let i=0;i<ring.length;i++){
   const [x,y]=raw[i],[a,b]=raw[(i+ring.length-1)%ring.length],[m,n]=raw[(i+1)%ring.length];
   ring[i]=[(a+m+x*1.8)/3.8,(b+n+y*1.8)/3.8];
  }
  const [x,y]=ring.at(-1);
  coast.moveTo((x+ring[0][0])/2,(y+ring[0][1])/2);
  for(let i=0;i<ring.length;i++){
   const [a,b]=ring[i],[m,n]=ring[(i+1)%ring.length];
   coast.quadraticCurveTo(a,b,(a+m)/2,(b+n)/2);
  }
  coast.closePath();
 }
 return coast;
}
function line(c,points){
 c.beginPath();c.moveTo(points[0].x,points[0].y);
 for(let i=1;i<points.length;i++)c.lineTo(points[i].x,points[i].y);
}
function hill(c,x,y,r){
 c.save();c.translate(x,y);c.scale(r,r);
 c.beginPath();c.moveTo(-7,0);c.quadraticCurveTo(-4,-1,0,-9);c.lineTo(6,0);wash(c,'#d9bc85','#a28a65',.87);
 c.beginPath();c.moveTo(-1,-7);c.lineTo(-4,-1);c.lineTo(0,-3);c.lineTo(0,-8);wash(c,'#ecd39c');
 c.beginPath();c.moveTo(-3,-4);c.lineTo(0,-9);c.lineTo(3,-4);c.lineTo(0,-5);c.closePath();wash(c,'#fff1cc');
 c.restore();
}
function grove(c,x,y,r,n){
 for(let j=0;j<n;j++){
  const a=x+(j%3)*r*6-Math.floor(j/3)*r*1.9,b=y+Math.floor(j/3)*r*4+Math.sin(j)*r*2;
  oval(c,a,b+1,3.7*r,1.6*r,'#a1b281');
  c.beginPath();c.moveTo(a,b-4*r);c.lineTo(a,b+2*r);wash(c,null,'#816546',r);
  oval(c,a,b-3*r,3.3*r,3.9*r,j%2?'#9ec788':'#80b085','#628b69',.85*r);
  oval(c,a-r,b-4*r,1.4*r,1.9*r,'#c1da8f');
 }
}
function terrain(c,lower){
 const washTo=c.createLinearGradient(0,149,0,208);
 washTo.addColorStop(0,water);washTo.addColorStop(1,lower?'#ebc994':'#a0cdc7');
 c.fillStyle=washTo;c.fillRect(0,0,W,H);
 for(let i=0;i<83;i++){
  const x=8+i*51%296,y=8+i*37%(lower?157:238);
  c.beginPath();c.moveTo(x-3,y);c.quadraticCurveTo(x-2,y+1.5,x,y);c.quadraticCurveTo(x+1,y+1.6,x+3,y);
  wash(c,null,'#fff6d994',.98);
 }
 const land=shore();
 for(const [size,tint]of [[8,'#d9e8cd'],[4,'#699d93'],[2.4,'#ffedbc']]){
  c.strokeStyle=tint;c.lineWidth=size;c.stroke(land);
 }
 c.fillStyle=sand;c.fill(land,'evenodd');
 c.save();c.clip(land,'evenodd');
 const green=c.createLinearGradient(0,12,0,185);
 for(const [v,t]of [[0,'#d7d295'],[.48,'#e3e3a2'],[1,earth]])green.addColorStop(v,t);
 c.fillStyle=green;c.fill(land);
 c.lineWidth=6;c.strokeStyle=earth;c.stroke(land);
 c.lineWidth=1.7;c.strokeStyle='#ffe9bb';c.stroke(land);
 for(const [x,y,w,h]of [[75,53,56,29],[136,81,37,36],[248,83,43,34],[179,133,22,16],[46,137,28,18],[130,151,18,13]]){
  oval(c,x,y,w,h,'#9fbd7361',null,0,-.27);
 }
 for(const [x,y,r]of [[42,54,1.35],[49,57,.98],[58,30,.92],[66,27,1.21],[85,24,.87],[103,35,.81],[37,133,1.27],[45,137,.83],[124,41,.82],[232,134,.88],[225,138,1.09],[198,152,.83],[207,151,1.19]])hill(c,x,y,r);
 for(const args of [[65,77,.95,5],[92,47,.8,4],[103,73,1.15,5],[119,87,.81,2],[162,55,.83,6],[190,89,.95,5],[221,93,.75,4],[254,86,.76,4],[115,119,1.08,6],[127,141,.74,3],[169,144,.97,4],[63,149,.8,4]])grove(c,...args);
 for(const bank of rivers){
  line(c,bank);
  for(const [width,color]of [[6.5,'#fff1bd'],[4.1,'#73a79d'],[2.5,'#91cac3']])wash(c,null,color,width);
 }
 oval(c,35,83,14.6,7,water,'#739b95',1,-.28);
 for(const x of [208,221,230])oval(c,x,62+Math.sin(x)*3,9,2.3,'#86bda7');
 c.restore();
 // Hide the relief of the lower sheet until its first discovered stop.
 if(lower){
  for(const offset of [0,4,10]){
   c.beginPath();c.moveTo(3,201+offset);c.bezierCurveTo(56,178+offset,87,187+offset,126,213+offset);
   c.bezierCurveTo(185,242+offset,239,181+offset,309,189+offset);wash(c,null,'#d9af7a',.8);
  }
  for(const x of [140,147,162,294]){
   const y=230+Math.sin(x)*5;
   c.beginPath();c.moveTo(x-3,y);c.lineTo(x,y-6);c.lineTo(x+4,y+1);wash(c,'#d2a176','#bb875e',.82);
  }
 }
 if(!lower){
  // A tiny folded boat on the empty paper, well away from any landmark.
  c.save();c.translate(215,221);c.rotate(-.08);
  oval(c,0,4,19,2.5,'#86bfb8');
  c.beginPath();c.moveTo(-15,-4);c.lineTo(14,-4);c.lineTo(7,4);c.lineTo(-8,4);c.closePath();
  wash(c,'#f7dfaf','#6b9382',1);
  c.beginPath();c.moveTo(-8,4);c.lineTo(2,-14);c.lineTo(9,4);c.closePath();wash(c,'#fff2cb','#6b9382',1);
  c.beginPath();c.moveTo(0,4);c.lineTo(2,-11);c.lineTo(8,4);wash(c,'#e1c58c');
  c.restore();
  c.setLineDash([2.7,4]);c.beginPath();c.moveTo(197,224);c.bezierCurveTo(144,231,160,202,135,214);
  c.bezierCurveTo(113,228,151,234,142,217);c.bezierCurveTo(127,198,99,243,72,233);wash(c,null,'#e7eabf',1.4);c.setLineDash([]);
 }
 // A compass in the margin, away from the active stop and the labels.
 c.save();c.translate(20,20);
 oval(c,0,0,8.7,8.7,'#ffeec2b8','#729d91',1);
 for(let j=0;j<4;j++){
  c.rotate(Math.PI/2);c.beginPath();c.moveTo(-2.8,0);c.lineTo(0,-11);c.lineTo(2.8,0);
  wash(c,j===3?'#b35649':'#698874');
 }
 oval(c,0,0,2.4,2.4,sand,'#7c6040',.9);c.restore();
}
function bridge(c,b,color){
 c.save();c.translate(b.x,b.y);c.rotate(b.angle);
 c.fillStyle='#8d694b';c.fillRect(-4.8,-3.8,9.6,7.6);
 c.fillStyle='#e6b574';c.fillRect(-4.8,-2.8,9.6,5.6);
 for(let i=-4;i<=4;i+=2){c.fillStyle='#885c47';c.fillRect(i,-3.9,.7,7.8);}
 c.fillStyle=color;c.fillRect(-5,-.95,10,1.9);c.restore();
}
function road(c,r){
 const color=r.past?'#417a62':'#b5783d';
 line(c,r.points);
 if(r.below)c.setLineDash([1.15,4.4]);
 wash(c,null,'#fff1c4',r.below?3.7:4.6);wash(c,null,color,r.below?2.15:2.55);
 c.setLineDash([]);
 for(const b of r.bridges)bridge(c,b,color);
}
function location(c,x,y){
 oval(c,x,y,13.1,5.2,'#ffc265','#fff6d3',2.4);
 oval(c,x,y,13.1,5.2,null,'#ae5944',1.25);
}
export function foldout(canvas,s,art,landmark,bell){
 const {c}=uiSurface(canvas),{nodes,roads,stops,here,known,bells,notes}=paperRoads(s);
 const marks=[];
 c.save();c.lineCap='round';c.lineJoin='round';
 terrain(c,nodes.length>mainland.length);
 for(const below of [true,false])for(const r of roads)if(!!r.below===below)road(c,r);
 for(const t of stops){
  const active=t.id===s.scene;
  if(active)location(c,t.x,t.y);
  oval(c,t.x,t.y,active?4.2:3.2,active?4.2:3.2,t.known?'#4b896a':'#ffedbf','#fff4d4',2.3);
  oval(c,t.x,t.y,active?4.2:3.2,active?4.2:3.2,null,active?'#ac523e':'#856746',1.05);
  marks.push({...t,room:t.known?t.id:null,rx:10,ry:10});
 }
 c.textAlign='center';c.textBaseline='middle';c.font='11.4px pop, system-ui, sans-serif';
 for(const n of nodes){
  const {id,x,y,name}=n,active=here.id===id,visited=known.has(id);
  if(active)location(c,x,y);
  c.save();if(!visited)c.globalAlpha=.78;
  landmark(c,art,id,x,y+1);c.restore();
  const w=Math.ceil(c.measureText(name).width);
  if(bells.includes(id))bell(c,x+14,y-14,true,true,.58);
  c.lineWidth=3.7;c.strokeStyle='#fff3ce';c.strokeText(name,x,y+9.2);
  c.fillStyle=active?'#983f30':visited?'#285440':'#756343';c.fillText(name,x,y+9.2);
  if(active){
   c.beginPath();c.moveTo(x-w*.44,y+16);c.quadraticCurveTo(x,y+18,x+w*.45,y+15.3);wash(c,null,'#b05744',1.45);
  }
  marks.push({x,y,room:known.get(id),rx:w*.5+4,ry:19});
 }
 for(const {key,x,y,room}of notes){
  const [ink]=tints(trips[key].id);
  oval(c,x,y,8.5,8.5,'#fff8d8',ink,1.18);
  souvenir(c,key,x,y,.69,.15);
  marks.push({x,y,rx:11,ry:11,room});
 }
 c.lineWidth=3;c.strokeStyle='#f7deb1';c.strokeRect(1.5,1.5,W-3,H-3);
 c.lineWidth=.9;c.strokeStyle='#927452';c.strokeRect(3,3,W-6,H-6);
 c.restore();return {marks,here,known};
}
