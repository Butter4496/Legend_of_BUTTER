import {brush} from './worldtree-field-miniatures.js?v=petal334';

const ink='#4a3048',gold='#e8a34d',sun='#ffe7a7',shade='#28153765';
const trim={staff:'#a99ad9',bow:'#ce8651',sword:'#ed6a3d',rope:'#c36888',shroud:'#53b599',crown:'#ffcf63'};

// Coordinates local to the doorway, positive Y leading back into the room.
export function vaultGate(c,id,locked,seal,angle){
 const {path,oval,box}=brush(c),rim=trim[id];
 box(-15,-17,30,33,5,ink);
 path('M-11 12V-5Q0 -19 11 -5V12Z','#271c32');
 for(const a of [-16,11]){
  box(a,-12,5,27,2,rim,ink,1.3);
  box(a+1,-10,1.5,21,.7,sun);
  box(a-2,9,9,7,2,'#826073',ink,1.1);
 }
 for(let i=0;i<2;i++)box(-10-i,9+i*4,20+i*2,3,1,locked?'#755669':'#e7bc91');
 if(locked){
  for(const a of [-8,0,8])box(a-1.8,-10,3.6,20,1.8,'#9a8ba5',ink,1);
  box(-13,-2,26,5,2,gold,ink,1.4);
  box(-5,-4,10,10,3,seal?sun:rim,ink,1.3);
  oval(0,0,1.6,2.8,ink);
 }
 box(-18,-16,36,6,2,rim,ink,1.4);
 // Only the frame follows the wall. Keep heraldry upright from every approach.
 c.translate(0,-17);c.rotate(-angle);c.translate(0,17);
 if(id==='staff'){
  path('M-20 -13L-13 -21L0 -25L13 -21L20 -13Z','#645185',ink,1.3);
  box(-6,-25,12,16,4,locked?'#c9b7ff':'#fff4bc',ink,1.6);
  path('M-8 -24L0 -31L8 -24ZM-9 -10H9',gold,ink,1.6);
  oval(-2,-19,2,4,'#fffcea');
 }else if(id==='bow'){
  path('M-18 -7V-16L-4 -28H14V-9',null,ink,5);
  path('M-18 -7V-16L-4 -28H14V-9',null,gold,2.6);
  oval(-3,-18,10,10,'#905341',ink,1.5);
  oval(-3,-18,7,7,'#553850',sun,1.8);
  path('M-3 -25V-11M-10 -18H4',null,gold,2);
  oval(-3,-18,2.7,2.7,sun,ink);
  box(10,-18,8,10,2,'#a96c45',ink,1.4);
  box(11,-16,6,2,1,sun);
 }else if(id==='sword'){
  for(let i=2;i>=0;i--)box(-13-i*2,-16-i*4,26+i*4,5,2,i===1?gold:'#bd5644',ink,1.2);
  path('M0 -8Q-12 -11 -6 -22L-3 -18L1 -31Q14 -12 0 -8Z','#ff7835',ink,1.5);
  oval(0,-14,3,4,sun);
 }else if(id==='rope'){
  for(const sign of [-1,1]){
   c.save();c.scale(sign,1);
   path('M0 -13C-21 -38 -27 -7 0 -16L-13 -2L-19 -6Z','#ca5578',ink,1.5);
   path('M-5 -16Q-19 -27 -17 -17',null,'#ffa888',2);c.restore();
  }
  box(-4,-20,8,10,3,gold,ink,1.3);
 }else if(id==='shroud'){
  path('M-19 -19Q0 -12 19 -19Q0 -36 -19 -19Z','#36857f',ink,1.4);
  path('M-16 -17Q0 -31 16 -17Q0 -3 -16 -17Z','#a7dfb1',ink,1.5);
  oval(0,-17,5,7,ink);oval(-2,-20,1.7,2,'#fffedc');
 }else{
  path('M-14 -12L-21 -26L-8 -20L0 -31L8 -20L21 -26L14 -12Z',gold,ink,1.6);
  path('M-11 -15H11M-13 -19L-18 -23',null,sun,2);
  oval(0,-21,4,5,'#ec6a6e',ink,1.3);
 }
}
export function anchorRing(c,x,y,lit){
 c.save();c.translate(x,y);const b=brush(c);
 b.oval(0,7,15,5,shade);
 b.box(-11,0,22,9,3,'#8f5960',ink,1.7);
 for(const a of [-7,7])b.oval(a,4,1.5,1.4,sun);
 b.box(-4,-6,8,12,2,gold,ink,1.6);
 b.oval(0,-10,9,9,null,ink,7);
 b.oval(0,-10,9,9,null,lit?'#92dfbd':gold,4);
 b.path('M-8 -12Q-7 -18 -1 -19',null,'#fff4bc',2);
 c.restore();
}
export function counterweight(c,x,y,seated=false){
 c.save();c.translate(x,y);const b=brush(c);
 b.oval(1,9,17,6,shade);
 b.path('M-15 8L-14 -6L-8 -15L6 -17L14 -8L16 7Q10 13 -9 12Z','#615367',ink,1.7);
 b.path('M-14 -5L-6 -11L6 -9L9 7L-10 9L-14 6Z','#978b99');
 b.path('M-13 -6L-7 -14L6 -16L12 -9L4 -6Z','#d3bfba');
 b.path('M-12 2L10 1L15 -2L15 3L10 6H-12Z',seated?'#87dcb6':'#ce7952',ink,1.2);
 b.box(-5,-2,9,9,2,gold,ink,1.3);b.oval(-1,2,2,2,sun);
 c.restore();
}
export function mirror(c,x,y,slope,lit){
 c.save();c.translate(x,y);const b=brush(c);
 b.oval(0,7,15,6,shade);b.oval(0,3,12,9,'#826076',ink,1.4);
 b.oval(0,0,11,9,'#db9958',ink,1.2);
 c.rotate(slope*Math.PI/4);
 b.box(-16,-5,32,11,4,'#5797be',ink,1.6);
 b.box(-14,-4,28,5,2,lit?'#fff9bd':'#beedfc');
 b.path('M-10 3L-4 -3M-6 4L0 -3M6 3L10 -2',null,'#f8ffff',1.65);
 for(const a of [-15,15])b.oval(a,0,3.2,6,gold,ink,1.4);
 c.restore();
}
export function watchLight(c,x,y,r,t){
 c.save();const b=brush(c),light=c.createRadialGradient(x,y,0,x,y,r);
 light.addColorStop(0,'#ffca79cf');light.addColorStop(.65,'#fb76673d');light.addColorStop(.94,'#e443592b');light.addColorStop(1,'#ff87675e');
 b.oval(x,y,r,r,light,'#ffb384',1.2);
 c.globalAlpha*=.52+.2*Math.sin(t*4);
 b.oval(x,y,r-1,r-1,null,'#fff2b6',1.8);c.restore();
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
