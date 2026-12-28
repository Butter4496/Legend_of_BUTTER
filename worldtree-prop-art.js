// Paint in local design units, then cache once at high density. The outer
// cell, source pivot and animated overlays still use the Elias coordinates.
import {brush} from './worldtree-field-miniatures.js?v=petal334';

const ink='#674453',edge='#78555d',light='#fff3cc',dark='#49384e';
const wood=['#ffdb9e','#c77b4b','#945261'],iron=['#e1dfdf','#9697af','#62617f'],
 gold=['#fff2af','#e9ab54','#b76548'],stone=['#fff6df','#dfc6b7','#a08193'],
 water=['#b5fff1','#4ac0cb','#4273a3'],red=['#ffb692','#e26261','#9e4058'],
 green=['#c7f09f','#68ba8b','#39757a'],violet=['#efbedd','#b573ac','#734e86'];
const stamps=new Map(),catalog=new Map();
function register(names,paint){
 for(const name of names.split(' '))catalog.set(name,paint);
}
function kit(c,aspect){
 const b=brush(c);
 function wash(y,h,colors){
  if(!Array.isArray(colors))return colors;
  const g=c.createLinearGradient(0,y,0,y+h);
  for(const [i,v] of colors.entries())g.addColorStop(i/(colors.length-1),v);
  return g;
 }
 const box=(x,y,w,h,color,r=1.4,line=ink,lw=.85)=>b.box(x,y,w,h,r,wash(y,h,color),line,lw);
 const oval=(x,y,w,h,color,line=ink,lw=.85)=>b.oval(x,y,w,h,wash(y-h,h*2,color),line,lw);
 const path=(d,color,line=ink,w=.85)=>b.path(d,color,line,w);
 const stroke=(d,color=light,w=.75)=>path(d,null,color,w);
 function at(x,y,angle,draw,scale=1){
  c.save();c.translate(x,y);c.rotate(angle);c.scale(scale,scale);draw();c.restore();
 }
 function gem(x,y,r,palette=water){
  at(x,y,0,()=>{
   path('M0 -6L5 0L0 6L-5 0Z',wash(-6,12,palette));
   path('M0 -5L-4 0H0Z','#fff9dcbd',null);
   path('M0 5L4 0H0Z','#58366462',null);
   oval(-.9,-2,1,.8,'#fffdf0',null);
  },r/6);
 }
 function wheel(x,y,r,metal=gold){
  at(x,y,0,()=>{
   c.scale(1/aspect,1);
   oval(0,0,10,10,metal);
   oval(0,0,7.7,7.7,dark,edge,.6);
   for(let i=0;i<6;i++)at(0,0,i*Math.PI/3,()=>box(-1,-8,2,8,metal,.6,null));
   stroke('M-8 -3Q-6 -9 1 -9');
   oval(0,0,3.7,3.7,metal);oval(0,0,1.5,1.5,iron);
  },r/10);
 }
 function post(x,y,h,color=wood,w=4){
  box(x-w/2,y,w,h,color,1);
  stroke('M'+(x-w*.25)+' '+(y+1)+'v'+(h-2),'#fff2ce91');
  box(x-w/2-.5,y+h-4,w+1,4,iron,1);
 }
 return {c,box,oval,path,stroke,at,gem,wheel,post,wash};
}

