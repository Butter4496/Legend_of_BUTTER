import {actionColumns,actionCell} from './worldtree-action-cels.js?v=foot386';
import {staffPoint,staffLight} from './worldtree-gear-light.js?v=ink368';
import {STAFF} from './worldtree-strikes.js?v=gale327';
import {hands,model01,extraCount,passCount,passStart,overhand} from './worldtree-butter-model.js?v=bounce356';
import {advancingCel} from './worldtree-swing-steps.js?v=swing369';
import {butterFrame,drawButter} from './worldtree-sprites.js?v=bounce356';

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

// The final lockout is combat timing only. Return to the ordinary body
// after the follow-through, without changing buffered attack inputs.
export function visibleMelee(s){
 const m=s.melee;
 return m?.weapon==='sword'&&s.clock-m.start>=STAFF.duration?null:m;
}

function staffCarryAngle(face,hand,phase,weight,clock){
 const side=face==='left'||face==='right';
 const sign=face==='right'||face==='up'?1:-1;
 const beat=phase*Math.PI/2;
 const arc=Math.sin(beat-.42)*(side?.095:.077)+Math.sin(beat*2-.85)*.031;
 return hand.angle+sign*(Math.sin(clock*3.1)*.019+weight*arc*.32);
}

// Timestamps surround the simulation contact, including at 30 Hz. Preserve
// the last two-handed pose during a queued handoff. The main sheet remains
// sufficient if the extra steps cannot be decoded.
const extra=model01.columns;
const beats=[
 [0,extra],[.030,6],[.052,extra+1],[.077,extra+2],[.098,extra+3],
 [STAFF.wind,7],[.165,extra+4],[STAFF.wind+STAFF.contactHold,8],
 [.227,extra+5],[.265,extra+6],[.303,extra+7]
];
export function strokePose(swing,clock,extended){
 if(!extended)return staffPose(swing,clock).frame+1;
 const age=clock-swing.start;
 if(swing.continued&&age<STAFF.handoff)return 8;
 return beats.findLast(([at])=>age+1e-8>=at)?.[1]??extra;
}

const bladeScale=1.15,gripTilt=Math.atan2(9,13);
const tipAngle=Math.atan2(36.5,38.5)-gripTilt;
const tipDistance=Math.hypot(36.5,38.5)*bladeScale;

