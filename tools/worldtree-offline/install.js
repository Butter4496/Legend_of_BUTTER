const device=document.getElementById('offlineState'),add=document.getElementById('installGame');
const download=document.getElementById('gameFile'),help=document.getElementById('deviceHelp');
const installed=()=>matchMedia('(display-mode: standalone)').matches||navigator.standalone;
let promptEvent=null,waiting=null,updating=false;
const delays=[2500,12000];
let pending=false,retries=0,retryTimer;
window.addEventListener('beforeinstallprompt',e=>{e.preventDefault();promptEvent=e;});
window.addEventListener('appinstalled',()=>{add.hidden=true;});
function localOnly(){
 device.textContent='파일로 보관하면 오프라인에서도 실행돼요';
 device.dataset.ready='false';
 add.hidden=true;download.hidden=false;
}
function ready(){
 clearTimeout(retryTimer);pending=false;retries=0;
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
// A captive portal, a transient 503 or a network change can interrupt
// first install. Keep the file escape hatch, but don't require a reload.
// Limit automatic attempts on mobile data. Never reload a running game.
function interrupted(){
 if(pending||device.dataset.ready==='true')return;
 localOnly();pending=true;
 if(!navigator.onLine)device.textContent='연결되면 자동으로 다시 준비해요';
 else if(retries<delays.length){
  device.textContent='잠시 후 오프라인 준비를 다시 시도해요';
  retryTimer=setTimeout(retry,delays[retries]);
 }
}
function retry(){
 if(!pending||!navigator.onLine)return;
 clearTimeout(retryTimer);pending=false;retries++;
 device.textContent='오프라인 준비 중';
 const sw=navigator.serviceWorker;
 if(sw.controller)check(sw.controller);
 else register(sw).catch(interrupted);
}
function check(worker){
 const channel=new MessageChannel();
 channel.port1.onmessage=e=>{
  channel.port1.close();
  if(worker.state==='redundant')return;
  if(e.data.ready)ready();else interrupted();
 };
 worker.postMessage('butter-check',[channel.port2]);
}
async function enableOffline(){
 const sw=navigator.serviceWorker;
 if(!isSecureContext||!sw||!window.caches)return localOnly();
 addEventListener('online',retry);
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
 // Listen once. A failed install may leave ready pending until the next
 // attempt succeeds, so don't accumulate a listener per retry.
 sw.ready.then(current=>{if(current.active)check(current.active);});
 await register(sw);
}
async function register(sw){
 const registration=await sw.register('./butter-worker.js',{scope:'./worldtree.html',updateViaCache:'none'});
 if(registration.waiting)offerUpdate(registration.waiting);
 const observe=worker=>{
  if(!worker)return;
  worker.addEventListener('statechange',()=>{
   if(worker.state==='installed'&&registration.active)offerUpdate(worker);
   if(worker.state==='redundant'&&!registration.active)interrupted();
  });
 };
 registration.addEventListener('updatefound',()=>observe(registration.installing));
 observe(registration.installing);
 if(!registration.active&&!registration.waiting&&!registration.installing)interrupted();
}
enableOffline().catch(()=>{if(!navigator.serviceWorker?.controller)interrupted();});
