import {jumpContact,contactLift} from './worldtree-foe-hurt.js?v=combat201';
import {actionStroke} from './worldtree-action-motion.js?v=foot386';
import {BUTTER_WORLD_SIZE,NATIVE_BUTTER} from './worldtree-actor-density.js?v=focus187';
import {HERO_PLANT} from './worldtree-hero-ground.js?v=ground205';
import {STAFF} from './worldtree-strikes.js?v=gale327';
import {canBat,catchAt,sweetSpot,LAST_RETURN,SWEET} from './worldtree-acorn.js?v=rally393';
import {blossom,tints} from './worldtree-rally-flower.js?v=cup394';
import {drawMonsterFrame} from './worldtree-monster-frame.js?v=bounce356';
import {FIELD_SIZE,COMPANION_SIZE} from './worldtree-monster-style.js?v=actors183';
import {PATROL_FOOT,PATROL_SIZE,droneImpactPoint} from './worldtree-patrol-geometry.js?v=volley252';
import {facingColumn} from './worldtree-facing.js?v=turn11';
import {DIRECTIONS} from './worldtree-world.js?v=relic23';
import {SLING_GRIP} from './worldtree-sling-origin.js?v=bindery105';
import {unit,out,oval,wash,honey,mint,ember,glint} from './worldtree-effect-ink.js?v=ink368';

