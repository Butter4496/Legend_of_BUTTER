import {DIRECTIONS} from './worldtree-world.js?v=relic23';
import {drawIfritBlade} from './worldtree-swing-weapon.js?v=mantle340';
import {butterFrame,drawButter} from './worldtree-sprites.js?v=mantle340';

// One round-cheeked whole-body sheet serves every action. The new two-hand
// staff poses are baked whole cells; held props share the walking body's palm.
export const HELD_STAFF={columns:9,rows:4,width:64,height:64,foot:59,center:32,unit:64};
export const TWO_HAND_BODY=Object.freeze({cell:128,unit:64,center:64,foot:100,staffFrames:[6,7,8]});
export const heldStaffFrame=(moving,phase=0)=>moving?1+((Math.floor(phase)%4+4)%4):0;
const cap=u=>Math.max(0,Math.min(1,u)),ease=u=>u*u*(3-2*u),mix=(a,b,u)=>a+(b-a)*ease(cap(u));
const palms={down:[[23,47],[23,47],[23,46],[24,47],[23,46],[22,47]],left:[[22,46],[22,46],[22,47],[21,45],[22,46],[22,46]],right:[[41,46],[41,46],[41,47],[42,45],[41,46],[41,46]],up:[[41,47],[41,47],[41,47],[42,46],[42,47],[41,47]]};
const ready={down:-.45,left:-.45,right:.45,up:.35},wind={down:.5,left:.7,right:-.7,up:1},contact={down:-Math.PI+.15,left:-Math.PI/2-.15,right:Math.PI/2+.15,up:-.3};
export function heldWeaponPose(face,u=null,weapon='staff'){
 const [dx,dy]=DIRECTIONS[face],side=face==='left'||face==='down'?-1:1,follow=face==='right'?1:-1;
 if(u===null)return {x:0,y:0,lean:0,angle:ready[face],phase:null};
 u=cap(u);
 const weight=weapon==='sword'?1-ease(u):u<.25?mix(-.45,1,u/.25):1-ease((u-.25)/.75);
 const angle=weapon==='sword'?Math.atan2(dy,dx)+.89+side*.8*ease(u):u<.12?mix(ready[face],wind[face],u/.12):u<.25?mix(wind[face],contact[face],(u-.12)/.13):u<.55?mix(contact[face],contact[face]+follow*.55,(u-.25)/.30):mix(contact[face]+follow*.55,ready[face],(u-.55)/.45);
 return {x:dx*3*weight,y:dy*1.2*weight,lean:dx*.075*weight,angle,phase:u};
}

