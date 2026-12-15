// Inlaid details sit below the actors. Keep the symbols on their original
// interaction tiles; use the same stitching and bevels when they light up.
import {brush} from './worldtree-field-miniatures.js?v=petal334';
const bronze='#714856',sun='#fff0ba',shadow='#341e4933';

export function quietCloth(c,x,y,lit){
 c.save();c.translate(x,y);
 const b=brush(c),edge=lit?'#35556a':'#593d5b',trim=lit?'#e8ffcf':'#f0c385';
 b.oval(0,4,13.5,5.5,shadow);
 // A furled upper edge, flared tails and a stitched, sleeping eye.
 b.path('M-9 -6Q0 -8 9 -6Q9.5 -1 13 5Q14 7 11 7L7 6Q3 9 0 7Q-4 9 -7 6Q-15 9 -12 4Q-9 0 -9 -6Z',
  lit?'#497e84':'#866287',edge,.94);
 b.path('M-8 -5Q-5 -2 -10 5L-6 4Q-3 7 0 5Q4 7 7 4L11 5Q7 -1 8 -5Q0 -3 -8 -5Z',lit?'#76cbb7':'#bd8faa');
 b.path('M-5 -5Q-4 0 -7 5L-5 4Q0 8 5 4L8 5Q5 1 5 -5Z',lit?'#519899':'#956e9b');
 b.path('M-11 5Q-8 5 -7 4Q-3 7 0 5.6Q3 7 7 4Q8 5 11 5',null,trim,.82);
 b.path('M-9 -6C-11 -6 -11 -3 -9 -3Q0 -4.5 9 -3C12 -3 11 -6 9 -6Q0 -8 -9 -6Z',
  lit?'#b2f2d0':'#dfafbb',edge,.8);
 b.path('M-8 -5Q-5 -6 -1 -5.8',null,'#fff5cd',.9);
 b.path('M-4.3 -.8Q0 3.2 4.3 -.8M-2.7 .6L-3.7 1.8M2.7 .6L3.7 1.8M0 1.2V2.9',null,trim,1.07);
 if(lit){
  b.path('M-12 4Q-9 -1 -9 -3M12 4Q9 -1 9 -3M-9 -6Q0 -8 9 -6',null,'#baffd7',1.12);
  b.path('M0 -10Q.6 -6 3.7 -5Q1 -4 0 -1Q-1 -4 -3.7 -5Q-.6 -6 0 -10Z','#fffbd0',edge,.68);
 }
 c.restore();
}
export function quietThread(c,x,y,progress){
 c.save();c.lineCap='round';
 // Grow from both sides towards the front of the feet.
 for(const side of [-1,1]){
  c.save();c.translate(x,y);c.scale(side,1);c.beginPath();
  c.ellipse(0,0,13,5,0,-.6,-.6+progress*(Math.PI/2+.6));
  c.strokeStyle='#426169';c.lineWidth=2.5;c.stroke();
  c.strokeStyle='#dcffcf';c.lineWidth=1.24;c.stroke();c.restore();
 }
 c.restore();
}

export function eyePupil(c,x,y,dx,dy,asleep){
 // Follow the existing eye stone's iris, including its brief turn cue.
 c.save();c.translate(x,y-13);
 const b=brush(c);
 b.oval(0,0,6.4,8.35,asleep?'#7da396':'#d98356','#623f51',.84);
 b.oval(0,-1.4,5.7,6.5,asleep?'#aed5ae':'#ffd984');
 if(asleep)b.path('M-4 0Q0 4 4 0',null,'#3f495a',1.25);
 else{
  c.translate(dx*3.25,dy*3);
  b.oval(0,0,2.7,4.66,'#562f4c');
  b.oval(-.7,-2.2,1.24,1.46,'#fffbda');
 }
 c.restore();
}

