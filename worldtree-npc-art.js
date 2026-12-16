import {facingColumn} from './worldtree-facing.js?v=turn11';
import {drawActorFrame} from './worldtree-actor-ink.js?v=ground205';

// Whole-body frames: front, left, right, back; idle, blink, gesture.
// Residents keep their layout and foot anchor in cutscenes and duels.
export const NPC_ROWS={gabia:0,naia:3,ifrit:6,belita:9,posher:12,maison:15,sari:18,veroo:21,mistletoe:24,eshur:27};
// The existing whole-body poses have three cells. Give each resident a
// different idle rhythm without moving the feet or stretching their face.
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
export function residentShadow(c,x,feet,size=52){
 c.save();
 c.fillStyle='#3d343d55';
 c.beginPath();c.ellipse(x,feet-1,size*.23,size*.058,0,0,Math.PI*2);c.fill();
 c.restore();
}
export function residentStride(c,art,sheet,x,feet,face,step,size=46){
 const k=size/128;
 residentShadow(c,x,feet,size*(art.npcLayout?.scale??1));
 drawActorFrame(c,sheet,facingColumn[face]*160,step*160,160,160,
  Math.round(x-80*k),Math.round(feet-134*k),160*k,160*k,
  {clock:art.actorClock,quiet:art.actorQuiet??true,smooth:true});
}
export function npcFrame(c,art,name,x,feet,face,pose=null,size=46){
 const row=NPC_ROWS[name]+(pose??residentPose(name,art.actorClock));
 const layout=art.npcLayout??{cell:64,unit:64,foot:59,scale:1,smooth:false,inkSize:128};
 size*=layout.scale;
 residentShadow(c,x,feet,size);
 drawActorFrame(c,art.npcs,facingColumn[face]*layout.cell,row*layout.cell,layout.cell,layout.cell,
  Math.round(x-size/2),Math.round(feet-size*layout.foot/layout.unit),size,size,
  {clock:art.actorClock,quiet:art.actorQuiet??true,smooth:layout.smooth,seed:NPC_ROWS[name],inkSize:layout.inkSize});
}
