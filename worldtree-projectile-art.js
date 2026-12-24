import {unit,wash,oval} from './worldtree-effect-ink.js?v=ink368';

// Local +x is the real direction of flight. Use the same single point on
// hostile rounds, a fork on a return and the crest's facet on crown shots.
// The small-screen floor applies to the paint, never to range or collision.
const cream='#fff8d9',warm='#60273e',cool='#254650';
export const shotSize=tile=>Math.max(.86,Math.min(1.84,27/tile));

export function flightTail(c,returned,gold=false,span=18){
 if(span<4)return;
 const ink=returned?cool:warm;
 c.beginPath();
 c.moveTo(0,-3.9);
 if(returned){
  c.lineTo(-span,-6);c.lineTo(-span*.56,0);c.lineTo(-span,6);
 }else c.lineTo(-span,0);
 c.lineTo(0,3.9);c.closePath();
 wash(c,null,cream,3.25);
 wash(c,returned?'#46cdb5':gold?'#f99624':'#f55448',ink,1.54);
}

export function crownFlight(c,returned,tile){
 const ink=returned?cool:warm,scale=shotSize(tile);
 c.save();c.scale(scale,scale);
 flightTail(c,returned,true);
 c.beginPath();c.moveTo(9,0);c.lineTo(0,7);c.lineTo(-8,0);c.lineTo(0,-7);c.closePath();
 wash(c,null,cream,3.8);wash(c,returned?'#64e5c9':'#ffcd32',ink,1.8);
 c.beginPath();c.moveTo(7,0);c.lineTo(0,5.8);c.lineTo(-6.5,0);c.closePath();
 wash(c,returned?'#199589':'#e57b24');
 c.beginPath();c.moveTo(4.6,0);c.lineTo(0,2.7);c.lineTo(-3.8,0);c.lineTo(0,-3.1);c.closePath();
 wash(c,'#ffffe9');c.restore();
}

export function fieldRound(c,x,y,dx,dy,progress,returned,quiet,tile){
 const angle=Math.atan2(dy,dx),scale=shotSize(tile);
 // Grow the tail only behind the distance actually travelled. The first
 // round retains its separate barrel even when its twin is still charging.
 const span=Math.min(unit(progress)*Math.hypot(dx,dy)/scale,quiet?11:16);
 c.save();c.translate(x,y);c.rotate(angle);c.scale(scale,scale);
 flightTail(c,returned,false,span);
 c.restore();
 const rx=4.85*scale,ry=4.3*scale;
 oval(c,x,y,rx,ry,cream,cream,3.65*scale,angle);
 oval(c,x,y,rx,ry,returned?'#48d9bd':'#ff5842',returned?cool:warm,1.65*scale,angle);
 oval(c,x,y-.46*scale,rx*.46,ry*.49,cream,null,0,angle);
}
