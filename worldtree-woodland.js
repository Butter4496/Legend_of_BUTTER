// Planted on the old atlas pivots. Harvestable trees use exactly the same
// crown when standing still, shaking and passing in front of Butter.
import {brush} from './worldtree-field-miniatures.js?v=petal334';

const lime=['#365955','#347661','#5caa57','#a0d965','#dbef87','#fff4b0'];
const jade=['#31505b','#256762','#43946b','#77c579','#b8e486','#edf59d'];
const pine=['#384c59','#2a5860','#388376','#5db487','#92d28d','#d3efa3'];
const plum=['#53364c','#733f56','#a95469','#dc786f','#f7a479','#ffdb94'];
const ash=['#452f50','#663957','#86465b','#bf5862','#f68164','#ffb77c'];

function trunk(b,cold=false){
 const ink=cold?'#472c49':'#674153';
 b.path('M-10 -29L-9 -14Q-9 -9 -15 -6L-17 -2Q-12 -1 -8 -3Q-9 1 -5 0L0 -3Q4 1 8 0L7 -3Q12 -1 17 -3Q12 -9 11 -14L11 -30Z',cold?'#753b53':'#9d5b48',ink,1.15);
 b.path('M-8 -19Q-7 -6 -14 -4L-7 -5L-5 -9Q-4 -6 -6 -2Q0 -4 0 -15Q2 -8 5 -4L4 -11L10 -6L8 -19Z',cold?'#ba605d':'#da8750');
 b.path('M-6 -11Q-7 -7 -9 -6M-3 -8L-4 -5M5 -9L7 -7',null,cold?'#f39a67':'#f8b665',1.3);
 b.path('M-10 -15Q-5 -12 0 -15Q6 -11 11 -15V-22H-10Z','#43233e56');
}
function leafTips(b,lite,deep){
 b.path('M-5 0Q-2 -1 0 2Q1 -2 5 -2Q4 2 0 3Q-4 3 -5 0',deep);
 b.path('M-4 -.1Q-1 0 0 1M1 1Q2 -1 4 -2',null,lite,1.55);
}
function crown(c,b,p){
 const [ink,deep,mid,sun,top,cream]=p;
 trunk(b);
 b.path('M-29 -48C-31 -58 -26 -65 -20 -66Q-17 -77 -9 -77Q-5 -82 5 -80Q16 -80 19 -71Q30 -70 30 -57Q37 -54 34 -43C41 -33 32 -24 25 -25Q22 -17 12 -18Q4 -11 -8 -17Q-21 -14 -24 -23C-36 -22 -40 -35 -34 -41Q-35 -47 -29 -48Z',deep,ink,1.38);
 b.path('M-33 -40Q-34 -46 -27 -48Q-31 -60 -19 -65Q-14 -78 -6 -75Q5 -85 18 -70Q29 -66 26 -59Q33 -56 30 -48Q37 -40 29 -34Q23 -30 17 -34Q14 -25 2 -28Q-9 -23 -14 -30Q-22 -25 -26 -33Q-34 -31 -33 -40Z',mid);
 b.path('M-27 -48Q-30 -60 -19 -65Q-16 -76 -8 -75Q-3 -81 6 -78Q14 -78 17 -70Q27 -69 27 -57Q32 -54 27 -48Q20 -42 12 -47Q7 -39 -1 -43Q-10 -38 -17 -45Q-23 -42 -27 -48',sun);
 b.path('M-21 -64Q-20 -66 -17 -66Q-14 -76 -7 -74Q-3 -80 5 -77Q10 -78 14 -72Q18 -71 15 -67Q11 -64 7 -67Q5 -59 0 -62Q-5 -56 -10 -61Q-16 -57 -21 -61Z',top);
 b.path('M-23 -57Q-25 -61 -20 -61Q-16 -63 -16 -59Q-18 -56 -23 -57M-11 -70Q-8 -75 -4 -73Q-2 -69 -11 -70M-1 -74Q2 -77 5 -74Q3 -72 -1 -74',cream);
 b.path('M-28 -41Q-25 -36 -20 -38M-9 -32Q-4 -29 0 -33M19 -38Q25 -36 28 -41M-25 -28Q-30 -29 -31 -33',null,sun,1.9);
 b.path('M-12 -48Q-10 -52 -5 -51Q-6 -47 -12 -48M7 -55Q7 -59 12 -59Q11 -55 7 -55M-18 -33Q-16 -37 -12 -35Q-14 -32 -18 -33',top);
 for(const [x,y,col,shade] of [[15,-61,top,mid],[-8,-55,top,mid],[-21,-41,sun,deep],[7,-38,sun,deep],[15,-27,mid,ink]]){
  c.save();c.translate(x,y);leafTips(b,col,shade);c.restore();
 }
 b.path('M-29 -35Q-28 -26 -17 -26Q-8 -28 -4 -24Q5 -20 11 -25Q16 -32 25 -29Q27 -27 32 -33Q30 -26 22 -27Q14 -21 11 -22Q3 -16 -6 -21Q-12 -19 -18 -24Q-28 -23 -29 -35',mid);
 b.path('M-17 -64Q-13 -65 -10 -64M-2 -47Q1 -45 5 -49M17 -51Q21 -50 23 -54',null,top,1.8);
 b.oval(7,-70,1.6,1.45,cream);b.oval(-14,-57,1.45,1.2,cream);
}
function evergreen(c,b,p,lean){
 trunk(b,p===ash);
 if(lean)c.transform(1,0,-.032,1,0,0);
 const [ink,deep,mid,sun,top,cream]=p;
 // The dark eaves follow the weight of the three separate boughs.
 for(let i=0;i<3;i++){
  c.save();c.translate(0,-16-i*17);c.scale([1,.85,.66][i],[1,.91,.98][i]);
  b.path('M-25 -7Q-17 -11 -13 -24Q-10 -28 -6 -34Q0 -46 6 -34Q10 -28 13 -24Q17 -10 25 -7Q26 -3 16 -3Q16 2 7 0Q2 5 -7 0Q-18 2 -15 -4Q-25 -2 -25 -7Z',deep,ink,1.38);
  b.path('M-22 -8Q-14 -14 -12 -25Q-5 -31 0 -38Q9 -29 12 -24Q12 -16 20 -9Q16 -6 11 -9Q11 -4 4 -5Q-1 0 -7 -6Q-13 -4 -13 -10Q-17 -6 -22 -8',mid);
  b.path('M-17 -12Q-12 -20 -10 -24L-3 -33Q1 -40 5 -31L11 -23L12 -14Q6 -13 4 -17Q0 -9 -4 -14Q-9 -10 -9 -15Q-14 -10 -17 -12',sun);
  b.path('M-13 -12L-16 -10M-5 -13L-6 -10M6 -15L9 -12',null,top,2.1);
  if(i===2){
   b.path('M-9 -24L-2 -35Q0 -38 3 -34L8 -24Q5 -23 2 -26Q0 -21 -3 -25L-6 -23Z',top);
   b.path('M-4 -29L-2 -32',null,cream,2.45);
  }
  c.restore();
 }
}
function snag(b,split){
 const ink='#55344c';
 b.oval(1,-.8,19,2.6,'#33183453');
 b.path('M-15 -2Q-5 -7 -6 -18L-8 -29L-20 -36L-25 -52L-20 -54L-16 -42L-7 -38L-9 -53L-5 -64L0 -62L-1 -52L2 -43L11 -50L12 -63L19 -68L21 -65L17 -59L18 -52L25 -56L27 -51L18 -44L6 -34Q4 -23 9 -11L17 -3L14 -1L6 -4L5 0L-2 -4L-7 0Z','#683d52',ink,1.47);
 b.path('M-12 -4Q0 -8 -4 -25L-6 -34L-14 -37L-18 -41L-6 -36L-6 -53L-4 -58L-4 -49L1 -35L16 -48L13 -44L3 -33Q3 -8 12 -4L5 -7L4 -4L0 -10L-6 -4L-5 -7Z','#ad595a');
 b.path('M-4 -6Q-1 -7 0 -14M6 -9L10 -5M-20 -47L-22 -51M-5 -49L-6 -55M15 -54L16 -60',null,'#f19964',1.52);
 b.path('M-22 -49L-24 -52L-20 -53ZM-7 -60L-5 -63L-1 -62L-4 -60Z','#ffbd82');
 if(split)b.path('M-1 -17L-2 -27L1 -24L1 -30',null,'#582e4d',1.41);
 else b.path('M13 -53Q3 -53 3 -60Q13 -61 13 -53M12 -56Q9 -63 14 -66Q17 -59 12 -56','#ca5a63',ink,.94);
}
function hedge(b,p,bloom){
 const [ink,deep,mid,sun,top,cream]=p;
 b.oval(0,-1,22,3.1,'#34234335');
 b.path('M-25 -8Q-25 -15 -18 -16Q-16 -24 -8 -22Q-3 -30 5 -24Q13 -26 16 -19Q24 -20 24 -12Q30 -4 19 -3Q15 1 7 -2Q3 1 -3 -2Q-9 1 -16 -3Q-24 -1 -25 -8Z',deep,ink,1.02);
 b.path('M-23 -9Q-22 -15 -17 -15Q-14 -23 -7 -21Q-2 -28 5 -23Q13 -24 15 -18Q23 -18 23 -10Q19 -6 15 -9Q11 -4 5 -8Q2 -3 -5 -8Q-14 -4 -15 -10Q-19 -6 -23 -9',mid);
 b.path('M-16 -14Q-14 -22 -7 -20Q-3 -27 5 -22Q12 -23 14 -17Q16 -13 10 -13Q7 -9 2 -14Q-4 -10 -6 -14Q-11 -10 -16 -14',sun);
 b.path('M-11 -17Q-7 -20 -5 -17M-4 -20Q-1 -23 2 -21M6 -19L8 -18M-20 -12L-18 -13',null,top,2.35);
 b.oval(-2,-21,1.7,1,cream,null,0,-.32);
 if(bloom)for(const [x,y,r] of [[-12,-12,1.9],[1,-17,2.35],[11,-11,1.55]]){
  for(let i=0;i<5;i++)b.oval(x+r*Math.sin(i*1.257),y-r*Math.cos(i*1.257),r*.86,r,cream);
  b.oval(x,y,r*.73,r*.73,'#f39e58');
 }
}

