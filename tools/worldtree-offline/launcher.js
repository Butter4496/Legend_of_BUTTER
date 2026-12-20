// The prior Cloud preview saved the campaign under this prefix. Scene
// rehearsals stay in memory and never read or write that campaign.
const save='butter.elias-treasures.v1',prefix='playtest.G.369.';
const menu=document.getElementById('menuG'),main=document.querySelector('main');
const start=menu.querySelector('[data-start=story] strong'),statusLine=document.getElementById('launchStatus');
main.inert=true;
try{
 const raw=localStorage.getItem(prefix+save);
 if(raw){
  start.textContent='모험 이어하기';
  const current=JSON.parse(raw);
  if(current&&Object.hasOwn(locations,current.scene)&&Array.isArray(current.owned))
   start.nextElementSibling.textContent=locations[current.scene]+'　·　보물 '+current.owned.length+' / 6';
 }
}catch{start.nextElementSibling.textContent='이번 실행에서만 저장';}
// Practice runs are memory-only. Restart inside the same engine so a
// second attempt never has to download or decode the whole game again.
function installSessionControls(button){
 const practice=button.dataset.start!=='story';
 const notes=document.getElementById('notes');
 const bar=document.createElement('div');
 bar.id='sessionControls';
 const leave=document.createElement('button');
 leave.type='button';leave.textContent='첫 화면';leave.id='toTitle';
 leave.onclick=()=>{
  if(!practice){
   let safe=false;
   try{
    const current=window.g369store.getItem(save);
    safe=!!current&&current===localStorage.getItem(prefix+save);
   }catch{}
   if(!safe){
    document.getElementById('saveStatus').textContent='저장되지 않아 모험을 열어 두었어요.';
    return;
   }
  }
  const url=new URL(location.href);
  url.searchParams.delete('scene');url.searchParams.delete('trial');
  if(url.href===location.href)location.reload();
  else location.replace(url);
 };
 if(practice){
  const label=document.createElement('span');
  label.textContent=button.querySelector('strong').textContent+' 연습';
  const retry=document.createElement('button');
  retry.type='button';retry.textContent='다시 시작';retry.id='restartPractice';
  retry.dataset.launch=button.dataset.start;
  bar.append(label,retry,leave);notes.prepend(bar);
 }else notes.querySelector('.bookTail').append(leave);
}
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
function practice(group){
 menu.toggleAttribute('data-practice',!!group);
 menu.setAttribute('aria-labelledby',group?'practiceTitle':'gameName');
 menu.scrollTop=0;
 for(const option of groups){
  const active=option===group;
  option.setAttribute('aria-pressed',String(active));
  document.getElementById(option.getAttribute('aria-controls')).hidden=!active;
 }
}
for(const group of groups)group.onclick=()=>practice(group);
const back=document.getElementById('backTitle');
back.onclick=()=>{practice(null);start.parentElement.focus({preventScroll:true});};
menu.addEventListener('keydown',e=>{
 if(e.key==='Escape'&&menu.hasAttribute('data-practice')&&!back.disabled)back.click();
});
for(const button of menu.querySelectorAll('[data-start]'))button.onclick=async()=>{
 const id=button.dataset.start;
 for(const b of menu.querySelectorAll('button'))b.disabled=true;
 statusLine.textContent='모험을 준비하고 있어요…';
 try{
  await loadEngine();
  window.g369store=gameStore(id);
  installSessionControls(button);
  window.startButter(window.g369store,artURL);
  main.inert=false;
  menu.remove();
 }catch(err){
  document.getElementById('sessionControls')?.remove();document.getElementById('toTitle')?.remove();
  statusLine.textContent='게임을 열 수 없어요. 연결을 확인한 뒤 다시 눌러 주세요.';
  for(const b of menu.querySelectorAll('[data-start],[data-group],#backTitle'))b.disabled=false;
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
