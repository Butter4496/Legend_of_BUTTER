import {brush} from './worldtree-field-miniatures.js?v=petal334';
import {drawButter} from './worldtree-sprites.js?v=bounce356';
import {npcFrame} from './worldtree-npc-art.js?v=duels295';

// A keepsake for the end of the walk. Use the actual game cels at the
// same foot line. A cold resume away from a town has the small voice sheet.
function flower(c,b,x,y,scale,color){
 c.save();c.translate(x,y);c.scale(scale,scale);
 b.path('M0 9 Q-1 5 0 0 M0 7 Q2 5 5 5 Q4 8 0 7','#6c9c5e','#597c53',.72);
 for(let i=0;i<5;i++){c.rotate(Math.PI*.4);b.oval(0,-2.7,2,2.66,color,'#ad695358',.64);}
 b.oval(0,0,1.86,1.9,'#ffbd56','#cd785e',.6);b.oval(-.5,-.9,.72,.56,'#ffffc5');
 c.restore();
}
function garden(c,b,complete){
 const {oval,path}=b;
 const sky=c.createLinearGradient(0,0,0,114);
 sky.addColorStop(0,'#8dd7dd');sky.addColorStop(.65,'#fff0c4');sky.addColorStop(1,'#ffe0a7');
 c.fillStyle=sky;c.fillRect(0,0,448,154);
 oval(308,38,30,30,'#fff9d583');oval(308,38,23,23,'#fffce2');
 path('M36 57 Q33 44 57 44 Q67 22 93 34 Q115 28 123 44 Q147 44 151 54 Q91 58 36 57 M302 50 Q307 43 324 45 Q329 32 344 36 Q361 27 374 38 Q392 39 392 49Z','#fffcedd9');
 path('M-6 71 Q63 32 155 83 L321 90 Q362 53 453 48 L453 108 L-6 104','#98bf9a');
 path('M-5 96 Q39 72 75 81 Q149 89 193 84 L225 83 Q290 66 356 73 L455 63 L455 120 L-5 110','#ccda8c');
 path('M-4 115 Q122 86 204 92 Q319 92 466 99 L456 168 L-5 164','#9abc67');
 path('M-4 114 Q86 84 175 93 Q248 85 344 92 Q437 86 458 98 L458 117 Q371 101 268 121 Q117 110 8 133Z','#bfd778');
 path('M69 150 Q168 114 90 103 Q155 76 280 100 Q360 112 323 117 Q229 125 361 158Z','#f0d28e');
 path('M128 111 Q130 102 145 102 M139 108 L144 105 M297 132 Q314 132 313 137',null,'#d5a16b',1.3);
 // Frame the clearing with the tips of two low branches.
 for(const flip of [false,true]){
  c.save();
  if(flip){c.translate(448,0);c.scale(-1,1);c.translate(-8,-12);}
  path('M-3 114 Q19 90 22 45 L1 19 L14 9 L36 30 L73 8 L75 22 L41 47 Q39 79 58 108 L38 101 L35 110 L23 105Z','#b4795a','#79594e',1.6);
  path('M35 44 Q32 80 52 104 L41 96 Q31 84 31 64 Q27 71 27 88 L24 62 L28 42Z','#d49257');
  path('M14 97 L19 91 M31 52 Q28 46 32 43 M35 77 L38 85',null,'#805646',1.5);
  const leaves=complete?'#ffb790':'#88bb73',top=complete?'#ffe2a5':'#c3d975';
  for(const [x,y,w] of [[0,20,35],[20,24,30],[44,18,27],[69,6,31],[95,-5,27],[137,-13,25]]){
   oval(x,y,w,w*.86,leaves,'#596d536e',1);
   oval(x-1,y-9,w-1,w*.86,top);
   oval(x+8,y+w*.4,5,2,'#fff6ad8c',null,0,.38);
  }
  path('M42 43 Q51 54 63 48 Q54 45 42 43 M84 25 Q94 38 103 34 Q98 26 84 25',leaves,'#799457',.7);
  for(const [x,y] of [[16,119],[57,141],[102,137],[116,146],[76,110],[6,105],[30,148],[121,89]]){
   path('M'+x+' '+y+' q-13 -4 -11 -10 q8 0 11 7 q1 -7 7 -8 q3 2 -7 11','#729756');
  }
  for(const [x,y,scale] of [[40,127,1.45],[56,119,.9],[108,108,.55],[83,140,1.6],[15,138,1.75],[131,146,1.06],[78,90,.7]]){
   flower(c,b,x,y,scale,x%2?'#fff9d7':'#ffbeb0');
  }
  c.restore();
 }
 for(const [x,y] of [[255,26],[116,58],[92,73],[327,68],[357,89],[377,117],[68,67],[134,26]]){
  oval(x,y,4.2,1.98,'#fff6d7',null,0,x%2?.6:-.48);
 }
}
export function paintPostcard(canvas,s,art){
 const c=canvas.getContext('2d');
 c.save();c.scale(canvas.width/448,canvas.height/154);
 c.imageSmoothingEnabled=true;c.imageSmoothingQuality='high';
 const b=brush(c);
 garden(c,b,s.upgrades.size===6);
 const winter=art.npcs||art.winterVoice,x=winter?184:224;
 b.oval(x,123,31,6,'#864d3847');
 if(art.npcs)npcFrame(c,art,'mistletoe',262,123,'down',2,98,0);
 else if(art.winterVoice){
  b.oval(262,123,31,6,'#864d3847');
  c.drawImage(art.winterVoice,0,256,128,128,207,21,110,110);
 }
 drawButter(c,art.butter,x,124,'down',.3,{size:98,quiet:true,sourceLayout:art.butterLayout,expression:'happy'});
 for(const [x,y,k] of [[167,152,.94],[190,146,1],[247,148,.7],[267,139,1.2],[279,143,.89]]){
  flower(c,b,x,y,k,x%2?'#ffb8a4':'#fffae9');
 }
 c.restore();
}

