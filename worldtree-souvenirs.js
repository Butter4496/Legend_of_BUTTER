// Small drawings in Butter's notebook, also used at miniature scale on the
// visitor's clothes. Local warm/cool inks follow the material of each pin.
import {oval,wash} from './worldtree-effect-ink.js?v=ink368';
import {trips} from './worldtree-promises.js?v=promise407';

const berry='#973c4b',cream='#fff4c9',green='#466750',water='#3e6573',earth='#765248';
const palette={
 erpin:['#a04f52','#f8b390','#fce3b9'],naia:['#386a78','#79d5cd','#e5f4d2'],
 gabia:['#755246','#d0966d','#ffe4af'],ifrit:['#9e4642','#ff9955','#ffe28a']
};
export const tints=id=>palette[id]??palette.erpin;
function leaf(c,x,y,a,size=1){
 c.save();c.translate(x,y);c.rotate(a);c.scale(size,size);
 c.beginPath();c.moveTo(0,0);c.quadraticCurveTo(-7,-1,-6,-8);c.quadraticCurveTo(1,-6,0,0);
 wash(c,'#9ac167',green,1.25);c.restore();
}
export function pebble(c,x,y,w,h,fill,ink=earth){
 c.beginPath();c.moveTo(x-w,y);
 c.bezierCurveTo(x-.78*w,y-1.32*h,x+.52*w,y-1.42*h,x+w,y-.12*h);
 c.bezierCurveTo(x+1.4*w,y+h,x-1.05*w,y+1.19*h,x-w,y);
 wash(c,fill,ink,1.15);
 oval(c,x-w*.31,y-h*.46,w*.27,h*.22,'#fff3c5',null,0,-.23);
}
export function souvenir(c,key,x=0,y=0,size=1,angle=0){
 c.save();c.translate(x,y);c.scale(size,size);c.rotate(angle);
 c.lineCap='round';c.lineJoin='round';
 switch(key){
 case 'cake':
  c.beginPath();c.moveTo(-8,-1);
  c.bezierCurveTo(-8,-8,7,-9,8,-2);c.bezierCurveTo(9,2,3,10,0,10);
  c.bezierCurveTo(-4,10,-8,3,-8,-1);wash(c,'#e95b65',berry,1.35);
  c.beginPath();c.moveTo(-7,1);c.bezierCurveTo(-8,-7,3,-7,5,-2);c.bezierCurveTo(5,2,-4,6,-7,1);wash(c,'#ff8680');
  for(const [u,v] of [[-5,0],[-1,-2],[4,0],[-2,4],[2,5]])oval(c,u,v,.68,1.12,cream);
  leaf(c,.1,-5,0,.8);leaf(c,-1,-5,1.63,.85);leaf(c,0,-6,-1.02,.65);
  break;
 case 'ripple':
  c.beginPath();c.moveTo(0,-10);c.bezierCurveTo(1,-6,7,-3,7,3);
  c.bezierCurveTo(7,12,-7,12,-7,3);c.bezierCurveTo(-7,-2,-2,-5,0,-10);
  wash(c,'#54b7ce',water,1.3);oval(c,-.3,2.2,5.55,5.25,'#a7eee1');
  oval(c,-2.35,.22,1.45,2.3,'#fffeea',null,0,.47);oval(c,.6,5.5,.9,.62,cream);
  break;
 case 'lily':
  c.beginPath();c.moveTo(0,1);c.quadraticCurveTo(0,12,5,7);wash(c,null,earth,2);
  c.beginPath();c.moveTo(-10,3);c.bezierCurveTo(-9,-9,5,-11,10,0);
  c.quadraticCurveTo(7,-1,5,2);c.quadraticCurveTo(1,0,-2,4);
  c.quadraticCurveTo(-6,1,-10,3);wash(c,'#9bcc72',green,1.4);
  c.beginPath();c.moveTo(-2,1);c.quadraticCurveTo(-1,-5,1,-6);c.lineTo(4,-.7);wash(c,null,'#e5f5a3',1.3);
  oval(c,-3,-5.5,2.25,2.25,'#c7fcff',water,.8);break;
 case 'pebble':
  pebble(c,0,6,9,4,'#b37c60');pebble(c,-.8,.1,6.6,3.65,'#edb877');pebble(c,1,-5.5,4,3.1,'#ffdf96');
  break;
 case 'hush':
  oval(c,0,-6,2.85,3.3,null,earth,1.4);
  oval(c,0,6,3,3.6,'#a76749',earth,1.25);
  c.beginPath();c.moveTo(-7,1);c.bezierCurveTo(-6,-9,6,-9,7,1);
  c.quadraticCurveTo(8,3,9,4);c.bezierCurveTo(7,7,-7,7,-9,4);c.closePath();
  wash(c,'#ebab55',earth,1.28);oval(c,-2.9,-1.35,1.35,2.76,cream,null,0,.54);
  c.beginPath();c.moveTo(-7,2.5);c.quadraticCurveTo(0,4.5,7,2.5);wash(c,null,cream,1.17);break;
 case 'toast':
  c.beginPath();c.moveTo(-2,-9);c.bezierCurveTo(1,-6,9,-5,9,2);
  c.bezierCurveTo(10,11,-10,11,-9,2);c.quadraticCurveTo(-9,-3,-2,-9);
  wash(c,'#ca6941','#703d40',1.45);
  c.beginPath();c.moveTo(-8,4);c.quadraticCurveTo(1,1,8,4);c.quadraticCurveTo(2,12,-8,5);
  wash(c,'#ffcc73');oval(c,-3,-2,1.22,2.67,'#ffe3a0',null,0,.68);break;
 case 'ember':
  c.beginPath();c.moveTo(-2,-10);c.quadraticCurveTo(4,-7,5,-2);
  c.lineTo(7,-5);c.bezierCurveTo(13,6,4,10,-1,9);c.bezierCurveTo(-9,9,-11,1,-6,-5);
  c.lineTo(-5,-1);c.quadraticCurveTo(-1,-4,-2,-10);wash(c,'#f68042','#923e3f',1.32);
  oval(c,0,3.4,5.8,4.25,'#ffdf77');
  for(const a of [-2.5,2.5]){
   c.beginPath();c.moveTo(a-1,3);c.quadraticCurveTo(a,4.5,a+1,3);wash(c,null,'#943f40',1.1);
  }
  break;
 case 'bun':
  oval(c,0,1,10,6.85,'#ce7847',earth,1.4);oval(c,0,-.4,9,5.1,'#ffc069');
  for(const a of [-4,0,4])oval(c,a,-2,1.1,a?2.8:3.7,'#ffecab',null,0,.45);
  break;
 case 'apple':
  c.beginPath();c.moveTo(-6,-5);c.bezierCurveTo(-11,-2,-8,9,-2,8);c.quadraticCurveTo(0,7,2,8);
  c.bezierCurveTo(8,10,12,-2,6,-5);c.quadraticCurveTo(4,-7,0,-5);c.quadraticCurveTo(-4,-7,-6,-5);
  wash(c,'#f57562',berry,1.4);leaf(c,0,-5,1.52,.85);oval(c,-4.3,-1,1.58,2.21,cream,null,0,.47);break;
 }
 c.restore();
}
// An open pencil loop, with a little drawing on the margin. Keep the
// heart / exit mark in the middle visible and clickable.
export function circlePlace(c,key,x,y,size=1,side=1){
 const [ink]=tints(trips[key].id);
 c.save();c.translate(x,y);c.scale(size,size);c.lineCap='round';
 c.beginPath();c.ellipse(0,0,14,10,.18,-3.03,3.45);
 wash(c,null,'#fffbdb',3.5);wash(c,null,ink,1.25);
 c.beginPath();c.moveTo(-14,-1);c.quadraticCurveTo(-11,-13,4,-10);
 wash(c,null,ink,.85);
 const dx=15*side;
 oval(c,dx,-10,8.2,8,'#fff9d9',ink,.95);souvenir(c,key,dx,-10,.65,.21*side);
 c.restore();
}
