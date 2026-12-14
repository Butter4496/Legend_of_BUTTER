// Worldtree's 01 turnaround. Positions are in the original 168 x 256 cells.
// The atlas builder and renderer use the same palms for either weapon.
import {NATIVE_BUTTER} from './worldtree-actor-density.js?v=focus187';
export const frames={staff:6,hook:9,guard:13,dash:17,sling:20};
export const model01=Object.freeze({...NATIVE_BUTTER,columns:23,frames});
const ready=[[0,0],[0,0],[-3,0],[0,-3],[3,0],[0,1]];
// Front hand, angle from vertical, distance to supporting palm.
const swing={
 down:[[49,151,-.23,13],[84,184,-3.06,12],[79,177,-2.79,12]],
 left:[[39,141,-.075,13],[40,177,-1.94,13],[50,174,-2.32,13]],
 up:[[120,146,.47,12],[125,155,.88,13],[119,157,.51,12]]
};
const recoil=[[45,151,-.5,12],[43,164,-1.36,11],[50,158,-.83,12],[47,165,-.62,11]];
export function hands(face,i,design){
 const side=face==='left'||face==='right',up=face==='up',right=face==='right';
 let hand;
 if(i<6){
  const [a,b]=ready[i];
  hand=side?[59+2*a,172+b,-.68,0]:up?[116+a,171+b,.79,0]:[56+a,168+b,-.49,0];
  // The candidate sheets use their drawn fists at rest. The grip moves
  // with the alternating planted foot and is shared by both weapons.
  if(design){
   const rise=i===3||i===5?-2:0,step=i===2?1:i===4?-1:0;
   const k=design==='K';
   hand=side?[65+step*4,172+rise-Math.abs(step),-.69]:up?[115+step*2,169+rise,.68]:
    [(k?61:63)+step, (k?168:164)+rise,-.54];
  }
 }else if(i<9){
  hand=swing[right?'left':face][i-6];
  if(design&&side)hand=[hand[0]+9,...hand.slice(1)];
 }
 else if(i<13){
  const t=i-9;
  hand=side?[[55,154],[34,157],[38,165],[56,171]][t]:up?[[112,157],[122,140],[119,150],[110,161]][t]:[[63,152],[77,179],[81,182],[67,170]][t];
 }else if(i<17){
  const [x,y,a,d]=recoil[i-13];hand=up?[168-x,y-5,-a,d]:[x,y,a,d];
 }else if(i<20)hand=side?[47,174]:up?[114,174]:[54,174];
 else hand=side?[51,178]:up?[120,161]:[53,172];
 const [x,y,angle=0,d=0]=hand;
 return {x:right?168-x:x,y,angle:right?-angle:angle,d};
}
