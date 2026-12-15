import {DIRECTIONS} from './worldtree-world.js?v=relic23';
import {droneImpactPoint} from './worldtree-patrol-geometry.js?v=volley252';
import {combatCel} from './worldtree-combat-fx.js?v=secrets194b';
import {foeHitRecoil,foeInvulnerable} from './worldtree-foe-hurt.js?v=combat201';
import {BUTTER_WORLD_SIZE} from './worldtree-actor-density.js?v=focus187';
const T=32,cap=u=>Math.max(0,Math.min(1,u));
const pixel=(c,x,y,w,h,color)=>{c.fillStyle=color;c.fillRect(Math.round(x),Math.round(y),w,h);};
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
 c.save();c.translate(x,y);c.scale(side*.82,.82);
 c.globalAlpha*=quiet?.9:Math.min(1,(1-u)*4);
 c.beginPath();
 c.moveTo(0,-3);c.lineTo(1,-11);c.quadraticCurveTo(3,-13,5,-10);c.lineTo(2,-3);c.closePath();
 c.moveTo(4,0);c.lineTo(11,-7);c.quadraticCurveTo(14,-7,14,-3);c.lineTo(5,2);c.closePath();
 c.moveTo(5,5);c.lineTo(11,4);c.quadraticCurveTo(13,6,11,8);c.lineTo(5,7);c.closePath();
 c.fillStyle='#ffdc63';c.fill();c.lineJoin='round';c.lineWidth=1;c.strokeStyle='#894434';c.stroke();
 c.beginPath();c.moveTo(6,.1);c.lineTo(11,-4);c.strokeStyle='#fff9da';c.lineWidth=1.5;c.stroke();
 c.restore();
}
function contactStar(c,x,y,r){
 c.beginPath();
 for(let i=0;i<16;i++){
  const a=i*Math.PI/8-Math.PI/2,d=i%2?r*.34:r,px=Math.round(x+Math.cos(a)*d),py=Math.round(y+Math.sin(a)*d);
  if(i)c.lineTo(px,py);else c.moveTo(px,py);
 }c.closePath();c.fillStyle='#fff1cb';c.fill();c.strokeStyle='#ca9b76';c.lineWidth=1;c.stroke();
 pixel(c,x-1,y-2,3,4,'#fffbe5');
}

