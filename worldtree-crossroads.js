// Short pieces of landscape that belong to the shared road between two
// captures. They never exist at rest or inside a stair or room transition.
import {brush} from './worldtree-field-miniatures.js?v=petal334';
import {woodland} from './worldtree-woodland.js?v=lantern406';

const edge='#714151';
function post(b,x,y,brass){
 b.oval(x,y+1,6,2.6,'#44374a52');
 b.box(x-3,y-12,6,13,1.6,'#b76947',edge,1);
 b.box(x-1,y-10,2.6,10,1,'#e79e5d');
 b.box(x-3.6,y-5.5,7.2,2.8,.8,brass?'#f9c370':'#efce8e',edge,.8);
 b.oval(x,y-12,4,2.25,brass?'#ffce64':'#f7c087',edge,.95);
 b.oval(x,y-12,2,1,'#ba714d');
 b.oval(x-.5,y-12.6,1.9,.6,'#ffe0a1');
}
function planks(c,b,metal){
 // Neither rail crosses the walkable strip. The uprights sit outside it.
 c.save();
 b.box(-33,-18,66,41,2.6,'#86484a',edge,1.2);
 b.box(-33,-18,66,38,2.3,'#c37e50',edge,1.1);
 for(let i=-3;i<=3;i++){
  const x=i*9.2,top=-18+Math.abs(i*7%3)*.42;
  b.box(x-4.5,top,9.4,36,1.4,i%2?'#db9359':'#f1ac67','#8d514a',.85);
  b.box(x-3.7,top+.8,1.1,30,1,'#ffda91');
  b.oval(x+1,3+(i*7)%11,.59,3,'#b766435a');
  b.oval(x,top+3,1,1,edge);b.oval(x,top+33,1,1,edge);
  b.oval(x-.3,top+2.7,.6,.5,'#ffd587');b.oval(x-.3,top+32.7,.6,.5,'#ffd587');
 }
 for(const y of [-16,22]){
  if(metal)b.box(-24,y-10,48,3,1,'#976a62',edge,.91);
  else{
   const rope='M-24 '+(y-10)+' Q-13 '+(y-4)+' 0 '+(y-9)+' Q13 '+(y-4)+' 24 '+(y-10);
   b.path(rope,null,edge,2.6);b.path(rope,null,'#ffe498',1.3);
  }
  for(const dx of [-24,0,24])post(b,dx,y,metal);
 }
 c.restore();
}

function copse(c,b,x,y,size,ash,seed){
 c.save();c.translate(x,y);c.scale(size,size);
 b.oval(0,0,24,7,'#402b473b');
 const conifer=ash||seed%3===1;
 woodland(c,ash?seed%2?'ashfir':'ashLean':conifer?'fir':seed%2?'alder':'oakLean',
   0,1,conifer?49:62,conifer?77:67);
 woodland(c,ash?'heath':seed%3?'hedge':'hedgeBloom',seed%2?16:-14,3,27,15);
 c.restore();
}
function marker(c,b,x,y){
 c.save();c.translate(x,y);
 b.oval(0,0,8,3,'#42243d4d');
 b.path('M-6 0L-5 -13L-2 -19Q0 -21 2 -19L5 -13L6 0Z','#b37565',edge,1.2);
 b.path('M-4 -12L-1 -18L2 -17L3 -12L2 -2H-4Z','#e6b078');
 b.path('M-5 -11H5 M-6 -3H6',null,edge,.9);
 b.path('M0 -15L3 -11L0 -7L-3 -11Z','#ffe8a5',edge,.93);
 b.oval(-.5,-11,.7,1.1,'#fffde1');
 c.restore();
}

// The mire already draws a narrow causeway across water. The mountain
// road has two parallel exits, so it cannot borrow the lower shoulder.
export function roadAccent(from,to){
 const pair=[from,to];
 if(pair.includes('witch')&&pair.includes('hub'))return 'ash';
 if(pair.includes('hub')&&pair.includes('southwall'))return 'orchard';
 if(pair.includes('hub')&&pair.includes('foot'))return 'pass';
 if(pair.includes('lake')||pair.includes('falls'))return 'jetty';
 if(pair.includes('millRace')&&pair.includes('works'))return 'mill';
 return null;
}
export function wayside(c,{from,to,horizontal,axis,cross,amount,tile}){
 const accent=roadAccent(from,to);
 if(!accent)return;
 c.save();
 const k=tile/32;
 c.translate(horizontal?axis:cross,horizontal?cross:axis);c.scale(k,k);
 c.globalAlpha*=Math.min(1,amount*6,(1-amount)*6);
 const b=brush(c);
 if(accent==='jetty'||accent==='mill'){
  planks(c,b,accent==='mill');
 }else if(accent==='pass'){
  woodland(c,'hedgeBloom',3,-18,39,21);
  marker(c,b,-12,-16);
 }else if(accent==='ash'){
  // The western bank of the library is still ashen on the return walk.
  copse(c,b,-13,-24,.94,true,1);
  copse(c,b,14,-17,.78,false,2);
  marker(c,b,-8,-15);
  copse(c,b,17,94,1.07,false,3);
  copse(c,b,-13,85,.81,true,4);
  woodland(c,'heath',-7,31,32,15);
  marker(c,b,12,32);
 }else{
  // The vertical entrance to town has a wider paved shoulder.
  for(const sign of [-1,1]){
   const start=35;
   for(const n of [2,1,0]){
    const x=sign*(start+17+47*n);
    copse(c,b,x,n%2?19:11,(n+3)*.19,false,n+(sign+1));
   }
   woodland(c,sign<0?'hedgeBloom':'hedge',sign*(start+7),9,32,17);
   marker(c,b,sign*start,6);
  }
 }
 c.restore();
}
