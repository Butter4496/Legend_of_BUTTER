import {backCut,windCut} from './worldtree-link-air.js?v=synergy392';
import {cutKnot,silk,windKnot} from './worldtree-link-cord.js?v=synergy392';
import {DIRECTIONS} from './worldtree-world.js?v=relic23';
import {droneImpactPoint} from './worldtree-patrol-geometry.js?v=volley252';
import {strike,settle,unit,honey,ember,mint,plum,wash} from './worldtree-effect-ink.js?v=ink368';
import {foeHitRecoil,foeInvulnerable,brakeProgress} from './worldtree-foe-hurt.js?v=combat201';
import {BUTTER_WORLD_SIZE} from './worldtree-actor-density.js?v=focus187';
const T=32,cap=u=>Math.max(0,Math.min(1,u));
const pixel=(c,x,y,w,h,color)=>{c.fillStyle=color;c.fillRect(Math.round(x),Math.round(y),w,h);};
// Curl in towards the committed facing, keeping the middle open for the
// creature itself and its paired rush warning. No guide over future tiles.
export function attackTell(c,e,at,u,quiet){
 const slam=e.kind==='stone',rush=e.kind==='raccoon'||e.kind==='raider';
 const [dx,dy]=slam?[1,0]:DIRECTIONS[e.face];
 const x=(at.x+.5)*T,y=(at.y+.5)*T-(slam?1:5);
 const weight=e.kind==='raider'||e.kind==='bear'||e.guardian?1.2:1;
 const load=quiet?.68:u*u*(3-2*u),spread=weight*(22-4*load);
 const start=weight*(-5+16*load),tip=start+weight*(rush?9+3*load:8);
 const [ink,mid,light]=ember;
 c.save();
 c.globalAlpha*=quiet?.88:.65+.35*load;
 for(const side of [-1,1]){
  const point=(ahead,across)=>[x+dx*ahead-dy*across*side,y+dy*ahead+dx*across*side];
  c.beginPath();
  if(slam){
   // A ground slam fans out on both sides, regardless of facing.
   c.moveTo(...point(-12,spread*.52));c.quadraticCurveTo(...point(0,spread*1.35),...point(12,spread*.52));
   c.quadraticCurveTo(...point(0,spread*.94),...point(-12,spread*.52));
  }else{
   c.moveTo(...point(start,spread));
   c.quadraticCurveTo(...point(start+1,spread-3),...point(tip,spread-7));
   c.quadraticCurveTo(...point(start+5,spread+3),...point(start,spread));
  }
  c.closePath();wash(c,mid,ink,.88);
  c.strokeStyle=light;c.lineWidth=1.2;c.beginPath();
  if(slam){c.moveTo(...point(-5,spread*.8));c.quadraticCurveTo(...point(0,spread*.91),...point(5,spread*.8));}
  else{c.moveTo(...point(start+3,spread-1.3));c.lineTo(...point(tip-3,spread-4));}
  c.stroke();
 }
 c.restore();
}

// Trace only the part of the charge covered in the past 120 ms. Sample
// both points from the simulation so an axe's lead-in and landing stay still.
export function chargeTrail(c,e,at,prev,quiet){
 const dx=at.x-prev.x,dy=at.y-prev.y,distance=Math.hypot(dx,dy)*T;
 if(distance<1)return;
 const length=Math.min(quiet?16:26,distance),r=e.kind==='raider'?19:16;
 c.save();c.translate((at.x+.5)*T,(at.y+.5)*T-5);c.rotate(Math.atan2(dy,dx));
 c.globalAlpha*=(quiet?.54:.76)*unit(distance/9);
 for(const side of [-1,1]){
  c.save();c.scale(1,side);
  c.beginPath();c.moveTo(1,r-4);
  c.quadraticCurveTo(-.32*length,r+5,-length,r-.5);
  c.quadraticCurveTo(-.25*length,r+1,1,r-4);
  c.closePath();wash(c,honey[2],ember[0],.88);
  c.restore();
 }
 c.restore();
}

// The enemy's last planted cel kicks away from the hit, then falls back
// under the coin. Dedicated water, flight and machinery poses own their
// own anchors. No corpse position is ever fed back into the simulation.
export function partingPose(e,time,quiet){
 const age=time-e.hitAt;
 if(e.hp||quiet||!e.hitFace||!(age>=0&&age<.27)||e.sunk||e.kind==='drone'||e.shove||
    e.warden||e.sentry||e.guardian||e.finishAt)return null;
 const [dx,dy]=DIRECTIONS[e.hitFace],u=age/.27,arc=4*u*(1-u);
 return {x:dx*4*arc,y:dy*2*arc-arc*6,roll:(dx||-dy*.7)*.19*arc};
}

