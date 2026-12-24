import {sightEdge} from './worldtree-sight-art.js?v=clear402';
import {brush} from './worldtree-field-miniatures.js?v=petal334';

const ink='#4a3048',gold='#e8a34d',sun='#ffe7a7',shade='#28153765';
const trim={staff:'#a99ad9',bow:'#ce8651',sword:'#ed6a3d',rope:'#c36888',shroud:'#53b599',crown:'#ffcf63'};

// Keep the arch and its crest upright. Only the recessed stair treads
// follow the route, with the first tread on the playable side of the tile.
function wash(c,top,bottom,a,b){
 const g=c.createLinearGradient(0,top,0,bottom);
 g.addColorStop(0,a);g.addColorStop(1,b);return g;
}
export function facet(c,x,y,color,r=8){
 c.save();c.translate(x,y);c.scale(r/10,r/10);
 const b=brush(c);
 b.path('M0 -11L8 -4L9 2L0 11L-9 2L-8 -4Z',color,ink,Math.min(2,7/r));
 b.path('M0 -11L-8 -4L-4 -2L4 -2Z','#fffbd5a8');
 b.path('M-8 -4L-4 -2L0 11L-9 2Z','#fff9df52');
 b.path('M8 -4L4 -2L0 11L9 2Z','#3723466e');
 b.path('M-4 -2L4 -2L0 11Z','#35215738');
 b.path('M-6 -4L0 -9L3 -6',null,'#fffbed',1);
 c.restore();
}
function lock(c,b,seal){
 b.path('M-3 -1V-4A3 3 0 0 1 3 -4V-1',null,ink,2.3);
 b.path('M-3 -1V-4A3 3 0 0 1 3 -4V-1',null,sun,1.15);
 b.box(-5,-2,10,8,2,wash(c,-2,6,'#fff0b7',seal?'#d77942':'#c38f60'),ink,.75);
 b.path('M-3.6 -.6H3.6',null,'#fff9d6',.65);
 b.oval(0,1.2,1.25,1.3,ink);b.path('M0 1L-1 4H1Z',ink);
}
function stairs(c,b,face,rim,locked){
 c.save();c.rotate({down:0,left:Math.PI/2,right:-Math.PI/2}[face]);
 // The tunnel continues into the masonry beyond the tile boundary.
 // A flush first step and converging jambs leave the landing open.
 b.path('M-16 -11L-16 22H16V-11Z',wash(c,-11,22,'#4c364657','#25182e'));
 b.path('M-13 -10L-10 20H10L13 -10Z','#241c32',ink,.65);
 const stone=wash(c,-11,21,'#fff3dc','#917783');
 for(let n=0;n<6;n++){
  const y=-10+4*n,x=13-.65*n;
  b.path('M'+(-x)+' '+y+'h'+(2*x)+'l-.65 4h'+(1.3-2*x)+'Z',
   ['#e5cdb6','#c9ac9f','#a88c91','#806a7b','#5c4c65','#40344f'][n]);
  b.box(-x,y,2*x,.8,.3,['#fff6db','#ffe0be','#e7c3ae','#c9a2a0','#967c8b','#706076'][n]);
 }
 for(const sign of [-1,1]){
  c.save();c.scale(sign,1);
  b.path('M13 -10L9 18H16V-10Z',stone,ink,.6);
  b.path('M14 -10L11 17',null,rim,1.6);
  b.path('M13 -10L10 17',null,sun,.6);
  b.box(9,15,7,6,1,rim,ink,.6);
  b.box(9,15,7,1,.5,sun);
  c.restore();
 }
 if(locked){
  for(const y of [-6,1])b.box(-12,y,24,3,1,'#80637a',ink,.65);
 }else b.path('M-3 5L0 7L3 5',null,sun,1.05);
 c.restore();
 // Same light direction and upright finials on either side of the stair.
 for(const sign of [-1,1]){
  const x=face==='down'?sign*12:face==='left'?-10:10,y=face==='down'?9:sign*12;
  b.oval(x,y,3.2,2.1,'#96708a',ink,.65);
  b.oval(x,y-1.7,2.6,2.6,locked?rim:'#ffcf74',ink,.65);
  b.oval(x-.65,y-2.6,1.35,1.1,'#fffadb');
 }
}
const crests={
 staff:'M0 -6L4 -1L0 5L-4 -1Z',bow:'M-5 -4Q4 -3 5 5L1 0L-5 4L-1 -1Z',
 sword:'M0 5Q-6 2 -3 -3L-1 0L1 -6Q7 2 0 5Z',
 rope:'M0 0C-7 -9 -8 3 -1 1L-4 5L0 2L4 5L1 1C8 3 7 -9 0 0Z',
 shroud:'M-6 0Q0 -7 6 0Q0 7 -6 0Z',crown:'M-4 3L-6 -3L-2 0L0 -5L2 0L6 -3L4 3Z'
};
export function vaultGate(c,id,locked,seal,face){
 const b=brush(c),rim=trim[id];

 if(face!=='up'){
  stairs(c,b,face,rim,locked);
  if(locked)lock(c,b,seal);
  return;
 }
 b.oval(0,13,18,3.3,shade);
 b.path('M-16 12V-4Q-16 -17 0 -23Q16 -17 16 -4V12Z',wash(c,-22,12,'#f8e8cd','#8f7386'),ink,.85);
 b.path('M-13 10V-4Q-13 -14 0 -19Q13 -14 13 -4V10Z',rim,ink,.7);
 b.path('M-10 11V-3Q-10 -12 0 -15Q10 -12 10 -3V11Z',wash(c,-11,11,'#241b36','#53415d'),ink,.8);
 b.path('M-14 -5Q-14 -14 0 -21Q14 -14 14 -5',null,'#fff5cd',.85);
 for(const sign of [-1,1]){
  const x=sign*13;
  b.box(x-2.5,-4,5,16,1,wash(c,-4,12,'#fff3d8','#bba2ad'),ink,.62);
  b.path('M'+(x-1)+' -2v11',null,'#fffbea',.85);
  for(const y of [-6,8]){
   b.box(x-3.6,y,7.2,4,1,rim,ink,.68);
   b.box(x-3,y+.45,6,1,.4,sun);
  }
 }
 for(let i=0;i<3;i++)b.box(-10-i,8+i*2.5,20+i*2,3,.8,wash(c,8+i*2.5,11+i*2.5,'#fbe6c8','#b08686'),ink,.52);
 if(locked){
  for(const x of [-7,-3.5,0,3.5,7])b.box(x-.85,-11+Math.abs(x)*.6,1.7,19-Math.abs(x)*.6,.75,'#ab8b9e',ink,.6);
  b.box(-11,-1,22,3,1,rim,ink,.7);lock(c,b,seal);
 }else b.path('M-3 6L0 4L3 6',null,'#ffe6ab',.95);
 b.oval(0,-18,8,8,wash(c,-26,-10,'#fff1b9','#bd7851'),ink,.8);
 b.oval(0,-18,6.45,6.45,wash(c,-24,-12,'#503453',rim),ink,.6);
 c.save();c.translate(0,-18);
 b.path(crests[id],locked?'#e8ccd5':'#fff4b9','#623b52',.58);
 if(id==='shroud')b.oval(0,0,1.45,2.7,ink);
 c.restore();
}
export function anchorRing(c,x,y,lit){
 c.save();c.translate(x,y);const b=brush(c);
 b.oval(0,7,15,5,shade);
 b.box(-11,0,22,9,3,'#8f5960',ink,.85);
 for(const a of [-7,7])b.oval(a,4,1.5,1.4,sun);
 b.box(-4,-6,8,12,2,gold,ink,.78);
 b.oval(0,-10,9,9,null,ink,5.3);
 b.oval(0,-10,9,9,null,lit?'#92dfbd':gold,4);
 b.path('M-8 -12Q-7 -18 -1 -19',null,'#fff4bc',2);
 c.restore();
}
export function counterweight(c,x,y,seated=false){
 c.save();c.translate(x,y);const b=brush(c);
 b.oval(1,9,17,6,shade);
 b.path('M-15 8L-14 -6L-8 -15L6 -17L14 -8L16 7Q10 13 -9 12Z','#615367',ink,.85);
 b.path('M-14 -5L-6 -11L6 -9L9 7L-10 9L-14 6Z','#978b99');
 b.path('M-13 -6L-7 -14L6 -16L12 -9L4 -6Z','#d3bfba');
 b.path('M-12 2L10 1L15 -2L15 3L10 6H-12Z',seated?'#87dcb6':'#ce7952',ink,.68);
 b.box(-5,-2,9,9,2,gold,ink,.72);b.oval(-1,2,2,2,sun);
 c.restore();
}
export function mirror(c,x,y,slope,lit){
 c.save();c.translate(x,y);const b=brush(c);
 b.oval(0,7,15,6,shade);b.oval(0,3,12,9,'#826076',ink,.74);
 b.oval(0,0,11,9,'#db9958',ink,.68);
 c.rotate(slope*Math.PI/4);
 b.box(-16,-5,32,11,4,'#5797be',ink,.78);
 b.box(-14,-4,28,5,2,lit?'#fff9bd':'#beedfc');
 b.path('M-10 3L-4 -3M-6 4L0 -3M6 3L10 -2',null,'#f8ffff',1.65);
 for(const a of [-15,15])b.oval(a,0,3.2,6,gold,ink,.74);
 c.restore();
}
export function watchLight(c,x,y,r,t){
 c.save();
 const light=c.createRadialGradient(x,y,0,x,y,r);
 light.addColorStop(0,'#ffd87bbb');light.addColorStop(.69,'#fd825460');light.addColorStop(1,'#d6365a72');
 c.beginPath();c.arc(x,y,r,0,2*Math.PI);c.fillStyle=light;c.fill();
 sightEdge(c);
 // Only the inner glint breathes. The perimeter stays put at eyeRadius.
 c.globalAlpha*=.52+.14*Math.sin(t*4);
 brush(c).oval(x,y,r-2.7,r-2.7,null,'#ffe5a0',1.25);c.restore();
}
export function rift(c,hazard,id,angle){
 if(!hazard.length)return;
 const rim=trim[id]??gold;
 for(const {x,y} of hazard){
  c.save();c.translate(32*x+16,32*y+16);c.rotate(angle);
  const b=brush(c),shadow=c.createLinearGradient(-16,0,16,0);
  shadow.addColorStop(0,'#583c54');shadow.addColorStop(.5,'#21182e');shadow.addColorStop(1,'#523651');
  c.fillStyle=shadow;c.fillRect(-16,-16,32,32);
  for(const d of [-1,1]){
   c.save();c.scale(d,1);
   b.path((x+y+d)%2?'M16 -16V16H11L8 6L10 2L8 -10L10 -16Z':'M16 -16V16H11L12 10L9 -3L11 -6L10 -16Z','#704654',ink,1);
   b.path('M14 -16V-5L12 0L14 7V16',null,rim,2.5);c.restore();
  }
  c.restore();
 }
}

