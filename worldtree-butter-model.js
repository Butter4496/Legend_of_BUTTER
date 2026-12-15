// Worldtree's 01 turnaround. Positions are in the original 168 x 256 cells.
// The atlas builder and renderer use the same palms for either weapon.
import {NATIVE_BUTTER} from './worldtree-actor-density.js?v=focus187';
export const frames={staff:6,hook:9,guard:13,dash:17,sling:20};
export const model01=Object.freeze({...NATIVE_BUTTER,columns:23,frames});
// Extra whole-body cels interleave with the existing lift, strike and finish.
// Each row stores palm x/y, handle rotation, then upper body displacement,
// tilt and stance width. Right mirrors the complete left pose.
const inbetweens=[
 //                     left                    front               rear          lean dip tilt stance
 [[49,159,-.62], [56,163,-.80], [117,163,1.07],    1,  1, .035,10],
 [[36,128, .10], [44,137,-.16], [107,111, .05],   5, -6, .120,16],
 [[32,132,-.54], [37,142,-.94], [99,105,-.09],   1, -4, .015,17],
 [[30,152,-1.24],[53,164,-2.04],[115,119, .41],  -6,  1,-.110,19],
 [[41,182,-2.21],[89,186,-3.42],[124,161,1.05],  -9,  8,-.185,18],
 [[53,170,-2.02],[72,176,-2.53],[118,157, .82],  -2,  1,-.045,14],
 [[55,168,-1.81],[67,173,-2.22],[116,161,1.02],   0,  0, .005,12],
 [[58,167,-1.49],[63,169,-1.95],[114,166,1.24],   0,  0, .012, 9]
];
export const extraCount=inbetweens.length;
// G's short sleeves need their own passing poses. Keep all original cell
// numbers and sources stable, including the three full-body strike poses.
// Each entry is shared by the atlas packer and the live palm alignment.
const passing=[
 // left               down              up             lean  dip   tilt  stance
 [[68,163,-1.28],[65,162,-1.39],[110,164,1.18],    0,   1,  .012,  8],
 [[66,151,-.52], [67,154,-.75], [118,156,1.15],    2,  -1,  .057, 13],
 [[64,138,-.32], [65,144,-.79], [123,141,1.21],    4,  -6,  .087, 16],
 [[57,146,-.96], [64,153,-1.52],[118,124, .69],   -3,  -2, -.052, 18],
 [[52,160,-1.65],[74,169,-2.56],[106,113, .05],   -7,   4, -.138, 18],
 [[56,172,-2.30],[81,175,-3.11],[96,116,-.47],   -6,   5, -.130, 17],
 [[66,165,-1.30],[66,164,-1.60],[113,163, .86],    0,   1,  .021,  9],
 [[68,163,-.78], [64,161,-.91], [109,165, .72],    0,   0,  .003,  8],
 [[61,156,-1.23],[65,159,-1.61],[116,150, .75],   -1,   0, -.022, 14]
];
export const passStart=model01.columns+extraCount,passCount=passing.length;
// The same original body drawings can also tuck their hands behind
// the hair as the weapon passes over the shoulder. These are packed as the
// last row of the G transition sheet; the older rear cels remain intact.
export const overhand=[
 [23,115,160,.93],[6,120,151,1.27],[24,122,147,1.29],[25,123,136,1.0],
 [7,101,112,-.20],[27,90,117,-.57],[8,101,118,-.25],[28,111,124,.13],[29,115,138,.52]
];
// Fixed rectangle that differs between the planted and advancing drawings.
// All eight frames span BOTH steps, including the two opposite contacts.
export const swingSteps={
 poses:[6,7,8,...Array.from({length:extraCount+passCount},(_,i)=>model01.columns+i)],
 phases:8,x:52,y:158,width:64,height:48
};
export function strokeBody(pose){
 const row=pose>=passStart?passing[pose-passStart]:inbetweens[pose-model01.columns];
 return row&&{lean:row[3],dip:row[4],tilt:row[5],stance:row[6]};
}
const ready=[[0,0],[0,0],[-3,0],[0,-3],[3,0],[0,1]];
// Front hand, angle from vertical, distance to supporting palm.
const swing={
 down:[[49,151,-.23,13],[84,184,-3.06,12],[79,177,-2.79,12]],
 left:[[39,141,-.075,13],[40,177,-1.94,13],[50,174,-2.32,13]],
 up:[[120,146,.47,12],[125,155,.88,13],[119,157,.51,12]]
};
const recoil=[[45,151,-.5,12],[43,164,-1.36,11],[50,158,-.83,12],[47,165,-.62,11]];
// G/K have narrower shoulders and a much shorter sleeve-to-palm distance.
// Stage the hands around the collar, leaving the broad arc to the blade.
// Each pair is side / front. Rear grips are hidden by the hair.
const closeGrip={
 6:[[65,146,-.37],[66,150,-.65]],
 7:[[51,166,-1.94],[81,176,-3.06]],
 8:[[61,170,-2.32],[78,172,-2.79]],
 23:[[67,156,-.68],[67,157,-.88]],
 24:[[66,138,-.14],[67,144,-.62]],
 25:[[61,140,-.68],[63,147,-1.04]],
 26:[[54,153,-1.32],[68,161,-2.04]],
 27:[[51,172,-2.21],[84,177,-3.42]],
 28:[[63,168,-2.02],[74,171,-2.53]],
 29:[[64,166,-1.81],[70,169,-2.22]],
 30:[[65,165,-1.49],[67,166,-1.95]],
 13:[[63,151,-.6],[66,155,-.72]],
 14:[[58,163,-1.36],[69,168,-1.41]],
 15:[[67,149,-.83],[67,154,-.87]],
 16:[[65,159,-.72],[68,160,-.81]]
};
const castGrips=[[[69,148],[54,155],[58,165],[72,168]],[[63,152],[76,172],[79,174],[67,170]]];
// Two footfalls, with contact and passing on the original four columns.
// The last six supplemental cels gather the trailing foot after input ends.
const cycle=Array.from({length:16},(_,n)=>({
 pose:2+Math.floor(n/4),n,weight:1,index:n%4?n-Math.floor(n/4)-1:-1
}));
const stops=[.78,.46,.18].flatMap((weight,j)=>[0,8].map((n,leg)=>({
 pose:n?4:2,n,weight,index:12+j*2+leg
})));
export const stepFrames=[...cycle.filter(s=>s.index>=0),...stops];
export function stepSample(phase,settle=0){
 if(settle>0)return stops[2*Math.min(2,Math.floor(settle*3))+(Math.round(phase/2)%2)];
 return cycle[Math.floor(phase*4+1e-7)%16];
}

