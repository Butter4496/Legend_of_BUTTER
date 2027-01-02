// The prior Cloud preview saved the campaign under this prefix. Scene
// rehearsals stay in memory and never read or write that campaign.
// Explicit device settings and the rally card follow players into practice.
// Scene progress, equipment and other keys stay bound to their session.
const save='butter.elias-treasures.v1',prefix='playtest.G.369.';
const menu=document.getElementById('menuG'),main=document.querySelector('main');
const start=menu.querySelector('[data-start=story] strong'),statusLine=document.getElementById('launchStatus');
main.inert=true;
let normalize;
async function inspect(record){
 if(!normalize){
  if(!window.startButter)await loadEngine();
  window.startButter(null,artURL,prepare=>{normalize=prepare;});
 }
 return normalize(record);
}
const records=recordShelf({base:prefix+save,menu,locations,inspect,play:()=>start.parentElement.click()});
function showRallyCard(){
 try{
  const {best,trail}=rallyInfo.readCard(localStorage.getItem(prefix+rallyInfo.RALLY_KEY));
  if(best.some(n=>n>=0)){
   const stars=best.reduce((a,b)=>a+Math.max(0,b),0);
   menu.querySelector('[data-start=rally] small').textContent='정타 '+stars+' / 9';
  }
  if(trail){
   const clean=rallyInfo.countClean(trail);
   menu.querySelector('[data-start=cup] small').textContent=trail.length+'연타 · 정타 '+clean;
  }
 }catch{}
}
showRallyCard();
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
    safe=!!current&&current===localStorage.getItem(records.key());
   }catch{}
   if(!safe){
    document.getElementById('saveStatus').textContent='저장되지 않아 모험을 열어 두었어요.';
    document.getElementById('exportPlaying').focus();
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
  if(button.dataset.trial)retry.dataset.trial=button.dataset.trial;
  if(button.dataset.book)retry.dataset.book=button.dataset.book;
  const paper=document.getElementById('sceneSheet').content.firstElementChild.cloneNode(true);
  const mark=button.querySelector('.spiritFaces,.guest,.medal');
  if(mark)paper.querySelector('#sceneMark').append(mark.cloneNode(true));
  bar.append(label,retry,leave);notes.prepend(bar,paper);
 }else{
  const backup=document.createElement('button');
  backup.type='button';backup.id='exportPlaying';backup.textContent='기록을 파일로 저장';
  backup.onclick=()=>exportRecord(backup.parentElement,window.g369store.getItem(save),'adventure');
  notes.querySelector('.bookTail').append(backup,leave);
 }
}
const deviceKeys=new Set([rallyInfo.RALLY_KEY,'worldtree-attack-ranges',
 'worldtree-sfx','worldtree-music','worldtree-melee-assist','worldtree-hold-links']);
function gameStore(id){
 const state=new Map(),story=id==='story';
 const slot=records.key(),storageKey=key=>key===save?slot:prefix+key;
 let prior=null;
 if(!story)state.set(save,JSON.stringify(window.startButter.rehearsals[id]));
 else{
  try{prior=localStorage.getItem(slot);}catch{}
  state.set(save,prior);
 }
 return {
  getItem(key){
   if(deviceKeys.has(key))return localStorage.getItem(storageKey(key));
   if(state.has(key))return state.get(key);
   try{return story?localStorage.getItem(storageKey(key)):null;}catch{return null;}
  },
  setItem(key,value){
   if(deviceKeys.has(key)){localStorage.setItem(storageKey(key),value);return;}
   state.set(key,value);
   if(!story)return;
   // Keep the playable copy in memory, even on storage denial or when
   // another tab has since replaced this slot. Never overwrite that tab.
   if(key===save){
    const stored=localStorage.getItem(slot);
    if(stored!==prior&&stored!==value)throw new DOMException('Record changed','InvalidStateError');
   }
   localStorage.setItem(storageKey(key),value);
   if(key===save)prior=value;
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
 if(id==='story'&&!records.usable())return;
 for(const b of menu.querySelectorAll('button'))b.disabled=true;
 statusLine.textContent='모험을 준비하고 있어요…';
 try{
  if(!window.startButter)await loadEngine();
  window.g369store=gameStore(id);
  installSessionControls(button);
  window.startButter(window.g369store,artURL);
  main.inert=false;
  if(main.getAttribute('aria-busy')==='true'){
   const sky=menu.querySelector('.valley');
   main.insertBefore(sky,document.getElementById('arrival'));
   const firstRoom=new MutationObserver(()=>{
    if(main.getAttribute('aria-busy')==='true')return;
    firstRoom.disconnect();sky.remove();
   });
   firstRoom.observe(main,{attributeFilter:['aria-busy']});
  }
  menu.remove();
 }catch(err){
  for(const id of ['sessionControls','scenePaper','toTitle','exportPlaying'])document.getElementById(id)?.remove();
  statusLine.textContent='게임을 열 수 없어요. 연결을 확인한 뒤 다시 눌러 주세요.';
  for(const b of menu.querySelectorAll('[data-start],[data-group],#backTitle,#showRecords,#recordsG button'))b.disabled=false;
  console.error(err);
 }
};
// Only offer the same in-memory rehearsals that appear in the menu.
const args=new URLSearchParams(location.search),scene=args.get('scene');
const shortcut=[...menu.querySelectorAll('[data-start]')].find(b=>b.dataset.start===scene&&sceneNames.includes(scene));
if(shortcut){
 // Carry only the optional practice stages past the URL cleanup. A
 // pasted trial must never override another demo or the story slot.
 const trial=args.get('trial');
 if(args.get('book')==='cast')shortcut.dataset.book='cast';
 if(scene==='reply'&&['link-reply-pulse','link-reply-book'].includes(trial))shortcut.dataset.trial=trial;
 if(scene==='spirit'&&['link-chain-help-ifrit','link-chain-help-naia','link-chain-help-gabia'].includes(trial))shortcut.dataset.trial=trial;
 if(scene==='chain'&&['link-chain-fast','link-chain-bat'].includes(trial))shortcut.dataset.trial=trial;
 if(scene==='parry'&&['link-parry-fast','link-parry-cross'].includes(trial))shortcut.dataset.trial=trial;
 // After following an online, versioned practice link, returning to
 // the menu or reloading should use the normal offline-capable entry.
 const path=/^https?:$/.test(location.protocol)?location.pathname.replace(/\/Butter-G-\d+\.html$/,'/worldtree.html'):location.pathname;
 try{history.replaceState(null,'',path);}catch{}
 shortcut.click();
}
