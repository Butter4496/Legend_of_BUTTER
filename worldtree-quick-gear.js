import {standaloneClick} from './worldtree-secondary-press.js?v=touch388';
import {treasureActions} from './worldtree-control-guide.js?v=touch388';
import {TREASURES,relic} from './worldtree-journey-world.js?v=gather341';

export function quickGear({dialog,trigger,choices,close,icon,state,canOpen,pause,resume,wear,pin}){
 let picked=null,gesture=null,origin=null,columns=3,backdrop=false,pairing=false;
 const pair=dialog.querySelector('#pairMode'),heading=dialog.querySelector('#quickHeading');
 const advice=dialog.querySelector('#pairAdvice');
 const isOpen=()=>dialog.open;
 const surface=dialog.ownerDocument;
 const buttons=()=>[...choices.querySelectorAll('button')];
 function select(id,focus=true){
  const chosen=buttons().find(b=>b.dataset.relic===id);if(!chosen)return;
  picked=id;
  for(const b of buttons())b.dataset.marked=String(b===chosen);
  if(focus)chosen.focus({preventScroll:true});
 }
 function describe(){
  const s=state(),bound=s.quickPair;
  pair.hidden=s.owned.length<3&&!bound;
  pair.textContent=pairing?'취소':bound?'고정 해제':'짝 고정';
  pair.setAttribute('aria-pressed',String(pairing));
  pair.title=pairing?'교체 짝 선택 취소':bound?'직전 보물로 교체하기':'현재 보물과 번갈아 쓸 보물 선택 · Q / RB';
  heading.textContent=pairing?relic(s.equipped).short+'의 짝 선택':
   bound?bound.map(id=>relic(id).short).join(' ↔ '):'보물 고르기';
  const silk=['rope','shroud'];
  const offer=pairing&&silk.includes(s.equipped)&&silk.every(id=>s.owned.includes(id));
  advice.hidden=!offer&&!silk.every(id=>bound?.includes(id));
  for(const b of buttons()){
   const id=b.dataset.relic,match=offer&&id!==s.equipped&&silk.includes(id);
   b.querySelector('small').textContent=match?'그늘 매듭':treasureActions[id].short;
   if(match)b.setAttribute('aria-describedby',advice.id);
   else b.removeAttribute('aria-describedby');
   b.dataset.paired=String(!!bound?.includes(id));
   const title=relic(id).name;
   b.setAttribute('aria-label',title+' · '+(pairing?(id===s.equipped?'현재 보물':relic(s.equipped).short+'의 짝으로 고정'):
    treasureActions[id].short+(id===s.equipped?' · 장착 중':' 장착')));
  }
 }
 function togglePair(){
  const s=state();if(!dialog.open||pair.hidden)return;
  if(s.quickPair)pin(null);
  else pairing=!pairing;
  describe();place();select(picked);
 }
 pair.onclick=togglePair;
 function closeTray(id){
  if(!dialog.open)return;
  releaseGesture();
  if(id&&state().owned.includes(id)){
   if(pairing&&id===state().equipped){togglePair();return;}
   if(pairing)pin(id);else wear(id);
  }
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
  if(old?.dragged){
   delete dialog.dataset.aim;
   dialog.style.width=old.width;
   heading.textContent=old.title;
   // Rotation can end only the gesture and keep the drawer open.
   select(state().equipped,false);
  }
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
   b.type='button';b.dataset.relic=id;b.setAttribute('aria-pressed',String(id===s.equipped));
   label.textContent=item.short+(s.upgrades?.has(id)?' +':'');key.textContent=String(TREASURES.indexOf(item)+1);key.setAttribute('aria-hidden','true');
   b.append(cv,label,hint,key);
   // Keep the dialog under the finger until the click is consumed. Closing
   // it on pointerdown can send the same tap to START underneath it.
   b.onclick=()=>closeTray(id);b.onfocus=()=>select(id,false);return b;
  }));
  choices.style.setProperty('--columns',Math.min(3,s.owned.length));
  pairing=false;describe();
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
 trigger.onclick=e=>{if(!dialog.open&&standaloneClick(e))open();};
 function track(e){
  const id=targetAt(e.clientX,e.clientY);
  if((e.swiped&&id)||Math.hypot(e.clientX-gesture.x,e.clientY-gesture.y)>=14)gesture.dragged=true;
  if(!gesture.dragged)return id;
  if(!dialog.dataset.aim){
   // A longer verb must never move a tile out from under the finger.
   gesture.width=dialog.style.width;gesture.title=heading.textContent;
   gesture.wide=heading.clientWidth>=119;
   dialog.style.width=getComputedStyle(dialog).width;
  }else if(gesture.hover===id)return id;
  gesture.hover=id;
  dialog.dataset.aim=id?'choose':'cancel';
  if(id){
   select(id,false);
   const name=relic(id).short;
   heading.textContent=id===state().equipped?name+' 유지':
    gesture.wide?name+' · '+treasureActions[id].short:name+' 교체';
  }else{
   for(const b of buttons())b.dataset.marked='false';
   heading.textContent='놓으면 취소';
  }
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
  if(backdrop&&e.pointerType==='touch')backdrop=e.pointerId;
  else if(backdrop&&!e.isPrimary)closeTray();
 });
 // A tap after a flick may have no compatibility click in WebKit. Consume
 // that touch here so it cannot activate the button under the dismissed tray.
 dialog.addEventListener('touchstart',e=>{
  if(typeof backdrop==='number'&&e.target===dialog&&e.cancelable)e.preventDefault();
 },{passive:false});
 dialog.addEventListener('pointerup',e=>{
  if(backdrop===e.pointerId){backdrop=false;closeTray();}
 });
 dialog.addEventListener('click',e=>{if(backdrop===true&&e.target===dialog)closeTray();});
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
  else if(e.code==='KeyQ'||['Enter','Space','NumpadEnter'].includes(e.code)&&document.activeElement===pair)togglePair();
  else if(index){const item=TREASURES[Number(index[1])-1];if(state().owned.includes(item.id))closeTray(item.id);}
  else if(['Escape','KeyC','KeyM'].includes(e.code)||['Enter','Space','NumpadEnter'].includes(e.code)&&document.activeElement===close)closeTray();
  else if(['Enter','Space','KeyX','NumpadEnter'].includes(e.code))closeTray(picked);
  return true;
 }
 return {open,isOpen,move,releaseGesture,togglePair,confirm:()=>closeTray(picked),cancel:()=>closeTray(),keyboard};
}
