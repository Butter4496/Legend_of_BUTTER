import {rootedOnLand} from './worldtree-groves.js?v=apple322';
import {environmentScenery,environmentProp} from './worldtree-environment-art.js?v=apple322';
import {drawWorldObject} from './worldtree-object-ink.js?v=quality314';
import {CLOTH_LINE,screenAlong} from './worldtree-drying.js?v=amberglass44';
import {rect,stroke,polygon,sample} from './worldtree-fieldcraft-art.js?v=apple322';

const parts=['pollard','thorn','arch','eye','mill','madder','indigo','drum','rush','clamp','shears','pedal'];
export function mirePiece(c,art,name,x,feet,k=1){
 const counterpart={pollard:'willow',thorn:'splitSnag'}[name];
 if(counterpart&&environmentScenery(c,art,counterpart,x,feet,k)||name==='rush'&&environmentProp(c,art,'bulrush',x,feet,k))return;
 if(environmentScenery(c,art,({arch:'marshArch',eye:'watchTree',mill:'windmill',drum:'brake'})[name]??name,x,feet,k))return;
 const i=parts.indexOf(name),size=Math.round(96*k);
 drawWorldObject(c,art.mire,i%4*96,(i>>2)*96,96,96,Math.round(x-48*k),Math.round(feet-84*k),size,size);
}
// One continuous peat bank per cluster. All trees share the same shoreline
// and cast a reflection into the open channel on the low side of the bank.
// Each bank has a centre, half-width and local (kind, x, depth, scale) pivots.
export const MARSH_BANKS={
 reedgate:[
  [100,143,129,[['thorn',-68,-8,.83],['pollard',-11,0,1.16],['pollard',47,8,.75]]],
  [533,96,103,[['pollard',-38,-3,.94],['thorn',27,4,.72]]],
  [98,491,160,[['pollard',-55,-6,1.2],['thorn',7,4,.91],['pollard',61,8,.84]]],
  [414,449,85,[['thorn',-48,3,.66],['pollard',21,-3,1.11]]]
 ],
 watchmere:[
  [77,106,105,[['pollard',-33,-3,.98],['thorn',28,7,.73]]],
  [423,130,130,[['thorn',-77,1,.8],['pollard',-16,-5,1.17],['pollard',47,7,.82]]],
  [369,492,117,[['pollard',-38,-5,1.02],['thorn',32,3,.91]]],
  [695,433,146,[['pollard',-49,3,1.18],['pollard',16,-8,.82],['thorn',74,7,.77]]]
 ],
 dyeYard:[
  [37,191,76,[['pollard',-11,-8,.95],['thorn',30,7,.66]]],
  [509,78,125,[['thorn',-47,-5,.88],['pollard',24,4,1.06]]],
  [132,505,142,[['pollard',-57,-8,1.09],['pollard',1,5,.74],['thorn',61,1,.88]]],
  [677,418,147,[['thorn',-68,5,.89],['pollard',-4,-6,1.15],['pollard',61,7,.81]]]
 ],
 hedgepath:[
  [488,109,103,[['pollard',-31,-6,.88],['thorn',35,6,.79]]],
  [733,199,129,[['pollard',-56,-7,1.03],['pollard',-3,7,.8],['thorn',41,-5,.72]]],
  [340,433,131,[['thorn',-69,-3,.88],['pollard',-7,6,1.13],['pollard',50,-6,.8]]],
  [770,480,63,[['pollard',-18,3,.86]]]
 ],
 fenroad:[
  [108,153,160,[['pollard',-76,-7,1.1],['thorn',-11,6,.81],['pollard',54,-4,.97]]],
  [390,98,120,[['pollard',-44,3,1.08],['thorn',23,-6,.84]]],
  [765,293,102,[['thorn',-36,-4,.92],['pollard',19,5,.78]]],
  [204,509,153,[['thorn',-55,-1,.81],['pollard',9,6,1.04],['pollard',64,-7,.74]]],
  [636,506,169,[['pollard',-59,-6,.94],['thorn',1,5,.89],['pollard',67,-3,1.12]]]
 ]
};
function bankTrees(map,x,y,trees){
 return trees.filter(([kind,a,b,k])=>rootedOnLand(map,[kind,x+a,y+b,k])).sort((a,b)=>a[2]-b[2]);
}
export function marshBanks(c,map,art){
 for(const [x,y,w,trees] of MARSH_BANKS[map.id]){
  const rooted=bankTrees(map,x,y,trees);
  if(!rooted.length)continue;
  for(const [kind,a,b,k] of rooted){
   c.save();c.translate(x+a,y+8+b);c.scale(1,-.42);c.globalAlpha=.24;
   mirePiece(c,art,kind,0,0,k);c.restore();
  }
  const rim=[[-1,3],[-.92,-6],[-.65,-12],[-.56,-18],[-.2,-23],[.14,-17],[.47,-18],[.75,-10],[.77,-6],[.93,-3],[1,4],[.81,9],[.49,10],[.4,16],[.15,19],[-.14,17],[-.27,13],[-.51,12],[-.59,8],[-.84,8]];
  const bank=h=>rim.map(([a,b],i)=>{
   const offset=sample(x,i)%7-3;
   return [x+Math.round(w*a),y+b+offset+h];
  });
  polygon(c,bank(6),'#449498');polygon(c,bank(3),'#41586a');polygon(c,bank(0),'#59916a');
  polygon(c,bank(-3),'#65a368');
  for(const [a,b] of [[-.83,14],[-.26,20],[.13,26],[.58,16]]){
   const xx=x+Math.round(a*w);
   stroke(c,[[xx,y+b],[xx+9,y+b],[xx+13,y+b-2],[xx+19,y+b-2]],'#89d9c0',2);
  }
  for(let i=0;i<11;i++){
   const n=sample(x,i),u=x+Math.round((i-5)*w*.146),v=y+n%13-6;
   rect(c,u,v,(n>>8&7)+4,2,'#4d895e');
   rect(c,u+2,v-2,4,2,'#a1c566');
  }
  for(const [,a,b,k] of rooted){
   polygon(c,[[x+a-23*k,y+b],[x+a-10,y+b-5],[x+a+20*k,y+b-4],[x+a+26*k,y+b+1],[x+a+13,y+b+4],[x+a-12,y+b+3]],'#387466');
  }
  if(x>w)mirePiece(c,art,'rush',x-Math.round(w*.82),y+7,.64);
  if(y%3)mirePiece(c,art,'rush',x+Math.round(w*.71),y+12,.5);
 }
}
// Reflections and peat belong behind the near bank. A willow on the near
// side of the channel has to overlap the turf, or its top gets cut off.
export function marshTrees(c,map,art){
 for(const [x,y,,trees] of MARSH_BANKS[map.id]){
  for(const [kind,a,b,k] of bankTrees(map,x,y,trees))mirePiece(c,art,kind,x+a,y+b,k);
 }
}
export function mireBackdrop(c,map,x=0,y=0,width=800,height=544){
 if(map.id==='fenroad'||!Object.hasOwn(MARSH_BANKS,map.id))return false;
 const light=map.id==='hedgepath';
 rect(c,x,y,width,height,light?'#238685':'#235773');
 const gradient=c.createLinearGradient(0,0,0,544);
 gradient.addColorStop(0,'#596c713e');gradient.addColorStop(.4,'#bfd0bb18');gradient.addColorStop(1,'#50666c34');
 c.fillStyle=gradient;c.fillRect(x,y,width,height);return true;
}
export function mireWater(c,map,art){
 mireBackdrop(c,map);
 for(let j=0;j<14;j++)for(let i=-1;i<10;i++){
  const n=sample(i+map.id.length,j),x=i*92+n%30,y=j*44+(n>>>6)%16,w=24+(n>>>12)%34;
  polygon(c,[[x-w,y],[x-w*.6,y-4],[x-5,y-3],[x+8,y-6],[x+w*.73,y-5],[x+w,y-2],[x+w-7,y+1],[x+4,y+3],[x-w*.48,y+2]],n%4?'#237a85':'#203f63');
  if(n%4===0)stroke(c,[[x-21,y+5],[x-7,y+5],[x-2,y+4],[x+11,y+4]],'#74cbb3');
 }
 marshBanks(c,map,art);
 // Damp, low hummocks leave long strips of open water where the distant trees reflect.
 for(let j=1;j<11;j++)for(let i=1;i<12;i++){
  const n=sample(i*19,j*23);if(n%6!==0)continue;
  const x=i*67+n%17,y=j*47+(n>>>8)%11;
  if(map.tiles[Math.floor(y/32)]?.[Math.floor(x/32)]==='.')continue;
  stroke(c,[[x-13,y],[x-6,y-2],[x+3,y-2],[x+10,y]],'#a7b4a2',2);
 }
}
export function passageArch(c,art,x,feet){
 mirePiece(c,art,'arch',x,feet-1,1.17);
}
export function millHouse(c,art,x,y){
 polygon(c,[[x-61,y-5],[x-51,y-19],[x-20,y-29],[x+26,y-33],[x+54,y-19],[x+66,y-5],[x+59,y+7],[x+22,y+16],[x-34,y+13]],'#8a947d');
 for(let j=0;j<7;j++){
  const k=sample(37,j),yy=y+6+j*5,off=k%3-1;
  polygon(c,[[x-13+off,yy],[x+14,yy-1],[x+14-off,yy+3],[x-14,yy+4]],j%3?'#a18b75':'#b39c80','#817970');
  if(j%2===0){rect(c,x-10,yy+1,2,1,'#cab292');rect(c,x+10,yy,1,2,'#7f7568');}
 }
 mirePiece(c,art,'mill',x,y+4,1.61);
}
export function clothRails(c){
 const left=(CLOTH_LINE.west+.5)*32,right=(CLOTH_LINE.east+.5)*32,y=(CLOTH_LINE.y+.8)*32;
 for(const dy of [-1,4])stroke(c,[[left-13,y+dy],[right+13,y+dy]],dy===4?'#9a9681':'#6f7b70',2);
 for(let x=left-10;x<right+15;x+=12)stroke(c,[[x,y],[x-1,y+4]],'#b6a78b',2);
 for(const col of [8,16]){
  const x=(col+.5)*32,stop=col===8?left:right;
  stroke(c,[[x,y-38],[x,y-17],[stop,y-2]],'#8a8d79',2);
  rect(c,stop-2,y-4,4,8,'#89776a');rect(c,stop-2,y-4,4,2,'#cbb796');
 }
}
export function movingFrame(c,s,art,quiet=false){
 const col=screenAlong(s),x=(col+.5)*32,y=(CLOTH_LINE.y+.86)*32;
 const bob=s.railMove?Math.sin((col-CLOTH_LINE.west)*Math.PI)*.9:0;
 const hit=s.events.findLast(e=>e.type==='foeCover'&&e.surface==='cloth'),age=hit?s.clock-hit.t:1;
 const struck=age<.32&&Math.abs(hit.at.x-col)<.8;
 const shake=struck&&!quiet?Math.sin(age/.32*Math.PI*4)*(1-age/.32)*2:0;
 mirePiece(c,art,'madder',x+shake,y+bob,.86);
 if(struck){
  const u=age/.32;
  for(const side of [-1,1])stroke(c,[[x+side*(7+u*5),y-12-u*3],[x+side*(9+u*7),y-10-u*2]],'#c4d1c3',1.5);
 }
 if(s.railMove){
  const step=s.clock-s.railMove.start,u=Math.min(1,step/CLOTH_LINE.step),left=x+(s.railMove.to>s.railMove.from?-6:7);
  rect(c,left,y-5+u*6,1,2,'#b1bfb1');
 }
}
export function handwheel(c,s,art,o,x,y){
 mirePiece(c,art,'drum',x,y,.65);
 const col=screenAlong(s),angle=col*1.75,a=x-8,b=y-18;
 stroke(c,[[a,b],[a+Math.cos(angle)*5,b+Math.sin(angle)*4]],'#574f56',3);
 rect(c,a+Math.cos(angle)*5-1,b+Math.sin(angle)*4-1,3,3,'#d2b68a');
}
export const pupilAt=(x,feet,angle,open)=>[x-2+Math.cos(angle)*3,feet-26+Math.sin(angle)*open];
export function openEye(c,s,lens,x,y){
 const open=lens?.open??1,angle=lens?.angle??0,cx=x-2,cy=y-26,w=8,h=Math.max(0,open)*4.7;
 stroke(c,[[cx-w-2,cy+1],[cx-w+2,cy-3],[cx,cy-5],[cx+w-1,cy-3],[cx+w+2,cy]],'#8d534a',2);
 if(open<=.2){stroke(c,[[cx-w,cy],[cx-2,cy+2],[cx+2,cy+2],[cx+w,cy-1]],'#544d52',2);return;}
 polygon(c,[[cx-w,cy],[cx-w+3,cy-h*.7],[cx-1,cy-h],[cx+4,cy-h*.78],[cx+w,cy],
  [cx+4,cy+h*.67],[cx,cy+h],[cx-4,cy+h*.70]],s.exposedBy===lens?.eye&&s.exposure>.4?'#f1bd87':'#fbd38d','#422945');
 const [xx,yy]=pupilAt(x,y,angle,open);
 rect(c,xx-1,yy-h*.62,3,Math.max(1,Math.round(h*1.2)),'#392946');
 if(open>.58)rect(c,xx-1,yy-2,1,1,'#fff0c2');
}


