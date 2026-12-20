// Browsers may suppress the click for a second finger or the first tap
// after a fast flick. Only fixed controls that opt in also take a primary
// touch on release. Ordinary scrolling, mouse and keyboard stay native.
export function secondaryButtons(root,heldButtons,releaseZones=[]){
 const pending=new WeakMap(),contacts=new Map(),touches=new Set();
 const buttonAt=e=>e.target?.closest?.('button');
 // These non-scrolling surfaces already activate on pointerup below.
 // Stop a later touch click from reaching START if the tray disappears.
 for(const zone of releaseZones)zone.addEventListener('touchstart',e=>{
  if(e.cancelable&&buttonAt(e))e.preventDefault();
 },{passive:false});
 root.addEventListener('pointerdown',e=>{
  // WebKit can report both contacts as primary when their events arrive
  // separately. Count the touch on the pad, even when it hit the knob.
  if(e.pointerType==='touch')touches.add(e.pointerId);
  const button=buttonAt(e);if(!button||!root.contains(button))return;
  const onRelease=releaseZones.some(zone=>zone.contains(button));
  if(e.pointerType!=='touch'||e.isPrimary&&touches.size===1&&!onRelease){pending.delete(button);return;}
  // Listen on the way back up. Controls that already consumed the press
  // call preventDefault() before this point. Replaying their click on lift
  // would eat twice, fire twice or instantly undo a gear change.
  if(e.defaultPrevented||e.button!==0||button.disabled||button.matches(heldButtons))return;
  const contact={button,x:e.clientX,y:e.clientY,canceled:false};
  pending.set(button,contact);contacts.set(e.pointerId,contact);
 });
 root.addEventListener('click',e=>{
  const button=buttonAt(e);
  if(button&&pending.has(button)&&(e.detail>0||e.pointerType==='touch')){
   e.preventDefault();e.stopImmediatePropagation();
  }
 },true);
 addEventListener('pointermove',e=>{
  const contact=contacts.get(e.pointerId);
  if(contact&&Math.hypot(e.clientX-contact.x,e.clientY-contact.y)>10)contact.canceled=true;
 },true);
 function release(e,activate){
  touches.delete(e.pointerId);
  const contact=contacts.get(e.pointerId);if(!contact)return;contacts.delete(e.pointerId);
  const button=contact.button;
  // Match ordinary button release semantics; a drag/scroll is not a selection.
  if(activate&&!contact.canceled&&!button.disabled&&root.contains(button)&&
   document.elementFromPoint(e.clientX,e.clientY)?.closest('button')===button){
   e.preventDefault();button.focus({preventScroll:true});button.click();
  }
  // Also cover browsers that deliver a delayed compatibility click on release.
  setTimeout(()=>{if(pending.get(contact.button)===contact)pending.delete(contact.button);},650);
 }
 addEventListener('pointerup',e=>release(e,true),true);
 addEventListener('pointercancel',e=>release(e,false),true);
 function reset(){
  touches.clear();
  for(const id of contacts.keys())release({pointerId:id},false);
 }
 addEventListener('blur',reset);
 addEventListener('pagehide',reset);
 document.addEventListener('visibilitychange',()=>{if(document.hidden)reset();});
}
