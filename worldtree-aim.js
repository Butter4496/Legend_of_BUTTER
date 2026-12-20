// Aim is a local input gesture. Only the final, valid release can turn Butter,
// spend a stone or touch a saved field. Use screen pixels even on high-DPI phones.
export function aimHit(view,p,x,y){
 if(!view||!(view.tile>0))return false;
 const {tile,offsetX,offsetY}=view,cx=offsetX+(p.x+.5)*tile,feet=offsetY+(p.y+.88)*tile;
 return Math.abs(x-cx)<=Math.max(19,.61*tile)&&y>=feet-Math.max(42,1.65*tile)&&y<=feet+.12*tile;
}
export function aimDirection(x,y,previous){
 const ax=Math.abs(x),ay=Math.abs(y),horizontal=x<0?'left':'right',vertical=y<0?'up':'down';
 if(!ax&&!ay)return null;
 if(previous===horizontal&&ax>ay*.78||previous===vertical&&ay>ax*.78)return previous;
 return ax>ay?horizontal:vertical;
}
export function bindAim(canvas,{state,view,enabled,fire}){
 let gesture=null,neutral=false;
 function reset(){
  if(!gesture)return;
  const {owner,pointer}=gesture;gesture=null;
  delete owner.aimFace;
  if(pointer!=null&&canvas.hasPointerCapture(pointer))canvas.releasePointerCapture(pointer);
 }
 function begin(kind){
  if(gesture||!enabled())return false;
  const owner=state();
  gesture={kind,owner,scene:owner.scene,immune:owner.immuneUntil};
  return true;
 }
 function update(){
  if(!gesture)return false;
  const s=state();
  if(s!==gesture.owner||s.scene!==gesture.scene||s.immuneUntil!==gesture.immune||!enabled())reset();
  return !!gesture;
 }
 function finish(){
  if(!update())return;
  const face=gesture.owner.aimFace;reset();
  if(face)fire(face);
 }
 function slide(e){
  const x=e.clientX-gesture.x,y=e.clientY-gesture.y,s=gesture.owner;
  if(Math.hypot(x,y)<(s.aimFace?13:21))delete s.aimFace;
  else s.aimFace=aimDirection(x,y,s.aimFace);
 }
 canvas.addEventListener('pointerdown',e=>{
  // A sign, chest, ally or mechanism that claimed this touch takes priority.
  if(e.button!==0||e.defaultPrevented||gesture)return;
  const r=canvas.getBoundingClientRect();
  if(!aimHit(view(),state().p,e.clientX-r.left,e.clientY-r.top)||!begin('pointer'))return;
  Object.assign(gesture,{pointer:e.pointerId,x:e.clientX,y:e.clientY});
  e.preventDefault();canvas.setPointerCapture(e.pointerId);
 });
 canvas.addEventListener('pointermove',e=>{
  if(gesture?.pointer===e.pointerId)slide(e);
 });
 canvas.addEventListener('pointerup',e=>{
  if(gesture?.pointer!==e.pointerId)return;
  slide(e);finish();
 });
 for(const type of ['pointercancel','lostpointercapture'])canvas.addEventListener(type,e=>{
  if(gesture?.pointer===e.pointerId)reset();
 });
 function keyboard(e,arrows){
  if(e.code==='Escape'&&gesture){reset();e.preventDefault();return true;}
  if(e.code==='KeyF'){
   e.preventDefault();
   if(!e.repeat&&begin('keyboard'))gesture.owner.aimFace=gesture.owner.face;
   return true;
  }
  if(gesture?.kind==='keyboard'&&arrows[e.code]){
   e.preventDefault();gesture.owner.aimFace=arrows[e.code];return true;
  }
  return false;
 }
 function keyup(e){
  if(e.code!=='KeyF'||gesture?.kind!=='keyboard')return;
  if(e.altKey||e.ctrlKey||e.metaKey)reset();else finish();
 }
 function disconnect(){neutral=false;if(gesture?.kind==='pad')reset();}
 function stick(x,y,blocked){
  if(blocked){disconnect();return false;}
  const d=Math.hypot(x,y);
  if(d<=.23){
   neutral=true;
   if(gesture?.kind==='pad')finish();
   return false;
  }
  if(neutral&&d>=.72){neutral=false;begin('pad');}
  if(gesture?.kind!=='pad')return false;
  if(d>=.46)gesture.owner.aimFace=aimDirection(x,y,gesture.owner.aimFace);
  return true;
 }
 return {reset,update,keyboard,keyup,stick,disconnect,get active(){return !!gesture;}};
}
