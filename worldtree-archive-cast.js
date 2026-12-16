import {brush} from './worldtree-field-miniatures.js?v=petal334';

const edge='#66384f',brass='#efaf60',light='#fff0b4';
function gold(c,y0,y1){
 const g=c.createLinearGradient(0,y0,0,y1);
 g.addColorStop(0,'#fff3bd');g.addColorStop(.36,'#f5c672');
 g.addColorStop(.68,'#d88654');g.addColorStop(1,'#ae5c52');return g;
}
// The clasps use the same bit mask at the desk, on the moving book and on
// the lectern. The tips and hinge follow the simulation's continuous spread.
export function codex(c,x,y,open,flap,mask,tap=false,spread=16+open*11,arch=4+flap*6){
 c.save();c.translate(x,y);
 const b=brush(c),high=9+arch;
 for(const d of [-1,1]){
  c.save();c.scale(d*spread/24,1);
  const paper=c.createLinearGradient(0,0,22,-arch);
  paper.addColorStop(0,'#b57961');paper.addColorStop(.23,'#f2ce95');
  paper.addColorStop(.61,'#fff5cb');paper.addColorStop(1,'#f2d49d');
  b.path(`M0 3Q7 2 21 ${1-high}L26 -.5Q25 4 22 8Q12 8 5 13L0 12Z`,'#a74358',edge,1.06);
  b.path(`M8 10Q13 7 22 6L24 -.5L21 ${4-high}`,null,brass,1);
  b.path(`M0 2Q11 -4 19 ${1-high}L23 1L21 5Q8 5 0 10Z`,'#d89a70','#8d5055',.81);
  b.path('M1 8Q10 3 21 3',null,'#ffdf9b',.82);
  b.path(`M0 3C3 -4 11 ${2-high} 19 ${-high}L23 1Q9 .5 0 7Z`,paper,'#9c675d',.85);
  b.path(`M1 3Q7 ${4-high} 18 ${1-high}`,null,'#fff7d5',1);
  for(let i=0;i<3;i++){
   const off=i*2.12;
   b.path(`M5 ${.4+off-arch*.24}Q10 ${off-4-arch*.5} ${i===2?15:18} ${off-6-arch*.7}`,null,i===0?'#a65f5b':'#cd986b',.85);
  }
  // Brass corner pieces echo the two sockets on the floor.
  b.path('M20 6L23 2L25 .5L24 6L22 8L17 8Z',gold(c,1,8),edge,.77);
  b.oval(21.5,6,.78,.78,light);
  if(!(mask&(d<0?1:2))){
   const end=16+flap*3;
   b.path(`M4 4Q8 11 ${end-4} 10Q${end} 10 ${end+2} 17L${end-1} 15L${end-2} 17Q${end-3} 13 ${end-5} 13Q7 14 2 6Z`,tap?'#ffba88':'#e9595a',edge,.94);
   b.path(`M5 7Q9 11 ${end-3} 11.5`,null,'#ffbc8a',.82);
   b.oval(6,8.7,1.9,1.58,brass,edge,.71);
  }
  c.restore();
 }
 b.box(-2,5,4,8,1.65,'#8c3e56',edge,1);
 b.box(-2.4,8,4.8,2,1,brass,edge,.67);
 if(open>.85){
  b.path('M0 6Q-3 -1 0 -10Q4 -2 0 6Z','#f24a52',edge,.9);
  b.oval(.25,-4,.7,2.5,'#ffe6b1');
 }
 c.restore();
}

export function pressBlock(c,x,y,angle){
 c.save();c.translate(x,y);
 const b=brush(c);
 b.path('M-17 1L7 -5L20 0L-4 9L-17 6Z','#f3b571',edge,1);
 b.path('M-17 1L-4 7L20 0L20 9Q20 11 17 12L-3 19Q-5 19 -7 18L-17 12Z','#97606a',edge,1.1);
 b.path('M-16 3L-5 8L-5 17L-16 11Z','#67415a');
 b.path('M-3 8L19 1L19 8L-3 16Z','#b47465');
 b.path('M-17 9L-4 15L20 7L19 11L-4 19L-17 12Z',gold(c,9,17),edge,.88);
 b.path('M-16 2L-4 7L19 0',null,light,.85);
 for(const [dx,dy]of [[-13,7],[-8,9.5],[0,10.6],[15,5.65]]){
  b.oval(dx,dy,1.32,1.38,brass,edge,.74);b.oval(dx-.3,dy-.5,.55,.6,light);
 }
 b.path('M3 11L3 8L11 5.2L11 8.2M2 8L12 4.65M2 12L12 8.65',null,light,1.22);
 b.box(-2.6,-17,5.2,14,1.75,'#946271',edge,1);
 b.box(-3.4,-16,6.8,3.5,1.3,gold(c,-16,-12),edge,.83);
 b.oval(0,-4,8.6,7.4,'#6c4358',edge,1);
 b.oval(0,-5,8.3,7.4,gold(c,-11,1),edge,.85);
 b.oval(0,-5,5.9,5.3,'#76516a',edge,.89);
 c.translate(0,-5);c.scale(1,.9);c.rotate(angle);
 for(let i=0;i<5;i++){
  c.rotate(2*Math.PI/5);
  b.path('M0 0Q-1 -3 .25 -6',null,'#f9c36a',1.58);
 }
 b.oval(0,0,2.6,2.6,brass,edge,.9);b.oval(-.45,-.6,.95,.93,light);
 c.restore();
}