export function carriesStaff(s,{offered=false,shooting=false,casting=false,tool=s.equipped}={}){
 // A retrieved coin can still be on the rope after the short casting pose.
 // Keep that hand occupied until the actual pull completes or is cancelled.
 return !offered&&s.owned.includes('staff')&&!s.thread&&!s.glide&&!shooting&&!s.tether&&!s.lootRope&&!s.focus&&!s.uros?.pin?.hooked&&
  !s.motion?.dash&&!s.leap&&(!casting||tool==='staff');
}
export function drawHeldStaff(c,art,x,feet,face,clock,options={},frame=heldStaffFrame(options.moving,options.walkPhase??clock*10)){
 if(frame>=5&&art.butterLayout?.staffFrames){
  const pose=art.butterLayout.staffFrames[frame-5];
  drawButter(c,art.butter,x,feet,face,clock,{...options,sourceLayout:art.butterLayout,attack:.1,attackFrames:[pose,pose,pose]});return;
 }
 const phase=options.weaponPhase??(frame===5?.08:frame===6?.25:frame===7?.65:null);
 drawArmedButter(c,art,x,feet,face,clock,options,'staff',phase);
}
// Palm centres in the native187 sheet, in idle/blink/step 1..4 order.
// Use the leading fist in profile and the same anatomical hand front/back.
const swordHands={
 down:[[64,167],[64,167],[67,167],[66,167],[64,167],[65,166]],
 left:[[51,167],[52,167],[54,167],[55,167],[59,169],[56,167]],
 right:[[117,167],[117,166],[116,167],[118,168],[113,168],[115,166]],
 up:[[107,174],[106,174],[106,173],[107,172],[106,174],[106,174]]
};
const bladeTilt={left:.6,right:.6,down:.4,up:.58};
const stepTilt=[0,0,0,-.035,0,.035];
function carrySword(c,art,face,clock,options){
 const frame=butterFrame(0,0,clock,options);
 const [x,y]=swordHands[face][frame.pose];
 const inProfile=face==='left'||face==='right';
 const sx=frame.width/options.sourceLayout.cell,sy=frame.height/options.sourceLayout.height;
 function blade(){
  c.save();c.translate(frame.left+x*sx,frame.top+y*sy);
  if(options.hurt&&Math.floor(clock*12)%2)c.globalAlpha*=.6;
  if(!inProfile&&c.ellipse){
   // Leave the original knuckles in front of the hilt. Clip only the
   // equipment pass, never erase any of the body or the field beneath it.
   c.beginPath();c.rect(-options.size,-options.size,2*options.size,2*options.size);
   c.moveTo(7*sx,0);c.ellipse(0,0,7*sx,7*sy,0,0,Math.PI*2);c.clip('evenodd');
  }
  c.scale(face==='left'||face==='down'?-1:1,1);c.rotate(bladeTilt[face]+stepTilt[frame.pose]);
  drawIfritBlade(c,art,options.size,7.5,46);c.restore();
 }
 if(inProfile)blade();
 drawButter(c,art.butter,0,0,face,clock,options,frame);
 if(!inProfile)blade();
}
export function drawArmedButter(c,art,x,feet,face,clock,options={},weapon='staff',phase=null){
 const {size=64,moving=false,walkPhase=clock*10,hurt=false}=options;
 if(weapon==='sword'&&phase===null&&art.butterLayout?.cell===168&&art.butterLayout.height===256){
  c.save();c.translate(x,feet);
  carrySword(c,art,face,clock,{...options,size,sourceLayout:art.butterLayout,attack:0});
  c.restore();return;
 }
 const unit=size/64,p=heldWeaponPose(face,phase,weapon);
 const pose=moving?2+((Math.floor(walkPhase)%4+4)%4):phase===null?Number(clock%3.8>3.65):weapon==='sword'?(phase<.35?4:2):phase<.25?3:phase<.55?4:2;
 const [handX,handY]=palms[face][pose];
 c.save();c.translate(x+p.x*unit,feet+p.y*unit);c.rotate(p.lean);
 function held(){
  const grip=art.butterLayout?(face==='left'||face==='down'?-4:4):0;
  c.save();c.translate((handX-32+grip)*unit,(handY-59)*unit);c.rotate(p.angle);c.scale(unit,unit);c.imageSmoothingEnabled=true;c.imageSmoothingQuality='high';
  if(hurt&&Math.floor(clock*12)%2)c.globalAlpha*=.6;
  if(phase!==null&&!options.quiet&&(weapon==='sword'?phase<.4:phase>.16&&phase<.55)){
   const sign=weapon==='sword'?(face==='left'||face==='down'?-1:1):face==='right'?1:-1,end=weapon==='sword'?-.89:-1.72;
   c.save();c.globalAlpha*=.5;c.strokeStyle='#f6dfb5';c.lineWidth=2;c.beginPath();c.arc(0,0,37,end-sign*.45,end,sign<0);c.stroke();c.restore();
  }
  const fine=art.studies?.naturalWidth===768;
  if(weapon==='sword'){const k=fine?2:1;c.drawImage(fine?art.studies:art.treasures,133*k,3*k,51*k,57*k,-12*.9,-45*.9,51*.9,57*.9);}
  else if(fine)c.drawImage(art.studies,22,8,66,114,-20,-40,30,54);
  else c.drawImage(art.staff,-20,-40,30,54);
  c.restore();
 }
 if(face==='up')held();
 drawButter(c,art.butter,0,0,face,clock,{...options,size,moving,walkPhase,sourceLayout:art.butterLayout,attack:phase===null?0:.1,attackFrames:[pose,pose,pose]});
 if(face!=='up')held();
 c.restore();
}
