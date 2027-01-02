// The bakery seen from the reverse side of its shop front. The window and
// the runner use the same turquoise, apricot scallops and loaves as its sign.
import {cutAt,plateAt,slideFor} from './worldtree-visit-beats.js?v=promise407';
import {brush} from './worldtree-field-miniatures.js?v=petal334';
const cocoa='#614052',caramel='#a35a43',cream='#fff1c3',rose='#dc6e59',fern='#386159';

export function shopWindow(c,x,y){
 c.save();c.translate(x,y);
 const b=brush(c);
 b.path('M-28 0V-28C-28-59 28-59 28-28V0Z','#ce8c64',cocoa,1.35);
 b.path('M-25 0V-27C-25-56 25-56 25-27V0Z','#ffecba','#a15c50',1.15);
 b.path('M-22 0V-27C-22-51 22-51 22-27V0Z','#82d7cb',fern,1.6);
 b.path('M-21-22L-5-44Q2-46 9-43L-20-4Z M-15-2L13-41L18-36L-9-1Z','#fff9cc93');
 b.path('M-21-2V-9Q-19-16-12-13Q-7-21 2-14Q12-17 13-10Q15-13 21-10V-1Z','#94c277');
 b.path('M-21-11L-17-13M-5-15Q-3-17 0-15M8-12L10-11',null,'#d7eb98',2.3);
 b.path('M0-45V0 M-22-24H22 M-16-38L0-24L16-38 M-11-24V-1M11-24V-1',null,fern,2);
 b.path('M-21-22H20M1-42V-28',null,'#f6f5c1',1);
 b.path('M-3-23L0-28L3-23L0-19Z','#ffcf74','#a46952');
 b.box(-31,-3,62,6,2,'#a75f45',cocoa,1.05);b.box(-30,-3,60,3,1.5,'#ffe0a0');
 c.restore();
}
export function preserves(c,x,y,count){
 c.save();c.translate(x,y);const b=brush(c);
 // Jam jars, with checked paper lids and little ivory labels.
 for(let i=0;i<count;i++){
  const a=4+i*10,h=i%2?9:11;
  b.box(a-4.3,-h,8.6,h,2.8,['#da5a65','#ed9d41','#78a768'][i%3],cocoa,1);
  b.box(a-2,-h*.65,4,3,1,cream);b.box(a-4.4,-h-1.6,8.8,3,1.4,'#fee49a',caramel,.85);
  b.path('M'+(a-2)+' '+(-h-1)+'v1.5m4-1.5v1.5',null,rose,1.4);
 }
 c.restore();
}
function wheat(c,b,x,y,d){
 c.save();c.translate(x,y);c.scale(d,1);
 b.path('M-9 4Q3 3 12-3',null,'#c8d99d',1.1);
 for(let i=0;i<3;i++){
  c.translate(5,-1.5);
  b.path('M-8 3Q-14 3-14-1Q-9-1-8 3 M-8 3Q-10 8-14 7Q-13 3-8 3','#ffdb86');
 }
 b.oval(-2,1,3.2,1.5,cream,null,0,-.4);
 c.restore();
}
export function kitchenRunner(c){
 c.save();c.translate(400,399);
 const b=brush(c);
 b.box(-65,-18,130,41,6,'#65354b4a');
 for(let a=-58;a<59;a+=4)b.box(a-1.2,15,2.4,a%3?6:7,1,'#f8db9f');
 b.box(-64,-20,128,38,6,'#467766',fern,1.1);
 b.box(-61,-17,122,32,4,'#649874','#ffde91',1.3);
 b.path('M-55-13H-11Q0-17 11-13H55M-55 11H-11Q0 15 11 11H55',null,'#41796b',1.5);
 for(const dir of [1,-1]){
  wheat(c,b,-29*dir,-1,dir);
  b.oval(dir*50,-1,1.7,1.7,'#ffe097');
 }
 b.path('M-14 0Q-7-3 0-11Q7-3 14 0Q5 2 0 9Q-5 3-14 0Z','#387467','#fbd784',1.15);
 b.path('M-5 1Q-8-6 0-2Q9-6 5 1Q2 5 0 4Q-4 4-5 1',cream);
 c.restore();
}
export function doorSill(c,x,y){
 c.save();c.translate(x,y);const b=brush(c);
 b.oval(0,9,29,5,'#743d3b52');
 b.path('M-30 8L-25-4Q0-9 25-4L30 8Q31 12 26 12H-26Q-32 12-30 8Z','#994f46',cocoa,1.15);
 b.path('M-28 7L-24-3Q0-7 24-3L28 7Q27 9 24 9H-25Q-28 9-28 7','#ce8154');
 b.box(-21,2,42,4,1.5,'#87474b');b.box(-22,6,44,4,1.5,'#edb372',caramel);
 b.box(-19,-2,38,5,1.7,'#f4c484',caramel);
 b.path('M-17-1H17M-20 7H20',null,cream,.9);c.restore();
}

