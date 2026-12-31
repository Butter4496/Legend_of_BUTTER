import {CHARMS,charm,wearCharm,firstPins} from './worldtree-charms.js?v=bag390';
import {drawCharm} from './worldtree-charm-art.js?v=bag390';

// A page opened from the paused book. Choosing a picture always just
// previews the pin, including when navigating with a stick.
export function charmShop(state,changed){
 const $=id=>document.getElementById(id),bag=$('charmBag'),launch=$('bagButton'),action=$('pinAction');
 const pin=$('bagPin'),remove=$('unpin'),back=$('bagBack');
 let index=0,shown=null,quote=null;
 const cards=CHARMS.map(({id,name},i)=>{
  const b=document.createElement('button'),c=document.createElement('canvas');
  c.width=c.height=112;c.setAttribute('aria-hidden','true');drawCharm(c,id);
  b.dataset.charm=id;b.append(c,name,document.createElement('span'));
  b.onclick=()=>preview(i);
  $('pinChoices').append(b);
  return b;
 });
 // Leave the shop available permanently. Its introduction belongs to
 // the first stretch of the road, before Butter receives the Bow.
 const introduction=s=>!!s.charms&&!s.charms.owned.size&&s.purse.gold>0&&s.owned.length===1&&s.owned[0]==='staff';
 function field(s){
  const id=s.charms?.worn??(introduction(s)?'bag':null);
  if(id===shown)return;
  pin.hidden=!id;shown=id;
  if(id)drawCharm(pin,id==='bag'?null:id);
 }
 function page(){
  const s=state(),pins=s.charms;
  launch.hidden=!pins||!s.owned.includes('staff');
  const guide=$('notes').querySelector('[data-first-gold]');
  guide.hidden=!introduction(s);
  if(!guide.hidden&&!guide.childElementCount)for(const p of firstPins){
   const c=document.createElement('canvas');c.width=c.height=60;c.setAttribute('aria-hidden','true');drawCharm(c,p.id);
   const tag=document.createElement('b'),brief=document.createElement('span'),choice=document.createElement('button');
   tag.textContent=p.price+'골드';brief.textContent=p.name+' · '+p.brief;
   choice.type='button';choice.setAttribute('aria-haspopup','dialog');
   choice.append(c,tag,brief);choice.onclick=()=>openShop(CHARMS.findIndex(c=>c.id===p.id));
   guide.append(choice);
  }
  if(launch.hidden)return;
  drawCharm(launch.querySelector('canvas'),pins.worn);
  launch.querySelector('span').textContent=pins.worn?charm(pins.worn).name:pins.owned.size?'보유 '+pins.owned.size+'개':'1골드부터';
 }
 function preview(i,focus=false){
  const s=state(),pins=s.charms,gold=s.purse.gold;
  index=(i+cards.length)%cards.length;
  const c=CHARMS[index],owned=pins.owned.has(c.id),active=pins.worn===c.id;
  quote={s,id:c.id,price:owned?0:c.price};
  $('bagBalance').textContent=gold+'골드';
  cards.forEach((b,j)=>{
   const {id,price}=CHARMS[j];
   b.setAttribute('aria-pressed',String(j===index));
   b.dataset.worn=String(id===pins.worn);
   b.lastChild.textContent=id===pins.worn?'장착 중':pins.owned.has(id)?'보유':price+'골드';
  });
  drawCharm($('bagPreview'),c.id,true);
  $('pinName').textContent=c.name;
  $('pinStory').textContent=c.description;
  const status=active?'장착 중':pins.worn?'현재 장식 · '+charm(pins.worn).name:'현재 장식 없음';
  $('pinStatus').textContent=status+(c.id==='candy'&&owned?'　'+(3-pins.sweets)+'마리 남음':'');
  bag.querySelector('footer p').hidden=active;remove.hidden=!active;
  action.disabled=!owned&&gold<c.price;
  action.textContent=active?'모험 계속하기':owned?'가방에 달기':action.disabled?(c.price-gold)+'골드 부족':c.price+'골드로 사서 달기';
  if(focus)cards[index].focus({preventScroll:true});
 }
 function choose(removePin){
  if(!bag.open||quote?.s!==state())return;
  const {s,id,price}=quote;
  if(!wearCharm(s,removePin?null:id,removePin?0:price))return;
  page();preview(index,true);changed(!removePin&&price>0);
 }
 action.onclick=()=>{
  if(quote?.s===state()&&quote.id===state().charms.worn){bag.close();$('book').close();}
  else choose(false);
 };
 remove.onclick=()=>choose(true);
 launch.onclick=()=>openShop();
 function openShop(selected){
  const pins=state().charms;
  if(launch.hidden||!pins||bag.open)return;
  preview(selected??Math.max(0,CHARMS.findIndex(c=>c.id===pins.worn)));
  bag.showModal();bag.scrollTop=0;cards[index].focus({preventScroll:true});
 }
 back.onclick=()=>bag.close();
 bag.onclose=()=>{quote=null;};
 function move(f){
  const current=document.activeElement,horizontal=f==='left'||f==='right';
  if(horizontal){
   if(!remove.hidden&&(current===action||current===remove)){
    (current===action?remove:action).focus();return;
   }
   preview(index+(f==='left'?-1:1),true);return;
  }
  if(cards.includes(current)&&cards[0].offsetTop!==cards[2].offsetTop){
   if(f==='down'&&index<2||f==='up'&&index>=2){preview(index+2,true);return;}
  }
  const row=[back,cards[index],...(!action.disabled?[action]:[])];
  if(current===remove){cards[index].focus();return;}
  const i=row.indexOf(document.activeElement);
  row[(i+(f==='up'?-1:1)+row.length)%row.length].focus();
 }
 function keyboard(e){
  if(!bag.open)return false;
  if(e.code==='Escape'||e.code==='KeyM'){e.preventDefault();if(!e.repeat)bag.close();}
  else if(e.code.startsWith('Arrow')){e.preventDefault();move(e.code.slice(5).toLowerCase());}
  else if(e.repeat&&['Space','Enter','NumpadEnter'].includes(e.code))e.preventDefault();
  return true;
 }
 function confirm(){
  const el=document.activeElement;
  if(cards.includes(el))action.focus();
  else if(el instanceof HTMLButtonElement&&bag.contains(el))el.click();
 }
 return {isOpen:()=>bag.open,close:()=>bag.close(),field,page,confirm,move,keyboard};
}
