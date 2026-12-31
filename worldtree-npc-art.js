import {apostles} from './worldtree-apostle-data.js?v=cast396';
import {nativeName} from './worldtree-native-cast.js?v=cast382';
import {expandedCast,highResolutionCast} from './worldtree-cast-sheet.js?v=cast381';
import {facingColumn} from './worldtree-facing.js?v=turn11';
import {drawActorFrame} from './worldtree-actor-ink.js?v=ground205';
import {STAFF_ROW,STAFF_POSES,staffPalm} from './worldtree-resident-hands.js?v=cast380';

// Whole-body frames: front, left, right, back; idle, blink, gesture.
// Residents keep their layout and foot anchor in cutscenes and duels.
export const NPC_ROWS={gabia:0,naia:3,ifrit:6,belita:9,posher:12,maison:15,sari:18,veroo:21,mistletoe:24,eshur:27};
const resident=kind=>Object.hasOwn(NPC_ROWS,kind)||kind==='erpin'||kind==='royalErpin'||kind==='wardPosher';
// When walking shoulder to shoulder, the long end of the resting staff
// passes behind the resident. Start at the half-step, before the head
// reaches their face. Keep doors, props and combat in ground order.
export function residentDepth(o,p){
 const dx=Math.abs(o.x-p.x);
 return dx>=.75&&dx<=1.5&&Math.abs(o.y-p.y)<=.5&&resident(o.kind)?o.y+.51:o.y;
}
// When standing nose to nose, the mallet would cover most of a profile.
// Put long items away in the last step, using the actual ground position.
// Only visible residents count, so a moved seamstress leaves no empty trigger.
export function greetingCarryScale(props,cart,p,face){
 const dx=face==='right'?1:face==='left'?-1:0;
 if(!dx)return 1;
 let gap=2;
 function consider(at){
  const d=dx*(at.x-p.x);
  if(at.y===p.y&&d>0&&d<gap)gap=d;
 }
 if(cart)consider(cart);
 for(const o of props){
  if(resident(o.kind))consider(o);
 }
 const t=Math.max(0,gap-1);
 return t*t*(3-2*t);
}
// Roles outside town (duels, handovers, etc.) also use these three beats.
const rhythms={
 gabia:{period:6.4,blink:[4.6,4.8],gesture:[2.2,3.15]},
 naia:{period:4.8,blink:[4.25,4.47],gesture:[1.15,1.98]},
 ifrit:{period:4.35,blink:[3.96,4.13],gesture:[2.02,2.72]},
 belita:{period:6.1,blink:[2.15,2.31],gesture:[4.15,5.05]},
 posher:{period:5.55,blink:[5.04,5.24],gesture:[2.05,2.74]},
 maison:{period:5.35,blink:[4.48,4.68],gesture:[1.28,2.38]},
 sari:{period:4.15,blink:[3.49,3.67],gesture:[2.36,2.82]},
 veroo:{period:4.95,blink:[2.93,3.13],gesture:[3.83,4.77]},
 mistletoe:{period:6,blink:[5.26,5.53],gesture:[2.8,3.73]},
 eshur:{period:5.15,blink:[4.57,4.8],gesture:[1.53,2.36]},
 erpin:{period:4.6,blink:[4.21,4.37],gesture:[2.36,3.18]},
 neti:{period:5.4,blink:[4.86,5.08],gesture:[1.8,2.52]}
};
export function residentPose(name,clock=0){
 const rhythm=rhythms[name];if(!rhythm)return 0;
 const beat=clock%rhythm.period,[blinkAt,blinkEnd]=rhythm.blink,[gestureAt,gestureEnd]=rhythm.gesture;
 if(beat>=blinkAt&&beat<blinkEnd)return 1;
 return beat>=gestureAt&&beat<gestureEnd?2:0;
}
// 0 idle / 1 blink / 2 gesture are also used by scripted events.
// 3 breath / 4 lift / 5 reach live in the second bank of the same sheet.
// A blink or a scripted pose always takes precedence over the extra motion.
export function residentCel(name,clock=0){
 const pose=residentPose(name,clock),rhythm=rhythms[name];
 if(pose||!rhythm)return pose;
 const beat=clock%rhythm.period,[start,end]=rhythm.gesture;
 const distance=beat<start?start-beat:beat-end;
 if(distance<.085)return 5;
 if(distance<.17)return 4;
 const breath=beat/(rhythm.period/2)%1;
 return breath>=.22&&breath<.57?3:0;
}
const greetingHold={
 mistletoe:1.02,eshur:.64,naia:.83,gabia:.94,maison:.7,sari:.59,veroo:.87,
 ifrit:.79,belita:1,erpin:.85,posher:1.08
};
// A single greeting, a blink and a relaxed hold. Only an unscripted
// resident may respond. Scene poses, attacks and walking keep their clocks.
export function conversationCel(art,name,clock){
 const voice=art.conversation;
 if(!voice||voice.id!==name)return null;
 const age=clock-voice.at;
 if(age<0)return null;
 // V373 has a single, complete gesture and one blink per direction.
 // Let each speaker finish the gesture before closing the eyes. Do not
 // index the extra half-poses from the later eight-column sheets.
 if(nativeName(name==='erpin'?art.queenHome:art.npcs??art.winterVoice)){
  const mood=apostles[name]?.personality;
  const delay=mood==='depressed'?.27:mood==='innocent'&&name!=='erpin'?.08:0;
  const hold=greetingHold[name]??.83;
  if(age<delay)return mood==='depressed'&&age<.15?1:0;
  if(age<hold+delay)return 2;
  const beat=(age-hold-delay)%(rhythms[name]?.period??5);
  return beat>=.27&&beat<.43?1:0;
 }
 const extra=art.actorQuiet===false;
 if(extra&&age<.16)return age<.08?4:5;
 if(age<1.04)return 2;
 if(extra&&age<1.2)return age<1.12?5:4;
 const beat=(age-1.2)%3.6;
 if(beat>=.19&&beat<.35)return 1;
 return extra&&beat>.8&&beat<1.68?3:0;
}
export function queenCel(role,calm,idle,sheet){
 // The 9th row adds a speaking offer. Older paintings hold the same
 // crown in her hand through the line, including the blink.
 return role==='home'?[2,5,6][idle]
  :role==='offer'&&calm>.60?[3,7,sheet?.naturalHeight===9*160?8:3][idle]
  :[0,1,4][idle];
}
export function residentShadow(c,x,feet,size=52){
 c.save();
 c.fillStyle='#3d343d55';
 c.beginPath();c.ellipse(x,feet-1,size*.23,size*.058,0,0,Math.PI*2);c.fill();
 c.restore();
}
// In the village paintings the hem already covers the legs. Leave the
// complete painting intact. Only the tip of the planted shoe shows below
// it in the two contact beats, using the original shoe and stitching colours.
const hems={
 posher:{side:6,front:8,sole:'#532631',leather:'#8b5058'},
 belita:{side:7,front:9,sole:'#4b2128',leather:'#754044'},
 erpin:{side:3,front:11,sole:'#854938',leather:'#ffe1ad'}
};
function stepUnderHem(c,name,face,step,x,y,k){
 const {side,front,sole,leather}=hems[name],stride=step===0?1:-1;
 const sign=face==='right'?1:face==='left'?-1:0;
 const toe=sign||stride,dx=sign?sign*(side+(stride>0?3:0)):stride*front;
 c.save();c.translate(x+dx*k,y);c.scale(k*toe,k);
 c.beginPath();c.moveTo(-5,-5);c.lineTo(4,-5);
 c.quadraticCurveTo(sign?10:7,-2,sign?9:6,1);
 c.quadraticCurveTo(2,3,-5,1);c.closePath();
 c.fillStyle=leather;c.fill();c.lineWidth=1.8;c.strokeStyle=sole;c.stroke();c.restore();
}
export function residentStride(c,art,sheet,x,feet,face,step,size=46,pushing=false,name=pushing?'posher':'belita'){
 if(nativeName(sheet)){
  const queen=name==='erpin',unit=queen?160:128,foot=queen?146:118;
  const w=size*(art.npcLayout?.scale??1),k=w/unit;
  const row=queen?0:NPC_ROWS[name]+(pushing?2:0);
  const left=Math.round(x-w/2),top=Math.round(feet-foot*k);
  residentShadow(c,x,feet,w);
  const contact=step===0||step===2;
  if(contact)stepUnderHem(c,name,face,step,left+w/2,top+foot*k,k);
  const rise=step!=null&&!contact&&!art.actorQuiet?k*1.8:0;
  drawActorFrame(c,sheet,facingColumn[face]*unit,row*unit,unit,unit,left,top-rise,w,w);
  return;
 }
 const k=size/128;
 const bank=pushing&&(sheet.naturalWidth===1280||sheet.naturalWidth===2560)?4:0;
 residentShadow(c,x,feet,size*(art.npcLayout?.scale??1));
 drawActorFrame(c,sheet,(bank+facingColumn[face])*160,step*160,160,160,
  Math.round(x-80*k),Math.round(feet-134*k),160*k,160*k,
  {clock:art.actorClock,quiet:art.actorQuiet??true,smooth:true});
}
export function npcFrame(c,art,name,x,feet,face,pose=null,size=46,clock=art.actorClock,carrying=false){
 // Before the handover the sword and Ifrit's hands share a whole cel.
 const offer=carrying&&name==='ifrit'?art.ifritOffer:null;
 const layout=art.npcLayout??{cell:64,unit:64,foot:59,scale:1,smooth:false,inkSize:128};
 const expanded=layout.cell===128&&expandedCast(art.npcs);
 const extra=art.actorQuiet===false&&expanded;
 const responds=expanded||nativeName(art.npcs)==='npcs';
 const cel=pose??(responds?conversationCel(art,name,clock):null)??(extra?residentCel(name,clock):residentPose(name,clock));
 let row=(offer?0:NPC_ROWS[name])+cel%3,col=facingColumn[face]+(cel>=3?4:0);
 size*=layout.scale;
 const left=Math.round(x-size/2),top=Math.round(feet-size*layout.foot/layout.unit);
 residentShadow(c,x,feet,size);
 const held=carrying&&expanded&&name==='mistletoe';
 const overCloak=held&&highResolutionCast(art.npcs);
 const index=STAFF_POSES[cel];
 function drawStaff(){
  const p=staffPalm(face,index),k=size/128;
  c.save();c.imageSmoothingEnabled=true;c.imageSmoothingQuality='high';
  c.translate(left+(64+p.x*.963)*k,top+(118+(p.y-120)*.963)*k);
  c.scale(p.sign*k,k);c.rotate(index===2?.68:index===3?.57:.45);c.scale(-1,1);
  if(overCloak){
   // Mistletoe's long mantle falls behind the staff. Leave the painted
   // fingers visible at its pivot, including in the enlarged prologue.
   c.beginPath();c.rect(-30,-54,45,50);c.rect(-30,4,45,21);c.clip();
  }
  c.drawImage(art.staff,-30,-54,45,79);c.restore();
 }
 if(held){
  row=STAFF_ROW+index%2;col=facingColumn[face]+(index>=2?4:0);
  if(!overCloak)drawStaff();
 }
 drawActorFrame(c,offer??art.npcs,col*layout.cell,row*layout.cell,layout.cell,layout.cell,
  left,top,size,size,
  {clock,quiet:art.actorQuiet??true,smooth:layout.smooth,seed:NPC_ROWS[name],inkSize:layout.inkSize});
 if(overCloak)drawStaff();
}
