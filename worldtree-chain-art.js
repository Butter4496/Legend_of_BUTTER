import {unit,out,wash,oval,glint,honey,rose} from './worldtree-effect-ink.js?v=ink368';
import {DIRECTIONS} from './worldtree-world.js?v=relic23';
import {groundPixel} from './worldtree-patrol.js?v=volley252';
import {CHAIN} from './worldtree-follow-through.js?v=chain395';

// The same small paw appears by the target, on Attack and in the controls.
// A full ring means there is time to lift the thumb and tap again.
const palette=n=>n===CHAIN.limit?rose:honey;
function paw(c,fill){
 for(const i of [-1,1]){
  oval(c,4.45*i,-.88,1.28,1.76,fill,null,0,.54*i);
  oval(c,1.73*i,-3.55,1.45,1.94,fill,null,0,.2*i);
 }
 c.beginPath();c.moveTo(0,4.25);
 c.bezierCurveTo(-6,6.45,-5.22,1.95,-2.98,.99);
 c.bezierCurveTo(-1.68,-1.45,1.68,-1.45,2.98,.99);
 c.bezierCurveTo(5.22,1.95,6,6.45,0,4.25);wash(c,fill);
}
export function pawBadge(c,beat,part=1){
 const [edge,tint,cream]=palette(beat);
 oval(c,0,.6,9,9,edge,edge,.94);
 oval(c,0,0,8.7,8.7,tint,edge,.94);
 c.beginPath();c.arc(0,0,7.6,-Math.PI/2,Math.PI*(2*unit(part)-.5));
 wash(c,null,cream,1.45);
 c.save();c.rotate(beat===1?-.22:.22);paw(c,edge);c.restore();
 if(beat===CHAIN.limit)glint(c,6.65,-6.6,3.65,honey,.12);
}

export function chainMark(c,s,hero,mark,bodies,quiet){
 const body=bodies.find(b=>b.e.id===mark.id);
 if(!body)return;
 const p=groundPixel(body.where),h=groundPixel(hero);
 // Stay off the face and the incoming attack symbol. Prefer the outer
 // shoulder, and move to the other side if that would hide a neighbour.
 let side=p.x<h.x?-1:1;
 if(bodies.some(b=>b!==body&&Math.abs((b.where.x-body.where.x)*32-side*17)<20&&
     Math.abs(b.where.y-body.where.y)<.67))side=-side;
 const age=s.clock-mark.start-CHAIN.opens,part=1-unit(age/(CHAIN.until-CHAIN.opens));
 const appear=quiet?1:.78+.22*out(age/.075);
 c.save();c.translate(p.x+side*17,p.y-(body.e.kind==='drone'?21:9));
 c.scale(appear,appear);pawBadge(c,mark.beat,part);c.restore();
}

export function chainWake(c,e,age,quiet){
 if(quiet||age<0||age>=e.life)return;
 const u=unit(age/e.life),[dx,dy]=DIRECTIONS[e.face],p=groundPixel(e.at),colors=palette(e.beat);
 c.save();c.translate(p.x,p.y);c.rotate(Math.atan2(dy,dx));
 c.globalAlpha*=.83*(1-u*u);
 // One print for each planted foot. No ghost copies of the character.
 c.save();c.translate(2,e.foot?3:-3);c.rotate(Math.PI/2+(e.foot?.22:-.22));
 c.scale(.66,.56);paw(c,colors[2]);c.restore();
 const lead=4+out(u/.45)*24;
 for(const sign of [-1,1]){
  c.beginPath();c.moveTo(2+u*12,sign*6);
  c.quadraticCurveTo(14,sign*10,lead,sign*4);
  c.quadraticCurveTo(15,sign*8,2+u*12,sign*6);
  wash(c,colors[2],colors[0],.57);
 }
 c.restore();
}

// Bend a short accent out of the real hit point. Keep the regular impact
// sprite in the centre, including when the target moves during the stroke.
export function chainFlick(c,e,age,quiet,lift=0){
 const u=unit(age/.27);
 if(u>=1||quiet)return;
 const at=groundPixel(e.at),from=groundPixel(e.from),[dx,dy]=DIRECTIONS[e.face],colors=palette(e.beat);
 const finish=e.beat===CHAIN.limit;
 // On the edge of the swing, bridge the last part of the arc between
 // Butter's weapon and the actual side of the moving target.
 const ax=from.x+dx*29,ay=from.y-16+dy*24;
 const bx=at.x-dx*6,by=at.y-(e.hull?25:15)-lift-dy*5;
 const length=Math.hypot(ax-bx,ay-by);
 if(!e.ranged&&length>11&&u<.65){
  c.save();c.translate(ax,ay);c.rotate(Math.atan2(by-ay,bx-ax));
  c.scale(1,(dx*(by-ay)-dy*(bx-ax)>0?-1:1));
  c.globalAlpha*=.94*(1-unit(u/.65)**2);
  const a=u*length;
  c.beginPath();c.moveTo(a,0);
  c.quadraticCurveTo(length*.48,11,length,0);
  c.quadraticCurveTo(length*.48,2,a,0);
  wash(c,colors[1],colors[0],.75);
  c.beginPath();c.moveTo(a,0);c.quadraticCurveTo(length*.48,5,length,0);
  wash(c,null,colors[2],1.5);c.restore();
 }
 c.save();c.translate(at.x,at.y-(e.hull?25:15)-lift);
 c.rotate(Math.atan2(dy,dx));c.scale(1,finish?1:-1);
 c.globalAlpha*=1-u*u;
 const k=out(u),r=5+k*(finish?17:13);
 c.beginPath();c.moveTo(-6+2*k,-r*.36);
 c.quadraticCurveTo(r*.72,-r*.39,r*.62,r);
 c.quadraticCurveTo(r*.37,-r*.18,-6+2*k,-r*.36);
 wash(c,colors[1],colors[0],.73);
 glint(c,r*.62,r,(finish?5.5:3.8)*(1-u*.55),colors,.32);
 if(finish)glint(c,r*.91,r*.38,3.8*(1-u*.55),honey,-.15);
 c.restore();
}
