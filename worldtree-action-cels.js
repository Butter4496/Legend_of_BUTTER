// Full poses for G. Coordinates use the same 168 × 256 stage, pivot and
// forward hand as the walk and strike atlases. A toe stays planted while
// the other boot takes the weight. The rear view steps to screen left.
// Each view gives wrist x, y, handle angle, hip x, drop, lean, then both
// toes relative to centre and optional heel lifts. Angles are in radians.
import {facingColumn} from './worldtree-facing.js?v=turn11';

const poses=[
 // Gather, push off, slip, catch, plant, recover. Never present the weapon
 // as a strike on the dodge. Both hands stay close to the chest.
 [[66,164,-.82,1,2,.01,-8,10], [69,162,-.82,1,2,.017,-7,10], [109,165,.70]],
 [[69,164,-.81,5,6,.06,-8,17,0,4], [74,163,-.81,6,6,.077,-6,19,0,5], [105,164,.72]],
 [[76,161,-.83,12,5,.122,-3,25,5], [81,161,-.93,13,5,.138,0,26,6], [100,161,.84]],
 [[81,162,-.99,17,7,.155,5,26,7], [86,162,-1.10,17,7,.172,6,27,7], [96,160,.93]],
 [[78,164,-.96,14,8,.082,2,26,2], [81,164,-1.06,14,8,.104,2,27,2], [99,162,.91]],
 [[70,159,-.77,7,3,.012,-5,24], [71,158,-.77,7,3,.026,-7,23], [106,160,.71]],
 [[67,160,-.82,2,1,-.025,-7,15,0,4], [69,161,-.82,2,1,-.014,-8,15,0,4], [109,164,.68]],
 // Reverse cut. Load low on the rear boot, lead with the hip, then
 // follow the strike up through the opposite shoulder before relaxing.
 [[65,167,-1.21,1,3,.016,-9,10], [66,165,-1.18,0,2,.008,-9,10], [107,166,.52]],
 [[64,173,-1.94,3,6,.069,-13,12,4], [76,163,-2.18,2,2,.038,-9,14,0,3], [93,163,.05]],
 [[65,176,-2.41,4,7,.097,-17,13,5], [96,168,-3.13,7,3,.086,-9,17,0,4], [69,152,-.62]],
 [[58,175,-2.20,0,7,.008,-20,14,2], [101,170,-3.64,10,5,.132,-12,18,0,2], [61,131,-.75]],
 [[51,164,-1.65,-8,4,-.145,-21,14], [86,174,-3.19,3,5,.025,-16,17], [82,111,.045]],
 [[51,152,-1.08,-8,0,-.121,-21,13,0,4], [78,173,-2.60,-4,3,-.077,-17,16,0,3], [99,115,.73]],
 [[56,143,-.53,-5,-4,-.022,-20,12,0,6], [69,167,-1.96,-8,0,-.140,-17,15,0,5], [109,121,.98]],
 [[62,139,-.28,-1,-5,.061,-17,11,0,3], [59,157,-1.36,-9,-3,-.155,-16,13,0,3], [112,128,.88]],
 [[66,144,-.36,2,-2,.082,-14,11], [58,151,-.98,-5,-2,-.097,-14,11], [106,137,.58]],
 [[67,152,-.61,2,1,.044,-11,10], [60,152,-.77,-2,1,-.028,-11,10], [105,145,.51]],
 [[67,160,-.73,1,2,.008,-9,9], [64,159,-.74,0,2,.012,-10,9], [107,154,.56]],
 [[68,164,-.71,0,1,0,-7,8], [67,161,-.91,0,1,-.014,-8,9], [109,162,.65]],
 // Counter. Take the load on the outside boot, turn the hips back in
 // and drive the handle with both hands. No overhead preparation.
 [[71,165,-1.03,5,4,.05,-7,16], [73,165,-1.06,6,4,.065,-6,17], [104,163,.95]],
 [[81,169,-1.32,13,8,.10,-4,25,4], [81,169,-1.45,13,8,.115,-4,25,4], [102,157,1.01]],
 [[81,172,-1.54,13,9,.045,-9,25,6], [78,171,-1.89,11,9,.045,-10,25,6], [109,150,.87]],
 [[71,172,-1.56,5,8,-.044,-19,24,5], [74,175,-2.31,5,8,-.062,-18,24,5], [111,137,.60]],
 [[55,168,-1.51,-7,6,-.14,-28,19,1], [71,178,-2.80,-5,6,-.157,-25,19,1], [106,118,.28]],
 [[37,160,-1.45,-18,5,-.216,-31,6,0,6], [68,178,-3.38,-14,6,-.212,-28,9,0,6], [96,105,-.18]],
 [[39,158,-1.39,-19,4,-.207,-31,4,0,5], [68,177,-3.52,-15,6,-.203,-28,8,0,5], [93,107,-.24]],
 [[46,156,-1.31,-15,4,-.155,-31,3,0,3], [65,175,-3.26,-12,6,-.164,-28,7,0,3], [96,115,-.14]],
 [[55,159,-1.26,-9,6,-.064,-26,4], [61,173,-2.72,-8,6,-.081,-22,7], [107,129,.23]],
 [[64,165,-1.25,-3,5,.027,-18,6,4], [61,170,-1.97,-3,5,.007,-15,7,4], [112,147,.61]],
 [[69,165,-.99,1,2,.036,-10,8,3], [65,166,-1.14,1,2,.022,-9,9,3], [110,160,.79]]
];
export const actionCount=poses.length;
// Two banks of four rows stay within the 4096px texture limit.
export const actionColumns=Math.ceil(actionCount/2);
export const actionSteps={poses:poses.map((_,i)=>i),phases:8,x:43,y:156,width:82,height:53};
export const slipCount=7;
export const counterStart=19;
const flow=[0,1,2,3,5,6,7,0,1,2,3,4,5,6,7,9,11,13,15,1,3,4,5,6,8,10,11,12,14,15];
function registered(i,face){
 const [profile,front,rear]=poses[i],back=face==='up',right=face==='right';
 const profileView=face==='left'||right;
 const [,,,lean,dip,angle,l,r,heel=0,toe=0]=profileView?profile:front;
 const [x,y,a]=back?rear:profileView?profile:front;
 const body={lean:back?-lean:lean,dip,tilt:back?-angle:angle,
  feet:back?[-r,-l,toe,heel]:[l,r,heel,toe],flow:{n:flow[i],weight:.92}};
 const col=i%actionColumns,row=facingColumn[face]+4*Math.floor(i/actionColumns);
 return {pose:i,col,row,x:right?168-x:x,y,angle:right?-a:a,d:12,body};
}
const cells=Object.fromEntries(['left','right','up','down'].map(face=>[face,poses.map((_,i)=>registered(i,face))]));
export const actionCell=(face,index)=>cells[face][index];