// Hoist hardware. Leave room over the hub for the moving crank.
register('brake winch valve',({box,oval,stroke,wheel,at},id)=>{
 const valve=id==='valve',x=valve?20:27;
 oval(20,33,18,5,'#51365444',null);
 if(valve)box(3,25,34,10,iron,4);
 else{
  box(2,26,36,10,wood,2);
  box(4,11,22,16,dark,2);
  for(let i=6;i<21;i+=3)box(i,12,3.4,14,gold,1.6,edge,.6);
  for(const a of [3,19])box(a,8,4,21,iron);
  stroke('M4 29H17M6 32H12');
 }
 wheel(x,20,valve?16:14,id==='brake'?iron:gold);
 if(!valve)at(x,20,0,()=>oval(0,0,2.6,2.6,gold));
});
register('gearbox turnoutBody gateMass plate bowLit',({box,oval,gem,wheel,path,stroke},id)=>{
 if(id==='turnoutBody'){
  oval(20,25,18,11,iron);
  oval(20,22,16,9,dark);
  path('M7 23Q20 10 33 23Q20 18 7 23Z',gold[1]);
  oval(20,22,6,7,gold);
  return;
 }
 box(2,8,36,27,iron,4);
 box(4,11,32,18,dark,3);
 if(id==='gearbox'){
  for(const y of [15,21,27])box(3,y,34,3,gold,1);
  wheel(20,20,11,iron);
 }else if(id==='gateMass'){
  box(6,4,28,25,iron,3);gem(20,16,10,gold);
  box(1,28,38,8,stone);stroke('M4 30H33');
 }else{
  box(6,13,28,14,id==='plate'?gold:green,2);
  stroke('M13 16L18 20L13 24M22 16L27 20L22 24',light,2);
 }
});
register('gate lift barredPlanks',({box,post,stroke,oval,path,wash},id)=>{
 if(id==='barredPlanks'){
  for(const x of [6,15,24,33])post(x,3,34,wood,7);
  path('M2 10L36 27L36 33L2 16Z',wash(10,23,wood));
  for(const x of [6,32])oval(x,x===6?15:28,1.4,1.4,gold);
  return;
 }
 if(id==='lift'){
  for(const x of [5,35])post(x,5,32,iron,4);
  stroke('M6 17L15 5M25 5L34 17',edge,3);
  stroke('M6 17L15 5M25 5L34 17',iron[1],1.6);
  box(1,31,38,6,iron);
  for(let i=4;i<36;i+=5)stroke('M'+i+' 35l2 -3',gold[1],1.8);
  oval(20,8,5,5,gold);
 }else{
  for(const x of [8,20,32]){
   for(const side of [-1,1]){
    const brace='M'+(x-5*side)+' 7l'+(10*side)+' 22';
    stroke(brace,ink,3.7);stroke(brace,iron[1],2.3);
   }
   oval(x,18,1.6,3,gold);
  }
  box(1,28,38,9,iron,1);
 }
 box(1,2,38,6,iron,1);
 for(const x of [5,35])oval(x,5,1.35,1.35,gold);
});
register('hopper bucket',({box,path,wash,wheel,oval,post,gem,stroke},id)=>{
 const cart=id==='bucket';
 if(cart)for(const x of [10,30])wheel(x,31,7,iron);
 else{
  for(const x of [6,34])post(x,13,25,iron);
  box(14,20,12,9,iron);
  for(const [x,y] of [[8,10],[16,8],[23,10],[31,9]])oval(x,y,5,5,gold);
 }
 path('M3 12H37L31 27H9Z',wash(12,15,cart?red:iron));
 box(1,9,38,6,iron,1);
 stroke('M4 10H35');
 if(cart)gem(20,20,5,gold);
});
register('gauge',({c,box,oval,stroke,at})=>{
 box(15,23,10,13,iron);box(8,34,24,5,iron);
 c.translate(0,4);c.scale(1,.86);
 oval(20,16,16,15,gold);oval(20,16,13.3,12.5,'#fff1d0');
 for(let i=-4;i<=4;i++)at(20,16,i*.42,()=>stroke('M0 -11v2',i>2?red[2]:ink,1.2));
 stroke('M19 18L28 10',red[2],1.6);
 oval(20,17,2.5,2.5,iron);stroke('M17 23H23','#cea876');
});
register('oreCrate oreBox pressBox orchardBox',({box,oval,stroke,path,gem},id)=>{
 box(2,4,36,33,wood,3);
 for(const y of [13,26])stroke('M4 '+y+'q4 -2 9 0t10 0t12 0','#7d444e73');
 for(const x of [12,20,28])stroke('M'+x+' 6V34','#7f454977',1);
 stroke('M6 9L33 32M6 32L33 9',edge,4);
 stroke('M6 9L33 32M6 32L33 9',wood[0],2.4);
 for(const y of [4,31])box(2,y,36,5,iron);
 for(const x of [5,35])for(const y of [7,33])oval(x,y,1,1,light,null);
 if(id==='oreCrate')return;
 oval(20,20,11,11,gold);oval(20,20,9,9,dark);
 if(id==='orchardBox'){
  oval(20,21,6,5,red);oval(23,15,3.4,1.6,green);stroke('M17 19l1 -1');
 }else if(id==='pressBox')stroke('M15 13L21 20L15 27M21 13L27 20L21 27',gold[0],2.2);
 else gem(20,20,7,gold);
});
register('fordGauge mooring',({box,post,oval,stroke,path,wash},id)=>{
 if(id==='mooring'){
  post(15,4,34,wood,13);oval(15,6,7,3,wood);
  for(let y=14;y<24;y+=3)box(4,y,22,3.5,gold);
  oval(27,24,9,10,iron);oval(27,24,5,6,dark);stroke('M20 22Q21 16 28 16');
 }else{
  post(20,17,21,wood,6);
  path('M2 8L6 4H34L38 9V23L34 26H5L2 22Z',wash(4,22,wood));
  box(5,8,30,14,'#7f5a59',2);
  for(const y of [13,18])stroke('M8 '+y+'q3 -3 6 0t6 0t6 0t6 0','#a8ece8',1.65);
  for(const x of [4,36])oval(x,15,1,1,light,null);
 }
});

