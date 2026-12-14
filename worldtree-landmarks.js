import {brush} from './worldtree-field-miniatures.js?v=petal334';

const ink='#603e50',sun='#ffe8a4',shade='#31274057';
export function millFacade(c,x,y){
 c.save();c.translate(x,y);
 const {box,oval,path}=brush(c);
 oval(1,1,54,10,shade);
 box(-47,-43,94,46,8,'#c48969',ink,1.7);
 box(-44,-36,85,29,4,'#ffdc98');
 for(const a of [-43,-21,16,38])box(a,-36,5,33,2,'#965358',ink,1.2);
 path('M-46 -24L-46 -36H45V-28Q14 -22 -15 -27Z','#78405355');
 for(const a of [-31,29]){
  box(a-8,-27,16,17,5,'#975454',ink,1.4);
  box(a-6,-25,12,13,4,'#fff8ac');
  path('M'+a+' -25v14m-6 -8h12',null,'#bf7050',1.5);
  box(a-10,-12,21,5,2,'#bd6453',ink,1.2);
  for(let i=-7;i<9;i+=5)oval(a+i,-12,4,2.6,i%3?'#729b62':'#a4bf62','#466952');
  for(let i=-5;i<9;i+=7)oval(a+i,-14,1.7,1.6,'#ff9070');
 }
 path('M-15 2V-19Q0 -39 15 -19V2Z','#ab6760',ink,1.6);
 path('M-11 2V-18Q0 -32 11 -18V2Z','#442e47',ink);
 box(-15,1,30,5,2,'#e5b47c',ink,1.3);
 path('M-34 -43L-26 -82Q-7 -101 17 -82L26 -43Z','#deb381',ink,1.8);
 path('M-29 -47L-23 -80L4 -84L8 -47Z','#ffe2a1');
 path('M-35 -78Q-13 -91 -9 -110Q-2 -104 3 -96L23 -79Q1 -73 -35 -78Z','#397571',ink,1.7);
 path('M-26 -83Q-14 -91 -9 -106L-11 -85Z','#79b99c');
 oval(-9,-109,3,3,sun,ink,1);
 path('M-56 -36Q-44 -41 -33 -59Q-4 -56 32 -59Q40 -46 56 -36Q49 -29 39 -33Q-1 -29 -45 -33Q-53 -31 -56 -36Z','#34636a',ink,1.8);
 for(let i=-4;i<=4;i++){
  const a=i*7.4,d=i*3.7;
  path('M'+a+' -57l'+(d-4)+' 18q5 6 12 1L'+(a+6)+' -57Z',i%2?'#48948a':'#56a891','#376474',1);
 }
 path('M-35 -56Q0 -53 35 -56',null,'#acd48f',2.5);
 c.restore();
}
export function lookout(c,x,y,angle){
 c.save();c.translate(x,y);
 const {oval,path}=brush(c);
 oval(0,0,26,5,'#28637499');
 path('M-32 -2Q-38 4 -14 4M12 5Q36 3 29 0',null,'#9bd5bf',1.3);
 c.save();c.scale(Math.cos(angle)<-.01?-1:1,1);
 path('M-25 0Q-8 -6 -14 -22L-24 -35L-22 -51Q-18 -52 -18 -40L-10 -34Q-4 -38 -6 -59Q-1 -61 1 -45L-1 -37Q15 -40 16 -50L14 -61L20 -56L22 -49L32 -57Q36 -55 27 -46Q24 -36 11 -30Q6 -22 10 -12Q12 -5 25 -3Q25 1 9 -2L6 -4Q-1 4 -5 1L-3 -7Q-24 5 -25 0Z','#925456',ink,1.7);
 path('M-19 -45Q-20 -37 -9 -31M-4 -53Q-1 -46 -4 -40M3 -35Q17 -37 21 -47M-19 -1L-8 -8L-10 -17M1 -14Q1 -7 12 -4',null,'#d78e5a',2.4);
 for(const [u,v,r] of [[-21,-48,-.6],[-25,-45,.3],[22,-50,.65],[28,-54,-.55],[-5,-56,.5]])oval(u,v,5,2.7,'#88bc6c','#476354',1,r);
 c.restore();
 oval(-2,-26,14,11,'#613446',ink,1.4);
 oval(-2,-26,11.8,8.7,'#e6944c','#ffd77e',1.6);
 c.restore();
}
export function spires(c,x,y){
 c.save();c.translate(x,y);
 const {oval,path,box}=brush(c);
 oval(2,6,74,6,'#336f73');
 path('M-76 3Q-43 -17 0 -17Q38 -16 72 5Q21 11 -76 3Z','#609480');
 box(-35,-22,72,22,6,'#80a196','#567f85',1.5);
 for(const [a,w,h] of [[-32,10,32],[1,14,50],[27,8,28]]){
  c.save();c.translate(a,-h);
  box(-w,0,w*2,h,3,'#99b5a8','#547f82',1.2);
  box(-w+2,1,w-1,h-4,3,'#becbb1');
  for(const u of [-4,3])box(u-1.4,7,3,8,1.5,'#56858a');
  path('M-16 0Q-6 -7 0 -24Q5 -8 16 0Q0 5 -16 0Z','#497d83','#507581',1.2);
  path('M-11 -1Q-4 -9 0 -21L-2 -2Z','#75aca3');
  oval(0,-24,1.8,2,'#e1cd92');c.restore();
  box(a-6,9,12,4,2,'#75ada870');box(a-3,16,9,1.5,.7,'#7bb6ad88');
 }
 for(let i=-5;i<=5;i++)oval(i*10,1,11,4+i*i%5,'#65977e');
 path('M-69 7Q-19 9 18 7M25 8L63 7M-16 14H0',null,'#8abbac',1.6);
 c.restore();
}
export function skiff(c,x,y){
 c.save();c.translate(x-32,y+2);
 const {oval,box,path}=brush(c);
 oval(0,-5,30,6,shade);
 path('M-31 -5Q-24 2 -2 1M4 2L19 1M29 -6Q39 -4 41 -7',null,'#afe9df',1.5);
 path('M-29 -17Q-3 -29 23 -22L22 -9Q-1 2 -28 -10Z','#994e47',ink,1.5);
 path('M-29 -16Q-13 -32 24 -25L23 -16Q-6 -5 -29 -16Z','#663e47',ink,2.4);
 path('M-29 -16Q-13 -32 24 -25L23 -16Q-6 -5 -29 -16Z',null,'#ffc57a',1.6);
 for(const a of [-12,5,15])box(a,-23,4,10,1,'#db925a',ink,1);
 path('M-23 -12Q-6 -7 18 -14M-21 -7L8 -26',null,'#fac983',1.6);
 oval(-20,-7,6,2.3,'#e4a361',ink,1,-.55);
 box(31,-23,8,17,3,'#985649',ink,1.3);
 oval(35,-22,5,3,'#f3c07c',ink,1.3);
 path('M23 -19Q29 -13 35 -16h4M31 -14H39',null,sun,1.6);
 c.restore();
}
export function cooler(c,x,y,k){
 c.save();c.translate(x,y);c.scale(k,k);
 const {path,box,oval}=brush(c);
 oval(1,-1,30,4,shade);
 path('M-25 -8Q-12 -30 -19 -48H19Q13 -30 25 -8Z','#568099','#443958',1.2);
 path('M-23 -8Q-11 -31 -17 -47H5L9 -9Z','#80afbc');
 path('M-17 -10Q-8 -30 -13 -46H-9Q-6 -28 -11 -10Z','#bee4ce');
 for(const [w,y] of [[22,-49],[20,-39],[26,-12]])box(-w,y,2*w,3.7,1.8,'#de9054',ink,1);
 oval(0,-49,22,5.6,'#96c3bf','#403754',1.15);
 oval(0,-49,17,3.5,'#393553','#d7e8cb');
 path('M1 -34L-6 -23H-1L-4 -15L7 -27H2L6 -34Z','#ffe77e','#945441');
 box(-27,-9,54,8,2,'#4d4b68',ink);
 for(let i=-20;i<=20;i+=10){
  box(i-2,-9,5,8,2,'#ce7353',ink);
  box(i-1,-8,1.7,5,.8,sun);
 }
 c.restore();
}
export function terminals(c,x,y){
 c.save();c.translate(x,y);const {box,oval,path}=brush(c);
 box(-15,-4,30,4,2,'#656884','#42354f',1.25);
 path('M-12 -12Q0 -5 12 -12M-12 -9Q0 -2 12 -9',null,'#604151',1.6);
 for(const a of [-12,12]){
  box(a-2,-17,4,14,1,'#63778e',ink,1.2);
  for(const h of [-8,-12,-16])oval(a,h,4,2,h===-16?'#ffbf52':'#badfdb',ink,1.15);
 }
 c.restore();
}