// Small contact marks sit on the struck body; defeat dust stays below the face.
// Damage and protected contacts use their own real events. Drawing never
// advances an actor or its clock.
function hullPoint(event,quiet,foes){
 if(!event.id||foes?.find(e=>e.id===event.id)?.kind!=='drone')return null;
 return droneImpactPoint(event.at,event.t,quiet,event.type==='foeDown');
}
function dashContact(c,x,y,face,u,quiet){
 const [dx,dy]=DIRECTIONS[face??'down'],span=14+u*7;
 c.save();c.translate(x,y);c.rotate(Math.atan2(dy,dx));c.globalAlpha*=1-u;
 c.beginPath();c.moveTo(-span,0);c.lineTo(-3,-5);c.lineTo(9,0);c.lineTo(-3,5);c.closePath();
 c.fillStyle='#ffe0a5';c.fill();c.lineWidth=1.4;c.strokeStyle='#8f5946';c.stroke();
 pixel(c,-span+2,-1,span+2,2,'#fff6d6');
 for(const side of [-1,1]){
  const distance=quiet?7:6+u*8;
  pixel(c,-span+3,side*distance,6,2,'#ecab79');
 }
 c.restore();
}
// Stay behind the actual body. The short wake rotates with each ground joint
// and ends immediately on recoil, so it never points through an obstacle.
export function rushWake(c,x,y,face,phase,quiet){
 const [dx,dy]=DIRECTIONS[face],u=quiet?0:cap(phase);
 c.save();c.translate(x,y-10);c.rotate(Math.atan2(dy,dx));
 for(const side of [-1,1]){
  const span=quiet?21:(side<0?37:31)+5*u,edge=side*(quiet?7:10);
  c.beginPath();c.moveTo(-5,edge*.45);
  c.quadraticCurveTo(-16,edge*1.4,-span,edge*.8);
  c.quadraticCurveTo(-20,edge*.68,-9,edge*.22);c.closePath();
  c.fillStyle=side<0?'#fff5cce0':'#baf7eac9';c.fill();
  if(!quiet){
   c.beginPath();c.moveTo(-span+6,edge*1.28);c.lineTo(-span-4,edge*1.2);
   c.lineCap='round';c.lineWidth=1.5;c.strokeStyle='#fff4bc';c.stroke();
  }
 }
 c.restore();
}
function linkContact(c,x,y,face,u,quiet){
 const [dx,dy]=DIRECTIONS[face],spread=quiet?0:1-(1-u)**3;
 c.save();c.translate(x,y);c.rotate(Math.atan2(dy,dx));c.globalAlpha*=1-u*u;
 // Two split gold edges open in the strike direction. Leave the centre
 // clear for the existing source hit cell and the enemy's own silhouette.
 for(const sign of [-1,1]){
  c.save();c.scale(1,sign);c.translate(3+spread*7,3+spread*8);
  c.beginPath();c.moveTo(-4,1);c.quadraticCurveTo(2,0,quiet?5:11,quiet?4:10);
  c.quadraticCurveTo(1,5,-4,4);c.closePath();
  c.fillStyle='#ffd16a';c.fill();c.lineWidth=1;c.strokeStyle='#914439';c.stroke();
  c.beginPath();c.moveTo(-2,2);c.lineTo(5,5);c.strokeStyle='#fffad2';c.lineWidth=1.6;c.stroke();
  c.restore();
 }
 if(!quiet&&u<.46)contactStar(c,0,0,8*(1-u));
 c.restore();
}
export function foeImpact(c,event,age,quiet=false,foes=null,sheet=null){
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
 if(event.type==='finishImpact'){
  if(age<0||age>=.4)return;
  const u=age/.4,x=(event.at.x+.5)*T,y=(event.at.y+.88)*T;
  if(sheet){
   combatCel(c,sheet,'staffHit',age,x,y-9,quiet?30:40,{quiet});
   combatCel(c,sheet,'defeatDust',age,x,y-2,quiet?32:43,{quiet,alpha:.8});return;
  }
  c.save();c.globalAlpha*=1-u;c.strokeStyle='#e9ca91';c.lineWidth=quiet?1:2;
  c.beginPath();c.ellipse(x,y,quiet?11:5+u*22,quiet?4:2+u*7,0,0,Math.PI*2);c.stroke();
  if(age<.1){pixel(c,x-1,y-29,3,20,'#fff2ce');contactStar(c,x,y-12,quiet?8:12);}
  for(const side of [-1,1]){
   const spread=quiet?11:7+u*24,lift=quiet?2:Math.sin(u*Math.PI)*9;
   pixel(c,x+side*spread-2,y-5-lift,4,3,'#e8b28d');pixel(c,x+side*(spread+4),y-1,3,2,'#f4e2b7');
  }c.restore();return;
 }
 const down=event.type==='foeDown',hit=event.type==='foeHit'&&event.cause!=='sling';
 const duration=down?.38:.22;
 if((!down&&!hit)||age<0||age>=duration)return;
 const u=cap(age/duration),x=(event.at.x+.5)*T,y=(event.at.y+.6)*T;
 const hull=hullPoint(event,quiet,foes),hitX=hull?.x??x,hitY=hull?.y??y-5;
 if(event.ambush&&age<.22){
  const v=age/.22,r=quiet?12:8+13*v;
  c.save();c.translate(hitX,hitY);c.globalAlpha*=1-v*v;
  for(let i=0;i<4;i++){
   c.rotate(Math.PI/2);c.beginPath();c.moveTo(2,-r);c.quadraticCurveTo(r,-r,r,3);
   c.quadraticCurveTo(r-5,-r+5,2,-r);c.fillStyle='#915ca9';c.fill();
   c.strokeStyle='#f6d3ff';c.lineWidth=1.2;c.stroke();
  }
  c.restore();
 }
 if((event.linked||event.hooked)&&age<.21)linkContact(c,hitX,hitY,event.face??'down',age/.21,quiet);
 const dash=event.cause==='bow';
 if(dash&&age<.20)dashContact(c,hitX,hitY,event.face,age/.20,quiet);
 if(sheet){
  if(down){
   combatCel(c,sheet,'defeatDust',age,x,y-3,quiet?27:34,{quiet});
   if(!dash&&event.cause!=='finisher')combatCel(c,sheet,event.cause==='sword'?'bladeHit':'staffHit',age,hitX,hitY,quiet?20:26,{quiet,alpha:.8});
  }else if(!dash)combatCel(c,sheet,event.cause==='sword'?'bladeHit':'staffHit',age,hitX,hitY,quiet?23:29,{quiet});
  return;
 }
 if(dash&&!down)return;
 c.save();c.globalAlpha*=Math.min(1,(1-u)*2.3);
 if(down){
  const spread=quiet?7:3+u*11,lift=quiet?2:Math.sin(u*Math.PI)*4;
  for(const [dx,dy] of [[-1,0],[1,0],[-.55,1],[.55,1]]){
   const xx=x+dx*spread,yy=y+dy*3-lift;
   pixel(c,xx-3,yy-2,6,4,'#c3b399');pixel(c,xx-2,yy-3,4,5,'#e8d9b6');
   pixel(c,xx-1,yy-3,2,2,'#f8eccd');
  }
  if(u<.38){pixel(c,x-1,y-6,3,9,'#fff0c7');pixel(c,x-4,y-3,9,3,'#fff0c7');}
 }else{
  const r=quiet?5:4+Math.sin(u*Math.PI)*3;
  for(const [dx,dy] of [[-1,-1],[1,-1],[-1,1],[1,1]]){
   pixel(c,hitX+dx*r-1,hitY+dy*r-1,3,3,'#b98761');
   pixel(c,hitX+dx*r,hitY+dy*r,2,2,'#ffe5ae');
  }
  pixel(c,hitX-1,hitY-5,3,11,'#fff3cd');pixel(c,hitX-5,hitY-1,11,3,'#fff3cd');
 }
 if(event.cause!=='finisher'){
  const [dx,dy]=DIRECTIONS[event.face??'down'],travel=quiet?0:u*7,length=down?15:10;
  c.save();c.translate(hitX+dx*travel,hitY+dy*travel);c.rotate(Math.atan2(dy,dx));
  c.fillStyle='#c99679';c.beginPath();c.moveTo(-length,-4);c.lineTo(7,0);c.lineTo(-length,4);c.lineTo(-length+4,0);c.closePath();c.fill();
  pixel(c,-length+3,-1,length+6,2,'#fff4d2');c.restore();
 }
 if(hit&&u<.7)contactStar(c,hitX,hitY,quiet?6:7+Math.sin(u*Math.PI)*2);
 c.restore();
}