// Warm interiors and lamps.
register('ferryGlow ferryShade hangingLamp lampOn lampOff ghostBell',({post,box,oval,path,stroke,wash,at},id)=>{
 const small=id==='lampOn'||id==='lampOff',bell=id==='ghostBell';
 const off=id==='ferryShade'||id==='lampOff',mine=id==='hangingLamp';
 if(!small){
  post(7,9,29,mine?iron:wood,5);
  stroke('M8 18Q12 9 22 8',edge,3);
  stroke('M8 18Q12 9 22 8',gold[1],1.6);
  if(mine){
   path('M4 12V7L13 3H29V8H15L9 12Z',wash(3,9,iron));
   oval(14,5.5,1.45,1.45,gold);
  }else path('M5 11V7Q14 -2 26 6L29 9V11Q16 5 5 11Z',wash(2,10,wood));
  oval(26,11,2.3,4,null,edge,1.4);
  box(2,35,10,4,iron);
 }
 at(small?20:26,small?18:24,0,()=>{
  if(bell){
   oval(0,9,3,4,gold);
   path('M-11 9Q-7 6 -7 -2C-7 -13 7 -13 7 -2Q7 6 11 9Z',wash(-9,18,gold));
   box(-11,6,22,4,gold);
   stroke('M-4 -4Q-2 -8 1 -7',light,1.5);
   path('M-4 -8Q-14 -7 -15 -16Q-6 -16 -4 -8Z',green[1]);
   return;
  }
  box(-8,-8,16,18,off?violet:gold,4);
  box(-5.8,-6,11.6,14,off?'#735773':'#fff8bd',3,edge,.65);
  oval(-1,-1,2.7,5,off?'#997398':'#ffffe8',null);
  path('M-10 -6L-7 -10L0 -13L7 -10L10 -6Z',wash(-13,7,iron));
  if(mine){
   stroke('M-6 -5L-3 8M6 -5L3 8',edge,1.15);
   box(-9,2,18,1.8,gold,.7,edge,.55);
  }
  box(-9,8,18,4,iron);
  if(small){box(-3,12,6,4,gold);box(-10,15,20,4,stone);}
 },small?1.04:1);
});
register('phialCase medicine',({box,oval,at,path,wash,stroke},id)=>{
 box(2,19,36,18,wood,2);
 for(const i of [-1,0,1])at(20+11*i,i?3:0,0,()=>{
  box(-3,2,6,6,wood);
  path('M-3 7H3V11Q7 15 5 23H-5Q-7 15 -3 11Z',wash(8,15,stone));
  box(-4.8,15,9.6,8,id==='medicine'?[green,violet,green][i+1]:[red,violet,red][i+1],2,null);
  box(-4,6,8,3,gold);
  stroke('M-3 18V15L-2 14',light,1.3);
 });
 box(1,24,38,5,wood);
 for(const x of [4,36])box(x-2,23,4,14,iron);
 box(16,25,8,7,gold);oval(20,28,1.1,1.3,dark,null);
});
register('stove oven',({box,oval,path,stroke,wash},id)=>{
 if(id==='stove'){
  box(5,19,30,16,iron,5);oval(20,20,16,7,iron);oval(20,20,13.5,5,dark);
  oval(20,21,12,3.6,red,null);
  for(const x of [13,20,27])stroke('M'+x+' 17c-6 -6 6 -6 0 -13','#fff5d2',1.6);
  box(12,28,16,5,dark);stroke('M15 30H25','#ff9e57',1.5);
 }else{
  box(14,2,12,12,wood);box(12,1,16,5,red);
  path('M2 36V24C2 4 38 4 38 24V36Z',wash(9,27,wood));
  path('M7 34V27C7 13 33 13 33 27V34Z',wash(17,16,red));
  path('M10 34V28C10 16 30 16 30 28V34Z',dark);
  path('M13 35Q10 29 16 26L17 30Q22 26 20 22Q26 25 25 30L28 28L27 35Z',wash(23,12,['#ff864c','#fff48f']),null);
  for(const x of [9,20,31])stroke('M'+x+' 19l-1 -3','#a46250');
 }
 box(2,34,36,5,wood);
});
register('breadCart breadServed',({box,oval,path,stroke,wash,post,wheel,at},id)=>{
 for(const x of [8,32]){post(x,10,22);wheel(x,33,5.6,wood);}
 box(3,22,34,10,wood);box(2,21,36,4,gold);
 if(id==='breadCart')for(const x of [12,21,29])at(x,19,-.25,()=>{
  oval(0,0,5.5,4,gold);stroke('M-2 -3l-1 2M1 -3L0 0',light,1.2);
 });
 for(let i=0;i<5;i++)at(20,0,0,()=>{
  const a=(i-2.5)*5.4,b=(i-2.5)*7.4;
  path('M'+a+' 3h5.4L'+(b+7.4)+' 12q-3.7 6 -7.4 0Z',wash(3,12,i%2?stone:red),edge,.65);
 });
 box(6,1.5,28,3,red);oval(20,28,5,2.5,gold);
});

