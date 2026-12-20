// Mini-games share the notebook dialog. Keep its normal tabs and field
// bindings out of the focus loop until the visible activity page closes.
export function activityInput({page,active,back,primary}){
 function move(delta){
  const all=[...page.querySelectorAll('button:enabled')].filter(b=>b.offsetWidth);
  const here=all.indexOf(document.activeElement);
  if(!all.length)return;
  all[here===-1?0:(here+delta+all.length)%all.length].focus();
 }
 function confirm(){
  const current=document.activeElement;
  if(page.contains(current)&&current instanceof HTMLButtonElement)current.click();
  else primary.click();
 }
 function keyboard(e){
  if(!active())return false;
  const key=e.code;
  if(key==='Tab'||e.altKey||e.ctrlKey||e.metaKey)return true;
  e.preventDefault();
  if(e.repeat)return true;
  if(key==='Escape'||key==='KeyM')back();
  else if(['Enter','NumpadEnter','Space','KeyZ'].includes(key))confirm();
  else if(key.startsWith('Arrow'))move(key==='ArrowLeft'||key==='ArrowUp'?-1:1);
  return true;
 }
 page.closest('dialog').addEventListener('cancel',e=>{if(active()){e.preventDefault();back();}});
 return {move,keyboard,confirm,back};
}
