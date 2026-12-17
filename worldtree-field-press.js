// A direct tap is a second way to press the existing, visible inspect button.
// Use nearby()'s own range and facing (a rope ring can be two tiles away).
// Never search the map for a different target, aim, step or reorder prompts.
export function fieldHitTarget(s,o,view,x,y){
 if(!o||!view||s.motion||s.glide||s.finisher||s.dashLeft)return null;
 const {tile,offsetX,offsetY}=view;
 if(!(tile>0)||!Number.isFinite(o.x)||!Number.isFinite(o.y))return null;
 const distance=Math.hypot(o.x-s.p.x,o.y-s.p.y);
 const cx=offsetX+(o.x+.5)*tile,feet=offsetY+(o.y+.88)*tile;
 // Use the full standing silhouette for a neighbour. A bud directly under
 // Butter is at her feet; touching her face should never operate the floor.
 const half=Math.min(tile*.7,Math.max(22,tile*.55));
 const height=tile*(distance<.5?.68:1.59);
 if(o.y>s.p.y&&Math.abs(o.x-s.p.x)<.5&&y<=offsetY+(s.p.y+.88)*tile)return null;
 if(!(Math.abs(x-cx)<=half&&y>=feet+tile*.14-height&&y<=feet+tile*.14))return null;
 return [s.scene,s.p.x,s.p.y,o.kind,o.id??o.key,o.x,o.y,o.useTool,o.useAttack,o.label].join('|');
}

export function bindFieldPress(canvas,prompt,atPoint,activate){
 let held=null;
 function target(e){
  if(prompt.hidden)return null;
  const r=canvas.getBoundingClientRect();
  return atPoint(e.clientX-r.left,e.clientY-r.top);
 }
 function reset(){
  held=null;canvas.style.cursor='';delete prompt.dataset.direct;
 }
 const drifted=e=>Math.hypot(e.clientX-held.x,e.clientY-held.y)>12;
 canvas.addEventListener('pointerdown',e=>{
  if(e.button!==0||held)return;
  const id=target(e);if(!id)return;
  e.preventDefault();canvas.setPointerCapture(e.pointerId);
  held={pointer:e.pointerId,id,x:e.clientX,y:e.clientY};
  prompt.dataset.direct='true';
 });
 canvas.addEventListener('pointermove',e=>{
  if(held?.pointer===e.pointerId){
   if(drifted(e))reset();
  }else if(!held&&e.pointerType==='mouse'){
   canvas.style.cursor=target(e)?'pointer':'';
  }
 });
 canvas.addEventListener('pointerup',e=>{
  if(held?.pointer!==e.pointerId)return;
  const valid=!drifted(e)&&target(e)===held.id;
  reset();if(valid)activate();
 });
 for(const type of ['pointercancel','lostpointercapture'])canvas.addEventListener(type,e=>{
  if(held?.pointer===e.pointerId)reset();
 });
 canvas.addEventListener('pointerleave',()=>{if(!held)reset();});
 return reset;
}
