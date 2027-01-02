// A single length of cloth goes from the wrist to the selected knot.
// All distances here are in the same 32-unit space as the moving actors.
import {actionCell,counterStart} from './worldtree-action-cels.js?v=foot386';
import {model01} from './worldtree-butter-model.js?v=bounce356';
import {BUTTER_WORLD_SIZE} from './worldtree-actor-density.js?v=focus187';
import {HERO_PLANT} from './worldtree-hero-ground.js?v=ground205';
import {unit,out,oval,wash,mint} from './worldtree-effect-ink.js?v=ink368';
import {braid} from './worldtree-tether-art.js?v=ink368';
import {DIRECTIONS} from './worldtree-world.js?v=relic23';
import {droneImpactPoint} from './worldtree-patrol-geometry.js?v=volley252';

const edge='#613856',velvet='#97568c',petal='#e995c4',trim='#ffe4a0';
const gold=['#773d4c','#ee9862',trim];
export const silk=[edge,velvet,'#ffc7e3'];
const tau=2*Math.PI;

// A forked hem, doubled back on the underside. Its gold stitch is
// continuous with the clasp, even when most of the fabric has wound in.
function streamer(c,length,bend,w,colors){
 const [ink,body,light]=colors;
 c.beginPath();c.moveTo(0,-w*.5);
 c.bezierCurveTo(length*.4,-w*2,length*.57,bend+w*.5,length,bend-w);
 c.lineTo(length-w*1.38,bend+w*.15);c.lineTo(length,bend+w);
 c.bezierCurveTo(length*.57,bend+w*2,length*.4,0,0,w*.57);
 c.closePath();wash(c,body,ink,.84);
 c.beginPath();c.moveTo(.7,0);
 c.bezierCurveTo(length*.35,-w,length*.55,bend+w*1.22,length-w*1.75,bend+.22*w);
 wash(c,null,light,.96);
}
function clasp(c,x,y,r){
 oval(c,x,y,r,r*.92,trim,edge,.91);
 oval(c,x-r*.21,y-r*.26,r*.48,r*.32,'#fffbe9');
}

// The only knot with two cloth loops is the one that can spend ambush.
// Keep the badge below the shield/face and away from the stars overhead.
function bow(c,x,y,k){
 c.save();c.translate(x,y);c.rotate(-.13);c.scale(k,k);
 for(const side of [-1,1]){
  c.save();c.scale(side,1);
  c.save();c.rotate(.91);streamer(c,8.9,-1.8,1.92,[edge,velvet,trim]);c.restore();
  c.beginPath();c.moveTo(0,-.6);
  c.bezierCurveTo(6,-7.3,8.1,-5.5,7.2,-1);
  c.bezierCurveTo(7.2,2.1,6.6,3.8,.8,1.6);c.closePath();
  wash(c,petal,edge,1);
  c.beginPath();c.moveTo(1.3,.6);c.quadraticCurveTo(6.7,-2.3,6,1.1);
  c.quadraticCurveTo(5.3,2.3,1.3,.6);wash(c,velvet);
  c.beginPath();c.moveTo(3.7,-2.6);c.lineTo(5.1,-3.5);wash(c,null,'#ffe2d1',1);
  c.restore();
 }
 clasp(c,0,0,2.52);c.restore();
}

export function linedPalm(c,palm,face,age,left,quiet){
 if(!palm||age<0||left<=0)return;
 const k=quiet?1:out(age/.22),sign=face==='left'||face==='down'?-1:1;
 c.save();c.globalAlpha*=unit(left/.14);c.translate(...palm);c.scale(sign,1);
 if(face==='up')c.translate(6,0);
 c.rotate(-.44+1.12*k+(quiet?0:Math.sin(age*8)*.12));
 streamer(c,10+15*(1-k),-5-k,2.52+1.6*(1-k),[edge,velvet,trim]);
 c.rotate(.5);streamer(c,6+11*(1-k),1.5,1.86,[edge,petal,trim]);
 clasp(c,0,0,2);c.restore();
}

