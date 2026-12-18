import {treasureActions} from './worldtree-control-guide.js?v=touch388';
import {TREASURES,relic} from './worldtree-journey-world.js?v=gather341';

export function quickGear({dialog,trigger,choices,close,icon,state,canOpen,pause,resume,wear}){
 let picked=null,gesture=null,origin=null,columns=3,backdrop=false;
 const isOpen=()=>dialog.open;
 const surface=dialog.ownerDocument;
 const buttons=()=>[...choices.querySelectorAll('button')];
 function select(id,focus=true){
  const chosen=buttons().find(b=>b.dataset.relic===id);if(!chosen)return;
  picked=id;
  for(const b of buttons())b.dataset.marked=String(b===chosen);
  if(focus)chosen.focus({preventScroll:true});
 }
 function closeTray(id){
  if(!dialog.open)return;
  releaseGesture();if(id&&state().owned.includes(id))wear(id);
  dialog.close();finish();
 }
 function finish(){
  // A native close event is queued. Return control on this frame, once,
  // even if that event arrives after the next frame or the next press.
  if(dialog.open||!origin)return;
  trigger.setAttribute('aria-expanded','false');origin.setAttribute('aria-expanded','false');
  origin=null;releaseGesture();resume();
 }
 function releaseGesture(){
  const old=gesture;gesture=null;
  if(old&&dialog.hasPointerCapture(old.id))dialog.releasePointerCapture(old.id);
 }
 function place(){
  if(!dialog.open)return;
  const count=state().owned.length;
  columns=matchMedia('(any-pointer:coarse)').matches&&innerHeight<=420?count:Math.min(3,count);
  choices.style.setProperty('--columns',columns);
  if(columns>3&&choices.scrollWidth>choices.clientWidth){
   columns=3;
   choices.style.setProperty('--columns',columns);
  }
  const r=origin.getBoundingClientRect(),box=dialog.getBoundingClientRect(),gap=7;
  const x=Math.max(gap,Math.min(innerWidth-box.width-gap,r.right-box.width*.62));
  const y=Math.max(gap,Math.min(innerHeight-box.height-gap,origin===trigger?r.bottom+6:r.top-box.height-8));
  dialog.style.left=Math.round(x)+'px';dialog.style.top=Math.round(y)+'px';
 }
 function open({anchor=trigger,pointer=null}={}){
  const s=state();if(dialog.open||!canOpen()||s.owned.length<2)return false;
  choices.replaceChildren(...s.owned.map(id=>{
   const item=relic(id),b=document.createElement('button'),cv=document.createElement('canvas'),label=document.createElement('span'),key=document.createElement('kbd');
   cv.width=cv.height=40;cv.setAttribute('aria-hidden','true');icon(cv,id);
   const hint=document.createElement('small');hint.textContent=treasureActions[id].short;
   b.type='button';b.dataset.relic=id;b.setAttribute('aria-pressed',String(id===s.equipped));b.setAttribute('aria-label',item.name+' · '+hint.textContent+(id===s.equipped?' · 장착 중':' 장착'));
   label.textContent=item.short+(s.upgrades?.has(id)?' +':'');key.textContent=String(TREASURES.indexOf(item)+1);key.setAttribute('aria-hidden','true');
   b.append(cv,label,hint,key);
   // Keep the dialog under the finger until the click is consumed. Closing
   // it on pointerdown can send the same tap to START underneath it.
   b.onclick=()=>closeTray(id);b.onfocus=()=>select(id,false);return b;
  }));
  choices.style.setProperty('--columns',Math.min(3,s.owned.length));
  pause();backdrop=false;origin=anchor;dialog.showModal();place();select(s.equipped);trigger.setAttribute('aria-expanded','true');origin.setAttribute('aria-expanded','true');
  if(pointer){
   gesture={id:pointer.pointerId,x:pointer.clientX,y:pointer.clientY,dragged:false};
   dialog.setPointerCapture(pointer.pointerId);
   // The first upward move can already land on a treasure. It happened
   // before this dialog captured the finger, so replay just the hover.
   if(pointer.swiped)track(pointer);
  }
  return true;
 }
 function targetAt(x,y){return document.elementFromPoint(x,y)?.closest('#quickChoices button')?.dataset.relic;}
 trigger.onpointerdown=e=>{
  if(e.button!==0)return;e.preventDefault();open({pointer:e});
 };
 trigger.onclick=e=>{if(!dialog.open&&e.detail===0)open();};
 function track(e){
  const id=targetAt(e.clientX,e.clientY);
  if((e.swiped&&id)||Math.hypot(e.clientX-gesture.x,e.clientY-gesture.y)>=14)gesture.dragged=true;
  if(gesture.dragged&&id&&id!==picked)select(id,false);
  return id;
 }
 // The first move or release can still target the old button while the
 // dialog is taking capture. Only the pointer that opened it can drag.
 surface.addEventListener('pointermove',e=>{
  if(e.pointerId===gesture?.id)track(e);
 });
 surface.addEventListener('pointerup',e=>{
  if(e.pointerId!==gesture?.id)return;
  e.preventDefault();const id=track(e),dragged=gesture.dragged;releaseGesture();
  if(dragged)closeTray(id);
 });
 surface.addEventListener('pointercancel',e=>{if(e.pointerId===gesture?.id)closeTray();});
 dialog.addEventListener('lostpointercapture',e=>{if(e.target===dialog&&e.pointerId===gesture?.id)closeTray();});
 dialog.addEventListener('pointerdown',e=>{
  backdrop=false;if(e.target!==dialog||e.button!==0)return;
  const r=dialog.getBoundingClientRect();
  backdrop=e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom;
  if(backdrop&&!e.isPrimary)closeTray(); // secondary touches have no native click
 });
 dialog.addEventListener('click',e=>{if(backdrop&&e.target===dialog)closeTray();});
 dialog.addEventListener('cancel',e=>{e.preventDefault();closeTray();});
 dialog.addEventListener('close',finish);
 close.onclick=()=>closeTray();
 addEventListener('resize',place);
 function move(face){
  if(!dialog.open)return;
  const owned=state().owned,cols=columns,i=Math.max(0,owned.indexOf(picked)),row=Math.floor(i/cols),col=i%cols;
  const rowStart=row*cols,rowWidth=Math.min(cols,owned.length-rowStart),lastRow=Math.ceil(owned.length/cols)-1;
  let target;
  if(face==='left'||face==='right')target=rowStart+(col+(face==='right'?1:-1)+rowWidth)%rowWidth;
  else if(lastRow){const other=row===0?lastRow:0;target=Math.min(other*cols+col,owned.length-1);}
  else target=i;
  select(owned[target]);
 }
 function keyboard(e){
  if(!dialog.open)return false;
  const index=/^(?:Digit|Numpad)([1-6])$/.exec(e.code),f={ArrowLeft:'left',KeyA:'left',ArrowRight:'right',KeyD:'right',ArrowUp:'up',KeyW:'up',ArrowDown:'down',KeyS:'down'}[e.code];
  if(e.code==='Tab')return true; // Native dialog keeps normal keyboard focus inside.
  e.preventDefault();if(e.repeat)return true;
  if(f)move(f);
  else if(index){const item=TREASURES[Number(index[1])-1];if(state().owned.includes(item.id))closeTray(item.id);}
  else if(['Escape','KeyC','KeyM'].includes(e.code)||['Enter','Space','NumpadEnter'].includes(e.code)&&document.activeElement===close)closeTray();
  else if(['Enter','Space','KeyX','NumpadEnter'].includes(e.code))closeTray(picked);
  return true;
 }
 return {open,isOpen,move,releaseGesture,confirm:()=>closeTray(picked),cancel:()=>closeTray(),keyboard};
}
