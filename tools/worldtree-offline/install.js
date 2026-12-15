const device=document.getElementById('offlineState'),add=document.getElementById('installGame');
const download=document.getElementById('gameFile'),help=document.getElementById('deviceHelp');
const installed=()=>matchMedia('(display-mode: standalone)').matches||navigator.standalone;
let promptEvent=null,waiting=null,updating=false;
window.addEventListener('beforeinstallprompt',e=>{e.preventDefault();promptEvent=e;});
window.addEventListener('appinstalled',()=>{add.hidden=true;});
function localOnly(){
 device.textContent='파일로 보관하면 오프라인에서도 실행돼요';
 device.dataset.ready='false';
 add.hidden=true;download.hidden=false;
}
function ready(){
 device.dataset.ready='true';
 device.textContent='오프라인 준비 완료';
 download.hidden=true;add.hidden=!!installed();add.disabled=false;
 if(waiting)offerUpdate(waiting);
}
function offerUpdate(worker){
 waiting=worker;
 add.textContent='새 버전 열기';
 add.disabled=false;add.hidden=false;
}
add.onclick=async()=>{
 if(waiting){
  updating=true;waiting.postMessage('butter-update');
  return;
 }
 navigator.storage?.persist?.().catch(()=>{});
 if(promptEvent){
  const event=promptEvent;promptEvent=null;
  await event.prompt();return;
 }
 const ios=/iPhone|iPad|iPod/.test(navigator.userAgent)||navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1;
 help.textContent=ios?'Safari에서 공유를 누르고 ‘홈 화면에 추가’를 선택하세요. 추가한 앱은 연결된 상태에서 한 번 열어 주세요.':
  '브라우저 메뉴에서 ‘홈 화면에 추가’ 또는 ‘앱 설치’를 선택하세요. 메뉴가 없으면 같은 브라우저의 북마크로 다시 열 수 있어요.';
 help.hidden=!help.hidden;
 add.setAttribute('aria-expanded',String(!help.hidden));
 if(!help.hidden)help.scrollIntoView({block:'nearest'});
};
function check(worker){
 const channel=new MessageChannel();
 channel.port1.onmessage=e=>{channel.port1.close();if(e.data.ready)ready();else localOnly();};
 worker.postMessage('butter-check',[channel.port2]);
}
async function enableOffline(){
 const sw=navigator.serviceWorker;
 if(!isSecureContext||!sw||!window.caches)return localOnly();
 sw.addEventListener('message',e=>{
  if(e.data?.type==='butter-progress'&&device.dataset.ready!=='true'){
   device.textContent='오프라인 준비 중 '+e.data.percent+'%';
  }
 });
 sw.addEventListener('controllerchange',()=>{
  if(updating&&document.getElementById('menuG'))location.reload();
  else if(sw.controller)check(sw.controller);
 });
 // A returning player can be offline before the update check even starts.
 if(sw.controller)check(sw.controller);
 const registration=await sw.register('./butter-worker.js',{scope:'./worldtree.html',updateViaCache:'none'});
 if(registration.waiting)offerUpdate(registration.waiting);
 const observe=worker=>{
  if(!worker)return;
  worker.addEventListener('statechange',()=>{
   if(worker.state==='installed'&&registration.active)offerUpdate(worker);
   if(worker.state==='redundant'&&!registration.active)localOnly();
  });
 };
 registration.addEventListener('updatefound',()=>observe(registration.installing));
 observe(registration.installing);
 const current=await sw.ready;
 if(current.active)check(current.active);
}
enableOffline().catch(()=>{if(!navigator.serviceWorker?.controller)localOnly();});