export function floorSocket(c,x,y,lit){
 c.save();c.translate(x,y);
 const b=brush(c),metal=lit?'#80d7bc':'#d59965',edge=lit?'#e9ffcb':sun;
 b.oval(0,1,14.6,7.9,shadow);
 b.oval(0,0,14,7.2,'#9b6458',bronze,.82);
 b.oval(0,-1,13.9,6.8,metal,bronze,.8);
 b.oval(0,-1,10.7,4.8,lit?'#497978':'#714755',bronze,.8);
 b.path('M-12 -3Q-10 -6 -3 -6.6M6 4.1Q9 3.6 11 2',null,edge,.95);
 b.path('M-4 -.5L0 -3.4L4 -.5L0 1.8Z',metal,edge,.62);
 for(const d of [-1,1]){
  c.save();c.scale(d,1);
  b.box(12,-5,4,8.4,1.55,'#b48467',bronze,.86);
  b.oval(14,-1.3,1.32,1.65,lit?'#e0ffbf':'#ffe5aa');c.restore();
 }
 c.restore();
}

export function tiePlate(c,x,y){
 c.save();c.translate(x,y);const b=brush(c);
 b.oval(0,1.4,10.8,5.8,shadow);
 b.oval(0,.4,10.3,5.6,'#b17764',bronze,.8);
 b.oval(0,-.8,10.1,5.6,'#e9bc81',bronze,.74);
 b.oval(0,-.8,6.5,3.65,'#75475d',bronze,.75);
 b.oval(0,.35,4.5,1.7,'#493648');
 b.path('M-8 -2Q-6 -5 -1 -5M5 3L7 2',null,sun,1.1);
 c.restore();
}

export function jumpStone(c,x,y){
 c.save();c.translate(x,y);const b=brush(c);
 b.box(-14,-11.8,28,23.6,5,'#b67456','#825657',.84);
 b.box(-11.8,-9.5,23.6,18.6,4,'#d29664','#ffdb9b',.75);
 for(const d of [-1,1]){
  c.save();c.scale(d,1);
  b.path('M7 -12H10Q14 -12 14 -7V-4L11 -6Q11 -9 8 -9Z','#f0bc73',bronze,.76);
  b.path('M7 12H10Q14 12 14 7V4L11 6Q11 9 8 9Z','#f0bc73',bronze,.76);
  b.path('M9 -11Q13 -11 13 -7',null,sun,1);c.restore();
 }
 c.restore();
}

export function prismLine(c,a,b){
 c.save();c.lineCap='round';c.beginPath();c.moveTo(...a);c.lineTo(...b);
 c.lineWidth=3.4;c.strokeStyle='#ac785c';c.stroke();
 c.lineWidth=1.85;c.strokeStyle='#f5bf72';c.stroke();
 c.lineWidth=.74;c.strokeStyle='#fff6c8';c.stroke();c.restore();
}

export function prismTrack(c,left,right,y,step){
 c.save();c.translate(left,y);
 const b=brush(c),w=right-left;
 b.box(-step*.38,-8,w+step*.76,16,4,'#c3986c','#b48465',.84);
 for(let x=0;x<=w;x+=step){
  b.box(x-2.75,-9.3,5.5,18.6,2.1,'#e1ae74',bronze,.73);
  b.box(x-1.3,-8.6,1.38,17,1,sun);
 }
 for(const dy of [-5,5]){
  b.box(-step*.36,dy-1.45,w+step*.72,2.9,1.4,'#aa7471',bronze,.74);
  b.box(-step*.34,dy-1,w+step*.68,1.25,.7,'#ffe4a1');
 }
 for(const x of [0,w/2,w])b.oval(x,0,1.55,1.4,sun,'#98645f',.77);
 c.restore();
}

export function prismSeat(c,x,y){
 c.save();c.translate(x,y);const b=brush(c);
 b.oval(0,1,13.8,8.1,shadow);
 b.oval(0,0,13.2,7.75,'#ae7360',bronze,.83);
 b.oval(0,-1,13.1,7.35,'#f8c071',bronze,.7);
 b.oval(0,-.8,10.35,5.8,'#946175',sun,.7);
 b.path('M-7 -1L0 -5L7 -1L0 3Z','#644763','#f5c280',1);
 b.path('M-10 -5Q-6 -8 0 -7.4M6 4.5L9 3',null,sun,1);
 c.restore();
}