// Wind coils back towards the hand. The lining rolls away from it.
// Both follow the same cast as the ordinary rope until the catch is real.
export function chaseCord(c,x,y,tx,ty,time,pull,lined,quiet,bias=0){
 const d=Math.hypot(tx-x,ty-y);if(d<1)return;
 const colors=lined?silk:mint;
 c.save();c.translate(x,y);c.rotate(Math.atan2(ty-y,tx-x));
 const tip=quiet?(lined?1:0):lined?out(time/.17):1-out(pull*.83);
 const lift=quiet?0:Math.min(9,d*.18)*(1-pull);
 const bend=lined?-lift:lift;
 braid(c,0,0,d,0,bend,0,bias);
 // One coloured return winds around the cord. Its open side is the
 // leading edge, so a pull and a cast also read at reduced frame rates.
 const lead=d*tip,tail=lined?0:d;
 c.beginPath();c.moveTo(tail,0);
 c.bezierCurveTo(tail*.66+lead*.34,-bend*1.46,tail*.37+lead*.63,bend*1.6,lead,0);
 wash(c,null,colors[0],4.45);
 wash(c,null,colors[1],2.98);
 wash(c,null,lined?trim:colors[2],1.06);
 if(!quiet&&time<.195){
  c.translate(lead,0);c.rotate(lined?Math.PI-.29:.29);
  if(lined)streamer(c,Math.min(16,d*.5),6,2.5,[edge,petal,trim]);
  else{
   c.beginPath();c.ellipse(0,-1,3.25,7,.42,-.5,Math.PI*1.58);
   wash(c,null,mint[0],3.2);wash(c,null,mint[2],1.72);
  }
 }
 c.restore();
}

export function bindWaist(c,x,y,kind,t,quiet){
 const lined=kind==='silk',reel=kind==='reel',colors=lined?silk:reel?mint:gold;
 const k=quiet?1:out(t/.115),r=10.8+(1-k)*5.5;
 c.save();c.translate(x,y);
 c.rotate(-.14-(1-k)*.31);
 // Passes converge at the buckle instead of crossing the face.
 for(const sign of [-1,1]){
  c.beginPath();c.moveTo(-r,sign*1.9);c.bezierCurveTo(-r*.84,4+sign*2,r*.74,5-sign*2,r,-sign*1.8);
  wash(c,null,colors[0],lined?3.67:3);
  wash(c,null,colors[1],lined?2.19:1.54);
  c.beginPath();c.moveTo(-r*.87,sign*1.8+1.2);
  c.quadraticCurveTo(-r*.66,2.1+sign*1.7,-r*.34,2.33+sign*1.35);
  wash(c,null,colors[2],1.02);
 }
 if(lined)bow(c,1.6,3.6,.48+.59*k);
 else{
  clasp(c,2,3,1.84);
  if(reel){
   c.beginPath();c.ellipse(0,2,13,6,.38,-.13,tau*.65);
   wash(c,null,mint[0],2.6);wash(c,null,mint[2],1.23);
  }
 }
 c.restore();
}

// Follow the simulation through the one-frame handoffs between snare,
// first stride, moving row and wind-up. A cancelled or spent catch never
// binds a different body in the same tile.
export function bindingFor(s,e){
 if(!e.hp||e.hook||e.phase!=='tumble'&&e.phase!=='stun')return;
 const m=s.melee;
 if(m?.hit)return;
 const {id,shove}=e;
 if(shove?.tied&&s.clock<shove.tied.until&&
    (s.dashTargets?.get(id)===shove||m?.pursuit?.get(id)===shove))return shove.tied.lined?'silk':'drive';
 if(s.motion?.tiedTargets?.has(id))return s.motion.shade===id?'silk':'drive';
 if(!m?.hookStrike?.has(id)&&!(s.gathered?.targets?.has(id)&&s.clock<s.gathered.until))return;
 const catchers=m??s.gathered;
 return catchers.shade===id?'silk':catchers.reel?.has(id)?'reel':'cord';
}
export function waist(at,drone,t,quiet){
 if(drone)return droneImpactPoint(at,t,quiet);
 return {x:(at.x+.5)*32,y:(at.y+.56)*32};
}

