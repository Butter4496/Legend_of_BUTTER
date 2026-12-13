import {RELIC_FX_COLORS as colors,relicAttackWarning,relicHazardGround,relicChargeAir,relicProjectile,relicReleaseAir,relicImpactAir} from './worldtree-relic-telegraph-art.js?v=cycles308';
import {relicBossPosition,relicBossView,OPAL_GEMS,NETI_COILS,BELITA_HOOKS} from './worldtree-relic-dungeons.js?v=cycles308';
import {opalLit} from './worldtree-relic-bosses.js?v=cycles308';
import {DIRECTIONS} from './worldtree-world.js?v=relic23';
import {arenaFixture} from './worldtree-relic-cast-art.js?v=cycles308';
import {bossLevel,bossOpen,opalNodes,netiNodes,ropeNodes,devicesBroken,nextOpalNode} from './worldtree-boss-cycles.js?v=cycles308';
import {bossCycleTell} from './worldtree-boss-cycle-art.js?v=cycles308';

const T=32,ink='#3c303c',light='#fff0c6',answer='#ffdf94';

const center=at=>[(at.x+.5)*T,(at.y+.5)*T];
const clamp=n=>Math.max(0,Math.min(1,n));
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
 polygon(c,[[-size,5],[0,-4],[size,5],[size,1],[0,-8],[-size,1]],color);c.restore();
}
function cornerMark(c,x,y,w,h,color){
 for(const sx of [-1,1])for(const sy of [-1,1]){
  c.beginPath();c.moveTo(x+sx*w,y+sy*(h-6));c.lineTo(x+sx*w,y+sy*h);c.lineTo(x+sx*(w-6),y+sy*h);
  c.strokeStyle=color;c.lineWidth=2;c.stroke();
 }
}
function plate(c,at,live,kind){
 const [x,y]=center(at),rim=live?answer:'#a68d7d';
 polygon(c,[[x-13,y-8],[x+13,y-8],[x+16,y],[x+12,y+11],[x-12,y+11],[x-16,y]],'#433843',ink);
 polygon(c,[[x-11,y-6],[x+11,y-6],[x+13,y],[x+10,y+7],[x-10,y+7],[x-13,y]],live?'#926343':'#66585e',rim);
 if(kind==='bow')chevron(c,x,y,0,rim,7);else diamond(c,x,y,5,rim);
}
function cord(c,a,b,color='#ecc184',sag=0){
 const mid=[(a[0]+b[0])/2,(a[1]+b[1])/2+sag];
 for(const [width,col] of [[5,ink],[2.4,color]]){
  c.beginPath();c.moveTo(...a);c.quadraticCurveTo(...mid,...b);c.lineWidth=width;c.strokeStyle=col;c.stroke();
 }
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
function gemStand(c,s,b,at,i){
 const [x,y]=center(at),broken=!!(b.broken&(1<<i)),next=nextOpalNode(b),selected=next==null||next===i,lit=selected&&opalLit(s,at);
 ellipse(c,x,y+5,13,5,'#392d415c');
 polygon(c,[[x-9,y+2],[x-6,y-12],[x+6,y-12],[x+9,y+2]],'#9c7b8f',ink);
 if(broken){
  diamond(c,x-8,y-2,3,'#d5a6bc');diamond(c,x+8,y+1,2,'#edc5c1');
 }else{
  diamond(c,x,y-18,10,lit?'#ffdfaa':'#a181a6',ink);
  line(c,[x-4,y-22],[x,y-27],1.5,'#ffe6d1');
  if(next===i)diamond(c,x,y-34,3,'#ffe9a9',ink);
 }
}
function ropeTrack(c,b){
 for(const [i,at] of BELITA_HOOKS.entries()){
  const [x,y]=center(at),broken=!!(b.broken&(1<<i));
  ellipse(c,x,y+3,13,5,'#3c2c385e');
  line(c,[x,y],[x,y-14],7,'#826264');
  ellipse(c,x,y-15,7,5,'#44333d',broken||i>=ropeNodes(b).length?'#8c7b78':'#f3d29b');
  if(b.tied===i)cord(c,[x,y-11],[x,y-32],'#ffdd9b',1);
  if(broken)line(c,[x-7,y-19],[x+7,y-7],2,'#ab8c7c');
 }
 if(devicesBroken(b))return;
 const y=9*T+16;
 line(c,[7*T+16,y+4],[17*T+16,y+4],7,'#4b3c43');
 line(c,[7*T+16,y+4],[17*T+16,y+4],2,'#a98c79');
 const live=b.hazards.filter(h=>Math.abs(h.at.y-9)<.1&&h.start<=b.updatedAt+.06&&h.end>=b.updatedAt);
 let x;
 if(live.length)x=center(live.at(-1).at)[0];
 else x=(b.round%4===1?7:17)*T+16;
 const [bx,by]=center(b.p);
 cord(c,[bx,by-28],[x,y-13],'#d5b592',5);
 ellipse(c,x,y+3,13,4,'#362b3a66');
 c.save();
 if(b.phase==='wind'&&b.attack==='pendulum'){
  const load=Math.min(1,(b.updatedAt-b.since)/(b.until-b.since));
  c.translate(x,y-13);c.rotate((b.round%4===1?-1:1)*load*.18);c.translate(-x,-y+13);
 }
 polygon(c,[[x-9,y-13],[x+8,y-13],[x+12,y-2],[x+7,y+7],[x-8,y+7],[x-12,y-2]],'#be8d6d',ink);
 ellipse(c,x,y-2,4,4,'#675358','#f2ce99');
 c.restore();
}
export function relicDuelGround(c,s,map,quiet,art){
 const room=map.relicDungeon;
 if(room.part!=='boss')return;
 const b=s.relicBoss??{
  id:room.id,hp:0,broken:7,baited:true,tied:null,phase:'salute',
  p:{x:12,y:7},round:0,updatedAt:s.clock,hazards:[]
 };
 const at=relicBossPosition(s),[x,y]=center(at);
 if(b.id==='staff')for(const [i,p] of opalNodes(b).entries())gemStand(c,s,b,p,i);
 if(b.id==='bow')for(const [i,p] of netiNodes(b).entries()){
  const [px,py]=center(p),broken=b.broken&(1<<i);
  const slot=broken?7:b.phase==='wind'?5:4;
  if(!broken)cord(c,[px,py-12],[x,y-17],'#8bc8b9',12);
  arenaFixture(c,art.relicNetiGear,slot,px,py-8,48);
 }
 if(b.id==='rope')ropeTrack(c,b);
 if(b.id==='shroud'&&s.worn&&(b.attackAt||b.lastSeen)){
  const [px,py]=center(b.attackAt??b.lastSeen);
  arenaFixture(c,art.relicShadyGear,3,px,py,24);
 }
 c.save();c.beginPath();
 for(const [yy,row] of map.tiles.entries())for(const [xx,tile] of row.entries())if(tile==='.')c.rect(xx*T,yy*T,T,T);
 c.clip();
 relicAttackWarning(c,s,map,b,quiet);
 for(const h of b.hazards)relicHazardGround(c,s,b,h);
 c.restore();
}
function burst(c,e,age,quiet){
 const u=clamp(age/e.life),[x,y]=center(e.at),color=colors[e.id]??colors.staff;
 c.save();c.globalAlpha=1-u;
 if(e.type==='relicHit'){
  line(c,[x-8,y-14],[x+8,y-2],3,'#fff5d5');
  line(c,[x-5,y+1],[x+5,y-18],2,color[1]);
 }
 for(let i=0;i<(e.type==='relicHit'?3:5);i++){
  const a=i*tau/5,r=5+u*(quiet?10:22);
  diamond(c,x+Math.cos(a)*r,y-10+Math.sin(a)*r*.6-u*8,3*(1-u)+1,i%2?color[1]:color[2]);
 }
 c.restore();
}
export function relicDuelAir(c,s,room,quiet,p,drawTool,keyFor,art){
 const b=s.relicBoss;if(!b)return;
 const at=relicBossPosition(s),[x,y]=center(at);
 for(const shot of b.shots)relicProjectile(c,shot,b.id);
 relicChargeAir(c,s,b,quiet);
 if(b.id==='staff'&&bossOpen(b,s.clock)&&opalLit(s,at,p)){
  const [hx,hy]=center(p);
  polygon(c,[[hx,hy-9],[x-14,y-6],[x+14,y-6]],'#fbd5922c');
 }
 if(b.hp&&b.id==='shroud'){
  if(b.phase==='wind'||s.worn)arenaFixture(c,art.relicShadyGear,s.worn?5:4,x,y-46,18);
  if(b.baited){
   const [dx,dy]=DIRECTIONS[b.face];
   arenaFixture(c,art.relicShadyGear,1,x-dx*17,y-dy*12-8,25);
  }
 }
 bossCycleTell(c,s,b,x,y+11,quiet);
 if(b.id==='sword'&&b.phase==='recover'&&b.guardReady){
  const [dx,dy]=DIRECTIONS[b.face];diamond(c,x-dx*18,y-dy*16-5,4,'#ffe2a1',ink);
 }
 if(b.followShot)diamond(c,x+12,y-32,4,'#eaa6bd',ink);
 for(const e of s.events){
  const age=s.clock-e.t;
  if(e.type==='relicRelease')relicReleaseAir(c,s,e,art);
  if(e.type==='relicImpact')relicImpactAir(c,s,e,quiet,art);
  if(['relicHit','relicBreak','relicExpose','relicCounter','relicReflect'].includes(e.type))burst(c,e,age,quiet);
  if(e.type==='relicTied'){
   const a=center(e.from),z=center(e.at),u=clamp(age/.22);
   cord(c,[a[0],a[1]-9],[a[0]+(z[0]-a[0])*u,a[1]+(z[1]-a[1]-9)*u],'#f0c992',8*(1-u));
  }else if(e.type==='relicDeflect'){
   const [px,py]=center(e.at),u=clamp(age/e.life);
   c.save();c.globalAlpha=1-u;
   ellipse(c,px,py-12,11+u*6,7+u*4,null,'#d5c3b5');c.restore();
  }
 }
 const view=relicBossView(s);
 if(view?.marker){
  const [px,py]=center(view.marker),atPlayer=view.marker===s.p;
  const xx=px+(atPlayer?21:0),yy=py+(atPlayer?-35:-38);
  ellipse(c,xx,yy,10,9,'#f4e0b5','#62463f');
  drawTool(view.key==='V'?'bow':view.key==='Z'?'staff':b.id,xx,yy+7,16);
  const key=keyFor(view.key);
  if(key){
   c.save();c.font='bold 9px system-ui,sans-serif';c.textAlign='center';c.textBaseline='middle';
   const width=Math.ceil(c.measureText(key).width)+6;
   c.fillStyle='#3a303e';c.fillRect(xx+6,yy+2,width,11);
   c.fillStyle='#fff0c9';c.fillText(key,xx+6+width/2,yy+7);c.restore();
  }
 }
}
