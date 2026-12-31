// Erpien's three doorways share their masonry and the little window boxes.
// The sign, crest and stained glass are distinct even in the town map.
import {brush} from './worldtree-field-miniatures.js?v=petal334';

const edge='#5c4255',stone='#968194',light='#fff9dc',green='#376667',gold='#af6540';
function arch(c,b,x,y,r,h,carpet){
 c.save();c.translate(x,y);c.scale(r/15,h/29);
 b.path('M-21 0V-14C-21-23-13-32 0-35C13-32 21-23 21-14V0Z','#af96a1',edge,1.1);
 b.path('M-19.7-2V-14C-19.7-23-12-31 0-34C12-31 19.7-23 19.7-14V-2Z','#f9ead0');
 b.path('M-15 0V-14Q-15-26 0-30Q15-26 15-14V0Z','#563b51',edge,1.1);
 b.path('M-13-1V-13Q-13-24 0-27Q13-24 13-13V-1Z','#322435');
 // A sliver of the lit room and its runner is visible from the road.
 b.path('M-12-1L-7-10H7L12-1Z',carpet);
 b.path('M-11-1L-7-10 M7-10L11-1',null,'#c796708f',.82);
 b.path('M-13-2L-11-2V-14Q-11-19-9-20L-10-6Z','#d49b7138');
 b.path('M-18-17Q-16-28-4-31 M-17-2V-12',null,light,2.1);
 for(const side of [-1,1]){
  c.save();c.scale(side,1);
  b.box(14,-14,8,3.7,1.3,'#ead5b8',stone,.96);
  b.box(13.5,-3.5,9,4,1.4,'#dbc0ae',edge,.92);
  b.path('M14-13H20 M15-2.5H21',null,light,.95);c.restore();
 }
 b.path('M-4-34Q0-36 4-34L2-28H-2Z','#eeba6d',gold,.91);
 b.path('M-2-33H2',null,light,1.6);
 b.box(-19,-.4,38,3.8,1.3,'#cdb1a4',edge,.95);
 b.box(-17.6,-.35,35.2,1.8,1,'#fff0c9');c.restore();
}
function glass(c,b,x,y,w=1,h=1){
 c.save();c.translate(x,y);c.scale(w,h);
 b.path('M-6.8 1V-11Q-6.5-17 0-19Q6.5-17 6.8-11V1Z','#725969',edge);
 b.path('M-5 0V-11Q-5-15 0-17Q5-15 5-11V0Z','#66bfbb');
 b.path('M-5-6L4-13V-8L-5-1Z M0 0L5-5V-2L3 0Z','#a8f0da');
 b.path('M0-17V0 M-6-9H6',null,edge,1.27);
 b.path('M-4-11Q-4-14-2-14',null,'#f4ffde',1.34);
 b.box(-8,-1,16,3,1,'#eedbb9','#937585',.9);c.restore();
}
function posy(c,b,x,y,d){
 c.save();c.translate(x,y);c.scale(d,1);
 b.path('M-10-5L-9-.3Q-2 1.6 9 0L10-5Z','#b6614a',edge,1);
 b.path('M-8-3L-7-.8H4L6-3Z','#dc855e');
 b.box(-11,-6.3,22,3,1,'#e79a76','#8f554f',1);
 b.path('M-9-5Q-14-9-13-12Q-8-13-4-8Q-6-15 0-15Q4-12 3-8Q7-12 13-11Q13-6 8-5Q4-4 0-5Q-3-3-9-5Z','#81af59','#476353',.96);
 b.path('M-11-11L-8-9 M6-8L10-10',null,'#d8e875',1.18);
 for(const [i,j,col]of [[-5,-8,'#fb7884'],[6,-7,'#fff4d1'],[1,-11,'#ffd968']]){
  b.oval(i,j,2.4,2.6,col,'#a75657',.65);
  b.oval(i-.5,j-.7,.99,.88,light);
 }
 c.restore();
}
function dome(c,b,x,y,w,h){
 c.save();c.translate(x,y);c.scale(w/20,h/25);
 b.path('M-19 0Q-22-13-10-22Q-5-25 0-26Q8-25 14-18Q21-10 19 0Z','#386267',edge,1.33);
 b.path('M-18-2Q-19-15-9-21Q-2-27 4-23Q7-21 9-17Q14-12 11-3Z','#40958a');
 b.path('M-17-5Q-18-17-7-21Q-3-24 0-24Q-5-21-6-17Q-10-12-11-6Z','#76c097');
 b.path('M0-25Q-5-18-5-3 M0-25Q8-16 6-3 M-3-24Q-14-17-14-3 M3-24Q14-18 15-3',null,'#306466',.97);
 b.path('M-16-14Q-4-20 15-14 M-19-7Q-4-12 18-7',null,'#2a595d',1.14);
 b.path('M-15-14Q-9-17-4-16 M-17-7Q-11-9-6-9 M-5-9Q0-10 4-9',null,'#94d29b',1);
 b.path('M-19-2Q0-6 19-2L20 1Q0-1-20 1Z','#2b6664',edge,.92);
 b.path('M-18-1Q-7-3 7-2',null,'#65b995',1.1);
 b.oval(0,-26.5,2.28,2.66,'#f5c563',edge,.92);b.oval(-.4,-27,.93,.92,light);c.restore();
}
function pillar(b,x,y,h){
 b.box(x-3,y-h,6,h,1,'#d6bdaf',stone,1);
 b.box(x-2.2,y-h+1,3.6,h-2,1,light);
 b.box(x-4.5,y-h-1,9,3,1,'#d9bca2',stone);
 b.box(x-4.5,y-2,9,3.6,1,'#fce9bd',stone);
}
function wing(c,b,x,y,r,h){
 c.save();c.translate(x,y);
 b.box(-r,-h,r*2,h,4,'#c7aead',edge,1.3);
 b.box(-r+1,-h+2,2*r-4,h-6,1,'#f5e1cf');
 b.box(-r+.9,-h+2,2*r-3,8,1,'#c9a3a254');
 b.box(-r-1,-4,2*r+2,5,1.3,'#b199a0',edge,1);
 b.box(-r,-4,r*2-1,2,1,'#fff2ce');
 pillar(b,r-3,-4,h-6);pillar(b,3-r,-4,h-6);
 glass(c,b,0,-8,.97,(h-13)/19);
 dome(c,b,0,1-h,r+2,h*.68);c.restore();
}
function tower(c,b){
 b.oval(0,-1,14.7,3,'#4635464d');
 b.box(-11,-30,22,29,2,'#cfb699',edge,1.1);
 b.box(-10,-27,16,22,1,'#f1dbbd');
 b.path('M-8-12H-2 M0-19H9 M0-8H8 M-3-4H8',null,'#b9a099',.98);
 b.box(-13,-32,26,15,3,'#f9e6c7',edge,1);
 for(const x of [-7,0,7])b.box(x-1.65,-27,3.3,7.5,1.55,'#675574');
 b.box(-13.5,-18,27,3,1,'#d0afb3',edge,.86);
 b.path('M-15-31Q-5-42 0-55Q4-44 15-31Q1-29-15-31Z','#32877e',edge,1.13);
 b.path('M-12-32Q-5-42 0-53Q-2-41-4-32Z','#6cc199');
 b.path('M1-50L12-32H7Z','#345b65');
 b.path('M-10-37Q-4-35 10-37 M-6-42H5',null,'#345e63',.87);
 b.oval(0,-55,2,2.2,'#ffbd5e',edge);
 b.path('M0-54Q7-56 11-51L7-51L10-47Q5-50 0-49Z','#cd6358',edge,.91);
}
function palace(c,b){
 b.oval(0,-3,84,8,'#51395140');
 b.box(-72,-52,144,49,5,'#a48ba0',edge,1.3);
 b.box(-71,-51,140,45,4,'#f9e4ce');
 b.path('M-70-42Q-30-37 1-41Q26-39 71-42L67-48H-68Z','#bf96a3');
 b.box(-73,-9,146,6.5,2,'#c5a9ac',edge,1.13);
 b.box(-72,-9,143,3,1.2,light);
 b.path('M-72-46Q-57-55-49-67L48-67Q56-55 72-46Q2-42-72-46Z','#31847b',edge,1.35);
 b.path('M-60-54Q0-49 59-54 M-56-60L54-60',null,green,1.38);
 b.path('M-61-52Q-18-50 6-50 M-67-46Q-14-43 23-46',null,'#7bb590',1.41);
 b.box(-51,-69,102,4,1.8,'#60b690',green);
 for(const d of [-1,1]){
  wing(c,b,d*62,-4,17.5,42);
  glass(c,b,d*35,-15,.91,1.19);
  posy(c,b,d*49,-2,d);
 }
 b.path('M-27-2V-50Q-23-73 0-77Q23-73 27-50V-2Z','#faead5',edge,1.37);
 b.path('M-27-42Q-14-75 0-72Q15-74 27-41L27-51L21-64L3-77L-18-69L-24-63Z','#bba1ad');
 for(const d of [-1,1])pillar(b,d*25,-4,45);
 b.path('M-30-49Q-22-62-18-68Q-9-75 0-82Q9-75 18-68Q24-57 30-49L24-48Q13-67 0-72Q-13-67-25-48Z','#f7cc7b',edge,1.23);
 b.path('M-27-53Q-13-72 0-80Q10-74 20-61',null,light,1.69);
 b.oval(0,-81,2.73,3.2,'#ef9960',edge,1);
 b.oval(-.5,-82,1,1.12,light);
 arch(c,b,0,-1,16,31,'#744156');
 // A gilt seed-crown above the gate shares the plaza's sprout.
 b.oval(0,-53,16.4,17.2,'#92616a',edge,1.16);
 b.oval(0,-54.4,15.35,16,'#ffdb80',edge,.95);
 b.oval(0,-54,12.7,13.15,green,gold,.92);
 b.path('M-8-48L-10-58L-4-53L0-63L4-53L10-58L8-48Q0-46-8-48Z','#ffc451','#a5663d',1);
 b.path('M-9-57L-4-51L0-62L3-55 M-6-47Q0-46 6-47',null,light,1.33);
 b.path('M0-56L2-53L0-50L-2-53Z','#fa7c60','#a86543',.71);
 b.path('M-13-58Q-9-68 1-68',null,light,1.42);
}
function chapel(c,b){
 b.oval(0,-1,66,7,'#52395648');
 for(const d of [-1,1])wing(c,b,43*d,-5,19,61);
 b.path('M-30-4V-75Q-32-103 0-122Q32-103 30-75V-4Z','#d3b5b7',edge,1.46);
 b.path('M-27-6V-70Q-25-100 0-116Q27-100 27-71V-6Z','#fff0cf');
 b.path('M-36-77Q-35-100-14-114L0-126L14-114Q35-100 36-77L31-72Q27-99 0-113Q-27-99-31-72Z','#f4e6d3',edge,1.4);
 b.path('M-33-82Q-31-101-13-112L0-123L17-108',null,light,2.3);
 b.path('M-30-85Q-23-105 0-116Q25-101 30-85',null,'#dc9655',1.68);
 for(const d of [-1,1]){
  pillar(b,d*28,-6,71);posy(c,b,d*33,-3,-d);
 }
 b.path('M0-133L2.2-124L8.6-122L2.5-120L0-110L-2.5-120L-8.6-122L-2-124Z','#fcc55e',gold,1.05);
 b.path('M0-127V-118',null,light,1.33);
 arch(c,b,0,-2,16,35,'#365557');
 b.oval(0,-72,27.55,29.6,'#a58eac',edge,1.25);
 b.oval(0,-73,25.5,27.4,'#fff5d2','#b08878',1);
 b.oval(0,-73,22.9,24.8,'#4a8db2','#5d526c',1.29);
 b.oval(0,-74,18,20,'#7ccdc9','#524e7a',1.1);
 for(let i=0;i<12;i++){
  c.save();c.translate(0,-73);c.scale(1,1.08);c.rotate(i*Math.PI/6);
  b.path('M-2.75-19L0-22.6L2.75-19L0-16Z',i%2?'#aeebdf':'#ffe797','#646099',.93);c.restore();
 }
 b.path('M-4-54Q-1-57-2-67Q-13-67-15-78Q-7-79-3-73Q-8-82 0-89Q8-82 3-73Q7-79 15-78Q13-67 2-67Q1-57 4-54Z','#ffd073','#924e49',1.16);
 b.path('M-11-75L0-67L11-75 M0-84V-60',null,light,1.62);
 b.path('M-20-78Q-17-89-7-93 M-15-86Q-12-90-10-90',null,'#e6ffff',1.48);
}
function bakery(c,b){
 b.oval(0,-.8,48,5.8,'#5843344f');
 b.box(-42,-55,84,54,6,'#895047',edge,1.3);
 b.box(-39,-51,78,47,2,'#ffe6b0');
 b.box(-41,-5,82,5,1,'#9d6a50',edge);
 for(const d of [-1,1]){
  glass(c,b,28*d,-8,1.25,1.14);
  posy(c,b,d*30,-.3,d);
 }
 arch(c,b,0,-1,11.3,24,'#79503e');
 b.box(25,-79,12,27,2,'#c27855',edge,1.3);
 b.path('M26-71H36 M30-72V-76 M33-66V-71',null,'#8c5045',1.08);
 b.box(22,-82,18,6,1.7,'#eb955d',edge,1.34);
 b.path('M24-81H37',null,'#ffe6ab',1.27);
 b.path('M-47-38Q-46-66-29-76L28-76Q43-68 47-38Z','#296661',edge,1.46);
 b.path('M-45-42Q-44-63-28-74H28Q37-65 41-44Z','#489b87');
 // Hand-set overlapping scales, with the brightest tiles on the west eave.
 for(let row=0;row<4;row++){
  const y=-73+row*7.8,dx=[27,33,38,41][row];
  for(const d of [-1,1]){
   c.save();c.translate(d*dx,y);c.scale(-d,1);
   for(let i=0;i<3;i++){
    c.save();c.translate(i*9,0);
    b.path('M0 0H10L9 7Q5 11-4 8Z',d<0?(i===0?'#67b695':'#489681'):'#368177',green,.88);
    b.path('M-2 7Q4 9 8 7',null,d<0?'#99d29d':'#65b299',1.07);c.restore();
   }
   c.restore();
  }
 }
 b.box(-47,-43,94,6,1.8,'#845041',edge,1.16);
 for(let i=-4;i<=4;i++){
  const p=i*9.7;
  c.save();c.translate(p,-39);
  b.path('M-4.8 0H4.8L5 7Q4 12 0 12Q-4 12-5 7Z',i%2?'#e56e59':'#ffdfab','#986456',.84);
  b.path('M-4 1H4L4 5H-4Z',i%2?'#ff9770':light);
  c.restore();
 }
 b.path('M-30-43L-28-56L-10-80Q0-92 10-80L28-56L30-43Z','#c87345',edge,1.5);
 b.path('M-26-46L-24-55L-5-79Q0-84 5-78L24-55L26-46Z','#ffe4a8','#975243',1.01);
 for(const d of [-1,1]){
  c.save();c.scale(d,1);
  b.path('M1-64Q7-68 10-73 M4-66Q2-70 6-72Q8-68 4-66 M7-68Q12-71 13-67Q10-65 7-68Z',gold,gold,1.12);
  c.restore();
 }
 b.oval(0,-50,19,11.6,'#92504a',edge,1.1);
 b.oval(0,-51,18.3,10.6,'#e19d59','#804942',1);
 b.oval(0,-51.5,15.2,7.8,'#f4b658','#9c4c38',1.02);
 b.path('M-14-51Q-9-62 7-57Q14-56 14-52Q4-48-14-51Z','#ffda86');
 for(const x of [-7,0,7]){
  c.save();c.translate(x,-53);c.rotate(.54);b.oval(0,0,1.67,4.1,'#b95435');b.oval(-.35,-.2,.95,3.82,light);c.restore();
 }
}
const designs={palace:[180,98,palace],chapel:[138,146,chapel],bakery:[104,97,bakery],tower:[34,68,tower]};
const fronts=new Map();
export function drawFront(c,key,x,feet,scale=1){
 if(!Object.hasOwn(designs,key)||!globalThis.document?.createElement)return false;
 const [width,height,draw]=designs[key];
 let stamp=fronts.get(key);
 if(!stamp){
  stamp=document.createElement('canvas');stamp.width=width*2;stamp.height=height*2;
  const q=stamp.getContext('2d');if(!q)return false;
  q.scale(2,2);q.translate(width/2,height-7);draw(q,brush(q));
  // Shared afternoon light from the upper left. Tint only painted pixels.
  const sun=q.createLinearGradient(-width/2,-height*.85,width*.46,-height*.11);
  sun.addColorStop(0,'#ffedad30');sun.addColorStop(.41,'#ffe4a905');
  sun.addColorStop(.61,'#72486902');sun.addColorStop(1,'#60395127');
  q.globalCompositeOperation='source-atop';q.fillStyle=sun;
  q.fillRect(-width/2,7-height,width,height);fronts.set(key,stamp);
 }
 const smooth=c.imageSmoothingEnabled;c.imageSmoothingEnabled=true;
 c.drawImage(stamp,x-width*scale/2,feet-(height-7)*scale,width*scale,height*scale);
 c.imageSmoothingEnabled=smooth;
 return true;
}
