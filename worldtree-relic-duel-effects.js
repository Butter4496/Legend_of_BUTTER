import {relicDanger} from './worldtree-danger-zones.js?v=ink368';
import {dangerGround,shotCharge,shotFoot,chargeBud} from './worldtree-danger-art.js?v=ink368';
import {SHOT_RADIUS} from './worldtree-relic-attack-plan.js?v=weave339';
import {settle,glint,mint,honey,steel,ember} from './worldtree-effect-ink.js?v=ink368';
import {wingInlay,facetInlay,watchingSeal} from './worldtree-expedition-art.js?v=grove367';
import {brush} from './worldtree-field-miniatures.js?v=petal334';
import {rift,anchorRing} from './worldtree-vault-details.js?v=vault360';
import {relicAttackWarning,relicHazardGround,relicChargeAir,relicProjectile,relicReleaseAir,relicImpactAir} from './worldtree-relic-telegraph-art.js?v=weave339';
import {relicBossPosition,BELITA_HOOKS} from './worldtree-relic-dungeons.js?v=weave339';
import {opalLit} from './worldtree-relic-bosses.js?v=weave339';
import {relicCrownPulse} from './worldtree-relic-layout.js?v=flow331';
import {arenaFixture} from './worldtree-relic-cast-art.js?v=cycles308';
import {opalNodes,netiNodes,ropeNodes,devicesBroken,nextOpalNode} from './worldtree-boss-cycles.js?v=weave339';