// Recessed sockets and raised crystal fittings share a fine bronze lip.
export function socket(c,x,y,lit,color){
 c.save();c.translate(x,y);
 const b=brush(c);
 b.oval(0,9,15.5,5.5,shade);
 b.oval(0,7,13,5.7,wash(c,2,13,'#ecd2a5','#855e70'),ink,.75);
 b.oval(0,5,12.6,5.2,'#89738d',sun,.65);
 b.oval(0,5,9,3.7,lit?'#b2f8d6':'#47334b',ink,.6);
 for(const sign of [-1,1]){
  c.save();c.scale(sign,1);
  b.path('M4 9Q8 6 11 -2Q14 6 9 8Z','#ecc080',ink,.65);
  b.path('M8 7L11 2',null,'#fff8cf',.72);c.restore();
 }
 facet(c,0,-3,lit?'#48d4ad':color,9.6);
 if(lit)b.path('M-5 -10L-4 -7L-1 -6L-4 -5L-5 -2L-6 -5L-9 -6L-6 -7Z','#fffeda');
 c.restore();
}
export function vaultLamp(c,x,y,on,scale=1){
 c.save();c.translate(x,y);c.scale(scale,scale);
 const b=brush(c);
 if(on){
  const glow=c.createRadialGradient(0,-12,1,0,-12,19);
  glow.addColorStop(0,'#ffdf7e9c');glow.addColorStop(1,'#ffcb6400');
  b.oval(0,-12,19,19,glow);
 }
 b.oval(0,-1,8,2.2,shade);
 b.oval(0,-24,2.7,3.4,null,ink,1.45);
 b.oval(0,-24,2.7,3.4,null,gold,.8);
 b.path('M-6 -19Q-10 -9 -5 -4H5Q10 -9 6 -19Z',wash(c,-19,-4,on?'#ffad4a':'#574361',on?'#fff4a2':'#ba96a0'),ink,.8);
 if(on)b.path('M0 -16Q-1 -12 -3 -10Q-4 -6 0 -6Q6 -7 0 -16','#fffde1');
 b.path('M-4 -17Q-6 -12 -4 -9',null,'#fffbd9',1.1);
 b.path('M-9 -18Q-6 -20 -4 -23H4Q6 -20 9 -18L7 -16H-7Z',wash(c,-23,-16,sun,'#bc734c'),ink,.72);
 b.path('M-6 -6H6L8 -2Q0 0 -8 -2Z','#b6805a',ink,.75);
 b.path('M-6 -3H5M-5 -19H2',null,sun,.86);
 c.restore();
}
export function coffer(c,x,y,open,master,supply,color){
 c.save();c.translate(x,y);
 const b=brush(c),trim=master?'#ffda7b':'#e2b588';
 b.oval(0,0,16,4,shade);
 b.box(-13,-14,26,15,2,wash(c,-14,1,'#cd8755','#764153'),ink,.76);
 b.box(-12,-4,24,3,1,'#774659',ink,.55);
 b.path('M-11 -6H-3M5 -7H10',null,'#ebad74',.6);
 if(open){
  b.box(-13,-24,26,12,3,trim,ink,.8);
  b.box(-11,-22,22,9,2,'#874a47',ink,.65);
  b.path('M-13 -13H13L11 -9H-11Z','#39243f',trim,.9);
 }else{
  b.path('M-14 -9V-15Q-14 -21 -8 -21H8Q14 -21 14 -15V-9Z',wash(c,-21,-9,'#ffcb7b','#984e49'),ink,.85);
  b.path('M-12 -16Q-11 -19 -9 -19H8',null,'#ffe4a8',.82);
 }
 for(const a of [-10,7]){
  b.box(a,open?-9:-20,3,open?9:20,1,trim,ink,.6);
  b.oval(a+1.4,-3,.75,.75,ink);
 }
 b.box(-14,-11,28,2,1,trim,ink,.55);
 if(master)facet(c,0,-10,open?'#786680':color,4.6);
 else if(supply&&!open)b.path('M-2 -14H2V-11H5V-8H2V-5H-2V-8H-5V-11H-2Z','#fff0d2','#aa474b',.86);
 else if(!open)lock(c,b,false);
 c.restore();
}
export function floorDevice(c,x,y,tool,lit){
 c.save();c.translate(x,y);
 const b=brush(c);
 if(tool==='bow'){
  b.oval(0,6,16,8,shade);
  b.oval(0,3,15,8,'#866278',ink,.74);
  b.oval(0,lit?2:0,14,7,lit?'#68ba96':'#d2966a',sun,.85);
  b.oval(0,lit?2:0,10,4.6,null,ink,.58);
  b.path('M-5 1L0 -2L5 1',null,'#fff2bd',1.5);
 }else if(tool==='shroud'){
  b.oval(0,6,12,3,shade);
  b.path('M-13 -3Q0 -21 13 -3Q0 14 -13 -3Z',lit?'#aad2ab':'#ffcf93',ink,.8);
  if(!lit){b.oval(0,-3,5,6,'#b3545f',ink,.72);b.oval(0,-3,1.8,5,ink);b.oval(-2,-5,1.5,1.5,'#fffbed');}
  else b.path('M-9 -3Q0 3 9 -3',null,ink,1.1);
 }else if(tool==='sword'){
  for(const [a,d] of [[-8,3],[6,-3],[4,7]])b.path('M'+a+' '+d+'l-4 -1 2 -4 5 1 2 4 -3 2Z','#c9aaa0',ink,.68);
 }else if(tool==='crown')socket(c,0,0,lit,'#9bd1e3');
 else vaultLamp(c,0,10,lit,1.15);
 c.restore();
}

