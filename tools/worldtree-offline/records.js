function savedRally(){
 try{return rallyInfo.portableCard(localStorage.getItem(prefix+rallyInfo.RALLY_KEY));}
 catch{return null;}
}
function exportRecord(parent,raw,label){
 if(!raw)return;
 // Preserve old or damaged records byte for byte. The optional card is
 // attached to the downloaded JSON only, never to an active adventure.
 const card=savedRally();
 let included=false;
 if(card)try{
  const data=JSON.parse(raw);
  if(data?.v===1&&Object.hasOwn(locations,data.scene)&&Array.isArray(data.owned)){
   data.rally=card;raw=JSON.stringify(data);included=true;
  }
 }catch{}
 // Android WebView cannot download blob: links. Its launcher provides a
 // system document picker and saves the exact same portable bytes.
 if(typeof saveToDevice==='function'){saveToDevice(raw,label);return included;}
 const link=document.createElement('a'),file=URL.createObjectURL(new Blob([raw],{type:'application/json'}));
 link.download='Butter-G-'+label+'-'+new Date().toISOString().slice(0,10)+'.json';
 link.href=file;parent.append(link);link.click();link.remove();setTimeout(()=>URL.revokeObjectURL(file),60000);
 return included;
}
// The first bookmark retains the existing preview key, byte for byte.
// The other two use separate autosaves. Only the player chooses a bookmark.
function recordShelf({base,menu,locations,inspect,play}){
 const $=id=>document.getElementById(id);
 const panel=$('recordsG'),note=$('recordNote'),launch=$('recordPlay'),title=$('showRecords');
 const story=menu.querySelector('[data-start=story]'),heading=story.querySelector('strong');
 const entries=[...panel.querySelectorAll('[data-record]')];
 const key=i=>i===0?base:base+'.slot'+(i+1);
 const selectedKey=base+'.selected';
 const stored=k=>{try{return localStorage.getItem(k);}catch{return null;}};
 const index=()=>['0','1','2'].indexOf(stored(selectedKey));
 const label=i=>(i+1)+'번';
 const maxBytes=256*1024;
 const gear=['staff','bow','sword','rope','shroud','crown'];
 let active=Math.max(0,index()),pick=active,rows=[],staged=null,reading=false,visit=0;
 function description(save){
  if(!save||save.v!==1||typeof save.scene!=='string'||!Object.hasOwn(locations,save.scene)||
     !Array.isArray(save.owned)||save.owned.length>gear.length||!save.owned.every((v,i)=>gear[i]===v))return null;
  return {where:locations[save.scene],count:save.owned.length,home:save.root?.home===true,
   hp:Number.isInteger(save.hp)?save.hp:null,run:save.gauntlet?.won};
 }
 function summary(raw){
  if(!raw)return null;
  try{return description(JSON.parse(raw));}catch{return null;}
 }
 function atTitle(){
  const raw=stored(key(active)),s=summary(raw);
  // Reflect only the current bookmark. Inspecting or rehearsing another
  // chapter must not add milestones to this view of the valley.
  menu.querySelectorAll('.keepsakes use').forEach((stone,i)=>{
   stone.classList.toggle('found',i<(s?.count??0));
  });
  menu.classList.toggle('homecoming',s?.home===true);
  title.querySelector('b').textContent=label(active);
  title.setAttribute('aria-label','모험 기록 선택 · 현재 '+label(active));
  heading.textContent=s?'모험 이어하기':raw?'기록 확인하기':'새 모험 시작';
  heading.nextElementSibling.textContent=s?s.where+'　·　보물 '+s.count+' / 6':raw?'이 기록을 읽지 못했어요':'이 기기에 자동 저장';
  if(!raw)try{localStorage.getItem(base);}catch{heading.nextElementSibling.textContent='이번 실행에서만 저장';}
  menu.toggleAttribute('data-records-ready',true);
 }
 function snapshot(i){
  const raw=stored(key(i)),data=summary(raw),previous=stored(key(i)+'.previous');
  return {raw,data,previous};
 }
 function display(tip=''){
  staged=null;
  $('recordActions').hidden=false;$('recordConfirm').hidden=true;
  rows=entries.map((button,i)=>{
   const entry=snapshot(i),s=entry.data;
   button.setAttribute('aria-pressed',String(pick===i));
   button.querySelector('strong').textContent=s?s.where:entry.raw?'읽을 수 없는 기록':'빈 기록';
   button.querySelector('small').textContent=s?'보물 '+s.count+'/6'+(s.hp?' · 체력 '+s.hp:''):
     entry.raw?'먼저 파일로 보관해 주세요':entry.previous?'이전 기록 복구 가능':'처음부터 모험';
   button.querySelector('em').textContent=s?.home?s.run===6?'완주':'귀환':i===active?'현재':'';
   return entry;
  });
  const {raw,data,previous}=rows[pick];
  $('recordOut').disabled=!raw;
  $('recordIn').disabled=!!raw;
  $('recordArchive').hidden=!raw;
  $('recordUndo').hidden=!previous;
  launch.textContent=data?'이어하기':'새 모험 시작';
  launch.disabled=!!raw&&!data;
  const hint=data&&savedRally()?'파일에 랠리 최고 기록과 돌진 장식도 함께 담아요.':'파일은 빈 기록에만 불러올 수 있어요.';
  note.textContent=tip||(raw?hint:'새로 시작하거나 다른 기기의 기록을 불러올 수 있어요.');
 }
 function open(){
  pick=active;display();
  panel.showModal();entries[pick].focus({preventScroll:true});panel.scrollTop=0;
 }
 function select(){
  const now=stored(key(pick));
  if(now!==rows[pick].raw){display('기록이 바뀌었어요. 다시 확인해 주세요.');return;}
  if(now&&!summary(now))return;
  active=pick;
  try{localStorage.setItem(selectedKey,String(active));}catch{}
  atTitle();panel.close();play();
 }
 function ask(kind,text,button,insert=null){
  staged={kind,insert};
  $('recordActions').hidden=true;$('recordConfirm').hidden=false;
  $('recordYes').textContent=button;note.textContent=text;
  $('recordNo').focus({preventScroll:true});
 }
 function commit(){
  if(!staged)return;
  const {kind,insert}=staged,k=key(pick),prev=k+'.previous',row=rows[pick];
  const now=snapshot(pick);
  if(now.raw!==row.raw||now.previous!==row.previous)return display('기록이 바뀌었어요. 다시 확인해 주세요.');
  let message=label(pick)+(kind==='archive'?' 기록을 보관했어요.':' 기록을 불러왔어요.');
  try{
   if(kind==='import'){
    if(now.raw||!insert)return;
    localStorage.setItem(k,insert.story);
    if(insert.card)try{
     // Re-read at confirmation time. A new personal best in another
     // tab must survive a pending import, even in the same slot.
     const id=prefix+rallyInfo.RALLY_KEY,current=localStorage.getItem(id);
     const best=JSON.stringify(rallyInfo.portableCard(JSON.stringify(insert.card),current));
     if(best!==current)localStorage.setItem(id,best);
     showRallyCard();
     message+=' 랠리 최고 기록도 반영했어요.';
    }catch{message='모험은 불러왔어요. 랠리 기록은 저장 공간을 확인해 주세요.';}
   }else{
    // First preserve the current record. On a quota failure the active
    // record is still intact and the player can download it.
    if(now.raw)localStorage.setItem(prev,now.raw);
    if(kind==='archive')localStorage.removeItem(k);
    else if(kind==='undo'&&now.previous){
     try{localStorage.setItem(k,now.previous);}
     catch(error){localStorage.setItem(prev,now.previous);throw error;}
     if(!now.raw)localStorage.removeItem(prev);
    }
   }
   atTitle();display(message);
   launch.focus({preventScroll:true});
  }catch{display('저장 공간과 브라우저 권한을 확인해 주세요.');}
 }
 function download(){
  const card=exportRecord(panel,rows[pick].raw,pick+1);
  note.textContent=card?'랠리 기록도 담았어요. 다른 기기의 빈 기록에 불러오세요.':
   '파일을 다른 기기로 옮긴 뒤 빈 기록에서 불러올 수 있어요.';
 }
 async function upload(file){
  if(!file||reading||rows[pick].raw)return;
  const at=pick,opened=visit;
  const valid=()=>opened===visit&&panel.open&&pick===at&&!rows[at].raw;
  try{
   reading=true;note.textContent='모험 기록을 확인하고 있어요…';
   if(file.size>maxBytes)throw Error('size');
   const original=JSON.parse(await file.text()),info=description(original);
   if(!info||!Number.isSafeInteger(original.p?.x)||!Number.isSafeInteger(original.p?.y)||
      !Number.isInteger(original.hp)||original.hp<1||original.hp>14)throw Error('shape');
   // Use the game's own migration and collision checks. Import its
   // normalized progress, never arbitrary fields from an uploaded file.
   const {save:normalized,changed}=await inspect(original);
   const moved=normalized.scene!==original.scene||normalized.p.x!==original.p.x||normalized.p.y!==original.p.y;
   if((moved&&!changed)||normalized.owned.length!==info.count||normalized.hp!==original.hp)throw Error('room');
   if(!valid())return;
   const card=rallyInfo.portableCard(JSON.stringify(original.rally));
   const hint=(moved?' · 바뀐 지형 근처의 안전한 곳에서 이어져요.':'')+(card?' · 랠리는 더 좋은 기록을 남겨요.':'');
   ask('import',label(at)+'에 불러올까요?　'+locations[normalized.scene]+' · 보물 '+info.count+'개'+hint,'불러오기',
    {story:JSON.stringify(normalized),card});
  }catch{if(valid())note.textContent='이 파일을 열 수 없어요. 버터 모험 기록(.json)을 골라 주세요.';}
  finally{reading=false;}
 }
 title.onclick=open;launch.onclick=select;
 $('recordClose').onclick=()=>panel.close();
 entries.forEach((b,i)=>{b.onclick=()=>{if(!reading){pick=i;display();}};});
 $('recordOut').onclick=download;
 const input=$('recordFile');
 $('recordIn').onclick=()=>{if(!reading){input.value='';input.click();}};
 input.onchange=()=>upload(input.files[0]);
 $('recordArchive').onclick=()=>ask('archive',label(pick)+'을 비울까요? '+(rows[pick].previous?'보관 중인 이전 기록은 지금 기록으로 교체돼요.':'지금 기록은 이 기기에 한 번 더 보관해요.'),'보관하고 비우기');
 $('recordUndo').onclick=()=>ask('undo',label(pick)+(rows[pick].raw?'과 보관한 기록을 맞바꿀까요?':'에 보관한 기록을 되돌릴까요?'),'되돌리기');
 $('recordYes').onclick=commit;$('recordNo').onclick=()=>{display();entries[pick].focus();};
 panel.oncancel=e=>{if(staged){e.preventDefault();$('recordNo').click();}};
 panel.onclose=()=>{staged=null;visit++;};
 atTitle();
 return {key:()=>key(active),usable:()=>{
  const raw=stored(key(active));
  if(!raw||summary(raw))return true;
  open();return false;
 }};
}
