import {relicBossPoint,relicBossView,relicBowStart,relicBowRail,relicKnot,relicRopeCatch,relicRopePeg,relicLampLifts,relicSwordBack,relicCrownPlates} from './worldtree-relic-dungeons.js?v=cast299';
import {DIRECTIONS} from './worldtree-world.js?v=relic23';
import {arenaFixture,drawEliteRelicPose} from './worldtree-relic-cast-art.js?v=cast299';
import {ELITE_ART} from './assets/trickcal-elites71/atlas.js';

const T=32,ink='#2d2631',light='#fff0c6',answer='#ffdf94';
const colors={
 staff:['#aa536f','#f698b2','#fff1db'],bow:['#3d8199','#87e9ea','#eeffff'],
 sword:['#a34638','#ff9a53','#fff1b8'],rope:['#6b4543','#c78a5e','#ffdf9b'],
 shroud:['#563e69','#c88bd8','#ffe0e4'],crown:['#a47836','#ffca73','#fff9d6']
};
const center=at=>[(at.x+.5)*T,(at.y+.5)*T];
// This rectangle contains every visible pixel of the projected poses 12–30.
const echoBounds=[42,108,172,120];
const clamp=n=>Math.max(0,Math.min(1,n));
const mix=(a,b,u)=>a+(b-a)*u;
const tau=Math.PI*2;

