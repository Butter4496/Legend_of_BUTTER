// Follow the actual launch, slip and landing. All of these are drawn
// from world points on the current simulation clock, including hit stop.
import {DIRECTIONS} from './worldtree-world.js?v=relic23';
import {unit,out,glint,wash,plum,mint,honey} from './worldtree-effect-ink.js?v=ink368';

const hem=['#513150','#915782','#ffc0de'],ribbon=['#6c3b60','#e68db4','#fff0c2'];

function along(c,x,y,face){
 const [dx,dy]=DIRECTIONS[face];
 c.translate(x,y);c.rotate(Math.atan2(dy,dx));
}

// A tapered fold, with a narrow bright seam as on the original hood.
function crescent(c,reach,belly,ink){
 c.beginPath();c.moveTo(-belly,-reach);
 c.bezierCurveTo(belly*.84,-reach*.44,belly*.84,reach*.46,-belly,reach);
 c.quadraticCurveTo(belly*.16,reach*.17,-belly,-reach);c.closePath();
 wash(c,ink[1],ink[0],.8);
 c.beginPath();c.moveTo(-belly*.5,-reach*.68);
 c.quadraticCurveTo(belly*.88,0,-belly*.52,reach*.7);wash(c,null,ink[2],1.12);
}

export function cloakWake(c,x,y,face,phase,quiet){
 const wave=quiet?0:Math.sin(Math.PI*unit(phase)*2);
 const length=quiet?25:33+11*Math.sin(Math.PI*unit(phase));
 c.save();along(c,x,y-12,face);
 for(const sign of [-1,1]){
  c.save();c.scale(1,sign);
  const l=-length+(sign>0?3:0),h=9+sign*wave*4;
  c.beginPath();c.moveTo(-3,1);
  c.bezierCurveTo(-15,1,l*.74,11,l,h);
  c.quadraticCurveTo(l+4,h+4,l+10,h+3.3);
  c.quadraticCurveTo(l+8,h+6,l+4,h+6);
  c.bezierCurveTo(l+14,h+8,-11,12,-3,6);
  c.closePath();wash(c,hem[1],hem[0],.94);
  c.beginPath();c.moveTo(l+10,h+5);c.quadraticCurveTo(-14,12,-5,6);wash(c,null,hem[2],1.26);
  c.restore();
 }
 c.restore();
}

// Only the traversed part of a successful pass leaves a sash. It curls
// around the guard on the original side as Butter plants on the other.
export function veilUnder(c,e,p,age,quiet){
 if(age<0||age>=Math.min(.224,e.life))return;
 const [dx,dy]=DIRECTIONS[e.face];
 const u=unit(age/.224),land=quiet?1:out(age/.125);
 const end=unit(((p.x-e.from.x)*dx+(p.y-e.from.y)*dy)/2)*64;
 const near=Math.min(58,end),far=quiet?8:unit((u-.14)/.78)*near;
 if(near-far<1)return;
 c.save();along(c,(e.from.x+.5)*32,(e.from.y+.53)*32,e.face);c.globalAlpha*=unit((1-u)*1.8);
 for(const sign of [-1,1]){
  c.save();c.scale(1,sign);
  const mid=(near+far)/2,h=(6+10*land)*Math.min(1,(near-far)/25);
  c.beginPath();c.moveTo(far,0);c.quadraticCurveTo(mid,h*1.94,near,1);
  c.quadraticCurveTo(mid,h*1.36,far,0);wash(c,hem[1],hem[0],.83);
  c.beginPath();c.moveTo(far,1);c.quadraticCurveTo(mid,h*1.72,near,1);wash(c,null,hem[2],1.24);
  c.restore();
 }
 c.restore();
}

export function flankMark(c,x,y,face,age,quiet){
 const fold=quiet?1:out(age/.11);
 c.save();along(c,x,y,face);c.scale(-1,1);
 for(const side of [-1,1]){
  c.save();c.scale(1,side);
  c.translate(9+3*(1-fold),7);c.rotate(-.75*fold);
  crescent(c,8,3.5,hem);c.restore();
 }
 glint(c,12.6,0,3.38,honey);c.restore();
}

