// Included only in the APK. The assets are already installed.
// Some WebViews expose only a mouse or stylus even on a touchscreen. Keep
// CSS and the game's input queries in sync across rotation and mouse changes.
// Leave the platform matchMedia and non-pointer queries untouched.
const touchLayout=query=>query.replace(/\((?:any-)?pointer:\s*coarse\)/g,'(min-width:0px)')
 .replace(/\(any-pointer:\s*fine\)/g,'(max-width:0px)');
for(const style of document.querySelectorAll('style')){
 const css=touchLayout(style.textContent);
 if(css!==style.textContent)style.textContent=css;
}
window.butterMedia=query=>window.matchMedia(touchLayout(query));
for(const id of ['installGame','gameFile','deviceHelp'])document.getElementById(id).remove();
const badge=document.getElementById('offlineState');
badge.textContent='오프라인 플레이';badge.dataset.ready='true';
function saveToDevice(raw,label){
 window.ButterFiles.save(raw,String(label));
}
// Follow each screen's own cancel rules, including staged record imports,
// the quick gear tray and nested activities. Never pop the WebView history.
window.butterBack=()=>{
 const dialogs=document.querySelectorAll('dialog[open]');
 const dialog=dialogs[dialogs.length-1];
 if(dialog){
  if(dialog.dispatchEvent(new Event('cancel',{cancelable:true}))&&dialog.open)dialog.close();
  return true;
 }
 const title=document.getElementById('menuG');
 if(title){
  if(!title.hasAttribute('data-practice'))return false;
  document.getElementById('backTitle').click();
 }else document.getElementById('journal').click();
 return true;
};