// The loom's two fabric colours and the separate operating surfaces.
register('madder indigo',({box,post,path,stroke,wash,gem},id)=>{
 const dye=id==='indigo'?water:violet;
 for(const x of [4,36])post(x,2,36);
 box(1,6,38,4,wood);
 path('M8 5H32V32L26 29L22 35L17 29L12 34L8 31Z',wash(6,29,dye));
 stroke('M11 7V28M28 7V26','#ffebdb85',1.4);
 stroke('M13 8Q20 14 27 8','#532a4e6e');
 gem(20,19,7,id==='indigo'?stone:gold);
});
register('clamp shears pedal',({box,oval,stroke,path,wash},id)=>{
 box(2,13,36,23,wood,3);
 box(4,15,32,15,'#754956',2);
 stroke('M5 32H33');
 if(id==='clamp'){
  box(7,13,26,15,violet,3);
  for(const x of [9,31]){box(x-2,5,4,25,iron);box(x-3,4,6,4,gold);}
  stroke('M13 17H26','#ffcbec',1.6);
 }else if(id==='shears'){
  box(6,16,28,12,stone);
  path('M14 19L34 11L18 23L34 30L14 26Z',wash(11,20,iron));
  for(const y of [15,27])oval(11,y,5,5,gold);
  for(const y of [15,27])oval(11,y,2.7,2.7,dark);
  oval(16,21,2,2,gold);
 }else{
  path('M10 7H30L32 25H8Z',wash(7,19,gold));
  for(let x=12;x<30;x+=4)box(x,10,1.8,11,wood,1,edge,.45);
  box(7,24,26,5,iron);
 }
});