export function backCut(c,x,y,face,u,quiet){
 const k=quiet?.46:out(u*.97),size=quiet?15:19+5*k;
 c.save();along(c,x,y,face);c.globalAlpha*=unit(2.1*(1-u));
 for(const sign of [-1,1]){
  c.save();c.scale(1,sign);c.rotate(.79);c.translate(1+7*k,0);
  crescent(c,size,5.6-k*2,sign<0?hem:ribbon);
  c.restore();
 }
 if(u<.72)glint(c,0,0,(quiet?5:6)*(1-.72*k),plum,-.06);
 c.restore();
}

// Bow wind stays on the thrown body. The curl tightens at the end of
// its arc. A reel replaces it with the returning coil on the same body.
export function carriedWind(c,foe,at,t,quiet){
 const r=foe.shove;
 if(!r||r.cause!=='bow'||foe.phase!=='tumble'||r.tied||r.bank)return;
 const u=unit((t-foe.since)/(foe.until-foe.since));
 const length=32*Math.hypot(at.x-r.from.x,at.y-r.from.y);
 if(length<3)return;
 const a=quiet?0:Math.sin(u*Math.PI);
 c.save();along(c,(at.x+.5)*32,(at.y+.48)*32-8*a,r.face);
 c.globalAlpha*=quiet?.68:unit(4*u)*(.81-.23*u);
 for(const sign of [-1,1]){
  c.save();c.scale(1,sign);
  const tail=-Math.min(length,quiet?16:14+26*a),h=sign<0?13:11;
  c.beginPath();c.moveTo(tail,4);
  c.bezierCurveTo(-15,h+5,14,h+5,12,-2);
  c.quadraticCurveTo(18,h+11,tail,4);c.closePath();wash(c,mint[1],mint[0],.81);
  c.beginPath();c.moveTo(tail*.76,7);
  c.quadraticCurveTo(8,h+7,11.5,4);wash(c,null,mint[2],1.02);
  c.restore();
 }
 c.restore();
}

function leaf(c,x,y,angle,scale){
 c.save();c.translate(x,y);c.rotate(angle);c.scale(scale,scale);
 c.beginPath();c.moveTo(-6,1);
 c.bezierCurveTo(-2,-4,1,-2,5,-4);
 c.quadraticCurveTo(4,4,-6,1);
 wash(c,'#97e8ba',mint[0],.91);
 c.beginPath();c.moveTo(-6,1);c.lineTo(1,-1);wash(c,null,mint[2],1);
 c.restore();
}

// The released cut unfolds at the landing, rather than flying on after
// damage. The point of both curves stays within the two actual contacts.
export function windCut(c,e,x,y,u,quiet){
 const [dx,dy]=DIRECTIONS[e.face];
 const spare=dy<0?49:dy>0?24:26;
 const gap=Math.max(0,32*Math.hypot(e.at.x-e.from.x,e.at.y-e.from.y)-spare);
 const k=quiet?.4:out(u),tail=quiet?gap:gap*(1-u*u);
 c.save();along(c,x,y,e.face);c.globalAlpha*=unit((1-u)*2.27);
 if(tail>5){
  c.beginPath();c.moveTo(-tail,0);
  c.bezierCurveTo(-tail*.75,-10,-tail*.32,6,-2,-4);
  c.bezierCurveTo(-tail*.32,11,-tail*.74,-5,-tail,0);c.closePath();
  wash(c,mint[1],mint[0],.82);
  c.beginPath();c.moveTo(-tail*.91,-.4);
  c.bezierCurveTo(-tail*.6,-6,-tail*.32,9,-4,-2);wash(c,null,mint[2],1.31);
 }
 c.translate(4+9*k,0);crescent(c,15+7*k,7.5-3*k,mint);
 if(!quiet){
  leaf(c,-6-8*k,11+5*k,.55+k,.84);
  leaf(c,2-9*k,-11-7*k,-.34-k,.68);
 }
 c.restore();
}
