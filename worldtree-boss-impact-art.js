import {DIRECTIONS} from './worldtree-world.js?v=relic23';
import {bossHitKind,bossScale} from './worldtree-boss-feedback.js?v=weave339';
import {strike,flick,settle,ember,honey,mint,steel,unit,out,wash} from './worldtree-effect-ink.js?v=ink368';

// Full blocks keep the shield upright in every facing. Two short strokes
// bounce back towards the attacker. There is no damage burst underneath.
export function guardShield(c,x,y,dx,dy,u,quiet,tile){
 const recoil=quiet?0:Math.sin(Math.PI*unit(u*1.6))*1.8;
 c.save();c.translate(x+dx*recoil,y+dy*recoil);
 // On a short screen the arena zooms out to fit both danger and exits.
 const size=Math.max(1,Math.min(1.65,28/tile));
 c.scale(size,size);
 c.globalAlpha*=unit((1-u)*2.8);
 c.beginPath();c.moveTo(0,-8);
 c.quadraticCurveTo(3.5,-6,7.5,-6);c.quadraticCurveTo(8,4,0,9);
 c.quadraticCurveTo(-8,4,-7.5,-6);c.quadraticCurveTo(-3.5,-6,0,-8);
 wash(c,steel[2],steel[0],1.15);
 c.beginPath();c.moveTo(0,-5.6);c.lineTo(5.4,-4.1);
 c.quadraticCurveTo(5,2.8,0,6.4);c.quadraticCurveTo(-5,2.8,-5.4,-4.1);
 wash(c,'#7090af',steel[0],.8);
 c.beginPath();c.moveTo(0,-5);c.lineTo(4.9,-3.8);c.quadraticCurveTo(4.4,2.6,0,5.9);
 wash(c,'#b5d9e4');
 c.rotate(Math.atan2(dy,dx));
 const d=quiet?10:8+4*out(u);
 for(const side of [-1,1])flick(c,-d,side*3,-3.8,side*3.6,1.3,steel[2],steel[0],.8);
 c.restore();
}

// Partial damage leaves a gap in the guard with the same warm contact
// used by normal hits. Keep both halves away from the impact's centre.
function splitGuard(c,x,y,dx,dy,u,quiet){
 const v=quiet?.62:out(u),ink=mint,gap=5+v*2;
 c.save();c.translate(x,y);c.rotate(Math.atan2(dy,dx));
 c.globalAlpha*=unit((1-u)*2.3);
 const width=quiet?13:10+5*v;
 for(const sign of [-1,1]){
  c.save();c.scale(1,sign);c.beginPath();c.moveTo(0,gap);
  c.quadraticCurveTo(1,width*.75,8,width);
  c.quadraticCurveTo(-2,width*.9,-3,gap);c.closePath();
  wash(c,ink[1],ink[0],.88);
  c.beginPath();c.moveTo(-1.5,gap+.45);
  c.quadraticCurveTo(0,width*.77,5,width-1.55);wash(c,null,ink[2],1.24);c.restore();
 }
 c.restore();
}

export function bossPoint(e,close=false){
 const scale=bossScale(e.id??(e.type==='urosHit'||e.type==='urosShield'?'uros':'staff'));
 const [dx,dy]=DIRECTIONS[e.face??'down'],cx=(e.at.x+.5)*32,feet=(e.at.y+.88)*32;
 return {x:cx-dx*(close?4:12),y:feet-(close?12:14)*scale-dy*7,cx,feet,dx,dy};
}

export function bossImpact(c,e,age,quiet=false,answered=false,tile=32){
 const kind=bossHitKind(e),blocked=e.type==='relicDeflect'||e.type==='urosShield';
 if(!kind&&!blocked||age<0||age>=(blocked?.25:kind==='chip'?.21:.32))return;
 // A counter aims at the centre of the guard with the head of the
 // weapon. Keep the rim on the defender, off the lunging hero's eyes.
 const close=answered&&(blocked||kind==='chip');
 const {x,y,cx,feet,dx,dy}=bossPoint(e,close);
 if(blocked){
  guardShield(c,x,y,dx,dy,age/.25,quiet,tile);return;
 }
 if(kind==='chip'){
  splitGuard(c,x,y,dx,dy,age/.21,quiet);
  strike(c,x,y,dx,dy,age/.21,quiet,honey,!!e.counter);
  return;
 }
 const strong=kind==='segment'||kind==='down'||e.power>1;
 if(age<.26)strike(c,x,y,dx,dy,age/.26,quiet,strong?ember:honey,strong);
 if(strong)settle(c,cx,feet,age/.32,quiet,21,ember);
}
