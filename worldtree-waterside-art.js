import {brush} from './worldtree-field-miniatures.js?v=petal334';

const rock='#54465a',edge='#673e4b',moss='#7eb956';
export function boulder(c,x,y,scale=1,basalt=false){
 c.save();c.translate(x,y);c.scale(scale,scale);
 const b=brush(c),[dark,mid,pale,shine]=basalt?['#544861','#817289','#af9aa2','#ddbeb2']:['#846575','#b59081','#d2b38b','#ffe4a9'];
 b.oval(0,0,17,3.1,'#45345740');
 b.path('M-16 -4 Q-16 -13 -8 -14 C-7 -20 5 -22 9 -15 Q12 -12 12 -8 Q17 -6 14 -2 C9 2 -17 2 -16 -4Z',dark,rock,1.04);
 b.path('M-15 -6 Q-14 -13 -7 -13 Q-5 -20 4 -18 Q10 -17 11 -9 Q8 -11 5 -5 Q2 -1 -6 -3 Q-12 -2 -15 -6',mid);
 b.path('M-7 -11Q-5 -19 3 -17 Q8 -16 7 -12 L2 -12 Q-1 -8 -7 -11M-15 -7Q-13 -13 -8 -11L-6 -8Z',pale);
 b.path('M-4 -14 Q-2 -17 2 -16 M-13 -9 L-11 -10',null,shine,1.3);
 b.path('M-8 -13 Q-6 -9 -7 -7L-3 -5 M4 -3Q4 -10 11 -9',null,dark,1);
 b.oval(11,-4,5.2,4.3,mid,rock,.86);
 b.oval(10,-5.4,3.7,2,pale);b.oval(9,-6,1.6,.8,shine);
 b.oval(-12,-2,4,2.9,mid,rock,.85);b.oval(-13,-3,2.2,1,pale);
 c.restore();
}
export function grotto(c,x,y){
 c.save();c.translate(x,y);const b=brush(c);
 b.oval(0,7,26,4,'#68434e4d');
 b.path('M-22 7Q-28 -12 -12 -24Q-3 -32 13 -24Q26 -15 23 7Z','#59616a',rock,1.35);
 b.path('M-15 6C-17 -23 15 -23 15 6Z','#292637',rock,1);
 b.path('M-13 6Q-6 -8 12 -3L14 6Z','#38354a');
 // Curved, overlapping stones follow the vault and leave the stair mouth clear.
 for(const d of [-1,1]){
  c.save();c.scale(d,1);
  for(const [i,[a,h,r,t,angle]] of [[17,1,6.7,7,.11],[18,-10,5.3,6.8,-.21],[12,-18,5.6,7.1,-.6],[4,-22,5.6,6.9,-1.3]].entries()){
   b.oval(a,h,r,t,'#696476',rock,.92,angle);
   b.oval(a-d*.8,h-1.3,r-.9,t-1.4,i%2?'#a09391':'#b3a194',null,0,angle);
   b.oval(a-d*1.6,h-3,r*.5,t*.26,'#ead2ae',null,0,angle*.5);
  }
  boulder(c,19,8,.52);
  for(const [a,h,r]of [[6,-26,4],[12,-24,5],[15,-21,3.6],[19,-18,2.4],[21,2,3.3],[16,5,2.7]]){
   b.oval(a,h,r+1,r*.82,'#477364');
   b.oval(a,h-.85,r,r*.77,moss);b.oval(a-1,h-1.7,r*.57,r*.35,'#c5e479');
  }
  b.path('M12 -22 Q15 -18 13 -15 M19 -17L20 -14',null,'#5a9852',1.8);
  c.restore();
 }
 for(let i=0;i<4;i++){
  const a=7.5+1.55*i,h=-3+i*3.1;
  b.box(-a,h,a*2,4,1.3,['#515465','#736b71','#998177','#bd9878'][i],rock,.7);
  b.box(1-a,h+.35,2*a-2,1.24,.62,['#888386','#ac9d87','#e2c294','#ffe1a8'][i]);
 }
 b.path('M-4 -25 Q0 -28 4 -25 Q4 -20 0 -18 Q-4 -20 -4 -25','#5f8582',rock);
 b.path('M0 -25 Q5 -20 0 -20 Q-4 -20 0 -25','#8ee9e0','#f9e39e');
 c.restore();
}
export function fireStair(c,x,y,locked){
 c.save();c.translate(x,y);const b=brush(c);
 b.oval(0,7,18,4,'#714c4942');
 b.box(-15,-16,30,25,6,'#754951',rock,1.2);
 b.box(-12,-14,24,21,5,'#3e2c44');
 for(let i=0;i<5;i++){
  const w=7+i*1.3,h=-12+i*4;
  b.box(-w,h,w*2,5,1.6,['#654051','#824653','#aa5e50','#c78659','#d6a471'][i],rock);
  b.box(1-w,h+.4,2*w-2,1.35,1,locked?'#be9181':'#ffcf81');
 }
 for(const d of [-1,1]){
  b.box(d*13-3,-16,6,21,2.8,'#9c7871',rock);
  b.oval(d*13,-14,4.6,4.1,'#e59d61',rock,1);
  b.oval(d*13,-15,3.4,2.2,'#ffdf90');
  if(!locked){
   c.save();c.translate(d*13,-16);
   b.path('M-2 0Q-6 -4 0 -10Q0 -6 2 -6Q6 2 -2 0','#ff8052','#a84f49');
   b.oval(0,-2,1.6,2.4,'#ffef89');c.restore();
  }
 }
 if(locked){
  b.box(-15,-8,30,6,2.5,'#995b49',edge,1.1);
  b.oval(0,-5,6,6,'#da8749',edge,1);
  b.path('M-1 -10H1L1 -5H3V-4H1L0 -1L-1 -4H-3V-5H-1Z','#ffefad');
 }
 c.restore();
}
export function steppingStone(c,x,y,bank){
 c.save();c.translate(x,y);const b=brush(c);
 b.oval(0,2,13,6,bank?'#8f7f79':'#3c8296');
 b.oval(0,-.4,12,6.1,bank?'#d6c4a1':'#76b1b1',bank?'#906e62':'#448998');
 b.oval(-2,-1.9,8.6,3.5,bank?'#eddbac':'#8fc9bf');
 b.path('M-9 -2Q-6 -5 0 -5 M-6 -1L-4 -2',null,bank?'#ffefca':'#c2e9cf',1.1);
 b.path('M-13 4 Q-8 9 1 8 M8 7L12 5',null,'#d3f5e0',1.2);c.restore();
}
export function pier(c,x,y,w,h){
 const b=brush(c),count=Math.round(h/9),step=h/count;
 b.box(x,y,w,h+4,3,'#97574d',edge,1);
 for(let i=0;i<count;i++){
  const a=y+i*step;
  b.box(x+.6,a,w-1.2,step-.6,2,['#db915d','#e6a262','#d88957'][i%3],edge,.55);
  b.box(x+2,a+.8,w-5,1.15,.56,'#ffce82');
  b.box(x+w*(i%2?.24:.42),a+step*.55,w*.28,.8,.4,'#b26a4e');
  for(const u of [x+4,x+w-4])b.oval(u,a+step*.48,.94,.84,'#7c5050');
 }
 for(const yy of [y+2,y+h-2])for(const xx of [x+2,x+w-2]){
  b.box(xx-3,yy-6,6,10,1.9,'#915245',edge);b.box(xx-3.5,yy-4,7,2,.8,'#f7c573',edge,.55);
  b.oval(xx,yy-6,3.7,2.7,'#ffda91',edge,.91);b.oval(xx,yy-6,1.8,1.1,'#de8b55');
 }
}
export function aqueduct(c){
 c.save();c.translate(210,277);c.rotate(.178);
 const b=brush(c);
 b.box(0,3,131,6,2,'#42294455');
 b.box(0,-4,131,10,3,'#b56a47',edge,1);
 b.box(1,-3.6,129,1.4,.7,'#ffcb7e');
 b.box(1,-2,129,5.3,1.5,'#4598b5',edge,.6);
 b.box(1,-1.3,129,3.3,1.5,'#6ae0dd');
 for(let x=9;x<129;x+=22){
  b.box(x,-5.3,4,12.5,1.7,'#a05644',edge,.92);
  b.oval(x+2,-4,1.8,.9,'#ffd87e');b.oval(x+2,5,.91,.8,'#f8b04e');
  b.box(x+7,-1,8,1,.5,'#e4fff4');b.oval(x+17,.7,1.6,.5,'#d7fffa');
 }
 c.restore();
}
export function basin(c,x,y,clock){
 c.save();c.translate(x,y);const b=brush(c);
 b.oval(0,0,17,3.4,'#38515a55');
 b.box(-15,-11,30,11,5,'#467378','#474459',1.1);
 b.oval(0,-7,15,6.5,'#589787','#474459',1);
 b.oval(0,-10,15.6,7.65,'#a9c6a2','#4d4d5c',1.1);
 b.oval(0,-10,12.5,5.7,'#427180','#3b685e');
 b.oval(0,-9,11.6,4.45,'#63ceca');
 b.path('M-4 -16Q-6 -23 -12 -22L-14 -19Q-9 -20 -8 -16Z','#b28051',edge,1);
 b.path('M-12 -19Q-7 -19 -6 -13',null,'#dcf4bc',1.35);
 b.oval(-4,-10,4,1.6,null,'#d8ffff',.78);
 b.oval(-5,-15+clock*8%5,1,1.35,'#eeffff');
 b.oval(5,-9,3,.9,'#a4f5e4');
 for(const d of [-1,1])b.oval(d*11,-4,1.6,1.6,'#edb762',edge);
 c.restore();
}
// The shed has an empty wheel bay. A single moving wheel sits over it.
export function millShed(c,x,y){
 c.save();c.translate(x,y);const b=brush(c);
 b.box(-27,-57,54,56,6,'#925049',edge,1.6);
 for(let i=0;i<6;i++)b.box(-26+i*9,-53,7.5,49,2,i%2?'#ce8153':'#bc704d');
 b.oval(0,-28,23,26,'#514154',edge,1.4);
 b.path('M-34 -53 Q-21 -55 -6 -73 Q0 -80 6 -73 Q20 -56 34 -53 Q36 -47 28 -47 H-28 Q-36 -47 -34 -53Z','#31626a','#483349',1.55);
 b.path('M-30 -52Q-18 -56 -5 -72Q0 -78 5 -72Q16 -59 29 -53Z','#479787');
 b.path('M-16 -62Q-4 -58 13 -64 M-24 -56Q-14 -54 22 -57',null,'#326973',1.45);
 b.path('M-29 -52Q-16 -58 -4 -72Q0 -76 4 -72M-25 -50H17',null,'#9ec782',1.6);
 for(const d of [-1,1]){
  b.box(d*25-2,-47,4,45,1.8,'#75434a',edge);
  b.box(d*25-3,-12,6,5,2,'#e6a453',edge);
 }
 c.restore();
}
export function millRotor(c,x,y,clock){
 c.save();c.translate(x,y);c.scale(1,1.1);c.rotate(Math.floor(clock*8)*Math.PI/32);
 const b=brush(c);
 for(let i=0;i<8;i++){
  c.rotate(Math.PI/4);
  b.box(-2,-23,4,23,1,'#da8d50',edge,1.1);
  b.box(-1.5,-21,1,17,.5,'#ffcd76');
  b.box(-5,-27,10,6,1.7,'#be7046',edge,1.1);
  b.box(-4,-26,8,1,.5,'#ffe088');
 }
 b.oval(0,0,21,21,null,edge,5);
 b.oval(0,0,21,21,null,'#e99150',3.15);
 b.oval(0,0,21.8,21.8,null,'#ffd687',1);
 c.restore();c.save();c.translate(x,y);
 b.oval(0,0,6,6,'#bd6a40',edge,1.2);b.oval(0,-1,4.36,4.24,'#ffc561');b.oval(-1,-2,1.8,1.7,'#fff0a9');
 c.restore();
}