// The court, its water features and stained glass.
register('font fountain basin mountainSpring',({box,oval,path,stroke,gem,wash},id)=>{
 const high=id==='font'||id==='fountain';
 if(id==='mountainSpring'){
  path('M8 24L14 6L20 2L26 9L31 24Z',wash(3,21,iron));
  path('M14 10L20 3L19 18Z',light,null);
  stroke('M20 14V27',water[1],2.5);
 }
 if(id!=='font'){
  const y=id==='basin'?19:27;
  oval(20,y+4,18,10,stone);oval(20,y,18,10,stone);oval(20,y,15,7,water,edge,.6);
  stroke('M8 '+y+'q2 -5 10 -5M26 '+(y+4)+'l4 -2',light,1.35);
 }
 if(!high)return;
 const y=id==='font'?36:28;
 box(8,y-4,24,6,stone);
 path('M16 14H24L26 '+(y-4)+'H14Z',wash(14,17,stone));
 box(14,21,12,3,gold);
 path('M4 13Q7 23 20 21Q33 23 36 13Z',wash(13,8,stone));
 oval(20,13,16,6,stone);oval(20,13,13,4.6,water,edge,.55);
 for(const x of [9,31])stroke('M'+x+' 13v3',light);
 gem(20,9,7,gold);
 if(id==='fountain')for(const x of [11,29])stroke('M'+x+' 16v12','#adfff4',1.35);
});
register('socket seedWindow leafWindow spring',({box,path,oval,stroke,wash,gem},id)=>{
 path('M4 36V18Q4 8 20 1Q36 8 36 18V36Z',wash(2,33,stone));
 path('M8 34V18Q8 10 20 6Q32 10 32 18V34Z',wash(6,28,['#325586','#54b8cf','#b1f4dc']));
 stroke('M9 19H31M9 27H31M20 7V33','#685d81',.7);
 for(const x of [6,34]){
  box(x-2,14,4,20,stone,1);
  box(x-3,14,6,3,gold);
 }
 if(id==='leafWindow'){
  path('M13 25Q10 13 28 11Q31 25 13 25Z',wash(11,14,green));
  stroke('M11 30L25 14M17 23L16 17M18 22L24 21',light,1.3);
 }else gem(20,18,10,id==='spring'?water:gold);
 box(2,33,36,5,stone);
 if(id==='spring'){oval(20,33,13,5,gold);oval(20,33,11,3.4,water);}
});
register('seat teaTable altar glassCart',({box,oval,post,path,gem,wheel,stroke,wash},id)=>{
 if(id==='seat'){
  box(5,24,30,11,wood);
  box(2,5,36,23,red,6);stroke('M5 19Q5 24 10 24H32Q35 24 35 19',gold[0],1.5);
  return;
 }
 if(id==='glassCart'){
  for(const x of [9,31])wheel(x,32,6,iron);
  box(2,23,36,7,gold);
  path('M17 23Q3 20 2 5Q16 5 17 23Z',wash(5,18,green));
  path('M23 23Q37 20 38 5Q24 5 23 23Z',wash(5,18,violet));
  gem(20,13,9,gold);return;
 }
 for(const x of [7,33])post(x,18,20,id==='altar'?stone:wood,5);
 if(id==='altar'){
  box(2,33,36,5,stone);
  box(4,13,32,19,stone);
  box(1,10,38,6,gold);
  path('M13 11H27V27L20 31L13 27Z',wash(11,19,green));
  gem(20,20,6,gold);
  for(const x of [5,35]){box(x-1.5,5,3,7,stone);oval(x,3,1.2,2,gold,null);}
 }else{
  oval(20,22,18,9,wood);oval(20,18,18,10,stone);
  oval(25,13,6,8,green);box(21,5,8,3,gold);
  path('M20 13L14 9L17 16L21 18Z',green[1]);
  oval(31,13,4,4,null,ink,1.25);
  oval(11,20,5,2,gold);box(8,13,6,7,stone,2);oval(11,14,3,1.5,wood);
 }
});

