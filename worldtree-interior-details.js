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

// Keep the lamp and the wood on the same footprint as the note is opened.
// Only the paper flips. The unbroken seal can still be read at field scale.
export function letterTable(c,x,feet,scale=1,opening=0){
 c.save();c.translate(x,feet);c.scale(scale,scale);
 const b=brush(c);
 legs(b,19,14);
 b.box(-21,-18,42,15,3.8,'#915148',ink,1.2);
 b.box(-17,-12,34,7,1.8,'#c8764d',ink,.9);
 b.oval(1,-9,2.5,1.4,'#ffe59a','#8d4841');
 b.box(-23,-21,46,8,2.6,wood,ink,1.25);
 b.box(-23,-25,46,8.8,3.8,rim,ink,1.05);
 b.path('M-20-18H20 M-18-22H-6',null,'#ffe097',1.15);
 c.save();c.translate(-14,-22);
 b.oval(0,-6,11,13,'#ffca5940');
 b.path('M-2-14Q-4-20 0-19Q4-19 2-14',null,ink,1.3);
 b.box(-5.8,-14.5,11.6,14.5,4,'#ffa747',ink,1.24);
 b.oval(-.8,-7,3.4,5,cream);
 b.path('M-6-13Q-5-18 0-17Q6-17 6-13V-12H-6Z','#a45541',ink,1);
 b.box(-6.2,-2.1,12.4,4,1.7,'#be6842',ink,1);
 b.path('M-4-14L-1-15M-4-.7H1',null,'#ffdb79',1);
 c.restore();
 c.save();c.translate(6,-22);c.rotate(-.055);
 const u=Math.max(0,Math.min(1,opening)),v=u*u*(3-2*u);
 b.path('M-11-6L11-6L12 5L-12 5Z','#dfab78',ink,1.02);
 b.path('M-11 4L0-2L11 4Z','#ffe6ad','#bb7154',.88);
 const flap=3-16*v;
 b.path('M-11-5.7L0 '+flap+'L11-5.7Z',cream,'#a95f4b',.96);
 if(v<.46){
  b.oval(0,flap-1,2.6,2.4,'#cf4760',ink,.88);b.oval(-.7,flap-2,.9,.6,cream);
 }else{
  c.save();c.scale(1,(v-.46)/.54);
  b.path('M-10 3L-9-12Q0-14 9-12L10 2L2 4Q-4 2-10 3Z','#fff5cc','#8e5152',.95);
  b.path('M-6-9H6M-6-6H4M-6-3H1',null,'#b37e58',1.02);
  b.oval(6,-1,1.75,1.55,'#d75c69');c.restore();
 }
 c.restore();c.restore();
}

// The same fittings occur in the refuge, the archive and the underground
// court. Match the carved frame of the desk without darkening the books.
export function bookcase(c,x,y,k=1){
 c.save();c.translate(x,y);c.scale(k,k);
 const b=brush(c);
 b.oval(0,.4,24,3,shadow);
 b.box(-24,-42,48,43,3,'#925250',ink,1.3);
 b.box(-20,-39,40,34,1,'#572f44',ink,1);
 const spines=['#d35a58','#e6a355','#50938a','#985772','#cd7854','#598197'];
 for(let row=0;row<2;row++){
  const level=-24+row*17;
  for(let j=0;j<6;j++){
   const h=[12,9,13,11,10,13][(j+row*3)%6],u=j*6-18;
   c.save();c.translate(u,level);
   if((row?1:5)===j)c.rotate(row?.15:-.13);
   b.box(0,-h,5.6,h,1.3,spines[(j+row*2)%6],'#532b45',.75);
   b.box(.6,-h+1.3,4.4,1.3,.6,'#ffe5a5');
   if((row+j)%3)b.box(.6,-3.5,4.4,1.1,.5,'#eabb79');
   c.restore();
  }
  b.box(-21,level,42,3,1,'#d27d4b',ink,.82);
 }
 b.path('M-24-39L-25-42Q-24-45-18-45Q-12-52 0-46Q12-52 18-45Q25-45 25-42L24-39Z','#a95c47',ink,1.2);
 b.path('M-22-42H-11Q-7-46-4-44M5-44Q9-46 12-42H22M-22-35V-7M22-34V-9',null,rim,1.3);
 b.path('M-5-43L0-48L5-43L0-39Z','#ffcb73','#804041',1.1);
 b.box(-25,-4,50,4,1.7,'#b76b4f',ink,1.16);c.restore();
}
export function wallHanging(c,x,y,k=1){
 c.save();c.translate(x,y);c.scale(k,k);
 const b=brush(c);
 b.path('M-12-46H12L11-12L0-1L-11-12Z','#733e69','#4b304a',1.14);
 b.path('M-8-44H8L7-14L0-7L-8-14Z','#a45177');
 b.path('M-9-41V-14L0-5L9-14V-41',null,'#e3a568',1.24);
 b.box(-16,-48,32,3,1.45,'#bb7751','#5e3848');
 for(const a of [-15,15])b.oval(a,-46.5,2.6,2.6,'#ffca64',ink,.93);
 b.path('M-8-26Q-1-28 0-37Q2-28 8-26Q2-24 0-16Q-2-24-8-26Z','#ffce70',ink,1);
 b.path('M-3-26L0-31L3-26L0-22Z','#fff7cf');c.restore();
}
export function wallCandle(c,x,y,k=1){
 c.save();c.translate(x,y);c.scale(k,k);const b=brush(c);
 b.path('M0-1L-7-6L-8-20L0-27L8-20L7-6Z','#925054',ink,1.36);
 b.path('M0-5L-4-10H4Z',rim);
 b.oval(0,-23,13,14,'#ffb0382b');
 b.box(-5,-21,10,9,3,'#e9a054','#6c3543',1.2);
 b.box(-9,-15,18,4,1.9,'#f6be6b',ink,1.06);
 b.path('M-1-17C-11-20-4-28 0-34Q0-29 4-27Q11-20 2-17Z','#ff9747','#c46040',1);
 b.path('M-2-18Q-6-22 0-27Q5-22 2-18Z',cream);
 c.restore();
}