function line(c,a,b,width,color){
 c.beginPath();c.moveTo(...a);c.lineTo(...b);c.lineWidth=width;c.strokeStyle=color;c.stroke();
}
function ellipse(c,x,y,rx,ry,fill,edge){
 c.beginPath();c.ellipse(x,y,rx,ry,0,0,tau);
 if(fill){c.fillStyle=fill;c.fill();}
 if(edge){c.strokeStyle=edge;c.lineWidth=1.5;c.stroke();}
}
function polygon(c,points,fill,edge=null){
 c.beginPath();c.moveTo(...points[0]);for(const point of points.slice(1))c.lineTo(...point);
 c.closePath();c.fillStyle=fill;c.fill();
 if(edge){c.lineWidth=1.5;c.strokeStyle=edge;c.stroke();}
}
function diamond(c,x,y,r,fill,edge=null){
 polygon(c,[[x,y-r],[x+r*.7,y-1],[x,y+r],[x-r*.7,y-1]],fill,edge);
}
function chevron(c,x,y,dir,color,size=8){
 c.save();c.translate(x,y);c.rotate(dir);
 polygon(c,[[-size,5],[0,-4],[size,5],[size,1],[0,-8],[-size,1]],color);
 c.restore();
}
function cornerMark(c,x,y,w,h,color){
 for(const sx of [-1,1])for(const sy of [-1,1]){
  c.beginPath();c.moveTo(x+sx*w,y+sy*(h-6));c.lineTo(x+sx*w,y+sy*h);c.lineTo(x+sx*(w-6),y+sy*h);
  c.strokeStyle=color;c.lineWidth=2;c.stroke();
 }
}
function footprints(c,x,y,shade){
 c.save();c.translate(x,y);c.rotate(.55);
 ellipse(c,-4,2,3,6,shade);ellipse(c,4,-3,3,6,shade);c.restore();
}
function chargeSign(c,s,b,quiet,art){
 if(b.phase!=='wind'||!b.marks.length)return;
 const [x,y]=center(b.marks[0]),u=clamp((s.clock-b.since)/(b.until-b.since));
 if(b.id==='staff'){
  ellipse(c,x,y+2,19-u*7,9-u*3,'#422d48a6','#d48eae');
 }else if(b.id==='shroud'){
  if(!arenaFixture(c,art.relicShadyGear,6,x,y,42+u*11))ellipse(c,x,y,11+u*8,7+u*6,'#503b60a3','#c28bcf');
  if(!arenaFixture(c,art.relicShadyGear,3,x,y,35))footprints(c,x,y,'#f3b5d9');
 }else if(b.id==='bow'){
  const end=center(b.marks.at(-1));
  for(const [px,py] of [[x,y],[x,end[1]]]){
   ellipse(c,px,py,10,5,'#405664','#80dcdc');
   if(!quiet)diamond(c,px,py-6-u*6,4,'#b9faf1');
  }
 }else if(b.id==='crown'){
  const [tx,ty]=center(b.marks.at(-1));
  line(c,[x,y],[tx,ty],6,'#ab7e4e60');
  line(c,[x,y],[tx,ty],2,'#f0d799');
 }
}
function plate(c,at,live,kind){
 const [x,y]=center(at),rim=live?answer:'#a68d7d';
 polygon(c,[[x-13,y-8],[x+13,y-8],[x+16,y],[x+12,y+11],[x-12,y+11],[x-16,y]],'#433843',ink);
 polygon(c,[[x-11,y-6],[x+11,y-6],[x+13,y],[x+10,y+7],[x-10,y+7],[x-13,y]],live?'#926343':'#66585e',rim);
 if(kind==='bow')chevron(c,x,y,0,rim,7);
 else if(kind==='shroud'){
  for(const dx of [-4,4])ellipse(c,x+dx,y,4,3,null,rim);
 }else diamond(c,x,y,5,rim);
}
function switchRail(c,s,quiet,b,art){
 const live=!!b?.hp;
 const [x,y]=center(relicBowStart),[,ty]=center(relicBossPoint);
 line(c,[x,y],[x,ty],21,'#4f3e46');
 for(const dx of [-9,9]){
  line(c,[x+dx,y],[x+dx,ty],4,'#c69969');
  line(c,[x+dx,y],[x+dx,ty],1.5,'#f9d8a1');
 }
 const ahead=Math.floor(s.clock*6)%4;
 for(const [i,at] of relicBowRail.entries()){
  const [,py]=center(at);
  if(!arenaFixture(c,art.relicNetiGear,3,x,py+9,32))line(c,[x-14,py+10],[x+14,py+10],3,'#342e39');
  chevron(c,x,py,0,live?(quiet||i===ahead?light:'#d9a677'):'#908582',7);
 }
 if(!arenaFixture(c,art.relicNetiGear,0,x,y,43))plate(c,relicBowStart,live,'bow');
 const charging=b?.phase==='wind',livePulse=b?.phase==='strike';
 const slot=!live?7:charging?5:livePulse?6:4;
 cord(c,[x+10,ty+12],[x+24,ty+1],live?'#aee0c7':'#7e8784',6);
 arenaFixture(c,art.relicNetiGear,slot,x+25,ty-3,37);
 if(!b)arenaFixture(c,art.relicNetiGear,2,x+11,ty+8,37);
}
function shadyShrine(c,s,b,art){
 const [x,y]=center(relicKnot),[bx,by]=center(relicBossPoint);
 cord(c,[x,y],[bx-10,by+6],b?.hp?'#b898be':'#b79bb4',6);
 const slot=b?.hp?(s.worn?1:0):2;
 if(!arenaFixture(c,art.relicShadyGear,slot,x,y,44))plate(c,relicKnot,s.worn,'shroud');
 if(s.worn&&b?.lastSeen&&b.phase!=='wind'){
  const [px,py]=center(b.lastSeen);
  if(!arenaFixture(c,art.relicShadyGear,3,px,py,35))footprints(c,px,py,'#be95ba99');
 }
}
function cord(c,a,b,trim='#ecc184',sag=0){
 const mid=[(a[0]+b[0])/2,(a[1]+b[1])/2+sag];
 for(const [width,col] of [[5,ink],[2.4,trim]]){
  c.beginPath();c.moveTo(...a);c.quadraticCurveTo(...mid,...b);c.lineWidth=width;c.strokeStyle=col;c.stroke();
 }
}
function bellTrack(c,b){
 const [x,y]=center(relicRopePeg),[cx,cy]=center(relicRopeCatch);
 const [bx]=center(relicBossPoint);
 line(c,[cx-8*T,cy+4],[cx+2*T,cy+4],11,'#433740');
 line(c,[cx-8*T,cy+4],[cx+2*T,cy+4],3,'#b3967d');
 for(let px=cx-8*T;px<=cx+2*T;px+=T)line(c,[px,cy],[px,cy+8],2,'#e8bd86');
 // The peg and the slot in the rail are visibly paired.
 line(c,[x,y-6],[cx,cy+4],6,'#443743');
 line(c,[x,y-6],[cx,cy+4],2,'#e5b574');
 ellipse(c,cx,cy+3,8,5,'#503744','#f4d2a0');
 ellipse(c,x,y+4,12,6,'#44373d');
 polygon(c,[[x-7,y+3],[x-6,y-9],[x+6,y-9],[x+7,y+3]],'#877071',ink);
 ellipse(c,x,y-10,7,5,'#4a3740',b.tied?'#fff0bc':'#efc07f');
 if(b.tied)cord(c,[x,y-6],[cx,cy+3],'#fff0bc',2);
 if(b.phase!=='strike'){
  const left=cx-8*T,right=cx+2*T;
  const parked=!b.hp?cx:b.phase==='wind'?(b.round%2?left:right):(b.round%2?right:left);
  pendulum(c,parked,cy,bx);
 }
}
function pendulum(c,x,y,bx){
 cord(c,[bx,y-62],[x,y-12],'#ead09a',4);
 ellipse(c,x,y+2,14,5,'#201a2870');
 polygon(c,[[x-8,y-13],[x+6,y-13],[x+11,y-3],[x+7,y+5],[x-7,y+5],[x-11,y-3]],'#c78a5e',ink);
 line(c,[x-6,y-10],[x+5,y-10],2,'#ffdf9b');
 ellipse(c,x,y+2,4,4,'#483545','#efc07f');
}
export function relicDeviceGround(c,s,device,lit,quiet){
 const {tool,from,target,hazard}=device,[x,y]=center(from),[tx,ty]=center(target);
 const angle=Math.atan2(tx-x,y-ty),rim=lit?'#c5ddb1':answer;
 const inUse=tool==='staff'?s.lanternOn:tool==='shroud'?s.worn:tool==='crown'?s.focus:false;
 if(tool==='bow'||tool==='crown'){
  for(const n of [-1,1]){
   const dx=Math.cos(angle)*n*7,dy=Math.sin(angle)*n*7;
   line(c,[x+dx,y+dy],[tx+dx,ty+dy],5,ink);
   line(c,[x+dx,y+dy],[tx+dx,ty+dy],1.5,lit||inUse?rim:'#bf9b83');
  }
  for(const [i,p] of hazard.entries()){
   const [px,py]=center(p);
   const pulse=quiet||Math.floor(s.clock*6)%(hazard.length+1)===i;
   chevron(c,px,py,angle,inUse&&pulse?light:rim,6);
  }
  c.save();c.translate(x,y);c.rotate(angle);
  plate(c,{x:-.5,y:-.5},!lit,'bow');c.restore();
 }else if(tool==='shroud'){
  for(const p of hazard){
   const [px,py]=center(p);
   ellipse(c,px,py,15,12,'#342b4288',inUse||lit?'#bad7ad':'#cf9ebe');
   if(!inUse&&!lit){
    ellipse(c,px,py,8,4,'#e7bdc5');ellipse(c,px,py,2.4,3,'#493045');
   }else diamond(c,px,py,4,'#c4dec3');
  }
 }else if(tool==='staff'){
  ellipse(c,tx,ty+2,17,13,inUse||lit?'#e8bd7760':'#352b3c99',inUse||lit?rim:'#917c99');
  if(inUse)cornerMark(c,tx,ty,16,13,rim);
 }else if(!lit){
  const dx=Math.cos(angle)*14,dy=Math.sin(angle)*14;
  ellipse(c,tx-dy,ty+dx,9,6,'#483d4799');
  chevron(c,tx-dy,ty+dx,angle,rim,6);
 }
 const sealed=s.events.findLast(e=>e.type==='relicSpark'&&e.at.x===target.x&&e.at.y===target.y);
 if(sealed){
  const u=clamp((s.clock-sealed.t)/sealed.life);
  c.save();c.globalAlpha=1-u;
  ellipse(c,tx,ty,10+u*18,5+u*11,null,'#dcedba');
  for(const side of [-1,1])diamond(c,tx+side*(8+u*12),ty-6-(quiet?0:u*19),4*(1-u),'#fff0c6');
  c.restore();
 }
}
export function relicDuelGround(c,s,room,quiet,art){
 const b=s.relicBoss,id=room.id;
 if(room.part!=='boss')return;
 if(id==='bow')switchRail(c,s,quiet,b,art);
 if(id==='shroud')shadyShrine(c,s,b,art);
 if(!b)return;
 if(id==='rope')bellTrack(c,b);
 else if(id==='crown'){
  for(const at of relicCrownPlates){
   const [px,py]=center(at),raised=s.focus&&at.x===s.p.x&&at.y===s.p.y;
   ellipse(c,px,py,14,9,'#383240');
   ellipse(c,px,py-1,12,7,raised?'#897048':'#62566a',raised?'#fff3be':'#cfb37c');
   chevron(c,px,py-1,0,raised?'#ffefbf':'#ead398',6);
  }
 }else if(id==='staff'){
  const [x,y]=center(relicBossPoint);
  ellipse(c,x,y+4,23,11,'#4a394f','#bf93be');
  for(const d of [-1,1])diamond(c,x+d*17,y+3,3,'#eac0d8');
 }
 c.save();
 chargeSign(c,s,b,quiet,art);
 for(const e of s.events){
  if(e.type!=='relicStrike'||e.id!==id||id==='crown')continue;
  const u=clamp((s.clock-e.t)/e.life);
  c.globalAlpha=(1-u)*.85;
  for(const at of e.marks){
   const [x,y]=center(at),[shade,medium,bright]=colors[id];
   if(id==='shroud'&&arenaFixture(c,art.relicShadyGear,7,x,y,41+u*9))continue;
   ellipse(c,x,y+2,4+u*11,2+u*6,shade);
   if(id==='rope')continue;
   if(id==='sword')polygon(c,[[x-7,y+4],[x-5,y-5],[x,y-3],[x+3,y-13*(1-u)],[x+7,y+3]],medium);
   else if(id==='bow'){
    line(c,[x-4,y+6],[x+5,y-6],3,medium);line(c,[x-1,y+2],[x+2,y-2],1,bright);
   }else if(id==='staff'){
    diamond(c,x-5-u*6,y-8*(1-u),4*(1-u),medium);diamond(c,x+7+u*4,y-4*(1-u),3,bright);
   }else ellipse(c,x,y,11+u*5,6+u*4,null,medium);
  }
 }
 c.restore();
}

