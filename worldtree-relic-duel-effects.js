import {activationAge,sealResponse} from './worldtree-device-art.js?v=ink368';
import {devicePulse,receiverLight} from './worldtree-crown-fx.js?v=ink368';
import {relicDanger} from './worldtree-danger-zones.js?v=ink368';
import {dangerGround,shotCharge,shotFoot,chargeBud} from './worldtree-danger-art.js?v=ink368';
import {SHOT_RADIUS} from './worldtree-relic-attack-plan.js?v=weave339';
import {settle,glint,mint,honey,steel,ember} from './worldtree-effect-ink.js?v=ink368';
import {wingInlay,facetInlay,watchingSeal} from './worldtree-expedition-art.js?v=grove367';
import {plankSpan} from './worldtree-sanctuary-inlays.js?v=floor370';
import {brush} from './worldtree-field-miniatures.js?v=petal334';
import {rift,anchorRing,netiCoil} from './worldtree-vault-details.js?v=vault360';
import {relicAttackWarning,relicHazardGround,relicChargeAir,relicProjectile,relicReleaseAir,relicImpactAir} from './worldtree-relic-telegraph-art.js?v=weave339';
import {relicBossPosition,BELITA_HOOKS} from './worldtree-relic-dungeons.js?v=weave339';
import {opalLit} from './worldtree-relic-bosses.js?v=weave339';
import {relicCrownPulse} from './worldtree-relic-layout.js?v=flow331';
import {opalNodes,netiNodes,ropeNodes,supportTied,devicesBroken,nextOpalNode} from './worldtree-boss-cycles.js?v=weave339';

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
 for(const [width,col] of [[3.4,ink],[1.76,color]]){
  c.beginPath();c.moveTo(...a);c.quadraticCurveTo(...mid,...b);c.lineWidth=width;c.strokeStyle=col;c.stroke();
 }
}
// Begin under Butter's leading foot. A pull starts at the caster and a
// completed dash starts at the far landing. Distance along the axis also
// works for rows of three boards placed side by side in the practice room.
export function bridgePlanks(device,p,age){
 const landing=device.tool==='bow',origin=landing?device.target:device.from;
 const dx=Math.sign(device.target.x-device.from.x),dy=Math.sign(device.target.y-device.from.y);
 const tile=Math.abs((p.x-origin.x)*dx+(p.y-origin.y)*dy)-1;
 return 1+Math.floor(Math.max(0,age)*(landing?47:24))-Math.max(0,tile)*4;
}
export function relicDeviceGround(c,s,device,lit,quiet){
 const {tool,from,target,hazard}=device,[x,y]=center(from),[tx,ty]=center(target);
 const angle=Math.atan2(tx-x,y-ty);
 const inUse=tool==='staff'?s.lanternOn:tool==='shroud'?s.worn:tool==='crown'?s.focus:false;
 if(tool==='bow'||tool==='rope'&&device.bridge){
  const age=lit&&!quiet?activationAge(s,target):Infinity;
  const settleAt=tool==='bow'?.26:.16;
  if(!lit||age<settleAt+.08){
   c.save();
   if(lit)c.globalAlpha*=clamp((settleAt+.08-age)/.08);
   rift(c,hazard,s.scene.split('-')[1],angle);c.restore();
  }
  if(lit)for(const p of hazard){
   const [a,b]=center(p);
   c.save();c.translate(a,b);c.rotate(angle+(tool==='bow'?1:-1)*Math.PI/2);
   plankSpan(c,p.x+p.y,bridgePlanks(device,p,age));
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
  line(c,[x,y],[tx,ty],lit?4:3,'#3d3442');line(c,[x,y],[tx,ty],lit?2.1:1,lit?'#95f3d3':'#a38b79');
  const pulse=relicCrownPulse(s.clock,device),[ox,oy]=center(pulse.origin);
  polygon(c,[[ox-9,oy+7],[ox-8,oy-9],[ox,oy-14],[ox+8,oy-9],[ox+9,oy+7]],'#ad947b',ink);
  diamond(c,ox,oy-3,5,'#f1d69d',ink);
  if(!lit)devicePulse(c,pulse,quiet);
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
 const age=activationAge(s,target);
 if(tool==='crown')receiverLight(c,from,target,age,quiet);
 sealResponse(c,tool,tx,ty,age,quiet);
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
// The tiles are scheduled in both directions, and the return swing can
// outlive the next wind-up. Follow impact times, not array order or plan age.
// A 30 ms offset keeps the moving centre inside the overlapping .13 s hits.
export function bellWeight(b,time){
 if(!b.hp)return null;
 let from,to;
 const at=time-.03;
 for(const h of b.hazards){
  if(h.kind!=='pendulum'||h.end<time)continue;
  if(h.start<=at){if(!from||from.start<h.start)from=h;}
  else if(!to||to.start>h.start)to=h;
 }
 if(from||to){
  const a=from??to,d=to??from;
  const u=a===d?0:(at-a.start)/(d.start-a.start);
  return {x:a.at.x+(d.at.x-a.at.x)*u,load:1,
   alpha:to?1:.65+.35*clamp((a.end-time)/.075),tilt:Math.sign(a.at.x-d.at.x)*.12};
 }
 if(b.phase!=='wind'||b.attack!=='pendulum')return null;
 const first=b.plan?.hazards.find(h=>h.wait===0);
 if(!first)return null;
 const load=clamp((time-b.since)/(b.until-b.since||1));
 return {x:first.at.x,load,alpha:clamp(load*5),tilt:Math.sign(first.at.x-12)*load*.17};
}
function ropeTrack(c,b,weight,at){
 for(const [i,at] of BELITA_HOOKS.entries()){
  const [x,y]=center(at),broken=!!(b.broken&(1<<i));
  c.save();if(broken||i>=ropeNodes(b).length)c.globalAlpha*=.43;
  const tied=supportTied(b,i);
  anchorRing(c,x,y-4,tied);c.restore();
  if(tied)cord(c,[x,y-11],[x,y-32],'#ffdd9b',1);
  if(broken)line(c,[x-7,y-19],[x+7,y-7],2,'#ab8c7c');
 }
 if(devicesBroken(b)&&!weight)return;
 const y=9*T+16;
 line(c,[7*T+16,y+4],[17*T+16,y+4],6,'#60404e');
 line(c,[7*T+16,y+4],[17*T+16,y+4],2,'#cda283');
 for(const side of [7,17])ellipse(c,side*T+16,y+4,4,4,'#dda069','#764451');
 if(!weight)return;
 c.save();c.globalAlpha*=weight.alpha;
 const x=(weight.x+.5)*T;
 const [bx,by]=center(at);
 const a=[bx,by-28],end=[x,y-13];
 const bow=4+25*(1-weight.load);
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
 c.restore();
}
// The floor warning stays visible around the moving brass weight. Keep it
// below the actors but above the ink so its leading edge still reads.
function bellHead(c,weight,quiet){
 const x=(weight.x+.5)*T,y=9*T+16;
 c.save();c.globalAlpha*=weight.alpha;
 c.translate(x,y-13);
 if(!quiet)c.rotate(weight.tilt);
 const pen=brush(c);
 pen.path('M-7 0 Q-10 0 -11 6 L-13 13 L-8 20 Q0 23 8 20 L13 13 L11 6 Q10 0 7 0 Z','#b0705d','#653848',1.15);
 pen.path('M-8 1 Q-10 1 -10 7 L-11 13 Q0 16 11 13 L10 7 Q10 1 8 1 Z','#f2b85f');
 pen.path('M-8 2 L-9 7 Q0 9 9 7 L8 2 Z','#ffdc90');
 pen.path('M-10 14 Q0 17 10 14',null,'#ffe093',1.2);
 pen.oval(0,0,4.5,3,'#bc7753','#693448',1);
 pen.oval(-1,-1,2,1,'#fff3bd');
 pen.path('M0 4 L5 10 L0 16 L-5 10 Z','#943f49','#713445',.9);
 pen.path('M0 6 L3 10 L0 12 L-3 10 Z','#ffefe0');
 c.restore();
}
export function relicDuelGround(c,s,map,quiet,art,hero=s.p,tile=T){
 const room=map.relicDungeon;
 if(room.part!=='boss')return;
 const b=s.relicBoss??{
  id:room.id,hp:0,broken:7,baited:true,tied:null,phase:'salute',
  p:{x:12,y:7},round:0,updatedAt:s.clock,hazards:[]
 };
 const at=relicBossPosition(s),[x,y]=center(at);
 if(b.id==='staff')for(const [i,p] of opalNodes(b).entries())gemStand(c,s,b,p,i);
 if(b.id==='bow'){
  const nodes=netiNodes(b),charging=b.phase==='wind';
  for(const [i,p] of nodes.entries()){
   if(b.broken&(1<<i))continue;
   const [px,py]=center(p),start=[px,py-2],end=[x,y-17];
   cord(c,start,end,charging?'#ffde82':'#7dc6ac',12);
   if(charging&&!quiet){
    // Run the charge along the same quadratic cable as the live connection.
    const u=clamp((s.clock-b.since)/(b.until-b.since||1));
    glint(c,px+(x-px)*u,start[1]+(end[1]-start[1])*u+24*u*(1-u),3.7,mint);
   }
  }
  for(const [i,p] of nodes.entries()){
   const broken=!!(b.broken&(1<<i));
   const snap=broken&&!quiet&&s.events.findLast(e=>e.type==='relicBreak'&&e.id==='bow'&&e.index===i);
   netiCoil(c,...center(p),broken,charging,snap?s.clock-snap.t:Infinity);
  }
 }
 const weight=b.id==='rope'?bellWeight(b,s.clock):null;
 if(b.id==='rope')ropeTrack(c,b,weight,at);
 if(b.id==='shroud'&&s.worn&&b.lastSeen){
  const [px,py]=center(b.lastSeen);ellipse(c,px,py+3,7,3,'#302b3b32');
 }
 c.save();c.beginPath();
 for(const [yy,row] of map.tiles.entries())for(const [xx,tile] of row.entries())if(tile==='.')c.rect(xx*T,yy*T,T,T);
 c.clip();
 if(art?.attackRanges)dangerGround(c,relicDanger(b,s.clock,at),quiet,tile,b.hp?hero:null);
 if(b.hp&&b.phase==='wind')for(const shot of b.plan?.shots??[])
  shotCharge(c,shot,shot.vx,shot.vy,b.until-s.clock,shot.gold);
 if(b.followShot){
  const q=b.followShot.target;
  shotCharge(c,at,q.x-at.x,q.y-at.y,b.followShot.at-s.clock);
 }
 for(const shot of b.shots??[])shotFoot(c,shot,SHOT_RADIUS);
 relicAttackWarning(c,s,map,b,quiet);
 for(const h of b.hazards)relicHazardGround(c,s,b,h,quiet,art?.attackRanges);
 c.restore();
 if(weight)bellHead(c,weight,quiet);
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
export function relicDuelAir(c,s,room,quiet,art,hero=s.p,tile=32,tells){
 const b=s.relicBoss;if(!b)return;
 if(b.hp&&b.phase==='wind')chargeBud(c,b.p,b.until-s.clock,quiet,false,b,hero,tile,tells);
 else if(b.hp&&b.followShot){
  // Gold takes priority until it turns. On the last return the pending
  // shot can still be cancelled, so do not flash a false second warning.
  const last=b.duel.returns+1>=b.duel.level;
  if(!b.shots.some(q=>q.gold&&!q.gone&&(!q.turned||last))){
   const pink={id:b.id,face:b.face,attack:'fan'};
   chargeBud(c,relicBossPosition(s),b.followShot.at-s.clock,quiet,false,pink,hero,tile,tells);
  }
 }
 if(b.hp&&b.id==='shroud'&&b.phase!=='wind'){
  // The last pounce can leave a second impact even after the dash ends.
  const echo=b.hazards.find(h=>h.kind==='landing'&&!h.flashed);
  if(echo)chargeBud(c,echo.at,echo.start-s.clock,quiet,false,b,hero,tile,tells);
 }
 relicChargeAir(c,s,b,quiet,tile);
 for(const e of s.events){
  const age=s.clock-e.t;
  if(e.type==='relicRelease')relicReleaseAir(c,s,e,quiet);
  if(e.type==='relicImpact')relicImpactAir(c,s,e,quiet);
  // A final opening has a continuous cue of its own. Keep the short
  // glint for the intermediate device response.
  if(e.type==='relicExpose'&&s.events.some(v=>v.type==='bossOpen'&&v.t===e.t))continue;
  if(['relicBreak','relicExpose','relicCounter','relicReflect'].includes(e.type))burst(c,e,age,quiet);

 }
 // A travelling shot must remain visible through the release and reward.
 for(const shot of b.shots)relicProjectile(c,shot,b.id,tile);
}