// The spark stays at the contact point. These short strokes follow a
// surviving target out of the swing, ending with its actual hurt interval.
export function hitRays(c,{e,where,top},bodies,hero,time,quiet){
 if(!Number.isFinite(top)||!Number.isFinite(e.hurtAt)||!foeInvulnerable(e,time)||e.hurtAt!==e.hitAt||time<e.hurtAt)return;
 const u=(time-e.hurtAt)/(e.hurtUntil-e.hurtAt);
 const cx=(where.x+.5)*T+foeHitRecoil(e,time,quiet).x;
 const hx=(hero.x+.5)*T,feet=(hero.y+.88)*T,half=BUTTER_WORLD_SIZE/2;
 const lift=quiet?0:1-(1-u)**3,radius=(e.kind==='drone'?19:12)+lift*1.5;
 let y=top+(e.kind==='drone'?21:16)-lift*2;
 let side=cx===hx?(e.hitFace==='left'?-1:1):Math.sign(cx-hx);
 // Use the free shoulder in a group. A mark on a neighbouring body would
 // suggest it was struck too, especially on a diagonal staff swing.
 const crowded=sign=>{
  const x=cx+sign*(radius+5);
  return bodies.some(b=>b.e!==e&&Math.abs((b.where.x+.5)*T-x)<21&&y>b.top&&y<b.top+46);
 };
 if(crowded(side)&&!crowded(-side))side=-side;
 let x=cx+side*radius;
 if(y+8>feet-BUTTER_WORLD_SIZE&&y-11<feet&&Math.abs(x-hx)<half){
  if(y>feet-7)y=feet+11;
  else if(y<feet-BUTTER_WORLD_SIZE+7)y=feet-BUTTER_WORLD_SIZE-8;
  else{x=hx+Math.sign(cx-hx||side)*(half+1);side=Math.sign(x-hx);}
 }
 // Leave the outside cheek and the red warning mark to a committed
 // wind-up. As it begins, move the little gold flecks down to the elbow.
 const urgent=e.phase==='wind'&&time>=e.since&&time<e.until;
 const scale=urgent?.58:quiet?.76:.84-.24*u;
 c.save();c.translate(x,y+(urgent?7:0));c.scale(side*scale,scale);
 c.globalAlpha*=quiet?.9:Math.min(1,(1-u)*4);
 c.beginPath();
 c.moveTo(-1,-2);c.quadraticCurveTo(-2,-9,3,-11);c.quadraticCurveTo(6,-10,.5,-2);c.closePath();
 c.moveTo(3,1);c.quadraticCurveTo(8,-6,13,-5);c.quadraticCurveTo(13,-1,3,3);c.closePath();
 c.moveTo(4,6);c.quadraticCurveTo(12,4,12,8);c.quadraticCurveTo(10,10,4,7);c.closePath();
 c.fillStyle='#ffd471';c.fill();c.lineJoin='round';c.lineWidth=1;c.strokeStyle='#914345';c.stroke();
 c.beginPath();c.moveTo(6,.3);c.lineTo(10,-2.8);c.strokeStyle='#fff8d7';c.lineWidth=1.4;c.stroke();
 c.restore();
}
// Always read the point at impact. The victim may have recoiled since then.
function hullPoint(event,quiet,foes,age=0){
 if(!event.id)return null;
 const body=foes?.find(e=>e.id===event.id);
 // When a hilt reply separates two overlapping bodies the point of
 // contact leaves Butter's feet with the edge of the blade.
 if(body?.warden&&body.brake&&body.brake.start===event.t&&body.hurtAt===event.t){
  const [x,y]=DIRECTIONS[event.face],edge=13+16*brakeProgress(age);
  return {x:(event.at.x+.5)*T+x*edge,y:(event.at.y+.88)*T-16+y*edge};
 }
 if(body?.hitLift&&body.hurtAt===event.t)return {x:(event.at.x+.5)*T,y:(event.at.y+.88)*T-16-body.hitLift};
 if(body?.kind!=='drone')return null;
 return droneImpactPoint(event.at,event.t,quiet,event.type==='foeDown');
}
// Two feather edges converge at the heel and trail the real dash direction.
// Progress is continuous across all tiles of the dash (including a turn).
export function rushWake(c,x,y,face,phase,quiet,veiled=false){
 const colors=veiled?plum:mint;
 const [dx,dy]=DIRECTIONS[face],u=cap(phase);
 const length=quiet?21:22+20*Math.sin(u*Math.PI);
 c.save();c.translate(x,y-10);c.rotate(Math.atan2(dy,dx));
 c.globalAlpha*=quiet?.68:.95;
 for(const side of [-1,1]){
  c.save();c.scale(1,side);
  const end=side<0?-length:-length*.84;
  c.beginPath();c.moveTo(-3,5);
  c.quadraticCurveTo(-13,14,end,9);
  c.quadraticCurveTo(end*.46,9,-6,2);
  c.fillStyle=colors[1];c.fill();c.lineJoin='round';c.strokeStyle=veiled?colors[0]:'#45777bc9';c.lineWidth=.8;c.stroke();
  c.beginPath();c.moveTo(-6,6);c.quadraticCurveTo(-15,11,end,9);
  c.quadraticCurveTo(-15,9,-6,4);c.fillStyle=colors[2];c.fill();
  c.restore();
 }
 c.restore();
}
export function foeImpact(c,event,age,quiet=false,foes=null){
 if(event.type==='recoverContact'){
  if(age<0||age>=.16)return;
  const u=age/.16,[dx,dy]=DIRECTIONS[event.face??'down'];
  const hull=hullPoint(event,quiet,foes);
  const x=(hull?.x??(event.at.x+.5)*T)-dx*7,y=(hull?.y??(event.at.y+.6)*T-6-(event.boss?18:0))-dy*4;
  const r=quiet?6:4+u*6;
  c.save();c.globalAlpha*=1-u;
  for(const side of [-1,1]){
   pixel(c,x+dy*side*r-1,y-dx*side*r-1,4,3,'#696672');
   pixel(c,x+dy*side*r,y-dx*side*r-1,2,2,'#dedbc8');
  }
  pixel(c,x-dx*3-1,y-dy*3-1,2,2,'#b7b5b2');
  c.restore();return;
 }
 const finish=event.type==='finishImpact',down=event.type==='foeDown',hit=event.type==='foeHit';
 // A pellet owns its own contact. A finisher already has its landing event.
 if(!(finish||hit||down)||age<0||age>=(finish?.4:down?.34:.24)||
   !finish&&event.cause==='finisher')return;
 const x=(event.at.x+.5)*T,feet=(event.at.y+.88)*T;
 const linked=event.ambush||event.linked||event.hooked;
 const heavy=!!(finish||linked||event.cause==='sword'||event.power>1);
 const colors=event.wind?mint:event.ambush?plum:heavy?ember:event.cause==='bow'?mint:honey;
 if(down||finish)settle(c,x,feet,unit(age/(finish?.4:.34)),quiet,finish?22:15,colors);
 if(event.cause==='sling'||event.cause==='collision'||age>=.24)return;
 const hull=finish?null:hullPoint(event,quiet,foes,age);
 const [dx,dy]=finish?[0,1]:DIRECTIONS[event.face??'down'];
 if(event.combo==='silk'&&event.linked){
  windKnot(c,hull?.x??x,hull?.y??feet-10,event.face,age/.24,quiet);
  return;
 }
 if(event.combo==='silk'||event.combo==='drive'||event.combo==='reel'){
  cutKnot(c,hull?.x??x,hull?.y??feet-10,event.combo,event.face,age/.24,quiet);
  strike(c,hull?.x??x-dx*5,hull?.y??feet-13-dy*4,dx,dy,age/.24,quiet,
    event.combo==='silk'?silk:event.combo==='drive'?honey:mint);
  return;
 }
 if(event.combo==='shade'){
  backCut(c,hull?.x??x,hull?.y??feet-15,event.face,age/.24,quiet);
  return;
 }
 if(event.wind){
  windCut(c,event,hull?.x??x,hull?.y??feet-15,age/.24,quiet);
  strike(c,hull?.x??x-dx*5,hull?.y??feet-15-dy*5,dx,dy,age/.24,quiet,mint);
  return;
 }
 strike(c,hull?.x??x-dx*7,hull?.y??feet-16-dy*5,dx,dy,age/.24,quiet,colors,heavy);
}