function pointsAt(schedule,elapsed,previous){
 // The visible leading edge interpolates between impact coordinates.
 // Collision still uses the same scheduled cells as the warning.
 for(const [delay,points] of schedule){
  if(delay<=elapsed){previous=[delay,points];continue;}
  const [time,from]=previous,u=clamp((elapsed-time)/(delay-time));
  return points.map((p,i)=>{
   const at=from[Math.min(i,from.length-1)]??p;
   return {x:mix(at.x,p.x,u),y:mix(at.y,p.y,u)};
  });
 }
 return previous[1];
}
function bolt(c,x,y,from,to,colors,ratio=1){
 const [deep,middle,pale]=colors,dx=to[0]-from[0],dy=to[1]-from[1];
 c.save();c.translate(x,y);c.rotate(Math.atan2(dy,dx));c.scale(ratio,ratio);
 polygon(c,[[-25,0],[-13,-3],[-6,-7],[6,-5],[11,0],[6,5],[-6,7],[-13,3]],deep,ink);
 polygon(c,[[-17,0],[-6,-4],[4,-4],[8,0],[4,4],[-6,4]],middle);
 polygon(c,[[-9,0],[0,-3],[5,0],[0,3]],pale);
 c.restore();
}
function slash(c,x,y,id,u,angle){
 const [shade,mid,bright]=colors[id],r=id==='shroud'?14+u*17:16+u*21;
 c.save();c.translate(x,y);c.rotate(angle);c.scale(1,.53);
 c.beginPath();c.moveTo(-r,6);c.quadraticCurveTo(-r*.32,-r,r*.89,-6);
 c.quadraticCurveTo(r*.15,-r*.55,-r,6);c.fillStyle=mid;c.fill();
 c.beginPath();c.moveTo(-r*.7,2);c.quadraticCurveTo(-r*.25,-r*.69,r*.67,-8);
 c.lineWidth=2.6;c.strokeStyle=bright;c.stroke();
 c.beginPath();c.moveTo(-r*.91,6);c.quadraticCurveTo(-r*.65,-r*.28,-r*.10,-r*.40);
 c.lineWidth=2;c.strokeStyle=shade;c.stroke();
 c.restore();
}
function crownReturn(c,e,age){
 const a=center(e.from),b=center(e.at),u=clamp(age/e.life);
 const x=mix(a[0],b[0],u),y=mix(a[1]-16,b[1]-24,u);
 bolt(c,x,y,a,b,['#476778','#94dacb','#effff0']);
}
function contact(c,e,age,quiet){
 const u=clamp(age/e.life),[x,y]=center(e.at),[shade,medium,bright]=colors[e.id];
 c.save();c.globalAlpha=1-u;
 if(e.id==='rope'&&u<.82){
  const t=center(e.from),hand=[t[0],t[1]-9],hook=[x,y-2],loose=[mix(hand[0],x,.5),mix(hand[1],y,.5)+16*(1-u)];
  for(const [width,color] of [[6,ink],[3,'#edc488']]){
   line(c,hand,loose,width,color);line(c,loose,hook,width,color);
  }
  ellipse(c,x,y-2,8,6,null,bright);
 }
 if(e.id==='bow'||e.id==='shroud')ellipse(c,x,y,10+u*19,6+u*12,null,bright);
 if(e.id==='crown')ellipse(c,x,y-22,10+u*17,6+u*13,null,'#eaffec');
 const rise=quiet?6:u*20;
 for(let i=0;i<5;i++){
  const a=i*tau/5-.35,r=4+u*(quiet?12:25),px=x+Math.cos(a)*r,py=y-(e.id==='crown'?22:10)+Math.sin(a)*r*.64-rise;
  diamond(c,px,py,Math.max(1,6-u*5),i%2?medium:bright,shade);
 }
 c.restore();
}
export function relicDuelAir(c,s,room,quiet,p,drawTool,keyFor,art){
 const b=s.relicBoss;if(!b)return;
 const id=room.id,[shade,medium,bright]=colors[id];
 const elapsed=s.clock-b.since;
 if(id==='bow'){
  const [x,y]=center(relicBossPoint);
  arenaFixture(c,art.relicNetiGear,b.hp?1:2,x+10,y+10,39);
 }
 if(id==='shroud'&&b.phase==='strike'&&art.relicShadyStrike){
  const start=b.strikes[0],target=start?.[1][0];
  if(target){
   const u=clamp((elapsed-start[0])/.31),[x,y]=center(target);
   c.save();c.globalAlpha=.78*(1-u*u);
   const frame=12+Math.min(18,Math.floor(u*19));
   drawEliteRelicPose(c,art.relicShadyStrike,ELITE_ART.heroes.shady.clips.strike,frame,x,y+8,.46,target.x>relicBossPoint.x?-1:1,132,echoBounds);
   c.restore();
  }
 }
 if(id==='staff'&&b.phase==='wind'&&b.marks.length){
  const [x,y]=center(b.marks[0]),u=clamp(elapsed/(b.until-b.since)),hover=quiet?0:Math.sin(u*Math.PI*8)*2;
  const h=9+48*(1-u*u)+hover;
  diamond(c,x,y-h,9,medium,ink);
  polygon(c,[[x,y-h-8],[x-5,y-h],[x+2,y-h-2]],bright);
 }
 if(b.phase==='strike'&&b.strikes.length&&['bow','rope','crown'].includes(id)){
  const origin=id==='crown'?[relicBossPoint]:b.strikes[0][1];
  const front=pointsAt(b.strikes,elapsed,[-.08,origin]);
  const [last]=b.strikes.at(-1);
  c.save();c.globalAlpha=1-clamp((elapsed-last)/.18);
  for(const [i,p] of front.entries()){
   const [x,y]=center(p);
   if(id==='crown')bolt(c,x,y-20,center(relicBossPoint),[x,y+12],colors.crown);
   else if(id==='bow'){
    const j=quiet?2:Math.floor(s.clock*36+i*3)%5-2;
    const a=[x-j,y-18],mid=[x+7+j,y-7],end=[x-4,y+3];
    line(c,a,mid,5,shade);line(c,mid,end,5,shade);line(c,a,mid,2,bright);line(c,mid,end,2,medium);
   }else{
    pendulum(c,x,y,center(relicBossPoint)[0]);
   }
  }
  c.restore();
 }
 if(id==='sword'||id==='shroud')for(const e of s.events){
  if(e.type!=='relicStrike'||e.id!==id)continue;
  const u=clamp((s.clock-e.t)/.28);if(u>=1)continue;
  c.save();c.globalAlpha=1-u;
  const [dx,dy]=DIRECTIONS[b.face];
  const marks=id==='sword'?e.marks.filter(at=>dx?at.y===relicBossPoint.y:at.x===relicBossPoint.x):e.marks;
  for(const at of marks){const [x,y]=center(at);slash(c,x,y-4,id,u,id==='shroud'?-.42:Math.atan2(dy,dx)+.3);}
  c.restore();
 }
 if(b.hp&&id==='sword'){
  const [x,y]=center(relicBossPoint),[rx,ry]=center(relicSwordBack(b));
  const dx=(rx-x)/T,dy=(ry-y)/T;
  const xx=x+dx*20,yy=y+dy*16-11;
  cord(c,[x+dx*9,y+dy*7-8],[xx,yy],'#9f7959',1);
  diamond(c,xx,yy,7,'#f0b55c',ink);
  line(c,[xx-2,yy-4],[xx+2,yy+3],2,'#654133');
 }
 if(b.hp&&id==='staff'&&relicLampLifts(s,p)){
  const [x,y]=center(p),[tx,ty]=center(relicBossPoint);
  polygon(c,[[x,y-12],[tx-16,ty-6],[tx+16,ty-6]],'#ffd98e32');
  ellipse(c,tx,ty-5,13,9,null,'#ffe6a8');
 }
 if(b.hp&&id==='shroud'){
  const [x,y]=center(relicBossPoint),ey=y-59;
  if(!arenaFixture(c,art.relicShadyGear,s.worn?5:4,x,ey,40)&&!s.worn){
   ellipse(c,x,ey,8,4,'#f2b4db',ink);
   ellipse(c,x,ey,2.2,3,'#503246');
  }
 }
 for(const e of s.events){
  const age=s.clock-e.t;
  if(e.type==='relicReturn')crownReturn(c,e,age);
  else if(e.type==='relicCounter'&&e.id===id)contact(c,e,age,quiet);
  else if(e.type==='relicTied'&&b.hp){
   const start=center(e.from),end=center(e.at),u=clamp(age/.22);
   const hand=[start[0],start[1]-12],endY=end[1]-9;
   cord(c,hand,[mix(hand[0],end[0],u),mix(hand[1],endY,u)],'#f1d29c',8*(1-u));
  }else if(e.type==='relicDeflect'){
   const [x,y]=center(e.at),u=clamp(age/e.life);
   c.save();c.globalAlpha=1-u;ellipse(c,x,y-9,9+u*18,7+u*13,null,id==='shroud'?'#c58cc8':'#f4d6a6');c.restore();
  }
 }
 const view=relicBossView(s);
 if(view?.marker){
  const [x,y]=center(view.marker),dy=y-center(p)[1];
  const atPlayer=view.marker===s.p;
  const px=x+(atPlayer?21:0),py=y+(atPlayer?-35:dy<0?-55:20);
  ellipse(c,px,py+3,12,11,'#352b3988');
  ellipse(c,px,py,11,10,'#f4e0b5','#62463f');
  drawTool(view.key==='V'?'bow':view.key==='Z'?id:({staff:'staff',rope:'rope',shroud:'shroud',crown:'crown'})[id],px,py+7,17);
  const key=keyFor(view.key);
  if(key){
   c.save();c.font='bold 9px system-ui, sans-serif';c.textAlign='center';c.textBaseline='middle';
   const width=Math.ceil(c.measureText(key).width)+6;
   c.fillStyle='#3a303e';c.fillRect(px+7,py+1,width,12);
   c.fillStyle='#fff0c9';c.fillText(key,px+7+width/2,py+7);c.restore();
  }
 }
}