// Taper each root to a fork instead of outlining a staircase of dark pixels.
register('grip bud liveBud vent',({c,path,stroke,wash,gem},id)=>{
 const spring=id==='liveBud',bud=spring||id==='bud';
 for(const flip of [1,-1]){
  c.save();c.translate(20,0);c.scale(flip,1);
  if(flip<0){c.translate(0,4);c.scale(.94,.86);}
  path('M-2 13Q-6 22 5 30Q11 35 19 37Q12 32 11 29L16 28Q6 28 5 20L4 14Z',wash(13,24,wood));
  stroke('M2 20Q2 28 13 34','#ffcf88',1.1);
  stroke('M4 20Q6 27 11 29','#955341',.6);
  if(!bud){
   path('M-1 23Q8 17 6 9L8 2Q10 8 10 12Q16 9 17 2Q21 12 12 17L5 25Z',wash(2,23,wood));
   stroke('M3 21Q11 17 15 10',gold[0],.85);
  }
  c.restore();
 }
 if(bud){
  path('M20 23Q11 15 20 4Q29 15 20 23Z',wash(4,19,spring?green:violet));
  path('M20 23Q9 21 7 10Q17 10 20 23Q23 10 33 10Q31 21 20 23Z',wash(10,13,spring?green:violet));
  stroke('M11 13L18 20M29 13L22 20');
 }else if(id==='vent'){
  path('M15 26Q12 22 16 15L18 19Q22 16 20 8Q30 18 24 26Z',wash(8,18,red));
  gem(20,22,4,gold);
 }else{
  path('M10 15Q18 22 30 21L28 26Q17 26 8 19Z',wash(15,11,red));
  stroke('M12 17Q20 22 29 22',gold[0]);
  gem(19,22,4,gold);
 }
});
register('cleatIdle cleatLit eyeIdle eyeLit prismIdle prismLit',({box,oval,path,stroke,gem,wash},id)=>{
 const active=id.endsWith('Lit');
 box(8,31,24,7,stone);
 if(id.startsWith('eye')){
  path('M2 20Q20 -3 38 20Q20 43 2 20Z',wash(9,22,stone));
  oval(20,20,8,active?3:11,active?green:gold);
  if(!active){oval(20,20,3,8,dark);oval(18,16,2,2,light,null);}
 }else if(id.startsWith('prism')){
  box(12,23,16,9,gold);
  gem(20,16,15,active?gold:water);
 }else{
  box(12,19,16,15,wood);
  oval(20,14,14,13,gold);oval(20,14,10,9,active?green:dark);
  stroke('M9 11Q13 3 23 4',light,1.4);
  if(active)for(const y of [25,28,31])box(9,y,22,2.8,gold);
 }
});
register('staffCover staffPassage swordCover swordPassage ropeCover ropePassage crownCover crownPassage shroudCover shroudPassage archOpen archLocked',({c,box,oval,path,stroke,gem,wash},id,pull=0)=>{
 const trim=id.startsWith('sword')?red:id.startsWith('shroud')?green:id.startsWith('rope')?violet:id.startsWith('crown')?gold:iron;
 path('M2 37V18C2 -4 38 -4 38 18V37Z',wash(1,36,stone));
 path('M7 35V18C7 3 33 3 33 18V35Z',wash(6,28,[dark,'#584261']));
 for(const x of [5,35]){
  box(x-3,13,6,22,trim);
  for(const y of [13,23,32])box(x-4,y,8,4,stone);
 }
 for(let i=0;i<3;i++)box(9-i*2,26+i*4,22+i*4,4,stone,1);
 // The closed seal still shows which tool opens it.
 if(id==='ropeCover'){
  for(const x of [9,17,25])box(x,11,7,22,wood);
  box(8,21,24,4,iron);
  c.save();c.translate(20,10);c.rotate(pull*.27);c.translate(-20,-10);
  stroke('M20 10V21',edge,3.4);stroke('M20 10V21',light,1.7);
  oval(20,24,6,5.6,gold);oval(20,24,3.8,3.4,dark);c.restore();
 }else if(id==='shroudCover'){
  c.save();c.translate(20,11);if(pull)c.transform(1,0,pull*.14,1-pull*.12,0,0);c.translate(-20,-11);
  path('M8 12Q20 7 32 12V33Q28 33 24 30Q20 34 16 30L8 33Z',wash(12,21,violet));
  stroke('M11 13V28M19 11V29M28 13V28','#fadaaeb5',1.3);
  c.restore();
  for(const x of [7,33])for(const y of [15,21,27])oval(x+y%4-2,y,2.4,2,green);
 }else if(id==='crownCover'){
  box(8,11,24,22,gold);
  for(const x of [10,21])for(const y of [13,23]){
   box(x,y,9,8,water);stroke('M'+(x+2)+' '+(y+4)+'l3 -2');
  }
  if(pull){
   c.save();c.globalAlpha*=pull*.94;
   stroke('M11 18L17 13 M23 28L29 23','#fff7be',2.2);
   stroke('M16 28L25 16','#ffffffae',.9);
   c.restore();
  }
 }else if(id.endsWith('Cover')){
  for(let i=0;i<4;i++)box(8,13+i*5,24,5,trim,1);
  stroke('M13 13v5M24 18v5M17 23v5M27 28v5',edge);
  const crack='M23 11L18 19L22 23L16 34';
  stroke(crack,dark,2.3);
  if(id==='staffCover')stroke(crack,'#ffed99',1.15);
  else stroke('M18 19L12 16M20 27L27 24',dark,1.4);
  if(pull){
   c.save();c.globalAlpha*=pull;
   stroke(crack,id==='staffCover'?'#fff09b75':'#fa996366',4);
   stroke(crack,'#fff6c9',1.25);
   if(id==='swordCover')stroke('M18 19L12 16M20 27L27 24','#ffd38b',1);
   c.restore();
  }
 }else if(id==='archLocked'){
  for(const x of [11,17,23,29])box(x-1.4,11,2.8,20,iron);
  box(7,18,26,5,gold);
 }else if(id==='archOpen')stroke('M15 20L20 15L25 20',light,1.6);
 gem(20,7,5.5,gold);
});
register('grateOpen grateShut cellarShut cellarOpen',({c,box,oval,stroke,path,gem,wash},id,pull=0)=>{
 const cellar=id.startsWith('cellar');
 box(1,4,38,32,cellar?wood:iron,5);
 box(5,8,30,24,dark,3);
 if(id.endsWith('Open')){
  for(let i=0;i<4;i++)box(6+i,26-5*i,28-2*i,4,stone,1);
 }else if(cellar){
  // The bent strap and latch stay on the loose boards as the wind lifts them.
  c.save();c.translate(6,8);c.rotate(-.085*pull);c.translate(-6,-8);
  for(let i=0;i<5;i++)box(5+i*6,8,6,24,wood,1);
  stroke('M7 29L32 12',edge,4);
  stroke('M7 29L32 12',wood[0],2);
  path('M3 19Q0 9 8 6Q12 1 17 4Q12 11 6 10Z',wash(4,13,green));
  gem(21,21,6,gold);
  c.save();c.translate(31,11);c.rotate(-.26-.35*pull);
  box(-2,-6,4,10,iron,1);oval(0,1,1,.95,gold);
  box(-3,-4,6,2.7,gold,1);c.restore();c.restore();
 }else{
  for(let x=10;x<=30;x+=5)box(x-1.5,8,3,24,iron);
  box(4,17,32,5,gold);
 }
});

