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
 return {size,cx,cy,offsetX:knob?x-cx:0,offsetY:knob?y-cy:0,pivotX:0,pivotY:0,extended:false,face:null};
}
export function steerStick(stick,x,y){
 const {size,cx,cy,offsetX,offsetY}=stick,reach=size/6;
 const px=x-cx,py=y-cy,distance=Math.hypot(px,py);
 if(distance>size*.24)stick.extended=true;
 // On the way back to rest, let the pickup point slide towards the drawn
 // centre. Jumping straight between the two can register a reverse tap.
 if(stick.extended&&(offsetX||offsetY)){
  const t=Math.min(1,Math.max(0,(px*offsetX+py*offsetY)/(offsetX**2+offsetY**2)));
  const radius=deadZone(size,stick.face);
  if(distance<radius)stick.offsetX=stick.offsetY=0;
  else if(Math.hypot(px-offsetX*t,py-offsetY*t)<radius){
   stick.offsetX=offsetX*t;stick.offsetY=offsetY*t;
  }
 }
 const dx=px-stick.offsetX,dy=py-stick.offsetY;
 // Pulling the thumb straight back must not introduce a reverse step on
 // the original side of the pad. Keep a little weight on the active axis.
 const axis=(v,pivot)=>Math.sign(v)*Math.min(Math.abs(v),Math.max(reach/2,Math.abs(v)-Math.sign(v)*pivot));
 const a=axis(dx,stick.pivotX),b=axis(dy,stick.pivotY);
 const face=directionOf(a,b,size,stick.face);
 const scale=face?Math.min(1,reach/Math.hypot(a,b)):0;
 stick.face=face;
 stick.pivotX=face?dx-a*scale:0;
 stick.pivotY=face?dy-b*scale:0;
 return {face,x:Math.round(a*scale),y:Math.round(b*scale)};
}
export function bindTouchControls(pad,thumb,{direction,attack,action,release,capture,canChooseTools=()=>false,chooseTools=()=>false,chainTool=()=>{}}){
 let mover=null,stick=null,face=null;const actions=new Map(),pendingTools=new Map();
 const command=button=>button?.dataset.command;
 const buttonAt=(x,y)=>{const b=document.elementFromPoint(x,y)?.closest('button');return b&&thumb.contains(b)&&!b.disabled&&!b.hidden?b:null;};
 const inside=(el,x,y,gap=0)=>{const r=el.getBoundingClientRect();return x>=r.left-gap&&x<=r.right+gap&&y>=r.top-gap&&y<=r.bottom+gap;};
 const paint=()=>{
  pad.dataset.active=String(mover!==null);pad.dataset.direction=face??'';
  for(const b of thumb.querySelectorAll('button'))b.dataset.held=String([...actions.values()].includes(b));
 };
 function steer(e){
  const {face:next,x,y}=steerStick(stick,e.clientX,e.clientY);
  pad.style.setProperty('--stick-x',x+'px');
  pad.style.setProperty('--stick-y',y+'px');
  if(next!==face){face=next;if(face)direction(e.pointerId,face);else release(e.pointerId,true);paint();}
 }
 function cancelTool(id){
  const pending=pendingTools.get(id);if(!pending)return;
  clearTimeout(pending.timer);delete pending.button.dataset.toolHold;pendingTools.delete(id);
 }
 function showTools(id){
  const pending=pendingTools.get(id);if(!pending)return;
  cancelTool(id);
  chooseTools(pending.button,{pointerId:id,clientX:pending.x,clientY:pending.y});
 }
 function change(id,button,point){
  const old=actions.get(id);if(old===button)return;
  const swipe=pendingTools.has(id)&&command(button)==='attack';
  cancelTool(id);
  if(swipe)chainTool();
  if(old)release(id,true);actions.set(id,button);paint();
  const cmd=command(button);
  if(cmd==='use'&&canChooseTools()){
   const pending={button,x:point.clientX,y:point.clientY,originY:point.clientY,timer:setTimeout(()=>showTools(id),240)};
   pendingTools.set(id,pending);button.dataset.toolHold='pending';
  }else if(cmd==='attack')attack(id);else if(cmd)action(cmd);
 }
 function end(id,cancel=false){
  const useOnRelease=pendingTools.has(id)&&!cancel;cancelTool(id);
  if(id===mover){mover=null;stick=null;face=null;pad.style.removeProperty('--stick-x');pad.style.removeProperty('--stick-y');release(id,cancel);}
  if(actions.has(id)){actions.delete(id);release(id,cancel);}paint();
  if(useOnRelease)action('use');
 }
 pad.addEventListener('pointerdown',e=>{
  if(e.button!==0||mover!==null)return;e.preventDefault();mover=e.pointerId;face=null;
  stick=startStick(pad.getBoundingClientRect(),e.clientX,e.clientY);
  pad.setPointerCapture(mover);capture(mover);steer(e);paint();
 });
 pad.addEventListener('pointermove',e=>{if(e.pointerId===mover){e.preventDefault();steer(e);}});
 thumb.addEventListener('pointerdown',e=>{
  const b=e.target.closest('button');if(e.button!==0||!b||b.disabled||b.hidden||!command(b))return;
  e.preventDefault();thumb.setPointerCapture(e.pointerId);capture(e.pointerId);actions.set(e.pointerId,null);change(e.pointerId,b,e);
 });
 thumb.addEventListener('pointermove',e=>{
  if(!actions.has(e.pointerId))return;e.preventDefault();const b=buttonAt(e.clientX,e.clientY);
  const pending=pendingTools.get(e.pointerId);
  if(pending){
   pending.x=e.clientX;pending.y=e.clientY;
   if((!b||command(b)==='use')&&e.clientY<pending.originY-14){showTools(e.pointerId);return;}
  }
  // Keep a held attack across the narrow gap; entering another button switches
  // it immediately. Leaving the cluster deliberately releases it.
  if(b)change(e.pointerId,b,e);else if(!inside(thumb,e.clientX,e.clientY,20))change(e.pointerId,null,e);
 });
 for(const el of [pad,thumb]){
  el.addEventListener('pointerup',e=>end(e.pointerId));
  el.addEventListener('pointercancel',e=>end(e.pointerId,true));
  el.addEventListener('lostpointercapture',e=>end(e.pointerId,true));
 }
 for(const b of thumb.querySelectorAll('button'))b.onclick=e=>{if(e.detail===0&&command(b))action(command(b));};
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
   for(const [id,button] of actions)if(command(button)==='attack')kept.add(id);
  }
  const ids=[...actions.keys(),...(mover===null?[]:[mover])];
  for(const id of pendingTools.keys())cancelTool(id);
  for(const id of ids)if(!kept.has(id)){end(id,true);for(const el of [pad,thumb])if(el.hasPointerCapture(id))el.releasePointerCapture(id);}
  paint();return kept;
 }};
}