export function alcoveBars(c,x,y,glass){
 c.save();c.translate(x,y);
 const b=brush(c),edge=glass?'#688488':bronze,body=glass?'#abddd7':'#876572',light=glass?'#f5fff0':'#dec0a0';
 b.oval(0,3,16,3.55,shadow);
 b.box(-15,.2,30,4.5,2.2,body,edge,.87);
 b.box(-14,.8,28,1.45,.69,light);
 for(const a of [-10,0,10]){
  b.box(a-2.1,-28,4.2,30,1.9,body,edge,.88);
  b.box(a-1.42,-26,1.16,25,.58,light);
  b.box(a-3,-2.5,6,5,1.55,glass?light:'#e4aa6b',edge,.8);
 }
 b.box(-15,-26,30,5,2.3,glass?'#8fb8bd':'#e1a565',edge,.93);
 b.box(-14,-25,28,1.4,.7,glass?light:sun);
 b.path('M0 -30L5 -24L0 -18L-5 -24Z',glass?light:'#f9d48f',edge,.86);
 b.path('M0 -27L2.45 -24L0 -21L-2.45 -24Z',glass?'#6db1b2':'#a45461');
 c.restore();
}

// A missing span reveals the actual vault background. The bridge appears
// only on the cells the same collision query has made walkable.
export function spanTile(c,x,y,wood,vertical){
 c.save();c.translate(x,y);
 if(vertical)c.rotate(Math.PI/2);
 const b=brush(c);
 if(wood){
  plankSpan(c,(x+y)/32);
 }else{
  b.box(-16,-15,32,30,4,'#77618a','#493d63',.85);
  b.box(-15,-14.6,30,27.8,3.9,'#a19ec9','#efffcd',.83);
  b.path('M-14 -9Q-14 -13 -10 -13H11M-12 10H9',null,'#dadff2',.88);
  b.path('M-7 0Q-1 -1 0 -6Q1 -1 7 0Q1 1 0 6Q-1 1 -7 0Z','#c4f5cd','#7a7295',.78);
 }
 c.restore();
}

// Shared by bow landings and rope crossings. Each 8-unit plank still
// arrives on the same frame, including bottom-up vertical crossings.
export function plankSpan(c,seed,planks=Infinity){
 if(planks<=0)return;
 c.save();const b=brush(c);
 for(let i=0;i<4;i++){
  const age=planks-i;if(age<=0)break;
  const n=(seed*3+i*7)%5;
  c.save();c.translate(-12+8*i,-Math.max(0,3-age)*2);
  b.box(-4.1,-13.7,8.2,28.4,1.55,'#934e4c',bronze,.78);
  b.box(-3.55,-13.35,7.1,26.5,1.4,n<2?'#d39262':n<4?'#e2a16c':'#c88159');
  b.box(-3.2,-12.5,.9,23.8,.45,'#ffda8c');
  if(n===2){
   b.oval(.6,.1,1.44,3.18,null,'#b3694f',.73,.08);
   b.oval(.7,.4,.67,1.6,'#ae6852');
  }else if(n!==4){
   b.path(n%2?'M1 -7Q-.7 -3 .7 2L1 6':'M-1 -5Q1 1 0 6',null,'#ac604c99',.78);
  }
  c.restore();
 }
 // Stop both lashings at the leading board while it unrolls.
 const length=Math.min(4,Math.ceil(planks))*8;
 for(const d of [-1,1]){
  c.save();c.scale(1,d);
  b.box(-16.1,9.1,length+.2,3.15,1.4,'#d39860',bronze,.76);
  b.box(-16,9.7,length,.94,.45,sun);
  for(const a of [-12,12])if(a<length-16)b.oval(a,10.6,1.53,1.6,'#ffce7d',bronze,.68);
  c.restore();
 }
 c.restore();
}
