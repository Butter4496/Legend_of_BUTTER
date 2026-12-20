import {brush} from './worldtree-field-miniatures.js?v=petal334';
import {knotted,KNOT_TIME} from './worldtree-charms.js?v=bag390';

// 40-unit metal and cloth pins, reused on the field and on the sewn bag.
const ink='#744554',shine='#fff7d3',brass='#915049';
function bell({path,oval}){
 path('M-3 -10 C-9 -19 5 -22 3 -12 L1 -9 M-1 -12 Q-3 -18 1 -15 L1 -11','#f6b557',brass,1.3);
 path('M-3 -10 Q-11 -17 -18 -11 Q-17 -1 -4 -5Z','#75ac80','#4b6853',1.25);
 path('M-4 -9 Q-12 -11 -16 -10 Q-11 -14 -4 -9','#d2df8c');
 path('M2 -9 C4 -17 14 -16 16 -14 Q14 -4 3 -6Z','#90c37c','#526649',1.25);
 path('M5 -8 Q7 -12 14 -13',null,'#e4ee9d',1.35);
 path('M-12 -2 C-13 10 -7 12 -2 15 Q0 19 2 15 C7 13 14 9 12 -2Z','#df7a48',brass,1.55);
 path('M-11 -2 Q-11 10 -2 12 Q9 12 10 -1','#ffbd52');
 path('M-9 -1 Q-10 8 -5 10 L-3 -1','#ffe897');
 path('M-11 6 Q0 12 11 6 M0 9 L0 14',null,brass,1.2);
 oval(0,8.4,2,2.25,'#7b4647');oval(3,4.1,1,1,'#fff8cb');
 path('M-14 -1 Q-15 -10 -1 -11 Q12 -11 14 -3 Q15 1 12 0 Q0 -3 -12 1 Q-14 1 -14 -1Z','#a55e48',ink,1.3);
 path('M-13 -2 Q-9 -14 10 -7 Q4 -8 4 -4 Q-4 -5 -13 -2','#cf8852');
 path('M-9 -5 L-6 -6.5 M-2 -7 L.2 -7 M5 -6 L6 -5',null,'#ffe1a0',1.7);
 oval(-7,2,1.9,1.3,shine,null,0,-.5);
}
function knot({path,oval}){
 path('M-6 -1 Q-8 7 -14 11 L-8 11 L-7 16 Q0 12 0 3 L7 15 L9 11 L15 11 Q8 3 7 -3Z','#bc525b',ink,1.35);
 path('M-10 10 L-6 7 L-4 9 L-6 13 M5 5 L12 10 L8 9 L7 12','#f58b76');
 for(const sign of [-1,1]){
  const x=n=>n*sign;
  path('M0 -3 C'+x(5)+' -13 '+x(15)+' -15 '+x(16)+' -9 Q'+x(17)+' -2 '+x(14)+' 3 Q'+x(12)+' 7 0 1Z','#ef7968',ink,1.3);
  oval(x(10),-6.6,4.4,2.9,'#ffa486',null,0,sign*-.47);
  path('M0 0 Q'+x(13)+' -3 '+x(13)+' 2 Q'+x(11)+' 5 0 0','#ae4456');
  oval(x(12),-9.1,2.4,.96,shine,null,0,sign*-.3);
 }
 oval(0,-1,5.6,5.8,'#f6ad53',ink,1.3);
 oval(0,-1.7,4.1,4.1,shine);oval(.3,-1.1,3,3,'#5da69c',brass,1);
 oval(-.5,-2.2,1.45,1.2,'#e1ffdd');
}
function feather({path,oval}){
 const quill='#436082';
 path('M-10 11 Q-12 5 -10 0 L-8 2 L-8 -3 Q-3 -16 17 -16 Q12 -13 13 -6 Q12 -3 9 -2 L12 -2 Q11 1 8 3 L2 4 L6 6 Q1 10 -10 11Z','#70b6cd',quill,1.4);
 path('M-9 7 Q-10 4 -9 1 L-7 4 Q-7 -12 13 -14 Q5 -10 -1 -1','#c7f0eb');
 path('M-14 15 Q-9 6 10 -10 M-3 2 L-2 -4 M0 .5 L5 -.3',null,quill,1.35);
 path('M-6 8 Q-10 8 -15 12 L-14 16 Q-9 15 -6 8','#ed9c47',brass,1.3);
 oval(-8,9,3.3,3,'#ffcf6a',brass,1.1,-.35);
 oval(-8.9,8.2,1.55,1.1,shine);
 path('M-2 -10 Q0 -11 1 -11 M5 -13 L8 -13',null,'#ffffe4',1.45);
}
function candy({path,oval}){
 path('M-5 0 L-14 -9 Q-19 -8 -17 -3 Q-20 0 -17 3 Q-19 9 -14 9 L-5 4 M5 0 L14 -9 Q19 -8 17 -3 Q20 0 17 3 Q19 9 14 9 L5 4','#ffa395',ink,1.3);
 path('M-16 -4 L-9 0 L-17 2 M16 5 L9 1 L16 -2','#ffedbd');
 oval(0,1,10.6,11.3,'#cb4863',ink,1.4);
 oval(-1,-.4,9.2,9.1,'#fb786f');
 path('M-6 -7 Q-4 -6 0 -8 Q-1 -10 -2 -12 Q-6 -17 -11 -13 Q-11 -8 -6 -7 M0 -9 Q2 -16 9 -14 Q10 -6 2 -6Z','#80b36e','#596044',1.25);
 path('M-2 -9 L-7 -12 M3 -9 L6 -11',null,'#d6e985',1.4);
 oval(-5,-3,2.45,1.62,shine,null,0,-.65);
 for(const [x,y] of [[2,-2],[-4.5,3],[5,2],[0,6]])oval(x,y,.9,1.4,'#ffe89b');
}
const drawings={bell,knot,feather,candy};
function purse(c,b){
 const {path,oval}=b;
 oval(0,42,43,6,'#94524030');
 path('M-33 9 Q-53 -15 -30 -32 Q-13 -45 7 -40 Q38 -42 40 -9 L35 9',null,ink,7.5);
 path('M-33 9 Q-53 -15 -30 -32 Q-13 -45 7 -40 Q38 -42 40 -9 L35 9',null,'#d08c57',4.6);
 path('M-31 -19 Q-25 -24 -24 -27 C-28 -29 -30 -36 -26 -37 Q-18 -36 -12 -30 Q-4 -35 0 -29 Q6 -36 12 -30 Q22 -38 25 -36 Q29 -35 23 -26 L33 -17 Q47 11 36 33 C30 46 -30 46 -36 33 Q-46 15 -31 -19Z','#c77659',ink,2);
 path('M-23 -23 C-17 -27 -25 -30 -24 -34 Q-16 -28 -11 -27 Q-6 -31 0 -26 Q5 -32 12 -27 L23 -34 Q17 -24 29 -15 L33 5 Q40 34 21 35 Q-13 40 -30 31 Q-43 22 -31 -14Z','#eeaa73');
 path('M-35 28 Q-32 37 3 37 Q27 37 33 31',null,'#ffe0a5',1.4);
 // Flap with a stitched cream edge, with one brass clasp for the pin.
 path('M-33 -15 Q-32 -21 -22 -21 L22 -21 Q34 -21 34 -14 L33 -1 Q29 14 0 16 Q-32 16 -34 -3Z','#a85952',ink,1.6);
 path('M-34 -15 Q-32 -21 -22 -21 L22 -21 Q34 -21 34 -14 L33 -5 Q30 10 0 12 Q-32 12 -34 -6Z','#ffe0a4',ink,1.6);
 path('M-30 -13 Q-12 -21 24 -17',null,'#fff5cc',3);
 c.save();c.setLineDash([2,3]);path('M-30 -11 Q-32 5 0 8 Q30 7 30 -11',null,'#ca7e5e',1.35);c.restore();
 oval(0,8,6,6,'#ffd571',ink,1.5);oval(-1,6,2.6,1.6,shine);
}
export function drawCharm(canvas,id,mounted=false){
 const c=canvas.getContext('2d'),size=mounted?108:42,scale=canvas.width/size;
 c.clearRect(0,0,canvas.width,canvas.height);
 c.save();c.scale(scale,scale);c.translate(size/2,size/2);
 const b=brush(c);
 if(mounted){
  purse(c,b);c.translate(0,9);c.rotate(-.12);
  if(id){b.oval(.6,6.4,17,10,'#85334546');c.scale(1.1,1.1);}
 }
 if(!mounted&&!id){c.scale(.41,.41);purse(c,b);}
 drawings[id]?.(b);c.restore();
}

// Attach the same silk bow to the far shoulder. Keep the top of the head
// clear for alerts and the ground clear for dash and attack footprints.
export function knotSignal(c,s,{e,where,top},hero,quiet){
 if(!knotted(s,e))return;
 const dx=where.x-hero.x,sign=dx?Math.sign(dx):e.hitFace==='left'?-1:1;
 const left=e.knotUntil-s.clock,age=KNOT_TIME-left;
 if(age<.12)return;
 const scale=.42*(quiet?1:Math.min(1,left*5,(age-.12)*12));
 c.save();c.translate((where.x+.5)*32+sign*13,Math.max(top+16,(where.y+.88)*32-18));c.rotate(sign*.3);
 c.scale(scale,scale);
 const b=brush(c);b.oval(0,0,18,16,'#fff2ccdd');knot(b);c.restore();
}