// Neti's paired copper coils. The chipped porcelain socket and bent
// terminals remain legible even after a reload with no break animation.
export function netiCoil(c,x,y,broken,charging,age=Infinity){
 c.save();c.translate(x,y);
 const b=brush(c),rim='#69404b',lit=charging&&!broken;
 const metal=wash(c,-6,8,'#ffda8b','#a45a4d');
 b.oval(0,7,14.7,4.7,shade);
 b.box(-13,0,26,8,3.6,metal,ink,1.1);
 b.path('M-11 3Q-11 6 0 6T11 3',null,'#ffc87d',1);
 b.oval(0,1,12.7,4.45,'#ffce76',rim,.96);
 b.oval(0,1,11.1,3.32,'#714452');
 // A short ceramic apron protects the cable socket.
 b.box(-10.8,-9,21.6,13.4,4.25,wash(c,-9,5,'#628685','#384459'),ink,1);
 b.path('M-10 -3Q0 .3 10 -3M-9.4 0Q0 3.4 9.4 0',null,broken?'#ad8569':'#f8b666',1.2);
 b.oval(0,-8,10.6,3.28,metal,ink,.89);
 b.oval(0,-8,8.7,2.36,'#51354a');
 for(const side of [-1,1]){
  c.save();c.translate(side*6,-8);c.scale(side,1);
  if(broken)c.rotate(.83*Math.min(1,Math.max(0,age)/.14));
  b.box(-2.48,-10,4.96,11,1.7,broken?'#87626a':'#bf6d4b',ink,.89);
  for(const v of [-7,-4.4,-1.8]){
   b.box(-3.42,v,6.84,2.45,1.16,broken?'#a47464':'#e7975c',rim,.63);
   b.path('M-2 '+(v+.77)+'h3.1',null,broken?'#d7ab8b':sun,.76);
  }
  b.oval(0,-10,3.32,3.14,broken?'#81616a':lit?'#fff4a6':'#ffba62',ink,.93);
  b.oval(-.74,-11,1.4,.82,broken?'#b09184':'#fff7ca',null,0,-.29);
  c.restore();
 }
 if(lit){
  const arc='M-5 -18 Q-4 -21 .8 -20 L-.8 -17 Q3 -19 5 -18';
  b.path(arc,null,'#526365',2.36);b.path(arc,null,'#defadb',1.24);
 }
 b.oval(0,-2,5.5,5.62,broken?'#907070':'#ffcb72',ink,.99);
 b.oval(0,-2,4.04,4.1,broken?'#5a4659':lit?'#ffe89a':'#77ddc8','#635262',.94);
 if(broken)b.path('M-2.7 -6L.2 -3L-1 -.9L2.8 1.8',null,'#c29689',1.06);
 else b.path('M1.3 -5.2L-2.7 -1.45H-.48L-1.47 1.34L2.77 -2.46H.6Z',lit?'#c05c47':'#fffada');
 c.restore();
}