const fittings={selvageClamp:['clamp',0],shearsBench:['shears',1],loomPedal:['pedal',2]};
export function loomFitting(c,s,art,o,x,y){
 const part=fittings[o.kind];
 if(!part)return false;
 const [key,index]=part,event=s.events.findLast(e=>e.type==='stitch'&&e.index===index);
 const phase=event?Math.min(1,(s.clock-event.t)/.7):1,done=s.veil.stitches>index,k=.70;
 mirePiece(c,art,key,x,y+(key==='pedal'&&done?2:0),k);
 if(key==='clamp'){
  const end=done?x+18:x+13;
  stroke(c,[[x+4,y-19],[x+9,y-16+(done?0:4)],[end,y-15]],'#b58a93',2);
  rect(c,end-1,y-16,3,3,'#dfb6ad');
 }else if(key==='shears'&&phase<1){
  const a=x+6,b=y-12;stroke(c,[[a,b],[a+5,b-2-5*phase]],'#e4dbc3',2);
  stroke(c,[[a,b],[a+6,b-6+4*phase]],'#a5b6ae',2);
 }else if(key==='pedal'){
  const d=done?3:0;
  stroke(c,[[x-12,y-6+d],[x-13,y-17],[x-10,y-27]],'#8f887b',2);
  if(phase<1)rect(c,x-11,y-8+Math.sin(phase*Math.PI)*3,8,2,'#dbc29c');
 }return true;
}