// Buttress the cord with the same planted two-hand cels as the guard.
// The pull starts on winding in, then changes to the leading foot when
// the line actually comes under load. No offsets applied to the hero.
export function braceCel(s){
 const m=s.motion;
 if(!m?.dash||m.recoil||s.equipped!=='rope')return;
 if(m.tiedTargets)return counterStart+(s.clock-m.start<.036?2:3);
 if(!s.dashTargets?.size)return;
 const contact=s.events.findLast(e=>e.type==='ropeDrive');
 if(!contact||s.clock-contact.t>=contact.life)return;
 for(const r of s.dashTargets.values())if(r.tied){
  const t=s.clock-contact.t;
  return counterStart+(t<.021?3:t<.05?4:t<.092?5:t<.132?6:7);
 }
}

// The bow pulls the whole row on the same bridle. Trace its two strands
// under bodies, including the lift and rotation during a real throw.
export function drawBridle(c,s,p,e,at,kind,quiet,cel){
 if(!s.motion?.dash||s.motion.recoil||!kind||kind==='cord')return;
 const [dx,dy]=DIRECTIONS[s.motion.face],ratio=BUTTER_WORLD_SIZE/model01.unit;
 const grip=cel!=null&&actionCell(s.motion.face,cel);
 const startX=grip?Math.round((p.x+.5)*32-model01.center*ratio)+grip.x*ratio:(p.x+.5)*32+dx*9;
 const startY=grip?Math.round((p.y+.88)*32+HERO_PLANT-model01.foot*ratio)+grip.y*ratio:(p.y+.5)*32+dy*8;
 let {x,y}=waist(at,e.kind==='drone',s.clock,quiet);
 if(!quiet&&e.phase==='tumble'){
  const a=Math.sin(unit((s.clock-e.since)/(e.until-e.since))*Math.PI);
  const angle=a*(dx||-dy)*.47,dist=(at.y+.85)*32-y;
  x+=dist*Math.sin(angle);y+=dist*(1-Math.cos(angle))-8*a;
 }
 const lateral=(x-startX)*dy-(y-startY)*dx;
 const n=lateral<0?1:-1;
 c.save();
 // The broad wind side runs outside the forward shoulder. The narrow
 // golden thread stays attached to the hand right up to the plant.
 const mx=(x+startX)/2,my=(y+startY)/2;
 c.beginPath();c.moveTo(startX,startY);
 c.quadraticCurveTo(mx+dy*n*10,my-dx*n*10,x,y);
 c.quadraticCurveTo(mx+dy*n*18,my-dx*n*18,startX,startY);
 wash(c,mint[1],mint[0],.85);
 c.beginPath();c.moveTo(startX,startY);c.quadraticCurveTo(mx+dy*n*12,my-dx*n*12,x,y);
 wash(c,null,mint[2],1.4);
 braid(c,startX,startY,x,y,2.1);
 if(kind==='silk'){
  c.beginPath();c.moveTo(startX,startY);c.quadraticCurveTo(mx,my+2.1,x,y);
  wash(c,null,petal,1.85);
 }
 c.restore();
}

