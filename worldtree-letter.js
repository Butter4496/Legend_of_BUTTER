import {letterReady,visitedStops,stopNote,outingBlock} from './worldtree-outings.js?v=letter390';
import {paintPostcard,stopStamp} from './worldtree-postcard.js?v=letter390';
import {SECRET_PORTS} from './worldtree-secret-fields.js?v=secrets313';

export function homeLetter({state,art,scenes,leave}){
 const $=id=>document.getElementById(id),dialog=$('homeLetter'),back=$('closeLetter'),button=$('readLetter');
 const cover=$('coverLeaf'),list=$('stopList'),outings=$('outingLeaf'),go=$('goOut');
 const count=Object.keys(SECRET_PORTS).length;
 const caches=Object.values(scenes).reduce((n,map)=>n+map.props.filter(o=>o.kind==='coinChest').length,0);
 let stops=[],selected=0,first=false;
 const page=trial=>{button.hidden=!!trial||!letterReady(state());};
 function select(i,focus=false){
  if(!stops.length)return;
  selected=(i+stops.length)%stops.length;
  const s=state(),v=stops[selected],block=outingBlock(s);
  for(let j=0;j<stops.length;j++)list.children[j].setAttribute('aria-pressed',String(j===selected));
  $('stopName').textContent=scenes[v.id].name;
  $('stopNote').textContent=stopNote(s,v);
  $('outingRule').textContent=block||'들렀던 쉼터끼리 오갈 수 있어요.';
  go.disabled=!!block||s.scene===v.id;
  go.textContent=s.scene===v.id?'지금 있는 곳':block?'출발할 수 없어요':'여기로 가기';
  if(focus)list.children[selected].focus();
 }
 function showCover(){
  cover.hidden=false;outings.hidden=true;dialog.scrollTop=0;
  $('letterTitle').textContent='겨우살이의 편지';
  $('showOutings').focus({preventScroll:true});
 }
 function showStops(){
  const s=state();
  stops=visitedStops(s);
  if(!stops.length)return;
  cover.hidden=true;outings.hidden=false;dialog.scrollTop=0;
  $('letterTitle').textContent='쉼터로 나들이';
  list.replaceChildren(...stops.map((v,i)=>{
   const b=document.createElement('button'),icon=document.createElement('canvas');
   icon.width=icon.height=80;icon.setAttribute('aria-hidden','true');
   stopStamp(icon,v.id);
   b.dataset.stop=v.id;b.onclick=()=>select(i);
   b.append(icon,v.name);
   if(s.scene===v.id){b.setAttribute('aria-current','location');b.setAttribute('aria-label',v.name+' · 지금 있는 곳');}
   return b;
  }));
  select(Math.max(0,stops.findIndex(v=>v.id===s.scene)),true);
 }
 function open(arrival=false){
  const s=state();
  if(button.hidden||dialog.open||!letterReady(s))return;
  first=arrival;
  $('letterWords').textContent=s.upgrades.size===count?
   '처음엔 네가 멀어지는 발소리만 들렸어. 여섯 곳을 다 돌아온 지금은… 너랑 나란히 걷는 소리가 제일 좋아.':
   '그때는… 네 발소리가 멀어지는 게 무서웠어. 이젠 안 그래. 돌아오는 소리도 알거든. 다음엔 나도 같이 걸을래.';
  $('been').textContent=s.seen.size+'곳';
  $('found').textContent=s.secrets.found.size+' / '+count;
  $('won').textContent=s.upgrades.size+' / '+count;
  $('opened').textContent=s.purse.caches.size+' / '+caches;
  $('showOutings').disabled=!visitedStops(s).length;
  paintPostcard($('postcard'),s,art());
  dialog.showModal();showCover();
 }
 function close(){
  dialog.close();
  if(first)$('book').close();
 }
 function cancel(){if(cover.hidden)showCover();else close();}
 button.onclick=()=>open();
 back.onclick=close;dialog.oncancel=e=>{e.preventDefault();cancel();};
 $('showOutings').onclick=showStops;$('showLetter').onclick=showCover;
 go.onclick=()=>{
  const target=stops[selected];
  if(!dialog.open||outings.hidden||!target||go.disabled)return;
  leave(target.id,()=>{dialog.close();$('book').close();});
 };
 function move(face){
  const current=document.activeElement;
  if(!cover.hidden){
   (current===back?$('showOutings'):back).focus();return;
  }
  const horizontal=face==='left'||face==='right',dir=face==='up'||face==='left'?-1:1;
  const cells=[...list.children],index=cells.indexOf(current),footer=[$('showLetter'),...(!go.disabled?[go]:[])];
  if(index>=0){
   if(horizontal){select(index+dir,true);return;}
   const next=cells.findIndex(b=>b.offsetLeft===current.offsetLeft&&Math.sign(b.offsetTop-current.offsetTop)===dir);
   if(next>=0)select(next,true);else (dir<0?back:footer.at(-1)).focus();
  }else if(horizontal&&footer.includes(current))footer[(footer.indexOf(current)+1)%footer.length].focus();
  else if(current===back&&dir<0)footer.at(-1).focus();
  else if(footer.includes(current)&&dir>0)back.focus();
  else cells[selected]?.focus();
 }
 function confirm(){
  const el=document.activeElement;
  if(list.contains(el)){if(!go.disabled)go.focus();return;}
  if(el instanceof HTMLButtonElement&&dialog.contains(el))el.click();
 }
 function keyboard(e){
  if(!dialog.open)return false;
  if(e.code==='Escape'||e.code==='KeyM'){e.preventDefault();if(!e.repeat)cancel();}
  else if(e.code.startsWith('Arrow')){e.preventDefault();move(e.code.slice(5).toLowerCase());}
  else if(['Enter','NumpadEnter','Space'].includes(e.code)){
   e.preventDefault();if(!e.repeat)confirm();
  }
  return true;
 }
 return {page,open,isOpen:()=>dialog.open,keyboard,move,confirm,cancel};
}
