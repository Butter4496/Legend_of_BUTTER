// The prior Cloud preview saved the campaign under this prefix. Scene
// rehearsals stay in memory and never read or write that campaign.
const save='butter.elias-treasures.v1',prefix='playtest.G.369.';
const menu=document.getElementById('menuG'),main=document.querySelector('main');
const start=menu.querySelector('[data-start=story] strong'),statusLine=document.getElementById('launchStatus');
main.inert=true;
try{
 if(localStorage.getItem(prefix+save))start.textContent='모험 이어하기';
}catch{start.nextElementSibling.textContent='이번 실행에서만 저장';}
function gameStore(id){
 const state=new Map(),story=id==='story';
 if(!story)state.set(save,JSON.stringify(scenes[id]));
 return {
  getItem(key){
   if(state.has(key))return state.get(key);
   try{return story?localStorage.getItem(prefix+key):null;}catch{return null;}
  },
  setItem(key,value){
   state.set(key,value);
   if(story)localStorage.setItem(prefix+key,value);
  }
 };
}
const groups=menu.querySelectorAll('[data-group]');
for(const group of groups)group.onclick=()=>{
 for(const option of groups){
  const active=option===group;
  option.setAttribute('aria-pressed',String(active));
  document.getElementById(option.getAttribute('aria-controls')).hidden=!active;
 }
};
for(const button of menu.querySelectorAll('[data-start]'))button.onclick=async()=>{
 const id=button.dataset.start;
 for(const b of menu.querySelectorAll('button'))b.disabled=true;
 statusLine.textContent='모험을 준비하고 있어요…';
 try{
  await loadEngine();
  window.g369store=gameStore(id);
  window.startButter(window.g369store,artURL);
  main.inert=false;
  menu.remove();
 }catch(err){
  statusLine.textContent='게임을 열 수 없어요. 연결을 확인한 뒤 다시 눌러 주세요.';
  for(const b of menu.querySelectorAll('[data-start],[data-group]'))b.disabled=false;
  console.error(err);
 }
};
// Only offer the same in-memory rehearsals that appear in the menu.
const scene=new URLSearchParams(location.search).get('scene');
const shortcut=[...menu.querySelectorAll('[data-start]')].find(b=>b.dataset.start===scene&&Object.hasOwn(scenes,scene));
if(shortcut){
 try{history.replaceState(null,'',location.pathname);}catch{}
 shortcut.click();
}
