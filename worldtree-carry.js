import {actionCell,actionColumns} from './worldtree-action-cels.js?v=foot386';
import {advancingCel} from './worldtree-swing-steps.js?v=swing369';
import {hands,walkingPosture} from './worldtree-butter-model.js?v=bounce356';
import {butterFrame,drawButter} from './worldtree-sprites.js?v=bounce356';
import {drawEquipped} from './worldtree-butter-equipment.js?v=bounce356';

// Palm centres and sizes are expressed in the 168 × 256 character cell.
// Hanging cloth and coils lag behind the wrist. Rigid grips lead the step.
const grips={
 sling:  {cell:0,x:32,y:44,size:53,tilt:.97,swing:.12},
 rope:   {cell:1,x:29,y:13,size:38,tilt:-.22,swing:-.20},
 shroud: {cell:2,x:32,y:14,size:39,tilt:-.32,swing:-.23},
 thread: {cell:3,x:22,y:32,size:36,tilt:.28,swing:.13},
 bow:    {tilt:.24,swing:.10},
 sword:  {tilt:1.54,swing:.14}
};
export function carryItem(s,tool){
 if(s.thread)return 'thread';
 if(s.motion?.dash||s.leap||s.glide)return 'bow';
 if(s.tether||s.lootRope&&!s.lootRope.cancelled||s.uros?.pin?.hooked)return 'rope';
 if(s.focus)return 'crown';
 return tool??'sling';
}
function tile(c,sheet,index,x,y,size){
 const k=size/64;
 c.drawImage(sheet,index*128,0,128,128,-x*k,-y*k,size,size);
}
function item(c,art,id,design,behind){
 const fine=art.studies?.naturalWidth===768,k=fine?2:1,sheet=fine?art.studies:art.treasures;
 if(id==='bow'){
  c.scale(-1,1);
  c.drawImage(sheet,67*k,11*k,58*k,42*k,-37,-23,46,33);
 }else if(id==='sword'){
  c.scale(-1,1);c.rotate(-Math.atan2(9,13));
  c.drawImage(sheet,133*k,3*k,51*k,57*k,-13.25,-39.65,51,57);
 }else{
  const {cell,x,y,size}=grips[id];
  tile(c,art.carry,cell,x,y,size);
 }
 if(!behind)tile(c,art.carry,4,32,32,design?13:16);
}
// Fit the unmodified inventory artwork to the actual brow. The far temple
// narrows in profile while the part nearest the viewer tucks under the ear.
function fitBand(c,art,face,gait,k,focus){
 const profile=face==='left'||face==='right',rear=face==='up';
 if(face==='right'){c.translate(168,0);c.scale(-1,1);}
 if(gait){
  c.translate(84+gait.x,150+gait.y);c.rotate(gait.tilt);c.translate(-84,-150);
 }
 c.save();c.beginPath();
 if(profile){
  c.moveTo(56,81);c.lineTo(100,81);c.lineTo(100,96);
  c.quadraticCurveTo(94,96,94,105);c.lineTo(86,112);c.lineTo(56,112);
 }else{
  c.moveTo(48,81);c.lineTo(119,81);c.lineTo(119,96);
  c.quadraticCurveTo(106,95,106,109);c.lineTo(105,114);c.lineTo(63,114);
  c.quadraticCurveTo(rear?70:60,100,48,94);
 }
 c.closePath();c.clip();
 const sheet=k===2?art.studies:art.treasures;
 c.beginPath();
 if(rear){
  c.moveTo(59,102);c.quadraticCurveTo(84,109,109,102);
 }else if(profile){
  c.moveTo(64,107);c.quadraticCurveTo(72,101,94,108);
 }else{
  c.moveTo(60,108);c.quadraticCurveTo(84,97,108,108);
 }
 c.lineWidth=3.5;c.strokeStyle='#7f374963';c.stroke();
 if(rear){c.translate(84,102);tile(c,art.carry,5,32,31,53);}
 else if(profile){
  c.drawImage(sheet,322*k,15*k,22*k,25*k,61,88,8.5,20);
  c.drawImage(sheet,344*k,15*k,38*k,25*k,69,88,28,20);
 }else c.drawImage(sheet,322*k,15*k,60*k,25*k,57,88,54,20);
 c.restore();
 if(focus){
  c.translate(profile?75:84,rear?102:96);c.rotate(Math.PI/4);
  c.fillStyle='#fff4aa';c.fillRect(-3,-3,6,6);
  c.fillStyle='#fffcf1';c.fillRect(-1.6,-1.6,3.2,3.2);
 }
}
function crown(c,art,frame,face,focus){
 const side=face==='left'||face==='right';
 const gait=frame.stance?{x:frame.stance.lean,y:frame.stance.dip,tilt:frame.stance.tilt}:
  walkingPosture(side,frame.pose,art.butterLayout.design,frame.sample);
 const sign=face==='right'?1:-1;
 const k=art.studies?.naturalWidth===768?2:1;
 if(art.butterLayout.design==='G')return fitBand(c,art,face,gait,k,focus);
 const width=side?42:60;
 c.translate(84+(side?sign*10:0)+(gait?.x??0)*(face==='right'?-1:1),(art.butterLayout.design?101:93)+(gait?.y??0));
 c.rotate((gait?.tilt??0)*(face==='right'?-1:1));
 if(face==='up')tile(c,art.carry,5,32,28,66);
 else c.drawImage(k===2?art.studies:art.treasures,322*k,15*k,60*k,25*k,-width/2,-13,width,23);
 if(focus){
  c.translate(0,face==='up'?4:-4);
  c.rotate(Math.PI/4);
  c.fillStyle='#fff9bc';c.fillRect(-3,-3,6,6);
 }
}
export function drawCarry(c,art,x,y,face,clock,options,id,pose){
 if(id==='staff')return drawEquipped(c,art,x,y,face,clock,options,id);
 const cel=options.slipCel;
 const stance=cel!=null&&art.action?actionCell(face,cel):null;
 const layout=stance?{...art.butterLayout,columns:actionColumns,frames:null,sourceRow:stance.row}:art.butterLayout;
 const opts={...options,sourceLayout:layout};
 const frame=butterFrame(x,y,clock,opts);
 if(stance){frame.pose=stance.col;frame.stance=stance.body;}
 else if(pose!=null)frame.pose=pose;
 const walking=stance&&options.swingStep!=null?
  advancingCel(art,'action',face,cel,frame,layout,options.swingStep):null;
 const body=()=>drawButter(c,walking??(stance?art.action:art.butter),x,y,face,clock,opts,frame);
 if(!id)return body();
 const {left,top,width,height}=frame;
 const sx=width/layout.cell,sy=height/layout.height;
 const hand=stance??hands(face,frame.pose,layout.design,frame.sample);
 const behind=face==='up'&&id!=='crown';
 if(!behind)body();
 c.save();c.translate(left,top);c.scale(sx,sy);
 if(options.hurt&&Math.floor(clock*12)%2)c.globalAlpha*=.6;
 c.imageSmoothingEnabled=true;c.imageSmoothingQuality='high';
 if(id==='crown')crown(c,art,frame,face,options.focus);
 else{
  const {tilt,swing}=grips[id];
  const phase=(options.walkPhase??0)*Math.PI/2;
  const sway=pose==null&&!options.quiet?Math.sin(phase-.55)*(options.walkWeight??0)*swing+.023*Math.sin(clock*3.1):0;
  c.translate(hand.x,hand.y);
  if(face==='down'||face==='left')c.scale(-1,1);
  c.rotate(stance?tilt+(Math.abs(stance.angle)-.68)*.6:pose==null?tilt+sway:0);
  if(pose==null&&options.carryScale!=null)c.scale(options.carryScale,options.carryScale);
  item(c,art,id,layout.design,behind);
 }
 c.restore();
 if(behind)body();
 return [left+hand.x*sx,top+hand.y*sy];
}
