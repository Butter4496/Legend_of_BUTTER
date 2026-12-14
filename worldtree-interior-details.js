import {brush} from './worldtree-field-miniatures.js?v=petal334';
const ink='#633c4e',wood='#b46b4b',rim='#edaa66',cream='#fff1c8',shadow='#4c233e50';

function legs(b,w,h){
 b.oval(0,1,w+3,4,shadow);
 for(const a of [-w,w-5]){
  b.box(a,-h,5,h+1,2,wood,ink,1.4);b.box(a+1,-h+1,1.6,h-3,.8,rim);
 }
}
export function bed(c,x,y,cot=false){
 c.save();c.translate(x,y);if(cot){c.scale(1.34,1);c.translate(0,-16);c.rotate(-Math.PI/2);c.translate(0,20);}
 const b=brush(c);
 legs(b,14,22);
 b.box(-15,-40,30,35,5,wood,ink,1.5);
 b.box(-12,-37,24,29,5,'#e8b780',ink);
 b.path('M-10 -34Q-4 -37 9 -34Q12 -33 10 -26Q0 -24 -10 -26Z',cream,'#ae7258',1.1);
 b.path('M-14 -24Q-6 -27 4 -24L14 -25L16 -8Q11 -4 9 -7L4 -5L-5 -8L-13 -6Z',cot?'#5c9a90':'#a46690',ink,1.3);
 b.path('M-13 -22Q-3 -25 5 -22L13 -23M-11 -10Q-3 -13 6 -10L13 -12',null,cot?'#c2e5b4':'#ffd093',1.8);
 b.path('M1 -21L5 -17L1 -13L-3 -17Z',cream);
 b.box(-15,-6,30,4,2,wood,ink);
 for(const a of [-14,14])b.oval(a,-7,2.6,3,rim,ink);
 c.restore();
}
export function writingDesk(c,x,y){
 c.save();c.translate(x,y);const b=brush(c);
 legs(b,16,26);
 b.box(-17,-59,34,30,3,wood,ink,1.5);
 b.box(-14,-55,28,19,2,'#694052');
 for(let i=-12;i<12;i+=5)b.box(i,-52+i%3,5,15-i%3,1,i%2?'#c78547':'#758c84',ink,1);
 b.box(-19,-39,38,5,2,rim,ink,1.5);
 b.box(-19,-29,38,12,3,wood,ink,1.5);
 b.box(-17,-28,34,8,2,rim);
 b.path('M-16 -31Q-8 -35 0 -31Q6 -35 14 -32L16 -22Q8 -24 0 -20Q-6 -24 -16 -21Z',cream,ink,1);
 b.path('M0 -31V-21M-12 -29H-4M-12 -27H-6M4 -28L11 -29M4 -26H9',null,'#b08065');
 b.box(-10,-16,20,5,1,wood,ink);b.oval(0,-14,2,1,cream);c.restore();
}
export function teaSet(c,x,y,table,north){
 c.save();c.translate(x,y);const b=brush(c);
 if(table){
  legs(b,13,15);b.oval(0,-13,18,9,wood,ink,1.3);
  b.oval(0,-16,18,9,rim,ink,1.3);b.oval(0,-16,15,7,'#fbc886');
 }else{
  legs(b,10,11);
  const back=()=>{
   b.box(-10,-22,20,14,5,wood,ink,1.3);
   b.box(-7,-20,14,9,3,'#75a58c',ink,1.1);
   b.oval(0,-16,2,1.6,cream);
  };
  if(north)back();
  b.box(-11,-12,22,11,4,rim,ink,1.4);
  b.box(-9,-11,18,7,3,'#97ba83','#804958');
  if(!north){c.translate(0,8);back();}
 }
 c.restore();
}
export function workshop(c,x,y,press){
 c.save();c.translate(x,y);const b=brush(c);
 legs(b,21,10);
 b.box(-24,-11,48,8,3,wood,ink,1.4);
 b.box(-23,-11,46,4,2,rim,ink,1.1);
 if(press){
  for(const a of [-17,12])b.box(a,-31,5,20,1.5,wood,ink,1.3);
  b.box(-20,-33,40,6,2,rim,ink,1.5);
  b.box(-3,-38,6,21,2,'#938691',ink,1.3);
  b.box(-11,-39,22,4,2,'#b7b3ad',ink,1.4);
  b.box(-11,-19,22,6,2,'#857c89',ink,1.2);
  b.box(-8,-14,16,3,1,'#abb766',ink);
 }else{
  b.path('M-9 -29V-36Q-9 -42 2 -42Q16 -42 16 -23',null,ink,5);
  b.path('M-9 -29V-36Q-9 -42 2 -42Q16 -42 16 -23',null,'#da904f',2.7);
  for(const [a,k] of [[-9,1],[15,.62]]){
   c.save();c.translate(a,-12);c.scale(k,k);
   b.oval(0,0,13,3,'#69617c',ink,1.5);
   b.path('M-4 -23H4V-18C20 -6 5 0 0 -1Q-20 -2 -4 -18Z','#b7e5d7',ink,1.4);
   b.oval(0,-8,8,5,'#ed6770');b.oval(-5,-12,2,3,cream);
   b.box(-5,-23,10,3,1,rim,ink);c.restore();
  }
 }
 c.restore();
}
export function fragments(c,x,y,scale=1){
 c.save();c.translate(x,y);c.scale(scale,scale);
 const b=brush(c);
 b.oval(1,1,27,5,shadow);
 for(const [a,d,r,t] of [[-14,-1,10,-.17],[4,-4,15,.25],[17,1,8,-.26],[-4,3,8,.1],[-25,5,3,-.2],[11,7,3,.2],[25,-5,4,.3]]){
  c.save();c.translate(a,d);c.rotate(t);c.scale(r/10,r/10);
  b.path('M-10 0L-8 -9L-2 -14L7 -11L10 -3L6 1Z','#705273','#50374e',1.2);
  b.path('M-8 -9L-2 -13L6 -10L2 -6L-6 -5Z','#ce9ca0');
  b.path('M-8 -8L-5 -4L2 -5L5 0H-9Z','#976e88');
  b.path('M-7 -9L-2 -12L4 -10',null,'#fed29e',1.2);
  c.restore();
 }
 c.restore();
}
