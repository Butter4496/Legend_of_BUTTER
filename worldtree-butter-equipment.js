import {STAFF} from './worldtree-strikes.js?v=gale327';
import {hands} from './worldtree-butter-model.js?v=look348';
import {butterFrame,drawButter} from './worldtree-sprites.js?v=mantle340';

const cap=x=>Math.max(0,Math.min(1,x)),ease=x=>x*x*(3-2*x);
// Decoration follows the same strike clock as the baked body contact pose.
export function staffPose(swing,clock){
 const u=cap((clock-swing.start)/STAFF.duration),contact=STAFF.wind/STAFF.duration;
 let sweep;
 if(u<.16)sweep=-1.3-.18*Math.sin(u/.16*Math.PI);
 else if(u<contact)sweep=-1.3*(1-ease((u-.16)/(contact-.16)));
 else if(u<.50)sweep=1.3*ease((u-contact)/(.50-contact));
 else sweep=1.3*(1-ease((u-.5)/.5));
 const handoff=swing.continued&&clock-swing.start<STAFF.handoff;
 return {u,sweep,contact,frame:handoff?7:u<contact?5:u<(STAFF.wind+STAFF.contactHold)/STAFF.duration?6:7};
}

export function carriesStaff(s,{offered=false,shooting=false,casting=false,tool=s.equipped}={}){
 // A retrieved coin can still be on the rope after the short casting pose.
 // Keep that hand occupied until the actual pull completes or is cancelled.
 return !offered&&s.owned.includes('staff')&&!s.thread&&!s.glide&&!shooting&&!s.tether&&!s.lootRope&&!s.focus&&!s.uros?.pin?.hooked&&
  !s.motion?.dash&&!s.leap&&(!casting||tool==='staff');
}

// Both attacks and carry use one complete unarmed cell. Rotate the selected
// treasure about the palm, leaving the same knuckles in front of its handle.
export function drawEquipped(c,art,x,y,face,clock,options,weapon,pose){
 const layout=art.butterLayout;
 const opts={...options,sourceLayout:layout,attack:0,moving:pose!=null||options.moving};
 const frame=butterFrame(x,y,clock,opts);
 if(pose!=null)frame.pose=pose;
 const {left,top,width,height}=frame;
 const body=()=>drawButter(c,art.butter,x,y,face,clock,opts,frame);
 if(!weapon)return body();
 const hand=hands(face,frame.pose,layout.design);
 const behind=face==='up';
 if(!behind)body();
 c.save();
 c.translate(left,top);c.scale(width/layout.cell,height/layout.height);
 c.translate(hand.x,hand.y);c.rotate(hand.angle);
 if(options.hurt&&Math.floor(clock*12)%2)c.globalAlpha*=.6;
 if(!behind){
  c.beginPath();c.rect(-150,-150,300,300);
  for(const offset of hand.d?[0,hand.d]:[0]){
   c.moveTo(5.8,offset);c.ellipse(0,offset,5.8,5.7,0,0,Math.PI*2);
  }
  c.clip('evenodd');
 }
 const fine=art.studies?.naturalWidth===768,r=fine?2:1,sheet=fine?art.studies:art.treasures;
 c.imageSmoothingEnabled=true;c.imageSmoothingQuality='high';
 if(weapon==='sword'){
  c.rotate(-Math.atan2(30,37));
  c.scale(1.48,1.48);c.drawImage(sheet,133*r,3*r,51*r,57*r,-18,-40,51,57);
 }else{
  if(face==='right'||face==='up')c.scale(-1,1);
  const grip=hand.d?43:37;
  c.scale(1.94,1.94);c.drawImage(sheet,11*r,4*r,33*r,57*r,-23,-grip,33,57);
 }
 c.restore();
 if(behind)body();
}