// Only these illustrations replace atlas cells. Keep transparent padding for
// perched and suspended pieces, including the baked-in height of the spring.
// The sleeping guardians sit in the cave wall. Keep their eyes half closed
// and stone muted so the moving, green-eyed guardian is distinct in battle.
register('stoneIdol',({path,stroke,oval,wash})=>{
 const line='#514261',shade=['#d8cdd8','#978ca8','#665b7a'];
 oval(20,36,17,2.5,'#39284066',null);
 path('M3 27Q2 19 9 14Q14 9 23 10Q34 11 37 22Q39 33 31 36Q20 39 9 36Q3 35 3 27Z',wash(10,26,shade),line,1.05);
 path('M6 24Q8 14 17 13Q28 11 32 19Q34 24 29 28Q26 31 21 32Q10 33 6 24Z',wash(13,20,['#f4e2d4','#cabccc','#91819d']),null);
 stroke('M9 19Q11 15 16 15M23 13Q27 13 30 16','#fff3d7',1);
 for(const x of [14,25]){
  oval(x,23.3,1.3,1.7,'#57445d',null);
  stroke('M'+(x-2.6)+' 21.5q2.5 -.5 5.2 .1','#5b465c',1.5);
  stroke('M'+(x-2.3)+' 25l-.7 1.1m2 -.9l-.6 1.1','#bd7d88',.7);
 }
 stroke('M17.6 27.4Q19.5 27.9 21.4 27.4','#5f4962',1);
 for(const x of [7,33]){
  oval(x,33,5.7,3.6,shade,line,.95);
  stroke('M'+(x-3)+' 32.5q1 -1.7 3.5 -1.5','#efdccf',.95);
 }
 path('M22 13L20 16Q19 12 16 11Q11 11 10 6Q17 5 20 11Q22 4 29 3Q28 10 23 11Z',wash(4,10,['#e3f0a2','#82bf83','#549387']),'#435765',.9);
 stroke('M21 11Q23 8 26 6M18 11L14 8','#edec97',.74);
});
const bounds={
 brake:[1,3,32,21],mountainSpring:[2,14,39,24],glassCart:[2,11,33,28],
 stove:[2,4,23,23],ghostBell:[2,5,23,28],font:[1,4,23,29],fountain:[1,4,39,29],
 shears:[0,3,35,16],pedal:[0,3,35,16],gateMass:[0,3,27,19],
 eyeIdle:[0,3,16,15],eyeLit:[0,3,16,15]
};
export const illustratedProps=Object.freeze([...catalog.keys()]);
// Animate only the loose part. Use the exact origin and density of the
// cached prop so a responsive hinge cannot move its collision cell.
export function movingCover(c,name,cell,x,feet,pull){
 const [,,w,h,px,py]=cell;
 c.save();c.translate(x-2*px,feet-2*py);c.scale(w/20,h/20);
 catalog.get(name)(kit(c,w/h),name,pull);
 c.restore();
}
export function propStamp(name,w,h){
 const paint=catalog.get(name);
 if(!paint||typeof document==='undefined')return null;
 if(stamps.has(name))return stamps.get(name);
 const canvas=document.createElement('canvas');
 canvas.width=w*4;canvas.height=h*4;
 const c=canvas.getContext('2d'),[x,y,width,height]=bounds[name]??[0,0,w,h];
 c.scale(4,4);c.translate(x,y);c.scale(width/40,height/40);
 paint(kit(c,width/height),name);
 stamps.set(name,canvas);
 return canvas;
}

// Cranks stay on the painted axle while the game animates the grip.
export function crank(c,x,feet,scale,angle,length,active=false){
 const b=brush(c);
 c.save();
 c.translate(x+13.2*scale,feet-21*scale);
 c.rotate(angle);
 b.box(-1.4,-1.45,length+2,2.9,1.3,'#e0af70',ink,.72);
 b.oval(0,0,1.65,1.65,'#fbdfac',ink,.64);
 b.oval(length,0,2.6,2.6,active?'#7bc8a0':'#d97658',ink,.75);
 b.oval(length-.65,-.7,1.1,.8,light);
 c.restore();
}
