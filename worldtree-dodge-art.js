import {DODGE} from './worldtree-dodge.js?v=tempo385';
import {STAFF} from './worldtree-strikes.js?v=gale327';
import {wash,unit,honey} from './worldtree-effect-ink.js?v=ink368';

const cool=['#425875','#8ac6de','#eeffff'];
const ease=u=>u*u*(3-2*u);

// G cels carry the weight transfer. Keep the legacy transform available
// for the original sheets when the optional page is unavailable.
export function dodgePose(s,quiet){
 const d=s.dodge;
 if(!d||s.finisher||s.hook||s.motion?.dash||s.worn||s.leap||s.glide||s.clock<s.secretCaughtUntil)return null;
 const age=s.clock-d.start,hit=d.hit==null?Infinity:s.clock-d.hit;
 if(age<0||age>=DODGE.landing&&hit>=.32)return null;
 const side=d.face==='left'||d.face==='down'?1:-1;
 const apex=.09;
 const spring=age<apex?1-(1-age/apex)**2:1-ease(unit((age-apex)/(DODGE.landing-apex)));
 const hand=s.melee?unit((s.clock-s.melee.start)/STAFF.wind):0;
 const strength=spring*(1-ease(hand));
 const x=side*strength*(quiet?1.2:5.3),lift=strength*(quiet?1.8:6.1);
 return {age,hit,x,lift,side,airborne:age<DODGE.landing,angle:quiet?0:side*.086*strength};
}

export function dodgeWake(c,x,y,pose,quiet){
 const {age,side}=pose,u=unit(age/DODGE.landing);
 if(u>=1)return;
 c.save();c.translate(x,y);c.scale(side,1);
 c.globalAlpha*=.95*(1-ease(unit((u-.53)/.47)));
 // One thin crescent curls away from the planted foot, low enough to
 // keep the face, attack marks and incoming silhouettes clear.
 const spread=quiet?1:.64+.46*(1-(1-u)**3);
 c.scale(spread,spread);
 c.beginPath();c.moveTo(12,2);
 c.bezierCurveTo(-15,8,-26,-3,-10,-18);
 c.bezierCurveTo(-19,-4,-10,3,12,2);
 wash(c,cool[1],cool[0],.8);
 c.beginPath();c.moveTo(-15,-11);c.quadraticCurveTo(-21,1,1,3);
 wash(c,null,cool[2],.95);
 c.restore();
}

// A slip belongs to the player, even when the enemy passes in front.
// Draw only the resolved contact, never a dodge press or its cooldown.
export function dodgeSlip(c,event,age,p,quiet,{tile,offsetX,offsetY,frame}){
 if(age<0||age>=event.life)return;
 const u=age/event.life,scale=tile/32;
 const x=(p.x+.5)*tile+offsetX,y=(p.y+.88)*tile+offsetY;
 const size=Math.max(13,Math.min(16,Math.round(tile*.31)));
 const rise=quiet?0:event.counter?4:4*ease(unit(u/.52));
 const above=y-52*scale-size*.82,wide=size*1.65;
 const clear=(cx,cy)=>cx>wide&&cy>size&&cx<frame.viewport.width-wide&&cy<frame.viewport.height-size&&
  Object.values(frame.controls).every(r=>!r||cx+wide<r.left||cx-wide>r.right||cy+size<r.top||cy-size>r.bottom);
 const dx=event.from?event.from.x-event.at.x:0,side=dx>0?-1:1;
 // Stay clear of the tall boss silhouette on a short landscape display.
 // A strike from above uses the free shoulder instead of the enemy's feet.
 const blocked=event.from&&event.from.y<event.at.y-.3&&Math.abs(dx)<.8;
 let cx=x+(Math.abs(dx)>.1?side*Math.max(0,20-scale*10):0),cy=above;
 if(blocked||!clear(cx,cy)){
  const space=23*scale+wide;
  for(const dir of [side,-side]){
   const px=x+space*dir,py=y-39*scale;
   if(clear(px,py)){cx=px;cy=py;break;}
  }
 }
 if(!clear(cx,cy))return;
 c.save();c.translate((Math.round(cx)-offsetX)/scale,(Math.round(cy-rise)-offsetY)/scale);
 c.scale(1/scale,1/scale);
 c.globalAlpha*=1-ease(unit((u-.62)/.38));
 slipMark(c,size,event.counter);
 c.restore();
}