// World pixels. The seed, its two leaves and the little target sprout
// use the same ink on a dark floor and in the orchard.
const edge='#713d40',cream='#fff2bd',colors=[mint,honey,ember];
const mix=(a,b,u)=>a+(b-a)*u;
function leaf(c,x,y,angle,k=1,pal=mint){
 c.save();c.translate(x,y);c.rotate(angle);c.scale(k,k);
 c.beginPath();c.moveTo(0,0);
 c.bezierCurveTo(.8,-4.4,3.9,-4.1,8,-3.7);
 c.quadraticCurveTo(6.5,2.2,0,0);wash(c,pal[1],pal[0],.86);
 c.beginPath();c.moveTo(1,-.5);c.lineTo(5,-2.4);wash(c,null,pal[2],.86);c.restore();
}
export function nut(c,x,y,angle,size=1,beat=0,look=0,airborne=false){
 const gold=beat<2,tint=tints[look];
 c.save();c.translate(x,y);c.rotate(angle);c.scale(size,size);
 if(airborne){
  // Trace the shell, including the point. A pale edge separates the
  // incoming seed from hair, wood and sand without a glowing disc.
  c.beginPath();c.moveTo(0,6.7);
  c.quadraticCurveTo(-6.3,4,-6.8,-1.3);
  c.bezierCurveTo(-7,-8.6,6.7,-8.9,6.8,-1.3);
  c.quadraticCurveTo(6.3,4,0,6.7);
  wash(c,'#fff9d8','#fff9d8',3.1);
 }
 c.beginPath();c.moveTo(-5.9,-2.1);
 c.bezierCurveTo(-6.3,3.1,-3.7,5,0,6.7);
 c.bezierCurveTo(4.3,4.6,6.4,2.5,5.9,-2.1);
 c.closePath();wash(c,gold?(look===2?'#e9896f':'#e78440'):'#e65c48',edge,1.08);
 oval(c,-.9,.1,4.2,4.4,gold?(look===2?'#ffce91':look===3?'#ffdf74':'#ffca64'):'#ff9264');
 oval(c,-2.65,.9,1.14,1.52,cream,null,0,.46);
 c.beginPath();c.moveTo(-.45,-6);c.quadraticCurveTo(-.4,-8.3,2.2,-9.2);
 wash(c,null,edge,1.7);if(!look)leaf(c,0,-6.45,-.35,.91);
 c.beginPath();c.moveTo(-6.8,-1.3);
 c.bezierCurveTo(-7,-8.6,6.7,-8.9,6.8,-1.3);
 c.quadraticCurveTo(6.6,.26,5.6,-.08);c.quadraticCurveTo(0,-2.5,-5.7,.08);
 c.quadraticCurveTo(-6.9,.44,-6.8,-1.3);
 wash(c,tint?.[1]??(gold?'#ac6543':'#a54340'),tint?.[0]??edge,1);
 c.beginPath();c.moveTo(-5,-3.35);c.quadraticCurveTo(-2,-6.1,2.15,-4.85);
 wash(c,null,tint?.[2]??'#ffcc82',1.12);
 oval(c,4.07,-3.43,.73,.68,'#ffe4a4');
 if(look)blossom(c,look,2.85,-6,look===1?4.6:5,.22);
 c.restore();
}
const point=p=>[(p.x+.5)*32,(p.y+.88)*32-16];
function impactPoint(p,hull,t,quiet,lift=0){
 if(!hull){
  const [x,y]=point(p);return [x,y-lift];
 }
 const q=droneImpactPoint(p,t,quiet);return [q.x,q.y];
}
const slip=['#445477','#94cde5','#f2ffff'];
const incoming=['#7c3d4d','#fa7656','#fff0ae'],returning=['#28565b','#51d2c4','#e6fff1'];
const seedSize=tile=>Math.max(1,Math.min(1.35,39/tile));
// One tapered tail on the way in, a split mint wake on the way out.
// The tip never extends past the actual centre. Limit length in world
// space and shorten it further in reduced motion, even on a long shot.
function wake(c,x,y,a,b,quiet,back){
 const distance=Math.hypot(x-a,y-b);
 if(distance<8)return;
 const d=Math.min(distance,quiet?22:back?36:29);
 const pal=back?returning:incoming;
 c.save();c.translate(x,y);c.rotate(Math.atan2(y-b,x-a));
 c.beginPath();c.moveTo(0,-5.1);c.quadraticCurveTo(-.6*d,-3.4,-d,back?-4:-1.8);
 if(back){
  c.lineTo(-d*.55,0);c.lineTo(-d*.87,3.7);
 }else c.quadraticCurveTo(-.98*d,1,-.77*d,2);
 c.quadraticCurveTo(-.55*d,4,0,5.1);c.closePath();
 wash(c,pal[1],pal[0],1);
 c.beginPath();c.moveTo(-d*.68,back?-1.9:0);c.lineTo(-3,-1.6);c.lineTo(-3,1.2);
 wash(c,pal[2]);c.restore();
}
function stroke(c,x,y,a,b,r,pal){
 const d=Math.hypot(x-a,y-b);if(d<2)return;
 c.save();c.translate(a,b);c.rotate(Math.atan2(y-b,x-a));
 c.beginPath();c.moveTo(0,0);c.quadraticCurveTo(d*.47,-.6*r,d,-r);
 c.lineTo(d,r);c.quadraticCurveTo(d*.48,.13*r,0,0);
 wash(c,pal[1],pal[0],.72);
 c.beginPath();c.moveTo(d*.35,0);c.lineTo(d,-r*.24);wash(c,pal[2],pal[2],1.32);
 c.restore();
}
// Use the registered weapon end at contact, independent of the first
// displayed frame or a later change of direction during the flight.
function batPoint(at,face,weapon,sequence,tool){
 const {tip}=actionStroke({face,weapon,start:0,sequence},STAFF.wind,tool);
 const {center,foot,unit}=NATIVE_BUTTER,scale=BUTTER_WORLD_SIZE/unit;
 return [(at.x+.5)*32+(tip.x-center)*scale,(at.y+.88)*32+HERO_PLANT+(tip.y-foot)*scale];
}
const launched=r=>batPoint(r.at,r.face,r.weapon,r,r.tool);
const clearFace=(p,x,y)=>Math.hypot(x-(p.x+.5)*32,y-(p.y+.88)*32+29)>20;
function outbound(c,r,t,quiet,look,keyed,foes,tile){
 const {flight:f,beat,crisp}=r;
 let [ax,ay]=f.cross?shoulder(f.origin,f.cross):keyed&&r.release?launched(r.release):point(f.from);
 const body=foes?.find(e=>e.id===f.id);
 const [bx,by]=impactPoint(f.to,f.hull,t,quiet,jumpContact(body,t,f.to,f.origin));
 // Follow the pocket until the band is taut. Keep collision timing and
 // the travelling nut on the same clock even on a very short shot.
 const release=f.sling?.055:0;
 if(f.sling){
  const [mx,my]=SLING_GRIP[f.sling].mouth,[dx,dy]=DIRECTIONS[f.sling];
  const pull=3+9*(1-unit((t-f.start)/.065));
  ax=(f.origin.x+.5)*32+mx-dx*pull;ay=(f.origin.y+.88)*32+my-dy*pull;
 }
 const u=unit((t-f.start-release)/(f.end-f.start-release));
 const [cx,cy]=point(f.origin);
 // A shot that stays below the chin should never arc up over the face.
 const across=(ax-cx)*(bx-cx)<-220&&Math.abs(ay-by)<65&&Math.min(ay,by)<cy;
 const h=across?quiet?28:39:quiet?0:Math.min(crisp?3:12,Math.hypot(ax-bx,ay-by)*.15);
 const path=v=>[mix(ax,bx,v),mix(ay,by,v)-h*4*v*(1-v)];
 const [x,y]=path(u),pal=colors[beat-1];
 if(keyed)wake(c,x,y,...path(unit(u-.4)),quiet,true);
 else if(!quiet)stroke(c,x,y,...path(unit(u-(crisp?.57:.32))),2.4+beat*.54,f.cross?slip:pal);
 if(crisp)glint(c,x-6,y-5,5,honey,-.24);
 const size=keyed?Math.max(seedSize(tile),beat===LAST_RETURN?1.22:1):beat===LAST_RETURN?1.22:.95;
 nut(c,x,y,quiet?0:Math.atan2(by-ay,bx-ax)+u*3.9,size,beat-1,look,keyed);
}
function catchPoint(hero,face){
 const [x,y]=point(hero),[dx,dy]=DIRECTIONS[face];
 return [x+dx*22+(dy?(dy>0?-17:23):0),y+dy*17+(dy<0?-4:0)];
}
function shoulder(p,face){
 const [x,y]=catchPoint(p,face);
 return [x,y-7];
}
// One curl in the same ink as the dodge. It closes at the instant
// the weapon lands and the opposite-side return is released.
function coil(c,x,y,k,side){
 c.save();c.translate(x,y);c.scale(side,1);c.rotate(.3-.92*k);
 c.beginPath();c.moveTo(-3,11);
 c.bezierCurveTo(9,14,19,1,8,-10);
 c.bezierCurveTo(13,1,6,7,-3,11);
 wash(c,slip[1],slip[0],.94);
 c.beginPath();c.moveTo(9,-6);c.quadraticCurveTo(14,1,6,7);wash(c,null,slip[2],1.2);
 c.restore();
}
// A fixed pocket by the weapon gives the descending seed a destination.
// Two open crescents close as the glint starts, then drain away. Both the
// shape and the note work on quiet screens, without a colour-only prompt.
function catchRing(c,x,y,wait,late,crisp,quiet,pal){
 const rim=10.6+(quiet?0:4*wait);
 const gap=crisp?.08:.84*wait+.26;
 const ink=crisp?honey:pal;
 c.save();
 if(crisp)oval(c,x,y,10,10,'#ffdf78','#fff7cc',1.2);
 c.beginPath();
 for(const a of [0,Math.PI]){
  const half=(Math.PI*.5-gap)*(1-late);
  c.moveTo(x+Math.cos(a-half)*rim,y+Math.sin(a-half)*rim);
  c.arc(x,y,rim,a-half,a+half);
 }
 wash(c,null,ink[0],2.55);wash(c,null,ink[2],1.28);
 c.restore();
}
// The notebook shows three stills using the very same marks as a
// live return. Opening it between two attacks cannot advance the pitch.
export function returnSample(c,phase){
 if(phase==='pitch'){
  wake(c,-11,-6,15,-6,false,false);nut(c,-11,-6,-.17,.86,0,0,true);
  wake(c,11,7,-15,7,false,true);nut(c,11,7,.24,.86,0,0,true);
  return;
 }
 if(phase==='turn'){
  coil(c,0,0,.68,1);
  nut(c,-5,1,-.36,1.04,1);
  return;
 }
 catchRing(c,0,0,.78,0,true,true,mint);
 nut(c,0,0,-.27,1.03,0,0,true);
 glint(c,-8,-8,5.4,honey,-.14);
}
function waiting(c,s,r,hero,quiet,look,evade,keyed,tile){
 const age=s.clock-r.start,held=r.wind!=null,primed=r.press!=null;
 const take=held?unit((s.clock-r.wind)/STAFF.wind):0;
 const heightAtHit=contactLift(s.foes,r.last,r.start);
 const [a,b]=impactPoint(r.from,r.hull,r.start,quiet,heightAtHit),face=held?s.melee?.face??s.face:s.face;
 const [u,v]=catchPoint(hero,r.side),[dx,dy]=DIRECTIONS[face];
 const [x0,y0]=keyed&&held&&s.melee?batPoint(hero,face,s.melee.weapon,s.melee.sequence,s.equipped):
  [(hero.x+.5)*32+dx*18.56,(hero.y+.88)*32+dy*18.56-16];
 // First drop to the bat, then one small hop before it slips away.
 const span=r.sweet??SWEET,center=catchAt(r),arrival=center-span;
 const t=unit((age-.06)/(arrival-r.start-.06)),j=unit((s.clock-center-span)/(r.until-center-span));
 const height=r.pitch?r.pitch>.65?32:r.pitch<.51?9:20:r.beat?17:20;
 const fall=primed?0:unit((s.clock-r.until+.15)/.15);
 // When thrown from below, a high lob curves around the face.
 const around=!quiet&&r.pitch>.65&&b>v+32?Math.sign(u-(hero.x+.5)*32)*17:0;
 const path=z=>{
  const k=z*(2-z),arc=quiet?0:Math.sin(Math.PI*z);
  return [mix(a,u,k)+around*arc,mix(b,v,k)-height*arc-(quiet?0:j*(1-j)*18)];
 };
 const [px,py]=path(t);
 let x=mix(px,x0,take),y=mix(py,y0,take)+fall*fall*12;
 const turn=s.melee?.returnTap!=null&&s.melee.returnTap>=r.start&&!s.melee.hit;
 if(turn){
  const w=unit((s.clock-s.melee.start)/.12),[tx,ty]=shoulder(hero,r.side);
  x=mix(x,tx,w);y=mix(y,ty,w);
  coil(c,x,y,quiet?.7:w,x>(hero.x+.5)*32?1:-1);
 }
 const pal=colors[r.beat],ready=!evade&&canBat(s);
 c.save();c.globalAlpha*=out((age-.045)/.11)*(1-fall);
 const theta=-.18+(quiet?0:Math.sin(5*t)*.65-.1*Math.sin(j*6));
 const crisp=ready&&sweetSpot(r,s.clock);
 if(keyed&&!turn&&t<1&&take<.4)wake(c,x,y,...path(unit(t-.25)),quiet,false);
 // Long pitches arc over the open pocket before another tap is legal.
 // A pair of raised leaves also distinguishes them in reduced motion.
 if(r.pitch>.65&&!primed){
  leaf(c,x+2,y-5,-1.42,.84);leaf(c,x-1,y-5,-1.04,.8);
 }
 if(r.pitch&&!primed&&s.clock<r.opens){
  c.save();c.globalAlpha*=.57;catchRing(c,u,v,1,0,false,quiet,pal);c.restore();
 }
 if(ready){
  const wait=unit((arrival-s.clock)/Math.max(.001,arrival-r.opens));
  catchRing(c,u,v,wait,j,crisp,quiet,pal);
  if(r.beat===2){
   leaf(c,x+8,y,-.58,1,ember);leaf(c,x-8,y,-1.77,1,ember);
  }
 }
 const size=1+.06*r.beat;
 nut(c,x,y,theta,keyed?Math.max(size,seedSize(tile)):size,r.beat,look,keyed);
 if(crisp)glint(c,x-7.5,y-7,5.4,honey,-.14);
 c.restore();
}
export function acornAir(c,s,p,quiet,marks,look=0,holdOff=false,keyed=false,tile=32){
 const r=s.acorn;
 if(r?.scene===s.scene){
  if(r.flight)outbound(c,r,s.clock,quiet,look,keyed,s.foes,tile);
  else{
   if(!holdOff&&r.target&&canBat(s)){
    const body=marks.find(m=>m.e.id===r.target);
    if(body){
     const [x,y]=point(body.where);
     if(clearFace(p,x+5,y+14)){
      leaf(c,x+5,y+14,.04,.87,colors[r.beat]);
      leaf(c,x+5,y+14,-1.82,.77,colors[r.beat]);
     }
    }
   }
   waiting(c,s,r,p,quiet,look,holdOff,keyed,tile);
  }
 }
 for(const ev of s.events){
  const hit=ev.type==='acornHit',bank=ev.type==='acornBank';
  if(!hit&&!bank&&ev.type!=='acornBat')continue;
  const t=(s.clock-ev.t)/Math.min(.32,ev.life);if(t<0||t>=1)continue;
  const lift=hit?contactLift(s.foes,ev.target,ev.t):0;
  const [x,y]=keyed&&ev.release?launched(ev.release):impactPoint(ev.at,ev.hull,ev.t,quiet,lift);
  const pal=ev.cross&&!hit?slip:colors[ev.beat-1];
  const k=quiet?.62:out(t),w=bank?15:ev.beat===3?18:12;
  c.save();c.globalAlpha*=unit((1-t)*1.6);
  if(!hit)glint(c,x,y,bank?10:7,pal,-.24);
  for(const sign of [-1,1]){
   const r=6+k*w;
   const lx=x+sign*r*.74,ly=y-r*.7+(quiet?0:t*t*8);
   if(clearFace(p,lx,ly))leaf(c,lx,ly,sign>0?-.62:-1.7,hit?.97:.84,pal);
   const gx=x-sign*r,gy=y+r*.39;
   if((bank||ev.crisp||ev.beat===3)&&!quiet&&clearFace(p,gx,gy))glint(c,gx,gy,3.4,pal,.16);
  }
  c.restore();
 }
}