const designs={
 oak:['crown',lime],oakLean:['crown',jade,true],alder:['crown',pine],youngOak:['crown',lime,true],
 orchard:['crown',jade],orchardLow:['crown',lime],fir:['fir',pine],firLean:['fir',jade,true],
 snag:['snag',ash],splitSnag:['snag',ash,true],ashfir:['fir',ash],ashLean:['fir',plum,true],hedge:['bush',lime],hedgeBloom:['bush',lime,true],heath:['bush',plum]
};
// Bake once on first use. The low and full height trees share a stamp.
// The orchard shapes remain cheap to shake and redraw over the player.
const stamps=new Map();
export function woodland(c,id,x,feet,width,height){
 if(!Object.hasOwn(designs,id)||!globalThis.document?.createElement)return false;
 const design=designs[id];
 const [kind,p,variant]=design,mirror=kind==='crown'&&variant;
 const key=kind+p[2]+(kind==='crown'?'':!!variant);
 let cv=stamps.get(key);
 if(!cv){
  const [w,h]=kind==='crown'?[78,84]:kind==='fir'?[56,90]:kind==='snag'?[58,74]:[56,30];
  cv=document.createElement('canvas');cv.width=w*2;cv.height=h*2;
  const q=cv.getContext('2d');if(!q)return false;
  q.scale(2,2);q.translate(w/2,h-2);const b=brush(q);
  if(kind==='crown')crown(q,b,p);
  else if(kind==='fir')evergreen(q,b,p,variant);
  else if(kind==='snag')snag(b,variant);
  else hedge(b,p,variant);
  stamps.set(key,cv);
 }
 const smoothing=c.imageSmoothingEnabled;c.imageSmoothingEnabled=true;
 if(mirror){c.save();c.translate(2*x,0);c.scale(-1,1);}
 c.drawImage(cv,x-width/2,feet-height+height*4/cv.height,width,height);
 if(mirror)c.restore();
 c.imageSmoothingEnabled=smoothing;
 return true;
}