// A curve through the actual blade tips, including the mirrored icon.
// Sample both sides of the ribbon on the same curve to avoid angular seams.
function curve(c,points,join){
 const first=points[0];
 if(join)c.lineTo(first.x,first.y);
 else c.moveTo(first.x,first.y);
 for(let i=1;i<points.length;i++){
  const a=points[i-2]??first,b=points[i-1],p=points[i],d=points[i+1]??p;
  c.bezierCurveTo(b.x+(p.x-a.x)/6,b.y+(p.y-a.y)/6,
   p.x-(d.x-b.x)/6,p.y-(d.y-b.y)/6,p.x,p.y);
 }
}
// The staff head is 33 source pixels above the grip. Follow the last
// three two-hand cells, never an extrapolated arc through a wall. The
// broad head trails a short warm taper, distinct from the full blade edge.
function malletSweep(c,face,design,age,quiet){
 if(!(age>=beats[4][0]&&age<beats[7][0]))return;
 const frame=age<STAFF.wind?4:age<beats[6][0]?5:6;
 const knots=[];
 for(let n=frame-2;n<=frame;n++){
  const h=hands(face,beats[n][1],design),reach=(h.d?33:27)*1.94;
  knots.push([h.x+Math.sin(h.angle)*reach,h.y-Math.cos(h.angle)*reach]);
 }
 const [a,b,d]=knots;
 c.save();c.globalAlpha*=(quiet?.4:.72)*(1-ease(cap((age-STAFF.wind)/STAFF.contactHold)));
 // Give the arc a narrow shaded rim with the same taper as the highlight.
 for(const [radius,tint] of [[9,'#b26e4c9c'],[6,'#ffd891'],[3,'#fff4d8']]){
  c.beginPath();
  for(const side of [1,-1])for(let i=0;i<=10;i++){
   const t=side===1?i/10:1-i/10,v=1-t;
   const dx=(b[0]-a[0])*v+(d[0]-b[0])*t,dy=(b[1]-a[1])*v+(d[1]-b[1])*t;
   const w=radius*t*side/(Math.hypot(dx,dy)||1);
   const x=a[0]*v*v+2*b[0]*t*v+d[0]*t*t-dy*w,y=a[1]*v*v+2*b[1]*t*v+d[1]*t*t+dx*w;
   if(side===1&&!i)c.moveTo(x,y);else c.lineTo(x,y);
  }
  c.closePath();c.fillStyle=tint;c.fill();
 }
 c.restore();
}
function drawCut(c,face,design,age,quiet){
 if(!(age>=beats[3][0]&&age<beats[7][0]))return;
 const fade=1-ease(cap((age-STAFF.wind)/STAFF.contactHold));
 const outer=[];
 for(let i=2;i<7&&age+1e-8>=beats[i][0];i++){
  const hand=hands(face,beats[i][1],design);
  const angle=hand.angle+(face==='right'?-tipAngle:tipAngle);
  const dx=Math.sin(angle)*tipDistance,dy=-Math.cos(angle)*tipDistance;
  outer.push({x:hand.x+dx,y:hand.y+dy,dx,dy});
 }
 ribbon(c,outer,fade,quiet,false);
}
const bladeColors=[[.35,'#a5525380'],[.27,'#f6895bd9'],[.16,'#ffcd76'],[.058,'#fff5d1']];
const staffColors=[[.22,'#b26e4c9c'],[.155,'#ffd891'],[.07,'#fff4d8']];
// The edge of a linked swing carries the same thread as the catch.
// Leave the unpowered cuts and the tip path untouched.
const clothEdge=[[.35,'#68335cb5'],[.29,'#ae649b'],[.18,'#ffaed5'],[.059,'#fff2bf']];
const windEdge=[[.33,'#366267b5'],[.27,'#65b2ab'],[.145,'#b5f8d7'],[.062,'#fffdda']];
function ribbon(c,outer,fade,quiet,staff,edge){
 c.save();
 c.globalAlpha*=fade*(quiet?.48:1)*(staff?.78:1);
 for(const [depth,color] of edge??(staff?staffColors:bladeColors)){
  const inner=outer.map(({x,y,dx,dy},i)=>{
   const w=depth*Math.sin(i/(outer.length-1)*1.95);
   return {x:x-dx*w,y:y-dy*w};
  });
  c.beginPath();curve(c,outer,false);curve(c,inner.reverse(),true);
  c.closePath();c.fillStyle=color;c.fill();
 }
 c.restore();
}

