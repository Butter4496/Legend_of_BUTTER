import {standaloneClick} from './worldtree-secondary-press.js?v=touch388';
import {thumbLayout,thumbTarget,slideTarget} from './worldtree-thumb.js?v=touch388';

// Use separate thresholds to start and stop. At the standard 144px size a
// 10px nudge starts a walk; the next few pixels of tremor cannot restart it.
const deadZone=(size,moving)=>moving?Math.max(7,size*.05):Math.max(9,size/16);
function directionOf(dx,dy,size,previous){
 const ax=Math.abs(dx),ay=Math.abs(dy);
 if(Math.hypot(dx,dy)<deadZone(size,previous))return null;
 const horizontal=dx<0?'left':'right',vertical=dy<0?'up':'down';
 if(previous===horizontal&&ax>=ay*.78)return horizontal;
 if(previous===vertical&&ay>=ax*.78)return vertical;
 return ax>ay?horizontal:vertical;
}
export function padDirection(rect,x,y,previous=null){
 return directionOf(x-rect.left-rect.width/2,y-rect.top-rect.height/2,Math.min(rect.width,rect.height),previous);
}

// Catch the centre knob where it was touched. Arrow presses still move on
// contact. The virtual pivot follows a long drag so a turn takes roughly
// the same travel even if the thumb has run outside the pad.
export function startStick(rect,x,y){
 const size=Math.min(rect.width,rect.height),cx=rect.left+rect.width/2,cy=rect.top+rect.height/2;
 const knob=Math.hypot(x-cx,y-cy)<size*.14;
 return {size,cx,cy,offsetX:knob?x-cx:0,offsetY:knob?y-cy:0,pivotX:0,pivotY:0,peak:0,restedAt:null,face:null};
}
export function steerStick(stick,x,y,time=0){
 const {size,cx,cy}=stick,reach=size/6,px=x-cx,py=y-cy;
 // Once the thumb has rested at the marked centre, a fresh short push
 // should work even towards the original, off-centre pickup point.
 if(stick.restedAt!==null&&time-stick.restedAt>=90){
  stick.peak=stick.offsetX=stick.offsetY=0;stick.restedAt=null;
 }
 const distance=Math.hypot(px,py);
 stick.peak=Math.max(stick.peak,distance);
 // Only on the return trip, accept both the pickup point and the drawn
 // centre as neutral. Settle each axis separately so a diagonal return
 // cannot turn the character just before the thumb stops.
 const returning=stick.peak>reach&&stick.peak-distance>=deadZone(size,false);
 function travel(v,offset){
  if(!returning||!offset)return v-offset;
  if(v*offset<=0)return v;
  return Math.abs(v)<Math.abs(offset)?0:v-offset;
 }
 const dx=travel(px,stick.offsetX),dy=travel(py,stick.offsetY);
 // Pulling the thumb straight back must not introduce a reverse step on
 // the original side of the pad. Keep a little weight on the active axis.
 const axis=(v,pivot)=>Math.sign(v)*Math.min(Math.abs(v),Math.max(reach/2,Math.abs(v)-Math.sign(v)*pivot));
 // Track the pivot around a bend even when the browser combines several
 // moves into one. Only report the final heading. Leave the path back to
 // neutral, the initial press and a straight reversal alone.
 const fromX=stick.dragX??dx,fromY=stick.dragY??dy,prior=Math.hypot(fromX,fromY);
 stick.dragX=dx;stick.dragY=dy;
 if(stick.face&&!returning&&prior>=reach&&Math.hypot(dx,dy)>=prior&&fromX*dx+fromY*dy>0){
  const count=Math.min(16,Math.ceil(Math.hypot(dx-fromX,dy-fromY)*12/reach));
  for(let i=1;i<count;i++){
   const u=fromX+(dx-fromX)*i/count,v=fromY+(dy-fromY)*i/count;
   const a=axis(u,stick.pivotX),b=axis(v,stick.pivotY),k=Math.min(1,reach/Math.hypot(a,b));
   stick.pivotX=u-a*k;stick.pivotY=v-b*k;
  }
 }
 const a=axis(dx,stick.pivotX),b=axis(dy,stick.pivotY);
 let face=directionOf(a,b,size,stick.face);
 // After turning, the original axis can be much longer than the new
 // one. Keep the heading while both ease inwards towards the centre.
 if(returning&&face&&stick.face&&face!==stick.face){
  const vertical=stick.face==='up'||stick.face==='down';
  const inward=Math.abs(dx)<=Math.abs(fromX)&&Math.abs(dy)<=Math.abs(fromY);
  if(inward&&(vertical?dx!==fromX:dy!==fromY)&&dx*fromX>=0&&dy*fromY>=0)face=stick.face;
 }
 const scale=face?Math.min(1,reach/Math.hypot(a,b)):0;
 if(returning&&!face&&distance<deadZone(size,true))stick.restedAt??=time;
 else stick.restedAt=null;
 stick.face=face;
 stick.pivotX=face?dx-a*scale:0;
 stick.pivotY=face?dy-b*scale:0;
 return {face,x:Math.round(a*scale),y:Math.round(b*scale)};
}
export function bindTouchControls(pad,thumb,{direction,attack,action,release,capture,prepareTool,canChooseTools=()=>false,chooseTools=()=>false,chainTool=()=>{}}){
 let mover=null,stick=null,face=null;const actions=new Map(),pendingTools=new Map();
 const command=button=>button?.dataset.command;
 const buttons=[...thumb.querySelectorAll('button')];
 // Some touch engines retarget a fast move to the canvas before capture
 // takes effect. Follow only IDs that began on these controls.
 const padTrack=pad.ownerDocument??pad,thumbTrack=thumb.ownerDocument??thumb;
 function paint(){
  const active=String(mover!==null);
  if(pad.dataset.active!==active)pad.dataset.active=active;
  if(pad.dataset.direction!==(face??''))pad.dataset.direction=face??'';
  for(const b of buttons){
   const held=String([...actions.values()].some(t=>t.button===b));
   if(b.dataset.held!==held)b.dataset.held=held;
  }
 }
 function steer(e){
  stick.lastX=e.clientX;stick.lastY=e.clientY;
  const {face:next,x,y}=steerStick(stick,e.clientX,e.clientY,e.timeStamp);
  pad.style.setProperty('--stick-x',x+'px');
  pad.style.setProperty('--stick-y',y+'px');
  if(next!==face){face=next;if(face)direction(e.pointerId,face);else release(e.pointerId,true);paint();}
 }
 function cancelTool(id){
  const pending=pendingTools.get(id);if(!pending)return;
  clearTimeout(pending.timer);delete pending.button.dataset.toolHold;pendingTools.delete(id);
 }
 function showTools(id,swiped=false){
  const pending=pendingTools.get(id);if(!pending)return;
  cancelTool(id);
  chooseTools(pending.button,{pointerId:id,clientX:pending.x,clientY:pending.y,swiped});
 }
 // Resting on a treasure opens the drawer. Once the finger is sweeping
 // down to another action, keep the tool pending without a time limit.
 // The gap between Rope and Dash alone can take longer than the hold.
 function sweepTool(pending){
  if(pending.timer===null)return;
  clearTimeout(pending.timer);pending.timer=null;
  pending.button.dataset.toolHold='slide';
 }
 function change(id,button,point){
  const contact=actions.get(id),old=contact.button;
  if(old===button){
   // Track both ends of a back-and-forth stroke. The next reversal
   // starts at the closest approach to the button, even if we caught
   // that button several pointer samples before the thumb came to rest.
   if(contact.reversing&&(command(old)==='dodge'||command(old)==='dash'||command(old)==='attack')){
    const aim=contact.layout.targets.find(t=>t.button===old);
    if(Math.hypot(point.clientX-aim.x,point.clientY-aim.y)<Math.hypot(contact.x-aim.x,contact.y-aim.y)){
     contact.x=point.clientX;contact.y=point.clientY;
    }
   }
   return;
  }
  const next=command(button),swipe=pendingTools.has(id)&&(next==='attack'||next==='dash');
  cancelTool(id);
  if(swipe)chainTool(next);
  if(old)release(id,true);
  contact.button=button;contact.x=point.clientX;contact.y=point.clientY;
  if(next==='dash')contact.dashed=true;
  if((next==='dodge'||next==='dash')&&command(contact.origin)==='attack')contact.reversing=true;
  paint();
  const cmd=next;
  if(cmd==='previous'){
   if(contact.swapped===undefined)contact.swapped=!!action(cmd);
  }else if(cmd==='use'&&contact.swapped!==undefined){
   if(contact.swapped&&!contact.used){contact.used=true;action(cmd);}
  }else if(cmd==='use'&&command(contact.origin)==='attack'&&command(old)==='attack'){
   // Resting on the tool after a strike means use it, even if the
   // thumb stays there through a reflection. Leave the drawer on
   // strokes that start on the tool itself.
   contact.used=true;action(cmd,prepareTool?.());
  }else if(cmd==='use'&&canChooseTools()){
   const pending={button,intent:prepareTool?.(),x:point.clientX,y:point.clientY,originY:point.clientY,timer:setTimeout(()=>showTools(id),240)};
   pendingTools.set(id,pending);button.dataset.toolHold='pending';
   // Dash → Rope → Attack starts in the middle of an existing stroke.
   if(command(old)==='dash')sweepTool(pending);
  }else if(cmd==='attack')attack(id);
  else if(cmd==='shoot')action(cmd,id);
  else if(cmd)action(cmd);
 }
 function end(id,cancel=false){
  if(id!==mover&&!actions.has(id))return;
  const tap=!cancel&&pendingTools.get(id);cancelTool(id);
  if(id===mover){mover=null;stick=null;face=null;pad.style.removeProperty('--stick-x');pad.style.removeProperty('--stick-y');release(id,cancel);}
  if(actions.has(id)){actions.delete(id);release(id,cancel);}paint();
  if(tap)action('use',tap.intent);
 }
 pad.addEventListener('pointerdown',e=>{
  if(e.button!==0||mover!==null)return;e.preventDefault();mover=e.pointerId;face=null;
  stick=startStick(pad.getBoundingClientRect(),e.clientX,e.clientY);
  pad.setPointerCapture(mover);capture(mover);steer(e);paint();
 });
 padTrack.addEventListener('pointermove',e=>{if(e.pointerId===mover){e.preventDefault();steer(e);}});
 thumb.addEventListener('pointerdown',e=>{
  if(e.button!==0)return;
  const layout=thumbLayout(thumb,buttons);
  const b=thumbTarget(layout,e.clientX,e.clientY,e.pointerType==='mouse'?0:10);
  if(!b||!command(b))return;
  e.preventDefault();thumb.setPointerCapture(e.pointerId);capture(e.pointerId);
  actions.set(e.pointerId,{layout,origin:b,button:null});
  change(e.pointerId,b,e);
 });
 // A low-rate screen may report just the start and end of a downward
 // stroke. Only a finger that began on Swap can play the newly equipped
 // treasure here. A swipe starting on Use retains the equipment drawer.
 function throughUse(e,contact){
  if(!contact.swapped||contact.used||contact.button&&command(contact.button)!=='previous')return;
  const tool=contact.layout.targets.find(t=>command(t.button)==='use');
  if(!tool||tool.button.hidden||tool.button.disabled)return;
  const dy=e.clientY-contact.y;
  if(dy<28)return;
  const k=Math.min(1,(tool.y-contact.y)/dy);
  const clientX=contact.x+(e.clientX-contact.x)*k,clientY=contact.y+dy*k;
  if(Math.hypot(tool.x-clientX,tool.y-clientY)<=tool.radius-3){
   change(e.pointerId,tool.button,{clientX,clientY});
  }
 }
 thumbTrack.addEventListener('pointermove',e=>{
  const contact=actions.get(e.pointerId);if(!contact)return;
  e.preventDefault();
  throughUse(e,contact);
  if(!actions.has(e.pointerId))return;
  const next=slideTarget(contact,e.clientX,e.clientY),pending=pendingTools.get(e.pointerId);
  const b=command(next)==='previous'?contact.button:next;
  if(pending){
   pending.x=e.clientX;pending.y=e.clientY;
   const lift=pending.originY-e.clientY;
   if(pending.timer!==null&&(!b||b===pending.button)&&lift>14){showTools(e.pointerId,true);return;}
   if(lift<=-10&&Math.hypot(e.clientX-contact.x,lift)>=14)sweepTool(pending);
  }
  contact.lastX=e.clientX;contact.lastY=e.clientY;
  change(e.pointerId,b,e);
 });
 for(const el of new Set([padTrack,thumbTrack])){
  el.addEventListener('pointerup',e=>{
   // A corner can arrive with the lift on a busy screen. Require a
   // deliberate flick from rest and leave inward releases alone.
   if(e.pointerId===mover&&Math.hypot(e.clientX-stick.cx,e.clientY-stick.cy)>=stick.peak){
    const gap=Math.hypot(e.clientX-stick.lastX,e.clientY-stick.lastY);
    if(gap>(face?3:stick.size*.12)&&gap<=stick.size)steer(e);
   }
   // A lift must not repeat a dodge or tool on the way to Attack.
   const here=actions.get(e.pointerId);
   if(here?.swapped)throughUse(e,here);
   const pending=pendingTools.get(e.pointerId);
   const outbound=here&&here.origin===here.button&&command(here.button)==='attack';
   if(here&&actions.has(e.pointerId)&&(pending||outbound||here.used||['dodge','dash'].includes(command(here.button)))){
    const last=slideTarget(here,e.clientX,e.clientY,true);
    // A busy screen may deliver the landing point only on release.
    // Never repeat a dash that already opened the stroke.
    const target=command(last);
    const dash=(outbound||pending)&&!here.dashed&&target==='dash';
    if(target==='attack'||outbound&&(target==='dodge'||target==='use'||target==='shoot')||dash)
     change(e.pointerId,last,e);
   }
   end(e.pointerId);
  });
  el.addEventListener('pointercancel',e=>end(e.pointerId,true));
 }
 for(const el of [pad,thumb])el.addEventListener('lostpointercapture',e=>end(e.pointerId,true));
 for(const b of buttons)b.onclick=e=>{if(standaloneClick(e)&&command(b))action(command(b));};
 function heldPad(){
  if(mover===null||!face||!pad.hasPointerCapture(mover))return null;
  return {id:mover,face};
 }
 return {heldPad,reset({keepHeld=false,keepPad=false}={}){
  // Room edges retain movement and attacks. The tool tray retains just
  // the physical pad. Blur and ordinary menus still release everything.
  const kept=new Set();
  if((keepHeld||keepPad)&&mover!==null)kept.add(mover);
  if(keepHeld){
   for(const [id,{button}] of actions)if(command(button)==='attack')kept.add(id);
  }
  const ids=[...actions.keys(),...(mover===null?[]:[mover])];
  for(const id of pendingTools.keys())cancelTool(id);
  for(const id of ids)if(!kept.has(id)){end(id,true);for(const el of [pad,thumb])if(el.hasPointerCapture(id))el.releasePointerCapture(id);}
  paint();return kept;
 }};
}