const T=32,ink='#3c303c';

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
function cord(c,a,b,color='#ecc184',sag=0){
 const mid=[(a[0]+b[0])/2,(a[1]+b[1])/2+sag];
 for(const [width,col] of [[5,ink],[2.4,color]]){
  c.beginPath();c.moveTo(...a);c.quadraticCurveTo(...mid,...b);c.lineWidth=width;c.strokeStyle=col;c.stroke();
 }
}
export function relicDeviceGround(c,s,device,lit,quiet){
 const {tool,from,target,hazard}=device,[x,y]=center(from),[tx,ty]=center(target);
 const angle=Math.atan2(tx-x,y-ty);
 const inUse=tool==='staff'?s.lanternOn:tool==='shroud'?s.worn:tool==='crown'?s.focus:false;
 if(tool==='bow'||tool==='rope'&&device.bridge){
  if(!lit)rift(c,hazard,s.scene.split('-')[1],angle);
  else for(const p of hazard){
   const [a,b]=center(p);
   c.save();c.translate(a,b);c.rotate(angle);
   const pen=brush(c);
   for(let k=-16;k<16;k+=8)pen.box(-15,k,30,8,1,'#cc925f',ink,1.2);
   c.restore();
  }
  if(tool==='bow'){
   c.save();c.translate(x,y);c.rotate(angle);
   const b=brush(c);
   b.path('M-13 -13H13L10 -6L-10 -6Z','#c08056','#754956',1.3);
   for(const u of [-5,5]){
    b.oval(u,0,2,6,'#67345086',null,0,.21);
    b.oval(u-1,-6,1.7,2,'#ffe2aa');
   }
   c.restore();
   if(s.expedition)wingInlay(c,x,y);
   for(const a of [-8,0,9])ellipse(c,tx+a,ty+10,3,1.4,'#ffe8b3');
  }else if(lit)cord(c,[x,y+5],[tx,ty+5],'#e2c28d',2);
 }else if(tool==='rope'){
  if(lit)cord(c,[x,y+5],[tx,ty+5],'#e2c28d',2);
 }else if(tool==='crown'){
  ellipse(c,x,y+2,13,8,'#746774','#cbb693');ellipse(c,x,y+1,8,4,null,'#baab8c');
  line(c,[x,y],[tx,ty],3,'#3d3442');line(c,[x,y],[tx,ty],1,lit?'#cfdbab':'#a38b79');
  const pulse=relicCrownPulse(s.clock,device),[ox,oy]=center(pulse.origin);
  polygon(c,[[ox-9,oy+7],[ox-8,oy-9],[ox,oy-14],[ox+8,oy-9],[ox+9,oy+7]],'#ad947b',ink);
  diamond(c,ox,oy-3,5,'#f1d69d',ink);
  if(!lit&&pulse.traveling){const [px,py]=center(pulse.at);ellipse(c,px,py,6,6,'#ffe5ab','#b79071');diamond(c,px-1,py-1,3,'#fff9dc');}
  if(!lit&&pulse.arrived){ellipse(c,x,y,8,6,null,'#f3dfaf');}
  if(s.expedition)facetInlay(c,x,y,lit||inUse,!lit&&pulse.arrived);
 }else if(tool==='shroud'){
  for(const p of hazard){
   const [px,py]=center(p);ellipse(c,px,py,15,12,inUse||lit?'#75928133':'#cc9b9b44',null);
   if(s.expedition)watchingSeal(c,px,py,inUse||lit);
   line(c,[px-10,py+7],[px+10,py+7],1,inUse||lit?'#aabda2':'#846b78');
  }
 }else if(tool==='staff'){
  ellipse(c,tx,ty+2,17,13,inUse||lit?'#e8bd7760':'#352b3c99',null);
 }else if(!lit){
  for(const [dx,dy]of [[-14,6],[12,8],[-8,14]])polygon(c,[[tx+dx-3,ty+dy],[tx+dx,ty+dy-3],[tx+dx+4,ty+dy+1]],'#bca389',ink);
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
 c.save();c.translate(x,y);
 const pen=brush(c);
 pen.path('M-12 3L-8 -9L-3 -12L8 -10L12 2L5 5H-8Z','#775a80',ink,1.4);
 pen.path('M-11 2L-7 -8L0 -6L-2 3Z','#b697aa');
 pen.oval(0,-8,10,4,'#efb171',ink,1.4);
 if(broken){
  diamond(c,-8,-2,3,'#d5a6bc');diamond(c,8,1,2,'#edc5c1');
 }else{
  pen.path('M0 -34L10 -23L8 -15L0 -8L-9 -16L-10 -24Z',lit?'#ffba48':'#9564b2',ink,1.6);
  pen.path('M0 -32L-4 -21L-1 -10L-9 -23Z',lit?'#fff9af':'#eccdff');
  pen.path('M0 -32L8 -23L-4 -21Z',lit?'#ffed7b':'#c99ee4');
  pen.path('M-8 -24L-4 -21L8 -23L0 -10',null,'#ffeddd',1.25);
  pen.oval(-4,-25,1.7,2.1,'#fff9f0');
 }
 c.restore();
}
function ropeTrack(c,b){
 for(const [i,at] of BELITA_HOOKS.entries()){
  const [x,y]=center(at),broken=!!(b.broken&(1<<i));
  c.save();if(broken||i>=ropeNodes(b).length)c.globalAlpha*=.43;
  anchorRing(c,x,y-4,b.tied===i);c.restore();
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
 const a=[bx,by-28],end=[x,y-13];
 const tension=b.phase==='wind'?clamp((b.updatedAt-b.since)/(b.until-b.since||1)):live.length?1:0;
 const bow=4+25*(1-tension);
 cord(c,a,end,'#eeb272',bow);
 const count=Math.ceil(Math.hypot(x-bx,end[1]-a[1])/13);
 for(let i=1;i<count;i++){
  const t=i/count,u=bx+(x-bx)*t,v=a[1]+(end[1]-a[1])*t+2*t*(1-t)*bow;
  line(c,[u-1.6,v+1],[u+1.6,v-1],1.3,'#9d624e');
 }
 for(const [u,v]of [a,end]){
  ellipse(c,u,v,5,4,'#d7965b',ink);line(c,[u-2,v+2],[u+1,v-3],2,'#ffe4a2');
 }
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
 if(b.id==='shroud'&&s.worn&&b.lastSeen){
  const [px,py]=center(b.lastSeen);ellipse(c,px,py+3,7,3,'#302b3b32');
 }
 c.save();c.beginPath();
 for(const [yy,row] of map.tiles.entries())for(const [xx,tile] of row.entries())if(tile==='.')c.rect(xx*T,yy*T,T,T);
 c.clip();
 dangerGround(c,relicDanger(b,s.clock,at),quiet);
 if(b.hp&&b.phase==='wind')for(const shot of b.plan?.shots??[])
  shotCharge(c,shot,shot.vx,shot.vy,b.until-s.clock,shot.gold);
 if(b.followShot){
  const q=b.followShot.target;
  shotCharge(c,at,q.x-at.x,q.y-at.y,b.followShot.at-s.clock);
 }
 for(const shot of b.shots??[])shotFoot(c,shot,SHOT_RADIUS);
 relicAttackWarning(c,s,map,b,quiet);
 for(const h of b.hazards)relicHazardGround(c,s,b,h);
 c.restore();
}
function burst(c,e,age,quiet){
 if(age<0||age>=e.life)return;
 const u=clamp(age/e.life),[x,y]=center(e.at);
 const reflect=e.type==='relicReflect',broken=e.type==='relicBreak';
 if(e.type==='relicCounter')return; // The defeating impact already owns this point.
 const colors=reflect?mint:broken?ember:honey;
 if(broken)settle(c,x,y+5,u,quiet,17,steel);
 c.save();c.globalAlpha*=clamp((1-u)*2);
 const r=quiet?4:5-2*u,d=reflect?12:broken?11:19;
 for(const side of [-1,1])glint(c,x+side*(d+(quiet?0:6*u)),y-(reflect?12:broken?6:30)-(quiet?0:u*10),r,colors,side*.15);
 c.restore();
}
export function relicDuelAir(c,s,room,quiet,art){
 const b=s.relicBoss;if(!b)return;
 if(b.hp&&b.phase==='wind')chargeBud(c,b.p,b.until-s.clock,quiet);
 relicChargeAir(c,s,b,quiet);
 for(const e of s.events){
  const age=s.clock-e.t;
  if(e.type==='relicRelease')relicReleaseAir(c,s,e,quiet);
  if(e.type==='relicImpact')relicImpactAir(c,s,e,quiet);
  if(['relicBreak','relicExpose','relicCounter','relicReflect'].includes(e.type))burst(c,e,age,quiet);
  if(e.type==='relicTied'){
   const a=center(e.from),z=center(e.at),u=clamp(age/.22);
   cord(c,[a[0],a[1]-9],[a[0]+(z[0]-a[0])*u,a[1]+(z[1]-a[1]-9)*u],'#f0c992',8*(1-u));
  }
 }
 // A travelling shot must remain visible through the release and reward.
 for(const shot of b.shots)relicProjectile(c,shot,b.id);
}
