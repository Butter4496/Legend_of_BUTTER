import {smallPlate} from './worldtree-tasting.js?v=promise407';
import {trips} from './worldtree-promises.js?v=promise407';
import {pebble,souvenir,tints} from './worldtree-souvenirs.js?v=promise407';
import {npcFrame} from './worldtree-npc-art.js?v=duels295';
import {erpin} from './worldtree-journey-scenery.js?v=gather341';
import {drawButter} from './worldtree-sprites.js?v=bounce356';
import {wash,oval,glint} from './worldtree-effect-ink.js?v=ink368';

// Each picture is inked only on opening its page. The same whole body
// sheets are used as on the field, including their direction and footing.
const paint={
 cake:['#fdc296','#ffe8b3','#bf7457','#985053'],ripple:['#96dbdc','#fcf3c6','#4e9b8e','#347979'],
 lily:['#7ecaca','#feefb1','#729859','#507c76'],pebble:['#987483','#f8bb75','#926568','#704d59'],
 hush:['#998ac2','#ffe5ab','#b48785','#765468'],toast:['#dc7b5d','#ffd689','#ac6952','#7c4243'],
 ember:['#40315a','#cb7166','#75445a','#58344d']
};
// The left of an unanswered photograph is Butter's empty place. After
// "later" put the thing the friend has been keeping for Butter there.
function setAside(c,key,n){
 c.save();c.translate(38,124);
 const tea='#855347',paper='#fff4cd',rose='#ad554c';
 function rect(x,y,w,h,r,fill,ink=tea){
  c.beginPath();c.roundRect(x,y,w,h,r);wash(c,fill,ink,1.4);
 }
 if(key==='lily'||key==='ripple'){
  c.translate(1,-20);
  for(const a of [21,13])oval(c,0,0,a,a*.26,null,'#e6fff2',1.55);
  if(key==='lily'){
   c.beginPath();c.moveTo(0,-4);c.lineTo(-14,-2);
   c.bezierCurveTo(-27,-17,10,-22,15,-10);c.bezierCurveTo(22,0,4,6,-9,1);
   c.closePath();wash(c,'#9dbf61','#4e774f',1.6);
   c.beginPath();c.moveTo(10,-7);c.lineTo(-1,-5);c.lineTo(-5,-13);wash(c,null,'#e2eb86',1.7);
   oval(c,5,-10,3.2,2.8,'#c4fcf1','#497579',1.3);
  }else{
   souvenir(c,'ripple',0,-10,1.2);
   // The echo flares in both directions above the rim of the water.
   for(const side of [-1,1])for(const a of [13,18]){
    c.beginPath();c.moveTo(side*a,-19);c.quadraticCurveTo(side*(a+4),-14,side*a,-9);
    wash(c,null,'#376376',3.9);wash(c,null,'#fcffda',1.65);
   }
  }
  c.restore();return;
 }
 oval(c,1,1,22,4.7,'#4a273b48');
 if(key==='cake'){
  c.rotate(-.13);
  rect(-17,-28,35,32,5,'#ffe7ac',rose);
  for(const sign of [-1,1]){
   c.save();c.translate(sign*6,-4);c.rotate(sign*.13);
   rect(-2,-18,4,17,2,'#ffcd70');
   c.beginPath();c.moveTo(-4,-26);c.lineTo(-4,-18);
   c.bezierCurveTo(-4,-13,4,-13,4,-18);c.lineTo(4,-26);
   wash(c,paper,tea,1.7);
   c.beginPath();c.moveTo(0,-26);c.lineTo(0,-19);wash(c,null,tea,1.6);
   c.restore();
  }
  rect(-18,-10,37,8,3,'#ef8d88',rose);
  oval(c,1,-6,4.6,4.4,'#fff3ca',rose,1.2);
 }else if(key==='pebble'){
  // Flat stones are still lying separately. The tower only exists after
  // the interaction at the spring. Show up to four, with the total in text.
  for(let i=0;i<Math.min(n,4);i++){
   const [x,y,w]=[[0,-5,12],[13,-11,8],[-10,-14,9],[12,-1,7]][i];
   pebble(c,x,y,w,5,['#deb080','#fddea0','#cca298','#edc895'][i]);
  }
 }else if(key==='hush'){
  rect(-21,-6,43,9,4,'#cf8280');rect(-21,-9,43,8,4,'#f7cb89');
  pebble(c,-8,-13,8,6,'#f5dcae');pebble(c,9,-12,7.5,5.7,'#cf9e86');
  c.beginPath();c.moveTo(-19,-4);c.quadraticCurveTo(0,2,19,-4);wash(c,null,rose,1.4);
 }else if(key==='toast'){
  oval(c,0,-3,20,5.5,paper,tea,1.5);
  c.beginPath();c.moveTo(-2,-26);
  c.bezierCurveTo(25,-12,10,-1,1,-2);c.bezierCurveTo(-19,-2,-14,-16,-2,-26);
  wash(c,'#603e43','#482c36',1.5);
  c.beginPath();c.moveTo(-8,-14);c.lineTo(7,-17);c.quadraticCurveTo(2,-7,-8,-14);
  wash(c,'#ffd779','#432735',1.25);
  c.beginPath();c.moveTo(4,-29);c.bezierCurveTo(-8,-34,14,-40,3,-44);wash(c,null,paper,2.3);
 }else if(key==='ember'){
  rect(-19,-12,38,15,6,'#68ada1','#3c545a');rect(-20,-16,40,12,5,'#94c8ad','#3c545a');
  rect(-13,-12,26,3,1.5,paper,'#508b87');
  for(let i=-1;i<=1;i++)souvenir(c,'ember',i*14,-22+i*2,.8,i*.09);
 }
 c.restore();
}
export function postcard(canvas,art,key,kept,later=0,guest=null){
 const c=canvas.getContext('2d'),{id}=trips[key],[ink,trim]=tints(id);
 c.save();c.scale(canvas.width/248,canvas.height/154);c.imageSmoothingEnabled=true;
 const [sky,middle,land,deep]=paint[key];
 const bg=c.createLinearGradient(0,0,0,135);
 bg.addColorStop(0,sky);bg.addColorStop(.7,middle);bg.addColorStop(1,land);
 c.fillStyle=bg;c.fillRect(0,0,248,154);
 function bar(x,y,w,h,r,fill,line,width=1){
  c.beginPath();c.roundRect(x,y,w,h,r);wash(c,fill,line,width);
 }
 function hill(y,col){
  c.beginPath();c.moveTo(0,154);c.lineTo(0,y);
  c.bezierCurveTo(80,y-15,150,y+24,248,y-9);c.lineTo(248,154);wash(c,col);
 }
 if(key==='cake'||key==='toast'){
  for(let i=-1;i<12;i++)bar(i*24,-10,24,120,1,i%2?'#fff5d732':'#fff7d573');
  for(const x of [37,211]){
   bar(x-26,15,52,89,26,'#b9674c',deep,1.8);
   bar(x-20,20,40,83,20,'#fff5bb',deep);
   bar(x-1.6,20,3.2,66,1,'#dc9261');bar(x-20,45,40,4,1,'#dc9261');
  }
  for(let i=-1;i<=9;i++){
   bar(27*i,-17,27,35-i%2*3,13,i%2?'#fff6ce':'#e98a6a',land,1.1);
  }
  bar(-8,93,270,70,2,'#ecb370',deep,2);
  for(const x of [67,125,182])bar(x-25,100,50,33,3,'#f6cb91','#c47b5e',1);
 }else if(key==='hush'){
  for(const x of [0,62,124,186,248]){
   bar(x-28,-29,56,175,28,'#98738d',deep,1);
   bar(x-21,5,42,118,21,'#ffecd1','#d4b090',1.5);
   for(let i=0;i<3;i++)bar(x-17+i*12,20,10,100,5,i===1?'#ffdd88':'#afcaca');
   oval(c,x,30,13.6,13.6,'#c9e2d3',deep,1.5);glint(c,x,30,9,[deep,'#ffbb6d','#fff9d6']);
  }
 }else if(key==='ripple'||key==='lily'){
  oval(c,161,42,21,21,'#fffbd5');
  hill(70,'#8fc8a1');hill(82,land);
  c.fillStyle='#85c9bd';c.fillRect(0,88,248,58);
  if(key==='ripple'){
   const x=57,y=67;
   for(let i=0;i<10;i++){
    c.save();c.translate(x,y);c.rotate(i*Math.PI/5+.14);
    bar(-2,0,4,47,1,'#ae7456');bar(-9,40,18,11,2,'#d28b5f','#935944',1.4);c.restore();
   }
   oval(c,x,y,38,38,null,'#865545',6);oval(c,x,y,37,37,null,'#e3a86f',2);
   oval(c,x,y,10,10,'#ffc68a','#865545',2);
  }else for(const x of [14,48,173,214]){
   oval(c,x,68-x%12,37,35,'#77aa71',deep,1);oval(c,x,48-x%12,32,26,'#a5cd78');
  }
  for(let i=0;i<10;i++)bar(i*28-10,94+(i*13)%21,22,2,1.1,'#f8ffcfab');
 }else{
  for(let i=0;i<13;i++){
   const y=(i*19)%26+32;
   c.beginPath();c.moveTo(i*23-25,-1);c.lineTo(i*23-11,y-20);c.lineTo(i*23,y-16);
   c.lineTo(i*23+13,-1);wash(c,deep+'80');
  }
  hill(83,land);
  for(let j=0;j<16;j++)glint(c,(j*31)%248,19+(j*41)%67,1.1+j%3*.5,['#ffe37166','#ffcf79','#fff3b1']);
 }
 hill(112,deep);hill(117,land);
 if(!kept&&later)setAside(c,key,later);
 const ready=art.butter&&(id==='erpin'?art.queenHome:art.npcs);
 if(ready){
  const three=kept&&key==='cake'&&guest&&art.npcs;
  const partner=three?198:kept?169:100,butter=three?49:79;
  const local={...art,conversation:null,actorQuiet:true};
  if(three){
   npcFrame(c,local,guest,124,96,'down',2,91,0);
   c.save();c.translate(140,81);c.scale(1.32,1.32);smallPlate(c,guest);c.restore();
  }
  if(kept){
   oval(c,butter,122,24,5,'#3f29474d');
   drawButter(c,art.butter,butter,124,'right',.5,{size:103,sourceLayout:art.butterLayout,expression:key==='cake'?'chew':'happy'});
  }
  const dir=kept||later?'left':'down';
  if(id==='erpin')erpin(c,local,partner,124,91,dir,2.44);
  else npcFrame(c,local,id,partner,124,dir,kept&&key==='ember'?1:2,92,0);
 }
 c.save();c.translate(kept?124:150,119);
 oval(c,0,2,25,7,'#42233c55');
 if(key==='cake'||key==='toast'){
  bar(-22,-3,44,14,4,'#aa5d46',deep,1.2);oval(c,0,-4,25,7,'#fff5cf',deep,1.45);
  if(key==='cake'){
   bar(-17,-22,34,20,4,'#ec8a79',ink,1.45);bar(-17,-13,34,4,1,'#ffe7a9');
   oval(c,0,-21,17,4.2,'#fffadd',ink,1.25);
   if(kept)bar(-.75,-22,1.5,21,.8,ink);
   for(const side of [-1,1])souvenir(c,key,side*7,-26,side<0?.76:.61,side*.14);
  }else{
   souvenir(c,key,-6,-11,.82,-.22);
   c.save();c.translate(7,-11);c.rotate(.39);
   c.beginPath();c.moveTo(0,-8);c.bezierCurveTo(13,-1,8,7,2,7);
   c.bezierCurveTo(-11,7,-9,-1,0,-8);wash(c,'#75403e','#512c40',1.3);
   c.beginPath();c.moveTo(-4,2);c.lineTo(4,3);c.moveTo(-1,-4);c.lineTo(3,-1);
   wash(c,null,'#df9f62',1.7);c.restore();
  }
 }else souvenir(c,key,0,-12,1.49);
 c.restore();
 for(let i=0;i<7;i++){
  const x=(i*37+13)%248,y=133+((i*17)%21);
  oval(c,x,y,3.8,1.6,trim,null,0,-.6);oval(c,x-5,y-1.8,2.6,1.6,middle,null,0,.78);
 }
 c.restore();
}
