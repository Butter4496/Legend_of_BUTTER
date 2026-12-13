import {relicBossPoint,relicBossView,relicBowStart,relicKnot} from './worldtree-relic-dungeons.js?v=readable296';

const T=32,ink='#2d2631',light='#fff0c6',warning='#fca28f',answer='#ffdf94';
const colors={
 staff:['#aa536f','#f698b2','#fff1db'],bow:['#3d8199','#87e9ea','#eeffff'],
 sword:['#a34638','#ff9a53','#fff1b8'],rope:['#6b4543','#c78a5e','#ffdf9b'],
 shroud:['#563e69','#c88bd8','#ffe0e4'],crown:['#a47836','#ffca73','#fff9d6']
};
const center=at=>[(at.x+.5)*T,(at.y+.5)*T];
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
function warningLane(c,marks,id){
 const horizontal=id==='sword'&&marks[0]?.y===marks[1]?.y||id==='rope';
 const lanes=new Map();
 // Merge consecutive cells so the artwork's edge is the actual attack edge.
 for(const p of marks){
  const axis=horizontal?p.y:p.x,key=horizontal?p.x:p.y;
  if(!lanes.has(axis))lanes.set(axis,[]);
  lanes.get(axis).push(key);
 }
 for(const [axis,cells] of lanes){
  cells.sort((a,b)=>a-b);
  for(let i=0;i<cells.length;){
   const first=cells[i];let last=first;
   while(++i<cells.length&&cells[i]===last+1)last=cells[i];
   const x=(horizontal?first:axis)*T,y=(horizontal?axis:first)*T,len=(last-first+1)*T;
   const isLight=id==='crown',w=horizontal?len:T,h=horizontal?T:len;
   c.fillStyle=isLight?'#eec77927':'#5b303b67';c.fillRect(x,y,w,h);
   c.lineWidth=1.5;c.strokeStyle=isLight?'#ecd592':'#f3a091';
   c.strokeRect(x+1,y+1,w-2,h-2);
   if(isLight){
    for(let a=0;a<len;a+=T)diamond(c,x+16,y+a+16,3,'#ffdda7');
   }else{
    c.strokeStyle='#ffe1beaa';c.lineWidth=1;c.setLineDash([4,5]);
    const start=horizontal?[x+2,y+4]:[x+4,y+2],end=horizontal?[x+w-2,y+4]:[x+4,y+h-2];
    line(c,start,end,1,'#ffe1beaa');c.setLineDash([]);
   }
  }
 }
}
function warn(c,marks,id,b,clock){
 if(!marks.length)return;
 if(id!=='staff'&&id!=='shroud'){warningLane(c,marks,id);return;}
 const halo=id==='staff'?'#85465a72':'#4b385b9a';
 for(const [i,at] of marks.entries()){
  const [x,y]=center(at);
  c.fillStyle=halo;c.fillRect(x-T/2,y-T/2,T,T);
  cornerMark(c,x,y,15,15,warning);
  if(i===0&&b.phase==='wind'){
   ellipse(c,x,y+1,11,8,'#442e43a8',warning);
   if(id==='shroud'){
    c.save();c.translate(x,y);c.rotate(.55);
    ellipse(c,-4,2,3,6,'#ffc3bd');ellipse(c,4,-3,3,6,'#ffc3bd');c.restore();
   }else{
    const u=clamp((clock-b.since)/(b.until-b.since));
    ellipse(c,x,y,3+u*7,2+u*5,'#db8f9d');
   }
  }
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
function answerRoute(c,from,to,clock){
 const [x,y]=center(from),[tx,ty]=center(to);
 line(c,[x,y-11],[tx,ty+11],5,'#43353e');
 line(c,[x,y-11],[tx,ty+11],1.5,answer);
 const ahead=Math.floor(clock*6)%4;
 for(let i=1;i<4;i++)chevron(c,mix(x,tx,i/4),mix(y,ty,i/4),0,i===ahead?light:'#d5a470');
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
export function relicDuelGround(c,s,room,quiet){
 const b=s.relicBoss;if(!b?.hp)return;
 const id=room.id,open=b.phase==='open',view=relicBossView(s);
 if(id==='bow'){
  if(open)answerRoute(c,relicBowStart,relicBossPoint,quiet?0:s.clock);
  plate(c,relicBowStart,open,'bow');
 }else if(id==='shroud'){
  plate(c,relicKnot,open,'shroud');
 }else if(id==='crown'){
  if(b.phase==='rest'&&!b.round)for(const x of [11,12,13])plate(c,{x,y:11},false,'crown');
 }
 c.save();
 const pending=b.phase==='wind'?b.marks:b.phase==='strike'?b.strikes.slice(b.nextStrike).flatMap(([,marks])=>marks):[];
 warn(c,pending,id,b,s.clock);
 for(const e of s.events){
  if(e.type!=='relicStrike'||e.id!==id||id==='crown')continue;
  const u=clamp((s.clock-e.t)/e.life);
  c.globalAlpha=(1-u)*.85;
  for(const at of e.marks){
   const [x,y]=center(at),[shade,medium,bright]=colors[id];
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
 if(view.marker&&view.phase==='counter'){
  const [x,y]=center(view.marker);
  cornerMark(c,x,y,17,14,view.ready?light:answer);
 }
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
function slash(c,x,y,id,u){
 const [shade,mid,bright]=colors[id],r=id==='shroud'?14+u*17:16+u*21;
 c.save();c.translate(x,y);c.rotate(id==='shroud'?-.42:-.8);c.scale(1,.53);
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
export function relicDuelAir(c,s,room,quiet){
 const b=s.relicBoss;if(!b)return;
 const id=room.id,[shade,medium,bright]=colors[id];
 const elapsed=s.clock-b.since;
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
    const anchor=[center(relicBossPoint)[0],y-62];
    line(c,anchor,[x,y-12],5,shade);line(c,anchor,[x,y-12],2,'#ead09a');
    ellipse(c,x,y+2,14,5,'#201a2870');
    polygon(c,[[x-8,y-13],[x+6,y-13],[x+11,y-3],[x+7,y+5],[x-7,y+5],[x-11,y-3]],medium,ink);
    line(c,[x-6,y-10],[x+5,y-10],2,bright);
   }
  }
  c.restore();
 }
 if(id==='sword'||id==='shroud')for(const e of s.events){
  if(e.type!=='relicStrike'||e.id!==id)continue;
  const u=clamp((s.clock-e.t)/.28);if(u>=1)continue;
  c.save();c.globalAlpha=1-u;
  for(const at of e.marks){const [x,y]=center(at);slash(c,x,y-4,id,u);}
  c.restore();
 }
 for(const e of s.events){
  if(e.type==='relicReturn')crownReturn(c,e,s.clock-e.t);
  else if(e.type==='relicCounter'&&e.id===id)contact(c,e,s.clock-e.t,quiet);
 }
}
