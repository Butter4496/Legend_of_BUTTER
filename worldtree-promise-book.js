import {answer,takingCover,friendName,invitation,keepsake,openPage,pendingHere,quietVisit,trips,tripStory,withFriend} from './worldtree-promises.js?v=promise407';
import {postcard} from './worldtree-trip-card.js?v=promise407';
import {souvenir,tints} from './worldtree-souvenirs.js?v=promise407';

const sharing={
 naia:{apple:'아까 그 사과, 샘물 맛이 났어.',bun:'빵 부스러기, 내 모자에 묻었어?'},
 gabia:{apple:'사과 씨 하나 남겨 뒀어. …심을래?',bun:'빵 반쪽, 고마워. 다음엔 내가 줄게.'},
 ifrit:{apple:'다음 사과는 껍질만 살짝 구워 줄까?',bun:'아까 그 빵, 살짝 데웠으면 더 맛있었을걸!'}
};
function emblem(canvas,key){
 const c=canvas.getContext('2d');
 c.clearRect(0,0,canvas.width,canvas.height);
 souvenir(c,key,canvas.width/2,canvas.height/2,canvas.width/24,-.16);
}
// Both sizes of a page must show the same moment. Later decisions, including
// a deferred second outing or a different helper, never relabel a photograph.
export function letterFace(s,key){
 const t=trips[key],id=t.id,r=s.promises?.[id];
 const kept=!!r?.kept?.includes(key),planned=r?.plan===key;
 const later=kept?0:r?.later??0,guest=kept&&key==='cake'?r.guest:null;
 const body=kept?tripStory(s,key).note:planned?t.remind:later?t.again(later):t.ask;
 return {id,key,kept,planned,later,guest,body};
}
export function illustrateLetter(picture,art,{id,key,kept,later,guest},stillOpen){
 const draw=()=>postcard(picture,art,key,kept,later,guest);
 draw();
 const sheet=id==='erpin'?'queenHome':'npcs';
 for(const part of guest?[sheet,'npcs']:[sheet]){
  if(!art[part])art.ensurePortrait(part).then(ok=>{if(ok&&stillOpen())draw();});
 }
}
// The field offers the same page as the notebook, not a separate quest
// tracker. Reading or closing a proposal does not answer on Butter's behalf.
export function promiseBook($,art,{map,changed,returnToCast,helpers}){
 const page=$('promisePage'),button=$('promiseInvite');
 const open=$('promiseOpen'),meet=$('promiseMeet'),album=$('promiseAlbum');
 let run,actor,key,inPractice=false,focusBack,offer,seenMoment,seenNotice,lastScene,lastRun,offeredAt;
 const available=(s,id)=>!inPractice&&openPage(s,id);
 function updateLink(el,s,id){
  const k=id&&available(s,id);
  el.hidden=!k;if(!k)return;
  const r=s.promises?.[id],kept=r?.kept?.includes(k);
  const text=r?.plan?'약속 보기':kept?'추억 보기':'쪽지 읽기';
  el.lastElementChild.textContent=text;
  el.setAttribute('aria-label',friendName(id)+' '+text);
  emblem(el.firstElementChild,k);
  el.onclick=()=>show(id,k,el);
 }
 function browse(s,id,practice){
  run=s;inPractice=practice;page.hidden=true;
  updateLink(open,s,id);
 }
 function refreshHelpers(s,practice){
  run=s;inPractice=practice;
  updateLink(meet,s,s.spirit);
 }
 function paint(){
  const t=trips[key],r=run.promises?.[actor],face=letterFace(run,key);
  const {kept,planned}=face,joined=withFriend(run,actor);
  const can=quietVisit(run),propose=!kept&&!planned&&can&&joined;
  const [ink,trim,wash]=tints(actor);
  page.style.setProperty('--letterInk',ink);
  page.style.setProperty('--letterTrim',trim);
  page.style.setProperty('--letterPaper',wash);
  const source=run;
  illustrateLetter($('promiseArt'),art,face,()=>!page.hidden&&run===source&&key===face.key);
  const name=friendName(actor);
  $('promiseAuthor').textContent=kept?'버터의 기억':planned?name+'의 약속':name+'의 쪽지';
  $('promiseTitle').textContent=t.place;
  $('promiseLine').textContent=face.body;
  const ps=sharing[actor]?.[r?.treat],hint=$('promiseHint');
  hint.textContent=kept?name+'의 '+t.pin+(ps?' · '+ps:''):!can?'지금은 모험에 집중하자.':!joined?name+'와 동행하면 함께 갈 수 있어.':
   planned?'곁에서 조사 · '+t.action:ps??'';
  hint.hidden=!hint.textContent;
  $('promiseYes').hidden=$('promiseLater').hidden=!propose;
  $('promiseJoin').hidden=kept||!can||joined;
  $('promiseLocate').hidden=!run.seen.has(t.room)||!planned;
  $('promiseReturn').hidden=propose||(!kept&&can&&!joined);
  const keys=[...(r?.kept??[])];
  const fresh=invitation(run,actor);
  if(fresh)keys.push(fresh);
  album.hidden=keys.length<2;
  album.replaceChildren(...keys.map(k=>{
   const b=document.createElement('button'),icon=document.createElement('canvas');
   b.type='button';icon.width=icon.height=64;icon.setAttribute('aria-hidden','true');
   emblem(icon,k);b.append(icon);
   b.setAttribute('aria-label',trips[k].place);
   b.setAttribute('aria-pressed',String(key===k));
   b.onclick=()=>{key=k;paint();album.querySelector('[aria-pressed=true]').focus();};
   return b;
  }));
  $('cast').scrollTop=0;
 }
 function show(id,k,el){
  if(!k||!available(run,id)||trips[k].id!==id||$('cast').hidden)return;
  actor=id;key=k;focusBack=el;
  $('castRow').hidden=$('castPaper').hidden=$('cheers').hidden=true;page.hidden=false;
  offer=null;button.hidden=true;
  paint();
  page.querySelector('.promiseReplies button:not([hidden])')?.focus({preventScroll:true});
 }
 function back(){
  if(page.hidden)return false;
  page.hidden=true;
  returnToCast(actor,focusBack===meet);
  if(focusBack&&!focusBack.hidden)focusBack.focus({preventScroll:true});
  return true;
 }
 function reply(yes){
  if(page.hidden||$('cast').hidden||!answer(run,actor,key,yes))return;
  const t=trips[key];
  const accepted=run.promises[actor].later?t.rejoin:t.yes;
  changed(actor,yes?accepted:t.wait);
  seenNotice=run.notice;
 }
 $('promiseYes').onclick=()=>reply(true);
 $('promiseLater').onclick=()=>reply(false);
 $('promiseBack').onclick=back;
 $('promiseReturn').onclick=back;
 $('promiseJoin').onclick=()=>{page.hidden=true;helpers(actor);};
 $('promiseLocate').onclick=()=>map(trips[key].room);
 function turn(d){
  if(page.hidden)return false;
  const list=[...page.querySelectorAll('button')].filter(b=>b.offsetWidth);
  const at=list.indexOf(document.activeElement);
  list[at<0?0:(at+d+list.length)%list.length]?.focus();return true;
 }
 page.onkeydown=e=>{
  if(['ArrowUp','ArrowDown','ArrowLeft','ArrowRight'].includes(e.key)){
   e.stopPropagation();e.preventDefault();turn(e.key==='ArrowUp'||e.key==='ArrowLeft'?-1:1);
  }
 };
 function suggest(s,id,k,delay=0,memory=false){
  if(k)offer={id,key:k,start:s.clock+delay,scene:s.scene,memory};
 }
 function field(s,spoken,practice,paused){
  if(s!==lastRun){
   lastRun=s;lastScene=null;seenMoment=null;offer=null;offeredAt=new Set();seenNotice=s.notice;
  }
  if(practice||!quietVisit(s)){
   offer=null;if(!button.hidden)button.hidden=true;return;
  }
  if(lastScene!==s.scene){
   offer=null;lastScene=s.scene;
   for(const id of [s.spirit,'erpin']){
    const here=pendingHere(s,id);
    if(here){suggest(s,id,here,1.05);break;}
   }
  }
  const moment=s.events.findLast(e=>e.type==='visit'&&e.scene===s.scene);
  if(moment&&moment!==seenMoment){
   seenMoment=moment;
   if(moment.what==='kept')suggest(s,moment.id,moment.key,.8,true);
   else if(moment.what!=='share')offer=null;
  }
  if(s.notice!==seenNotice){
   seenNotice=s.notice;
   if(spoken?.name==='에르핀'&&s.scene==='hub'){
    suggest(s,'erpin',openPage(s,'erpin'),.2,!!keepsake(s,'erpin'));
   }
  }
  // One low-pressure invitation per new destination. Don't interrupt an
  // encounter, a real conversation, a recovery, a dash or the player's aim.
  if(!offer&&!s.spirit){
   if(!button.hidden)button.hidden=true;
   return;
  }
  const safe=!paused&&!s.motion&&!takingCover(s);
  if(offer&&(offer.scene!==s.scene||s.clock-offer.start>7||!withFriend(s,offer.id)))offer=null;
  if(!offer&&safe&&!spoken&&s.spirit&&!moment&&!s.promises?.[s.spirit]?.plan&&!s.promises?.[s.spirit]?.later){
   const next=invitation(s,s.spirit);
   if(next&&!offeredAt.has(next)&&!s.scene.startsWith('relic-')){
    offeredAt.add(next);suggest(s,s.spirit,next,.3);
   }
  }
  const visible=offer&&s.clock>=offer.start&&safe&&$('cheerInvite').hidden&&$('spiritNote').hidden;
  if(!visible){if(!button.hidden)button.hidden=true;return;}
  const text=offer.memory?'추억':s.promises?.[offer.id]?.plan?'약속':'쪽지';
  if(button.hidden||button.dataset.key!==offer.key||button.lastElementChild.textContent!==text){
   button.hidden=false;button.dataset.key=offer.key;
   button.lastElementChild.textContent=text;
   button.setAttribute('aria-label',friendName(offer.id)+' '+text+' 보기');
   emblem(button.firstElementChild,offer.key);
  }
 }
 return {browse,refreshHelpers,back,turn,field,isOpen:()=>!page.hidden,
  pending:()=>button.hidden?null:offer,show};
}
