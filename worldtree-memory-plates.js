// Still scenery for the three memories. Work in the opening's 352 by 146
// space, with the same objects and threshold pivots as the walkable rooms.
import {brush} from './worldtree-field-miniatures.js?v=petal334';
import {woodland} from './worldtree-woodland.js?v=lantern406';
import {craft} from './worldtree-fieldcraft-art.js?v=bloom337';
import {fragments} from './worldtree-interior-details.js?v=bloom337';
import {masonryDepth} from './worldtree-room-backdrop.js?v=bloom337';
import {materialFill} from './worldtree-environment-tiles.js?v=petal334';
import {readingCourt} from './worldtree-journey-scenery.js?v=gather341';
import {flower} from './worldtree-expedition-art.js?v=grove367';

const ink='#492e45',metal='#f0b975',lit='#ffdfa1';
const line=(b,d,color=ink,width=1)=>b.path(d,null,color,width);

function depth(c,y,h,...inks){
 const g=c.createLinearGradient(0,y,0,y+h);
 inks.forEach((col,i)=>g.addColorStop(i/(inks.length-1),col));
 return g;
}
export function pool(c,x,y,r,color){
 const g=c.createRadialGradient(x,y,.1,x,y,r);
 g.addColorStop(0,color);g.addColorStop(1,color.slice(0,7)+'00');
 c.fillStyle=g;c.fillRect(x-r,y-r,2*r,2*r);
}
function pavement(c,art,at){
 c.save();c.scale(.5,.5);materialFill(c,art,'archive',0,at*2,704,(146-at)*2);c.restore();
}
function shelves(c,b,x,y,seed){
 c.save();c.translate(x,y);
 const bindings=['#4f896e','#bb6156','#597db1','#9a5973','#97663d','#a59158'];
 b.box(-41,-66,82,64,3,'#6d3744',ink,1.2);
 b.box(-38,-61,76,57,2,'#39253a');
 for(let j=0;j<3;j++){
  const bottom=-44+18*j;
  for(const side of [-1,1]){
   let pos=side<0?-36:2;
   for(let i=0;i<7;i++){
    const which=(i*7+seed*13+j*3+(side===1?1:0))%19;
    const h=9+which%6,w=3+which%3;
    if(pos+w>(side<0?-1:36))break;
    c.save();c.translate(pos,bottom);
    if(i===6||i===5&&which%3===2)c.rotate(.23);
    const color=bindings[which%bindings.length];
    b.box(0,-h,w,h,.7,color,ink,.68);
    b.box(.5,-h+1,1,h-3,.5,'#ffe1a749');
    if(which%3){
     b.box(.4,1.7-h,w-.8,1.2,.25,metal);
     if(i%2)b.box(.3,-3,w-.6,.68,.2,lit);
    }else b.oval(w/2,1-h/2,.9,1.5,metal);
    c.restore();pos+=w+.75;
   }
  }
  b.box(-40,bottom-1,80,3,.7,'#99584f',ink,.83);
  b.box(-39,bottom-1,77,.7,0,'#d68a64');
 }
 for(const u of [-39,0,39]){
  b.box(u-1.9,-62,3.8,60,1,'#9d554f',ink,.8);
  b.box(u-1,-59,.85,53,.41,'#d68d67');
 }
 b.box(-43,-67,86,6,1.4,'#a75f51',ink,1.3);
 b.box(-42,-66,83,1.5,.65,metal);
 b.box(-43,-6,86,6,1.4,'#8a4750',ink,1.2);
 line(b,'M-40-5H40','#df9365');
 c.restore();
}
function lamp(c,b,x,y){
 c.save();c.translate(x,y);
 line(b,'M0-60V-8','#a26c53',1.4);
 b.path('M-6-3L-3-10L0-14L3-10L6-3L3 7L0 11L-3 7Z','#9b5851',ink,1);
 b.path('M-4-4L0-8L4-4L2 5L0 7L-2 5Z','#ffbc65','#ef995b',.85);
 b.oval(-.4,0,1.9,4,'#fffad7');
 line(b,'M-6-4H6M-4 6H4',metal,1.4);
 pool(c,0,0,20,'#ffbd574a');c.restore();
}
function lampDesk(c,b){
 b.oval(202,121,46,6,'#29163066');
 for(const x of [168,229]){
  b.box(x,102,7,21,1.5,'#854346',ink,1.25);
  b.box(x-1,117,9,4,1,'#b8634f',ink,.9);
  b.box(x,117,7,.79,.2,metal);
 }
 b.box(169,103,66,14,2,'#a05549',ink,1.3);
 b.box(175,106,54,8,1,'#753c49',ink,.97);
 line(b,'M178 112H226M178 108H226','#cf7956',.87);
 b.box(161.5,99,81,9,2,'#a15245',ink,1.3);
 b.path('M162 102L166 92Q167 91 169 91H235Q238 91 242 102Q203 104 162 102Z','#d88054',ink,1.3);
 line(b,'M163 104H240M166 94H237',metal,1.15);
 b.path('M191 102L202 112L213 102L209 117L202 121L195 117Z','#88405c',metal,.9);
 b.path('M198 113L202 109L206 113L202 117Z',lit);
 for(const [x,y,h] of [[170,99,9],[174,100,6],[233,98,10]]){
  b.box(x-2,y-h,4,h,1,'#ffdc9b','#935644',.8);
  b.oval(x,y,3.6,1,'#ffbf71',ink,.6);
  b.oval(x,y-h-3,1.5,3.6,'#ffef9f','#ee8543',.7,.16);pool(c,x,y-h-3,9,'#ffbc6550');
 }
}
function readingRoom(c,art,b){
 c.save();c.scale(.5,.5);masonryDepth(c,'archive');c.restore();
 pavement(c,art,66);
 b.box(0,66,352,17,0,depth(c,66,17,'#381c4088','#391e3c00'));
 for(const [x,i] of [[21,0],[91,1],[260,2],[338,5]])shelves(c,b,x,73,i);
 b.path('M137 65V23Q176-12 215 23V65Z','#84505c',ink,1.5);
 b.path('M144 65V25Q176-7 208 25V65Z',depth(c,8,50,'#5d729c','#73b8b5','#baf8cd'),ink,1.5);
 line(b,'M176 10V65M144 32H208M144 52H208','#6e4b62',2.2);
 b.path('M157 47Q150 21 190 17Q207 40 166 48L156 56Z','#82c999','#5a4660',1.32);
 line(b,'M157 52L184 23M166 41L165 32M173 35L182 36','#ffeea3',2.6);
 b.box(135,60,82,7,2,'#b27264',ink,1.2);
 b.box(135,60,82,2,1,metal);
 b.path('M146 62L117 129L260 128L202 62Z','#f9fccc20');
 for(const x of [134,218])lamp(c,b,x,41);
 b.path('M132 70H218L232 146H115Z','#913151',ink,1.8);
 line(b,'M119 146L134 72H216L228 146M123 146L137 75H213L224 146','#eeab68',1.3);
 for(const x of [131,216])for(let j=0;j<4;j++){
  b.oval(x+(x<140?-1:1)*3.45*j,85+j*17,1.6,2.8,'#ffd589');
 }
 readingCourt(c,b,175,126,.51);
 b.box(0,0,352,146,0,depth(c,0,110,'#1b14366e','#371b3e42','#35173816'));
 for(const x of [14,324]){
  b.oval(x,146,43,11,'#361a4065');
  shelves(c,b,x,188,x%3);
  craft(c,art,'singedBooks',x+7,123,.94);
 }
 pool(c,183,90,98,'#ffd78632');
 lampDesk(c,b);
}
function spire(c,b,x,y,h,w,light){
 c.save();c.translate(x,y);c.scale(w/30,h/73);
 const side=light?'#89506a':'#673557',roof=light?'#60324d':'#45243f';
 b.box(-11,-43,22,46,2,side,ink,.95);
 b.box(-7,-39,14,32,.8,'#5d3555');
 b.path('M-17-39Q-6-56-2-69H2Q7-54 17-39Z',roof,ink,1.15);
 line(b,'M-14-40Q-4-54 0-68Q1-50 12-41M-13-42H14M-8-51H9',light?'#c06565':'#88425b',1.24);
 b.path('M0-77L2-73L0-68L-2-73Z',lit,'#934b4b',1);
 b.path('M-6-25Q-6-32 0-34Q6-32 6-25V-17H-6Z',light?'#ffbc64':'#472339',ink,1);
 line(b,'M-5-25H5M0-33V-16',roof,1.2);c.restore();
}
function cottage(c,b,x,y,k){
 c.save();c.translate(x,y);c.scale(k,k);
 b.oval(0,0,39,6,'#40203954');
 b.box(-29,-32,58,33,4,'#95506a',ink,1.35);
 b.path('M-36-27Q-28-36-23-47L1-64L28-46L37-26L5-22Z','#533151',ink,1.5);
 b.path('M-30-32L-21-46L-2-60L-4-46L19-31Z','#824366');
 line(b,'M-34-28Q-6-33 36-27M-26-43L29-42','#bf5f60',2);
 b.path('M-12-3V-19Q-4-38 8-20V-3Z','#47203a',ink,1.35);
 for(const sign of [-1,1]){
  const u=sign*19;
  b.box(u-5,-23,10,12,3,'#ffae55','#603249',1.29);
  b.box(u-3,-21,4,8,1.5,'#ffda7d');
  b.box(u-7,-13,14,3,1,'#9d5560',ink,1);
  b.box(u-1,-23,1.5,11,.45,'#b6534a');
  b.box(sign*25-1,-26,3.4,27,.5,'#743751',ink,1.04);
 }
 c.restore();
}
function district(c,art,b){
 b.box(0,0,352,72,0,depth(c,0,70,'#4d284d','#b1445b','#ff9a58','#ffde80'));
 pool(c,87,37,89,'#ff9d5954');
 b.path('M0 12Q31-2 48 19C71 7 75 38 116 22Q90 37 73 30Q39 14 0 29M225 16Q278 3 292 21Q313 14 352 6V34Q339 15 300 29Q284 35 265 20Z','#e975653b');
 for(const p of [[-4,56,45,25],[13,57,49,27],[41,56,58,31],[92,61,33,19],[105,60,53,28],[167,63,43,24],[193,61,33,19],[225,62,59,31],[240,59,46,21],[302,65,59,24],[335,64,40,23]])spire(c,b,...p,false);
 b.box(0,0,352,65,0,depth(c,0,62,'#ff826100','#ff876337','#fe605c87'));
 c.save();c.scale(.5,.5);materialFill(c,art,'ash',0,106,704,186);c.restore();
 b.box(0,53,352,93,0,depth(c,53,95,'#622b4ec2','#7d364f46','#3f203880'));
 b.path('M0 93Q70 64 159 94L283 89L352 74L352 99L177 110L185 146H84Q98 121 144 103Q103 80 0 103Z','#ff986620');
 cottage(c,b,42,77,.86);spire(c,b,6,80,81,45,true);
 spire(c,b,72,74,47,22,true);cottage(c,b,271,75,.81);
 cottage(c,b,212,73,.56);spire(c,b,337,80,85,46,true);
 // A single lit refuge at street level. The two retreating figures
 // pass through it just behind Mistletoe rather than vanishing mid-road.
 b.path('M299 89V60Q307 45 323 43Q341 49 345 60V83L336 93Z','#7b4159',ink,1.5);
 b.path('M309 90V65Q312 55 322 54Q333 58 335 67V91Z',depth(c,54,36,'#321d37','#814158','#ec8158'),ink,1.1);
 line(b,'M302 86V62Q305 52 323 47Q340 52 342 61V83','#d2806a',2);
 b.box(306,90,32,4,1,'#ae605a',ink,1.2);
 b.box(305,89,31,1.3,.6,'#ea945e');
 for(const [x,y] of [[13,129],[269,132],[111,75],[5,96],[336,111]])fragments(c,x,y,.52);
 for(const [x,y,angle]of [[24,140,.42],[312,141,-.35]]){
  c.save();c.translate(x,y);c.rotate(angle);
  b.box(-41,-18,80,7,1,'#944e49',ink,1.3);
  b.box(-37,-17,64,1,.3,'#ce7861');b.box(-18,-28,9,27,1,'#673448',ink,1.2);
  line(b,'M-19-21H-8M-19-19H-8','#d59362',1.35);
  fragments(c,16,1,.85);c.restore();
 }
 b.box(0,0,352,146,0,depth(c,0,142,'#4316374f','#43173819','#441f430c'));
}
function clearing(c,art,b){
 // The light falls on the surviving side of the hedge. The pink stone,
 // discarded books and lantern bud recur at the first playable step.
 b.box(0,0,352,146,0,depth(c,0,74,'#84c8ca','#ffedb7','#e2a58d'));
 b.path('M0 37Q39 9 99 39Q150 16 202 37Q244 8 265 26Q315 3 352 38V76H0Z','#8fb99e');
 for(const [x,y,w,h] of [[-5,66,56,56],[44,67,51,57],[110,58,49,39],[163,68,72,47],[218,55,63,37],[285,55,66,43],[333,48,74,48]]){
  woodland(c,x<185?'ashLean':'alder',x,y,w,h);
 }
 pool(c,185,35,71,'#ffe4ad88');
 c.save();c.scale(.5,.5);materialFill(c,art,'ash',0,106,704,186);c.restore();
 b.box(0,48,352,100,0,depth(c,48,83,'#98617f','#c2788844','#cd868211'));
 b.path('M73 104C112 88 171 92 228 108Q283 124 355 90V148H164Q135 108 62 111Z','#efa39a','#d18d94',1);
 readingCourt(c,b,176,78,.58);
 readingCourt(c,b,64,150,.76);
 for(const [x,y,w,h] of [[-2,89,59,91],[36,82,47,58],[112,76,55,79],[144,68,46,52],[256,60,56,53],[287,65,49,59],[336,82,71,74]]){
  woodland(c,x<185?'ashfir':'oakLean',x,y,w,h);
 }
 for(const [x,y,name] of [[3,102,'heath'],[108,80,'heath'],[17,126,'heath'],[148,76,'heath'],[292,79,'hedge'],[344,91,'hedgeBloom'],[316,84,'hedge']]){
  woodland(c,name,x,y,37,19);
 }
 craft(c,art,'singedBooks',106,134,.72);craft(c,art,'singedBooks',197,67,.53);
 for(const [x,y] of [[151,71],[273,130],[326,114]])craft(c,art,'ashBloom',x,y,.63);
 flower(c,173,131,false,true,.82);
 flower(c,270,91,false,false,.55);
}
const plates=[readingRoom,district,clearing];
export function memoryPlate(c,art,part){
 c.save();
 plates[part](c,art,brush(c));
 const margin=c.createLinearGradient(0,0,352,0);
 for(const [at,alpha]of [[0,'45'],[.19,'00'],[.8,'00'],[1,'45']])margin.addColorStop(at,'#301b42'+alpha);
 c.fillStyle=margin;c.fillRect(0,0,352,146);c.restore();
}