// Four table fronts line up with four different interaction tiles. The till
// ends the counter and the little parcel stays on a separate table.
function sideboard(b,part){
 const lo=part==='wrap'?-14:-16,hi=-lo;
 b.oval(0,0,17,2.5,'#633f4945');
 b.box(lo,-12,hi-lo,13,1.8,'#8b5247',cocoa,1.25);
 b.box(lo+2,-9,hi-lo-4,8,1.8,'#cb7549','#713d4d');
 b.path('M-9-3H9',null,'#ffc177');
 b.box(lo-.5,-16,hi-lo+1,6,2,'#e49754',cocoa,1.2);
 b.box(lo-.5,-19,hi-lo+1,6,2.4,'#ffe1a2','#a35a43');
 if(part==='till')return;
 b.path('M-14-14H14Q14-9 9-9Q6-9 5-11Q2-6-1-8Q-4-8-5-11Q-11-6-14-14Z',cream,'#935045',.9);
 b.path('M-6-14H5Q4-9 0-9Q-5-9-6-14',part==='wrap'?'#64a38b':rose);
}
function loaf(c,b,x,y,scale){
 c.save();c.translate(x,y);c.scale(scale,scale);
 b.oval(0,0,8.3,2.5,'#894a4775');
 b.path('M-8-2Q-9-8 0-9Q8-9 8-3Q9 2 0 2Q-7 2-8-2','#c1723a',cocoa,1.1);
 b.path('M-7-2Q-8-7 0-8Q7-8 7-3Q6 0 .5 0Q-6 0-7-2','#f4ab46');
 b.path('M-5-4L-2-7M0-3L3-6',null,'#fff1a8',1.9);c.restore();
}
function breadRack(c,b){
 b.oval(0,0,16,3,'#6b394951');
 b.path('M-15 0V-21Q-15-37 0-37Q15-37 15-21V0Z','#b56949',cocoa,1.3);
 b.path('M-12-1V-21Q-12-34 0-34Q12-34 12-21V-1Z','#7a4346');
 for(const y of [-20,-5]){
  for(const d of [-1,1])loaf(c,b,d*6.2,y,.8);
  b.box(-15,y,30,5,1.4,'#d48f59',cocoa,1.1);
  b.box(-14,y,28,1.8,.8,'#fbc77e');
 }
 b.path('M-5-33Q0-36 5-33',null,'#ffc588',1.4);
}
function strawberryCake(b){
 b.oval(0,-16,13,3.6,cream,cocoa);
 b.box(-10,-26,20,10,2.5,'#edb071',cocoa,1.15);
 b.box(-9.5,-21.5,19,2,1,'#bf4861');
 b.path('M-11-24Q-13-29 0-30Q12-30 11-24Q11-19 8-21Q7-22 6-24Q3-20 1-23Q-1-18-4-23Q-8-20-11-24Z','#fff4da','#a35252',.94);
 for(const x of [-5,3.5]){
  b.oval(x,-29,3,3.3,'#ed5161','#983951',.94);
  b.oval(x-1,-30,.9,.8,cream);
  b.oval(x+1.7,-31.6,2.2,1,'#6aa55a',fern,.68,-.46);
 }
}
function till(b){
 b.box(-12,-22,24,7,2,'#53786f',cocoa,1.2);
 b.box(-11,-20,22,3,1,'#81b895');b.oval(0,-18,2.4,1.4,'#ffd681',caramel);
 b.box(1,-35,9,11,2,'#a16447',cocoa,1.1);
 b.box(-2,-36,14,8,2.6,'#ffce7f',cocoa,1.1);
 b.oval(5,-32,2.1,2.2,'#f9a441',caramel);b.oval(4.5,-33,.9,.7,cream);
 b.path('M-13-22L-8-29Q-7-30-4-30H7L12-22Z','#6cad94',cocoa,1.18);
 for(const i of [-6,-1,4])b.box(i-1,-26,3.4,2.2,1,cream,'#72444a',.68);
}
function flourBag(b){
 b.oval(0,0,12,2.8,'#6b394951');
 b.path('M-5-17Q-11-22-6-23L-1-22L5-24Q11-23 6-17C18-2 11 1 1 1Q-20 2-5-17Z','#dca876',cocoa,1.25);
 b.path('M-5-16L4-17Q15-4 4-2Q-14 0-5-16','#fff0b6');
 b.box(-6,-19,12,3.8,1.5,'#b96545',cocoa);
 b.path('M0-4L0-12M-1-7L-3-9M1-8L3-10',null,'#c67b49',1.6);
}
function servedCake(c,b,age){
 // Open along the real seam between the berries, then pass Butter
 // the slightly larger one. Both plates remain when the note closes.
 const u=Math.max(0,Math.min(1,(age-cutAt)/(plateAt-cutAt-.02))),s=u*u*(3-2*u);
 if(!s)return strawberryCake(b);
 for(const side of [-1,1]){
  const share=side>0?Math.min(1,Math.max(0,(age-plateAt)/slideFor)):0;
  c.save();c.translate(side*(4.8+2.7*s),share*3.2);
  b.oval(0,-16,6.7,2.5,cream,cocoa,.82);
  b.box(-5,-26,10,10,1.6,'#edb071',cocoa,1);
  b.box(-4.6,-21.5,9.2,2,.75,'#bf4861');
  b.path('M-5-24Q-6-29 0-29Q7-29 5-23Q4-20 2-23Q0-18-2-23Q-5-21-5-24Z','#fff4da','#a35252',.87);
  b.oval(0,-29,side>0?3.42:2.65,3.3,'#ed5161','#983951',.94);
  b.oval(-1,-30,.9,.8,cream);b.oval(1.7,-31.6,2.2,1,'#6aa55a',fern,.68,-.46);
  c.restore();
 }
}
export function shopDisplay(c,x,y,part,served=0){
 c.save();c.translate(x,y);const b=brush(c);
 if(part==='rack')breadRack(c,b);
 else if(part==='flour')flourBag(b);
 else{
  sideboard(b,part);
  if(part==='bread'){
   b.oval(0,-16,14,3.2,'#925544');loaf(c,b,-6,-20,.92);loaf(c,b,6,-18,.94);
  }else if(part==='pastry')servedCake(c,b,served);
  else if(part==='till')till(b);
 }
 c.restore();
}
export function teaCups(c,x,y){
 c.save();c.translate(x,y);const b=brush(c);
 for(const side of [-1,1]){
  const a=side*6,h=side<0?-16:-18;
  b.oval(a,h,5.7,2.45,'#f6ca89',caramel,.7);
  b.oval(a+3*side,h-3,2.35,1.75,cream,caramel,.8);
  b.box(a-3.6,h-5.5,7.2,5.8,2.6,cream,'#9f664c',.95);
  b.oval(a,h-5.2,3.55,1.75,'#9c5141',cream,.95);
 }
 c.restore();
}