// One split at the buckle, with a short unravelling tail at either
// side. Both ends relinquish the target on the exact frame it takes HP.
export function cutKnot(c,x,y,kind,face,u,quiet){
 const lined=kind==='silk',reel=kind==='reel';
 const [dx,dy]=DIRECTIONS[face],colors=lined?[edge,petal,trim]:gold;
 const k=quiet?.39:out(u),fade=unit((1-u)*2.6);
 c.save();c.translate(x,y);c.globalAlpha*=fade;c.rotate(Math.atan2(dy,dx));
 if(reel){
  // A rising cut winds the Bow air back into the fist in one curl.
  // Reverse the transverse axis on the left to keep both cuts rising.
  if(dx<0)c.scale(1,-1);
  c.rotate(-k*.94);c.translate(-k*4,0);
  const r=10+6*k;
  c.beginPath();c.moveTo(-r*1.38,7);
  c.bezierCurveTo(1,r*1.75,r*1.52,3,r*.59,-r);
  c.bezierCurveTo(3,-r*1.68,-10,-r,-4,-4);
  c.bezierCurveTo(-7,-r,4,-r*1.18,5,-r*.59);
  c.quadraticCurveTo(12,7,-r*1.38,7);
  wash(c,mint[1],mint[0],.88);
  c.beginPath();c.moveTo(-r*.78,8.5);
  c.bezierCurveTo(r*.79,r*.94,r*1.17,-r*.83,1,-r*1.08);wash(c,null,mint[2],1.36);
  clasp(c,-4,-4,1.85);
  c.restore();return;
 }
 for(const side of [-1,1]){
  c.save();c.scale(1,side);
  c.translate(3+k*8,3+k*7);
  c.rotate(.55+k*.62);
  streamer(c,(lined?15:11)*(1-.43*k),4-k*8,lined?3:2,colors);
  if(lined){
   c.rotate(-1-.7*k);
   streamer(c,10*(1-.46*k),-2-k*4,2.32,[edge,velvet,trim]);
  }
  c.restore();
 }
 c.restore();
}

// In a lined rush the two halves of the bow are blown apart. The outer
// edge is the mint Bow wake, the inner edge is the shroud's gold seam.
// The linkage flag on the damage event survives a switch or a new swing.
export function windKnot(c,x,y,face,u,quiet){
 const [dx,dy]=DIRECTIONS[face],open=quiet?.55:out(u*1.2);
 const t=quiet?0:unit((u-.16)/.84);
 c.save();c.globalAlpha*=unit(2.8*(.88-u));
 c.translate(x+dx*open*7,y+dy*open*5);
 c.rotate((dx||dy)*(.08+.14*open));
 const scale=.88-.13*t;c.scale(scale,scale);
 for(const side of [-1,1]){
  c.save();c.scale(side,1);c.translate(9*t,1-7*t);
  const span=10+open*10,h=7+7*open;
  c.rotate(-.15*open+.45*t);
  // The open centre keeps the enemy visible inside the growing loop.
  c.beginPath();c.moveTo(.2,1);
  c.bezierCurveTo(span*.53,-h*1.14,span,-h*1.32,span,-h*.88);
  c.bezierCurveTo(span,-h*.27,span*.85,h*.26,0,2);
  c.lineTo(4,.5);
  c.bezierCurveTo(span*.69,0,span*.74,-h*.34,span*.81,-h*.75);
  c.quadraticCurveTo(span*.57,-h*.83,.2,1);
  c.closePath();wash(c,petal,edge,.97);
  c.beginPath();c.moveTo(2,1);c.quadraticCurveTo(span*.85,1,span*.91,-h*.79);
  wash(c,null,trim,1.08);
  c.beginPath();c.moveTo(3,-4);
  c.quadraticCurveTo(span+5,-h*1.96,span+4,-h*.52);
  c.quadraticCurveTo(span+2,-h*1.33,3,-4);
  wash(c,mint[2],mint[0],.81);
  c.rotate(.91-.35*t);
  streamer(c,12+open*6,1-t*9,2.44,[edge,velvet,trim]);
  c.restore();
 }
 if(u<.47){
  c.beginPath();c.moveTo(0,-9);c.lineTo(4,-2);c.lineTo(9,0);c.lineTo(4,1.7);
  c.lineTo(0,8);c.lineTo(-3,2);c.lineTo(-9,0);c.lineTo(-3,-2);c.closePath();
  wash(c,'#fff7cd',edge,.93);
  c.beginPath();c.moveTo(0,-4);c.lineTo(2.6,0);c.lineTo(0,4);c.lineTo(-2.6,0);c.closePath();
  wash(c,'#ffad64');
 }
 c.restore();
}
