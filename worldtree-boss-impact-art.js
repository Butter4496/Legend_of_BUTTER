import {DIRECTIONS} from './worldtree-world.js?v=relic23';
import {bossHitKind,bossScale} from './worldtree-boss-feedback.js?v=weave339';
import {strike,parry,settle,ember,honey,mint,steel,unit,out,wash} from './worldtree-effect-ink.js?v=ink368';

// One small shield held across the direction of the strike. A chip
// splits the rim but keeps its point of contact under the mint spark.
function guard(c,x,y,dx,dy,u,quiet,chip){
 const v=quiet?.62:out(u),ink=chip?mint:steel,gap=chip?4+v*2:0;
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

export function bossImpact(c,e,age,quiet=false,answered=false){
 const kind=bossHitKind(e),blocked=e.type==='relicDeflect'||e.type==='urosShield';
 if(!kind&&!blocked||age<0||age>=(blocked?.18:kind==='chip'?.21:.32))return;
 const scale=bossScale(e.id??(e.type==='urosHit'||e.type==='urosShield'?'uros':'staff'));
 const [dx,dy]=DIRECTIONS[e.face??'down'],cx=(e.at.x+.5)*32,feet=(e.at.y+.88)*32;
 // A counter aims at the centre of the guard with the head of the
 // weapon. Keep the rim on the defender, off the lunging hero's eyes.
 const close=answered&&(blocked||kind==='chip');
 const x=cx-dx*(close?4:12),y=feet-(close?12:14)*scale-dy*7;
 if(blocked){
  guard(c,x,y,dx,dy,age/.18,quiet,false);
  parry(c,x-2*dx,y-2*dy,dx,dy,age/.18,quiet);return;
 }
 if(kind==='chip'){
  guard(c,x,y,dx,dy,age/.21,quiet,true);
  strike(c,x,y,dx,dy,age/.21,quiet,e.flank?honey:mint);
  return;
 }
 const strong=kind==='segment'||kind==='down'||e.power>1;
 if(age<.26)strike(c,x,y,dx,dy,age/.26,quiet,strong?ember:honey,strong);
 if(strong)settle(c,cx,feet,age/.32,quiet,21,ember);
}