export function slipMark(c,size,counter=false){
 c.save();
 const label=counter?'반격':'회피';
 c.lineJoin='round';c.lineWidth=3.4;c.strokeStyle=counter?'#723e3c':'#334868';c.fillStyle=counter?honey[2]:'#d5faff';
 c.textAlign='center';c.textBaseline='middle';c.font=size+'px pop, sans-serif';
 c.strokeText(label,3,1);c.fillText(label,3,1);
 // The two trailing edges echo the blue button, clear of the weapon.
 c.translate(2-size,0);c.scale(size/16,size/16);
 if(counter){
  c.beginPath();c.moveTo(-5,-7);c.lineTo(-3,-2.5);c.lineTo(1,-1);
  c.lineTo(-3,1);c.lineTo(-5,6);c.lineTo(-7,1);c.lineTo(-11,-1);c.lineTo(-7,-2.5);
  c.closePath();wash(c,honey[1],honey[0],1.15);c.restore();return;
 }
 c.beginPath();c.moveTo(-1,-5);c.quadraticCurveTo(-7,-5,-12,-1);
 c.quadraticCurveTo(-5,-3,-2,-1);c.closePath();wash(c,'#c4f5ff',cool[0],1.1);
 c.beginPath();c.moveTo(-2,1);c.quadraticCurveTo(-6,1,-9,5);
 c.quadraticCurveTo(-5,3,-2,4);c.closePath();wash(c,'#8bd3ed',cool[0],1.1);
 c.restore();
}

export function dodgeFooting(c,p,arrival,quiet,tile=36){
 // The narrow arc is an early warning. Only the live dodge window
 // opens the second curl and lights both tips beside the feet.
 const ready=arrival.now,u=arrival.phase;
 const size=Math.max(1,Math.min(1.32,35/tile));
 const spread=(quiet?16:22-6*ease(u))+2*(size-1);
 c.save();c.translate((p.x+.5)*32,(p.y+.88)*32);
 c.globalAlpha*=ready?1:.91+.09*ease(u);
 dodgeWings(c,ready,spread,size,quiet?0:-.36*(1-u));
 c.restore();
}

export function dodgeWings(c,ready,spread,size=1,tilt=0){
 for(const sign of [-1,1]){
  c.save();c.scale(sign,1);c.translate(spread,-2);c.scale(size,size);
  if(tilt)c.rotate(tilt);
  if(!ready){
   // The folded blue edge tucks into the gold tips of the open wings.
   c.beginPath();c.moveTo(-6,3);
   c.quadraticCurveTo(1,8,9,-3);c.quadraticCurveTo(7,8,-6,5);
   c.closePath();wash(c,'#72bbde',cool[0],.9);
  }
  c.beginPath();c.moveTo(-5,3);
  c.quadraticCurveTo(2,2,8,-2);c.quadraticCurveTo(6,6,-5,3);
  c.closePath();wash(c,ready?honey[2]:cool[2],cool[0],.9);
  if(ready){
   c.beginPath();c.moveTo(-6,2);c.bezierCurveTo(-1,1,2,-5,8,-8);
   c.quadraticCurveTo(5,-5,5,-2);c.quadraticCurveTo(1,2,-6,2);
   c.closePath();wash(c,'#a7ebff',cool[0],1.05);
   c.translate(6,-5);
   c.beginPath();c.moveTo(0,-4);c.lineTo(1.2,-1);c.lineTo(4,0);c.lineTo(1.2,1);
   c.lineTo(0,4);c.lineTo(-1.2,1);c.lineTo(-4,0);c.lineTo(-1.2,-1);
   c.closePath();wash(c,honey[2],honey[0],.94);
  }
  c.restore();
 }
}