// Normal/Move reference: knee takes the weight after contact, head catches
// up during recovery, leading foot opens out before the next plant. The
// airborne part is absorbed by the knee so one sole stays on the ground.
export function walkingPosture(side,pose,design,sample){
 if(!design||pose<2||pose>5)return null;
 const {n,weight}=sample??cycle[(pose-2)*4];
 const t=n*Math.PI/8,beat=Math.cos(t),turn=Math.cos(t-.17)*weight;
 // Cushion the landing, then push up into a skipping step. Shoulder
 // swing is once per stride, the vertical pulse is once per footfall.
 const bob=[.65,2.85,2.6,.05,-3.05,-5.2,-4.95,-2.45][n%8];
 const tilt=side?-.073+.032*Math.cos(t-.6)+.022*Math.sin(2*t-1.5):.057*Math.cos(t-.63);
 return {
  n,weight,turn,tilt:tilt*weight,
  x:(side?-1.5-.55*Math.sin(t*2):2.15*beat)*weight,
  y:weight===1?bob:weight*(5.2-3.9*weight)
 };
}
export function walkingArms(side,up,pose,design,sample){
 const {x,y,turn,weight,n,tilt}=walkingPosture(side,pose,design,sample);
 const k=design==='K',t=n*Math.PI/8;
 // Carry the shoulders around the same pivot as the dress. The hands
 // trail the shoulder turn by one cel, easing through each reversal.
 const wrist=Math.cos(t-.56)*weight;
 const arm=(sx,sy,angle,length)=>{
  const dx=sx-84,dy=sy-150;
  sx=84+x+dx*Math.cos(tilt)-dy*Math.sin(tilt);
  sy=150+y+dx*Math.sin(tilt)+dy*Math.cos(tilt);
  return {sx,sy,x:Math.round(sx+Math.sin(angle)*length),y:Math.round(sy+Math.cos(angle)*length)};
 };
 const spread=(.91-.22*Math.sin(2*t-.7))*weight;
 if(side)return [
  arm(k?72:75,(k?154:151)-turn,-.38-.53*spread-.83*wrist,17),
  arm(90+turn,(k?154:150)+turn,.59+.12*spread+1.05*wrist,17)
 ];
 const front=sign=>{
  const reach=sign*turn;
  return arm(84+sign*(13+reach),(k?153:149)-reach,sign*(.51+.93*spread+.24*sign*wrist),16+reach*3);
 };
 return up?[front(1),front(-1)]:[front(-1),front(1)];
}
function shortHands(side,up,i,design,sample){
 if(i<6){
  const k=design==='K',angle=side?-.69:up?.68:-.54;
  if(i>=2){
   const [{x,y}]=walkingArms(side,up,i,design,sample);
   return [x,y,angle];
  }
  return side?[k?66:68,k?167:165,angle]:up?[109,166,angle]:[k?61:64,k?167:164,angle];
 }
 if(closeGrip[i])return [...closeGrip[i][side?0:1],12];
 if(i<13)return castGrips[side?0:1][i-9];
 if(i<20)return side?[58,169]:[62,171];
 return side?[66,166]:[61,169];
}
export function hands(face,i,design,sample){
 const side=face==='left'||face==='right',up=face==='up',right=face==='right';
 let hand;
 if(passing[i-passStart])hand=[...passing[i-passStart][side?0:up?2:1],12];
 else if(design&&(!up||i<6))hand=shortHands(side,up,i,design,sample);
 else if(i>=model01.columns){
  const [x,y,angle]=inbetweens[i-model01.columns][side?0:up?2:1];
  hand=[x,y,angle,side?13:12];
 }else if(i<6){
  const [a,b]=ready[i];
  hand=side?[59+2*a,172+b,-.68,0]:up?[116+a,171+b,.79,0]:[56+a,168+b,-.49,0];
 }else if(i<9)hand=swing[right?'left':face][i-6];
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