// Both attacks and carry use one complete unarmed cell. Rotate the selected
// treasure about the palm, leaving the same knuckles in front of its handle.
export function drawEquipped(c,art,x,y,face,clock,options,weapon,pose){
 const layout=art.butterLayout,cel=options.stroke?.cel;
 const stance=cel!=null&&art.action?actionCell(face,cel):null;
 const back=!stance&&face==='up'&&options.stroke?overhand.findIndex(([id])=>id===pose):-1;
 const passing=art.passing&&(back>=0||pose>=passStart&&pose<passStart+passCount);
 const supplemental=art.stroke&&pose>=extra&&pose<extra+extraCount;
 // Extra page columns 2..5 are attacks too. Never composite walking eyelids.
 const sourceLayout=stance?{...layout,columns:actionColumns,frames:null,sourceRow:stance.row}:passing?{...layout,columns:passCount,frames:null,poseBase:passStart,sourceRow:back>=0?4:undefined}:
  supplemental?{...layout,columns:extraCount,frames:null}:layout;
 const opts={...options,sourceLayout,stepSheet:pose==null?options.stepSheet:null,attack:0,moving:pose!=null||options.moving};
 const frame=butterFrame(x,y,clock,opts);
 if(stance){frame.pose=stance.col;frame.stance=stance.body;}
 else if(pose!=null)frame.pose=back>=0?back:passing?pose-passStart:supplemental?pose-extra:pose;
 const {left,top,width,height}=frame;
 const page=stance?'action':passing?'passing':supplemental?'stroke':'butter';
 const walking=options.stroke&&options.swingStep!=null?
  advancingCel(art,page,face,stance?cel:pose,frame,sourceLayout,options.swingStep):null;
 const body=()=>drawButter(c,walking??art[page],x,y,face,clock,opts,frame);
 // Only shared two-hand strike cels may expose the blade.
 if(!weapon||(weapon==='sword'&&!stance&&!passing&&!supplemental&&!layout.staffFrames.includes(pose)))return body();
 const hand=stance??hands(face,pose??frame.pose,layout.design,frame.sample);
 const behind=face==='up',stroke=options.stroke;
 if(stroke?.thrust&&!options.quiet){
  // Short, straight speed line beside the actual head. Leave the hands
  // and the middle of the target completely clear.
  const {thrust:a,tip:b}=stroke;
  const length=Math.hypot(b.x-a.x,b.y-a.y);
  if(length>6){
   c.save();c.translate(left,top);c.scale(width/layout.cell,height/layout.height);
   c.translate(a.x,a.y);c.rotate(Math.atan2(b.y-a.y,b.x-a.x));
   c.globalAlpha*=.88*stroke.opacity;
   c.beginPath();c.moveTo(0,-8);
   c.quadraticCurveTo(length*.46,-12,length,-10);
   c.quadraticCurveTo(length*.62,-15,0,-8);
   c.fillStyle='#fff0be';c.fill();c.restore();
  }
 }
 if(stroke?.trail){
  // Keep arcs behind the face even when the tool reaches into the next row.
  c.save();c.translate(left,top);c.scale(width/layout.cell,height/layout.height);
  const edge=options.thread==='silk'?clothEdge:options.thread==='wind'?windEdge:null;
  ribbon(c,stroke.trail,stroke.opacity,options.quiet,weapon==='staff',edge);
  c.restore();
 }
 if(!behind&&options.foreground){
  // A point-blank enemy in the next row can cover the whole mallet.
  // Draw only the reaching tool in front of that row. Keep the boots,
  // shadow and torso at their original depth and reuse the same wrists.
  body();
  const matrix=c.getTransform(),opacity=c.globalAlpha;
  options.foreground(()=>{
   c.save();c.setTransform(matrix);c.globalAlpha=opacity;
   weaponLayer();c.restore();
  });
  return;
 }
 if(!behind)body();
 weaponLayer();
 if(behind)body();
 function weaponLayer(){
  c.save();
  c.translate(left,top);c.scale(width/layout.cell,height/layout.height);
  if(!stroke&&weapon==='staff'&&art.stroke)malletSweep(c,face,layout.design,options.strokeAge,options.quiet);
  if(!stroke&&weapon==='sword'&&art.stroke)drawCut(c,face,layout.design,options.strokeAge,options.quiet);
  c.translate(hand.x,hand.y);
  const weight=options.walkWeight??(options.moving?1:0);
  const angle=!stance&&pose==null&&frame.pose<6
   ?staffCarryAngle(face,hand,options.walkPhase??clock*10,weight,clock)
   :hand.angle;
  c.rotate(angle);
  if(options.hurt&&Math.floor(clock*12)%2)c.globalAlpha*=.6;
  if(!behind){
   c.beginPath();c.rect(-150,-150,300,300);
   const radius=layout.design?(hand.d?4.85:3.8):5.8;
   for(const offset of hand.d?[0,hand.d]:[0]){
    c.moveTo(radius,offset);c.ellipse(0,offset,radius,radius-.1,0,0,Math.PI*2);
   }
   c.clip('evenodd');
  }
  if(stroke){
   // Keep the holes fixed to the drawn fists while the handle rotates.
   c.rotate(-angle);c.translate(stroke.gripX-hand.x,stroke.gripY-hand.y);c.rotate(stroke.angle);
  }
  const fine=art.studies?.naturalWidth===768,r=fine?2:1,sheet=fine?art.studies:art.treasures;
  c.imageSmoothingEnabled=true;c.imageSmoothingQuality='high';
  if(weapon==='sword'){
   // Align the grip (13.25,39.65) → (4.25,52.65) to the line between
   // the palms. Shrinking around the old icon centre missed the lower fist.
   if(face==='right'||behind&&stroke)c.scale(-1,1);
   c.rotate(-gripTilt);
   const scale=stroke?.scale??bladeScale;
   c.scale(scale,scale);c.drawImage(sheet,133*r,3*r,51*r,57*r,-13.25,-39.65,51,57);
  }else{
   if(face==='right'||face==='up')c.scale(-1,1);
   if(pose==null&&options.carryScale!=null)c.scale(options.carryScale,options.carryScale);
   const grip=stroke?.grip??(hand.d?43:37);
   c.scale(1.94,1.94);c.drawImage(sheet,11*r,4*r,33*r,57*r,-23,-grip,33,57);
   if(weapon==='staff')options.wick?.(c,grip);
  }
  c.restore();
  if(weapon==='staff'&&options.staffCue){
   const point=stroke?[left+stroke.tip.x*width/layout.cell,top+stroke.tip.y*height/layout.height]:staffPoint(frame,layout,hand,angle);
   staffLight(c,point,options.staffCue,x,y,options.quiet);
  }
 }
}