// Keep the contact drawing, then let the defeated actor recede to a
// single glint. The shadow and the pick-up stay on the original tile.
export function homeRun(c,s,art,e,quiet){
 const age=s.clock-e.hitAt;
 if(quiet||e.hp||age<0||age>=.46)return false;
 const ev=s.events.find(a=>a.t===e.hitAt&&a.launch?.id===e.id);
 if(!ev)return false;
 const {dx,dy}=ev.launch,kind=e.kind,face=e.face,sheet=e.spec.sheet??'small';
 const w=FIELD_SIZE[kind]??COMPANION_SIZE[kind]??PATROL_SIZE[kind];
 if(!w||!art[sheet])return false;
 const u=unit((age-.025)/.365),travel=u*(1.54-.54*u);
 const [x,y]=point(ev.at),cx=x+dx*32*travel;
 const lift=kind==='drone'?7:kind==='drop'?2:e.hitLift??0;
 const cy=y-lift+dy*21*travel-27*(2-u)*u-8*u*(1-u);
 const foot=sheet==='patrols'?PATROL_FOOT:67/80;
 const scale=1-u**1.3*.93,turn=Math.sign(dx||dy);
 c.save();
 c.globalAlpha*=unit(1-u*2.7);
 oval(c,x,y+14,9,2.6,'#52384955');c.restore();
 if(u<1){
  c.save();c.translate(cx,cy);c.rotate(turn*1.45*u);
  c.scale(scale,scale);c.globalAlpha*=unit((1-u)*5);
  drawMonsterFrame(c,art[sheet],12,10,e.spec.row*4+facingColumn[face],-w/2,16-w*foot,w,w,
   {clock:s.clock,quiet,phase:'tumble',u,face,kind,foot});
  c.restore();
 }
 const gleam=unit((age-.286)/.174);
 if(gleam)glint(c,cx,cy,7.5*Math.sin(gleam*Math.PI),honey,-.18);
 return true;
}