// A small emblem from each host. No illustration of an undiscovered room
// or the tool that opens it. All eight fit a 28 px cell on a short phone.
export function stopStamp(canvas,id){
 const c=canvas.getContext('2d'),{path,oval,box}=brush(c);
 c.save();c.scale(canvas.width/36,canvas.height/36);
 const ink='#724052',green='#4d6a51',cream='#fff5be';
 const leaf=(x,y,r)=>{
  c.save();c.translate(x,y);c.rotate(r);
  path('M0 0 Q-5 -9 6 -12 Q10 -3 0 0Z','#85bc76',green,1.4);
  path('M0 0 L4 -9',null,'#cde18c',1.3);c.restore();
 };
 switch(id){
 case 'witch':
  path('M6 32 Q15 23 19 9 M12 24 L7 17 M17 19 L28 12',null,'#90654b',2);
  leaf(16,19,-1.6);leaf(18,16,-.6);leaf(23,17,.7);leaf(20,24,2.1);
  for(const [x,y] of [[22,13],[15,21],[22,21]]){
   oval(x,y,4.7,4.7,'#df5e5d',ink,1.35);oval(x-1.6,y-2,1.6,1.3,cream);
  }
  break;
 case 'hub':
  path('M18 13 Q20 7 14 4',null,ink,2.2);leaf(18,11,.67);
  path('M18 12 C4 5 2 24 12 30 Q15 32 18 30 Q27 34 30 21 Q31 6 18 12Z','#e65a58',ink,1.65);
  oval(13,18,5.4,6.1,'#ff8970');oval(12,16,2.4,1.55,cream,null,0,-.8);
  path('M22 28 Q26 27 27 23',null,'#ffac63',1.8);break;
 case 'netiHut':
  box(7,14,23,16,1.8,'#ffd494',ink,1.5);
  path('M23 12 L23 6 L27 6 L27 15 M3 17 L15 5 Q18 3 20 5 L33 17 Q30 21 27 18 L18 11 L8 19 Q4 20 3 17Z','#cc775a',ink,1.5);
  box(10,20,7,10,2,'#c7865e',ink,1.3);oval(15,25,1,1,cream);
  box(20,19,6,6,1,'#adced6',ink,1.2);break;
 case 'gabiaHall':
  oval(18,27,15,4,'#a6d8cc','#567b80',1.3);
  path('M18 3 C15 10 7 14 8 21 C9 32 27 32 28 21 Q29 16 18 3Z','#74bdd7','#475d7b',1.55);
  path('M12 22 Q8 18 18 8 Q21 16 12 22','#aee6e6');
  oval(13,17,1.75,3,'#fffde0',null,0,.6);
  path('M20 25 L24 22 M6 28 L10 29',null,'#f9fbd5',1.5);break;
 case 'refuge':
  box(14,4,8,7,1,'#d18d5e',ink,1.5);
  path('M13 9 H23 L22 13 C36 23 28 32 18 31 C8 32 0 23 14 13Z','#ffedc8',ink,1.5);
  path('M9 20 Q14 17 18 20 Q22 22 27 19 C32 31 6 34 9 20','#f38c72');
  box(11,8,14,4,2,'#d29762',ink,1.25);leaf(23,15,1);
  oval(13,18,1.7,2.1,'#ffffe1');path('M16 24 H20 M18 22 V26',null,'#fff7da',2);break;
 case 'witchCourt':
  oval(18,8,3.3,4,'#ffc56a',ink,1.5);oval(18,27,4,4,'#eb984b',ink,1.5);
  path('M6 24 Q11 20 10 15 C11 4 25 4 26 15 Q26 22 30 24 Q24 29 6 26Z','#ffca64',ink,1.6);
  path('M13 20 Q12 11 17 11 L16 20Z',cream);box(5,22,26,5,2.4,'#e6a459',ink,1.4);
  path('M19 9 Q20 2 28 4 Q33 6 27 13 Q23 12 19 9Z','#d97170',ink,1.2);break;
 case 'loomhouse':
  c.translate(18,18);c.rotate(.35);c.translate(-18,-18);
  box(10,7,16,22,1,'#af82bb',ink,1.4);
  for(const y of [5,26])box(7,y,22,5,2,'#e9af72',ink,1.4);
  path('M12 17 L23 12 M12 23 L23 18 M15 25 L24 21',null,'#ebc4dc',1.45);
  path('M11 12 Q26 25 28 20 Q33 17 33 23',null,ink,1.3);
  path('M8 24 L30 4',null,'#625474',1.7);oval(30,4,1.2,2,cream,'#625474',1,.8);break;
 case 'throneHall':
  path('M8 26 L4 10 L12 17 L18 6 L24 17 L32 10 L28 26Z','#ffc05f',ink,1.6);
  box(8,24,20,5,2,'#ffdd7e',ink,1.45);
  path('M18 15 L21 19 L18 23 L15 19Z','#d75765',ink,1.2);
  for(const [x,y] of [[5,11],[18,6],[31,11]])oval(x,y,2.2,2.2,cream,ink,1.25);
 }
 c.restore();
}
