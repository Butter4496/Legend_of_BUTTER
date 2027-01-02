import {promiseBook} from './worldtree-promise-book.js?v=promise407';
import {apostles,duelCast,residentId,disposition,formation} from './worldtree-apostles.js?v=cast396';
import {SCENES} from './worldtree-journey-world.js?v=gather341';
import {delivered} from './worldtree-relief.js?v=dungeons293';
import {activeProp} from './worldtree-journey.js?v=shed342';
import {speakerCell,paintSpeaker} from './worldtree-speaker-portrait.js?v=cast382';
import {DIRECTIONS} from './worldtree-world.js?v=relic23';
import {spirits,metSpirit,chooseSpirit,wardUp} from './worldtree-spirits.js?v=spirits397';
import {spiritTrials,orchardTrials} from './worldtree-link-practice.js?v=links391';

// Memories are local writing for this adventure, never dialogue or skills
// imported from the database. Revisiting the page reads the current world.
const title={
 butter:'내 새총',mistletoe:'숲에서 온 목소리',erpin:'케이크 한 조각',eshur:'마지막 우유빵',
 neti:'자석 꼬리',naia:'한 모금의 호수',gabia:'길 위의 조약돌',ifrit:'손끝의 불씨',
 posher:'라즈베리 약병',belita:'종을 매단 실',maison:'실을 당기는 손',sari:'가윗날 사이',
 veroo:'접어 준 소매',shady:'꼬리 그림자',uros:'뿌리의 울림'
};
const name=id=>id==='mistletoe'?'겨우살이':apostles[id].name;
const sheetFor=id=>id==='erpin'?'queenHome':id==='shady'||id==='neti'?'relicCast':
 id==='uros'?'walkUros':id==='butter'?'butter':'npcs';
const tailors=['maison','sari','veroo'];
export function castEntry(s,id,hold=true){
 const own=item=>s.owned.includes(item);
 const duel=tool=>s.seen.has('relic-'+tool+'-boss')||s.dungeons?.cleared.has(tool);
 const garden=s.veil.latch;
 switch(id){
 case 'butter':return !own('staff')?'양손이 비어도 새총은 꼭 챙겨야지. 오늘은 짱돌을 몇 개나 주울 수 있을까?':
  hold?'적을 쓰러뜨리고 방향을 놓은 채 공격을 꾹! 제자리에서 도토리를 쏜다. 가까이 가고 싶을 땐 한 번 더 톡!':
  '노란 발바닥을 보고 공격을 한 번 더 누르면 다음 녀석에게 쏙! 제자리 연사는 조작에서 켤 수 있다.';
 case 'mistletoe':return s.root.ending?'처음엔 숲에서 이름을 불러 줬는데, 이젠 내가 먼저 불러도 된다. 같이 돌아와서 참 좋다.':
  '멀리 있어도 내 목소리가 들린대. 모험수첩에서 전음을 보내면 같이 주변을 살펴봐 준다.';
 case 'eshur':return s.purse.wrap?'보자기를 펴면 아직도 오븐 냄새가 난다. 따뜻한 우유빵 하나면 체력이 세 칸이나 찬다.':
  '우유빵은 한 개에 2골드. 학교 운영비를 세다가도 내 빵이 식으면 마법을 한 번 더 걸어 준다.';
 case 'erpin':return duel('crown')?'왕관에서 쏟아지는 빛을 보고 꿀 같다고 했다. 정말로 금빛이 날아올 때만 보석이 반짝였다.':
  s.court.inside?'오후인데도 어두워서 간식이 잘 안 보인단다. 에르핀은 빛도 간식처럼 나눠 먹고 싶은 모양이다.':
  '빈손으로 갔더니 내 뒤를 빼꼼 내다봤다. 다음엔 볼에 생크림을 묻히고 가 봐야지.';
 case 'neti':return '내가 움직일 때마다 커다란 꼬리가 장비 앞을 막는다. 다리에 힘을 주고 달려들 때 선로도 같이 울린다.';
 case 'naia':return s.spirit==='naia'?'도토리로 마지막 한 방을 맞히면 샘물이 내 쪽으로 톡 튄다. 이번엔 입을 벌리고 기다려 봤다. 달다!':s.water.spring?'한 모금 마셨더니 기운이 다 돌아왔다. 남은 물은 꼬리에 튀었다. 일부러 그런 것 같은데…':
  '물안개 사이에서 손을 흔든다. 물이 한 방울씩 손바닥으로 모이는데, 마셔도 괜찮을까?';
 case 'gabia':return s.spirit==='gabia'?'돌멩이가 내 뒤를 졸졸 따라오더니, 머리보다 큰 도끼를 대신 맞았다. 고맙다고 할 틈도 없이 또르르 굴러갔다.':s.earth.met?'돌판 위에서 몸을 돌릴 때마다 작은 돌탑도 자리를 옮긴다. 쭉 미끄러져도 꼭 거기서 멈춘다.':
  '모래밭 한가운데 작은 돌을 가만히 쌓고 있다. 어디에 놓을지 가비아한테 물어봐야겠다.';
 case 'ifrit':return s.spirit==='ifrit'?'내가 도토리를 날리면 이프리트가 끝에 불을 붙여 준다. 돌아올 때마다 고소한 냄새가 난다. 하나쯤은 먹어도 될까?':duel('sword')?'가까이 오자 검끝에 붙은 불이 확 번졌다. 불길을 다 쏟고 나면 커다란 검을 한참 들어 올린다.':
  '검을 자랑하려고 바짝 다가왔다. 손등이 따끈따끈하다. 조금만 더 오면 내 귀도 구워지겠는데?';
 case 'posher':return s.relief.flask?s.relief.flask==='full'?'약병에 라즈베리 냄새가 밴다. 쓰러질 때 한 번, 체력 두 칸을 돌려 준다.':'남은 건 빈 병뿐. 약방 증류기에서 한 번 더 채워 준다고 했지.':
  s.witch.medicine?'수레에서 달그락 소리가 날 때마다 포셔가 약병을 다시 센다. 뒤에서 밀어 주면 덜 흔들릴까?':
  '높은 선반만 보고 한숨을 쉰다. 그러면서 약 먹을 아이들 이름은 한 번도 안 틀렸다.';
 case 'belita':return duel('rope')?'멀찍이 서서 손끝만 까딱하는데 종추가 휙 날아왔다. 지나간 자리의 고리가 한참 흔들렸다.':
  '다들 무사한지 한 명씩 세어 본다. 종이 또 울리면 종각째 뽑아 버릴 기세다.';
 case 'maison':return garden?'왕궁 기둥 사이를 벌써 몇 번이나 재 봤다. 장막을 달겠대. 이번엔 내가 어디까지 뛰어야 하지?':
  '한쪽 끝은 메죵이 꽉 잡아 준다. 아무리 멀어져도 내 손에 감긴 실이 팽팽하다.';
 case 'sari':return garden?'볕에 말린 실 한 줄을 내 옷에 달아 주겠다고 했다. 하얗고 반짝이는 걸 골라 뒀다.':
  '천이 따갑지 않게 모서리부터 다듬는다. 가위가 싹 닫히면 꼬인 실 한 올만 똑 떨어진다.';
 case 'veroo':return garden?'좀 앉아도 된다고 했더니 자꾸 발에 힘이 들어간단다. 오늘은 내가 옆에 꼭 붙어 있어야지.':
  s.veil.hemmed?'길게 늘어진 소매를 말없이 한 번 접어 줬다. 발판을 오래 밟아서 다리가 저리다던데.':
  '발판 위에서 다리를 바꿔 디딘다. 힘들다고 하면서도 실이 느슨해질 때마다 다시 꾹 밟아 준다.';
 case 'shady':return '내가 사라져도 마지막으로 본 꼬리 쪽으로 몸을 날린다. 숨은 뒤에 가만있으면 들키겠다!';
 case 'uros':return s.root.defeated?'뿌리가 잠잠해지더니 활시위의 울림도 멎었다. 숲이 이렇게 조용한 곳이었구나.':
  '저 멀리서 시위를 당기는데 발밑 뿌리가 먼저 운다. 활과 가지가 서로의 힘을 나눠 쓰는 걸까?';
 }
}
// Reconstruct from visited rooms and permanent quest evidence. No parallel
// unlock log, no practice-to-story carryover and no index of unseen bosses.
export function castRoster(s,practice=false){
 const seen=new Set(['butter']);
 const [dx,dy]=DIRECTIONS[s.face];
 let focus,nearest=Infinity;
 const live=duelCast[s.relicBoss?.id]??(s.uros?'uros':null);
 for(const scene of practice?[s.scene]:s.seen){
  const map=SCENES[scene];if(!map)continue;
  for(const o of map.props){
   const id=residentId(o.kind);
   if(!Object.hasOwn(title,id))continue;
   if(o.kind==='wardPosher'&&!delivered(s)||scene==='palaceGarden'&&!s.veil.latch)continue;
   if(scene===s.scene&&!activeProp(s,o))continue;
   seen.add(id);
   if(scene===s.scene){
    const x=o.x-s.p.x,y=o.y-s.p.y;
    const d=Math.hypot(x,y)-(x===dx&&y===dy?.5:0);
    if(d<nearest){nearest=d;focus=id;}
   }
  }
  const room=map.relicDungeon;
  if(room?.part==='boss'&&duelCast[room.id])seen.add(duelCast[room.id]);
  if(scene==='heartwell')seen.add('uros');
 }
 // Practice seeds borrow equipment and flags to unlock their setting.
 // Only the story can infer encounters from these flags.
 if(!practice){
  if(s.owned.includes('staff'))seen.add('mistletoe');
  if(s.court.met||s.court.inside)seen.add('erpin');
  if(s.water.spring)seen.add('naia');
  if(s.earth.met)seen.add('gabia');
  if(metSpirit(s,'ifrit'))seen.add('ifrit');
  if(s.witch.medicine||s.relief.at>=0)seen.add('posher');
  if(s.veil.stitches||s.veil.hemmed)for(const id of tailors)seen.add(id);
  for(const key of s.dungeons?.cleared??[])if(duelCast[key])seen.add(duelCast[key]);
  if(s.root.defeated)seen.add('uros');
 }
 if(live)seen.add(live);
 return {ids:Object.keys(title).filter(id=>seen.has(id)),focus:live??(nearest<2?focus:'butter')};
}
// The larger book can use the front pose of the 160 px walking Uros.
// Use the usual 96 px speaker cell below when that sheet is unavailable.
const frontCrops={butter:[36,70,96],uros:[49,30,62]};
function drawFace(canvas,id,s,art){
 const crop=frontCrops[id],sheet=art[sheetFor(id)];
 if(crop&&sheet){
  const [x,y,size]=crop;
  const c=canvas.getContext('2d');
  c.imageSmoothingEnabled=true;c.imageSmoothingQuality='high';
  c.drawImage(sheet,x,y,size,size,0,0,canvas.width,canvas.height);
  return true;
 }
 // Pose the local crop without changing the active speaker or the scene.
 const view={...art,conversation:{id,at:0}};
 const cell=speakerCell(id,{...s,clock:.45},view,'menu');
 return paintSpeaker(canvas,cell);
}
export function castBook($,art,onChange,beginLesson,onMap){
 const row=$('castNames'),page=$('cast');
 let rehearsal=false;
 const letters=promiseBook($,art,{
  map:onMap,helpers:showHelpers,
  changed(id,line){
   run.message=name(id)+'　“'+line+'”';run.messageUntil=run.clock+3.8;run.notice++;
   onChange(id);$('book').close();
  },
  returnToCast(id,fromHelpers){
   if(fromHelpers)showHelpers();
   else {flip(false);select(id,true);}
  }
 });
 const open=$('cheerOpen'),sheet=$('cheers'),cards=$('cheerList'),practiceButton=$('cheerTry');
 const spiritIds=spiritTrials.map(l=>l.spirit);
 let active,ids,run,hold,offered;
 const face=(el,id,scene=run,size=144)=>{
  const canvas=document.createElement('canvas');canvas.width=canvas.height=size;
  canvas.setAttribute('aria-hidden','true');
  function paint(){
   if(!el.isConnected||el.dataset.actor!==id)return;
   if(drawFace(canvas,id,scene,art))el.replaceChildren(canvas);
  }
  el.dataset.actor=id;el.textContent=name(id)[0];
  const key=sheetFor(id);
  if(art[key])paint();
  else art.ensurePortrait(key).then(ok=>{if(ok)paint();});
 };
 // Try a known helper before choosing. The sword unlocks the marsh
 // encounter, so a first meeting never reveals the later location.
 function lesson(){
  if(open.hidden||run.watch||run.gauntlet)return;
  const group=run.owned.includes('sword')?spiritTrials:orchardTrials;
  const id=offered??run.spirit;
  return group.find(l=>(!id||id===l.spirit)&&run.owned.includes(l.tool)&&metSpirit(run,l.spirit));
 }
 practiceButton.onclick=()=>{
  if(page.hidden||sheet.hidden||practiceButton.hidden)return;
  const chosen=lesson();
  if(chosen)beginLesson('link-'+chosen.id);
 };
 function markCompanion(){
  const id=run.spirit;
  letters.refreshHelpers(run,rehearsal);
  for(const b of row.children)b.toggleAttribute('data-cheering',b.dataset.actor===id);
  open.textContent=id?spirits[id].name:'응원';
  open.dataset.spirit=id??'';
  open.setAttribute('aria-label',id?spirits[id].name+' 응원 중 · 정령 바꾸기':'정령에게 응원 부탁하기');
  const status=$('cheerStatus'),trial=lesson();
  status.textContent=id?name(id)+' 응원 중':offered?name(offered)+'의 응원':'한 명에게 응원을 부탁해요';
  if(id||offered){
   const hint=document.createElement('span');
   hint.textContent=id?'다시 누르면 해제':'카드를 눌러 부탁해요';status.append(hint);
  }
  practiceButton.hidden=!trial;
  if(trial){
   practiceButton.textContent=offered?name(trial.spirit)+' 연습 ›':'연습 ›';
   practiceButton.setAttribute('aria-label',name(trial.spirit)+' 응원 연습');
  }
  for(const b of cards.children)b.setAttribute('aria-pressed',String(id===b.dataset.spirit));
 }
 function flip(show){
  $('castRow').hidden=$('castPaper').hidden=show;
  sheet.hidden=!show;
  page.scrollTop=0;
 }
 function showHelpers(id){
  if(open.hidden||page.hidden)return;
  offered=id;
  markCompanion();
  flip(true);
  const target=cards.querySelector('[data-spirit="'+(id??run.spirit??lesson()?.spirit??active)+'"]');
  for(const b of cards.children)b.toggleAttribute('data-guest',b.dataset.spirit===id);
  (target??cards.firstElementChild)?.focus({preventScroll:true});
 }
 open.onclick=()=>showHelpers();
 function back(){
  if(!page.hidden&&letters.back())return true;
  if(page.hidden||sheet.hidden)return false;
  flip(false);select(run.spirit??active);open.focus({preventScroll:true});
  return true;
 }
 $('cheerBack').onclick=back;
 function helpers(practice){
  offered=null;
  const ids=practice||run.watch||run.gauntlet?[]:spiritIds.filter(id=>metSpirit(run,id));
  open.hidden=!ids.length;
  cards.replaceChildren(...ids.map(id=>{
   const b=document.createElement('button'),icon=document.createElement('span');
   const label=document.createElement('strong'),skill=document.createElement('span'),effect=document.createElement('span');
   b.dataset.spirit=id;icon.className='cheerFace';icon.setAttribute('aria-hidden','true');
   label.textContent=name(id);skill.textContent=spirits[id].skill;effect.textContent=spirits[id].effect;
   label.append(skill);b.append(icon,label,effect);
   b.onclick=()=>{
    if(sheet.hidden||page.hidden||!b.isConnected||!chooseSpirit(run,run.spirit===id?null:id))return;
    offered=null;invitation=null;
    for(const other of cards.children)other.removeAttribute('data-guest');
    markCompanion();onChange(run.spirit);
   };
   return b;
  }));
  for(const b of cards.children)face(b.firstChild,b.dataset.spirit);
  markCompanion();
 }
 function select(id,focus=false){
  active=id;
  letters.browse(run,id,rehearsal);
  const a=apostles[id];
  page.dataset.temper=a?.personality??'guide';
  $('castName').textContent=name(id);
  $('castNature').textContent=disposition(id)||'숲길의 동행';
  $('castRole').textContent=formation(id)||'겨우살이의 전음';
  $('castTopic').textContent=title[id];
  $('castMemory').textContent=castEntry(run,id,hold);
  face($('castPortrait'),id);
  for(const b of row.children){
   const on=b.dataset.actor===id;
   b.setAttribute('aria-pressed',String(on));
   b.tabIndex=on?0:-1;
   if(on){
    if(focus)b.focus({preventScroll:true});
    const x=b.offsetLeft-(row.clientWidth-b.offsetWidth)/2;
    row.scrollLeft=x;
   }
  }
 }
 function turn(delta,focus=true){
  if(page.hidden||!ids?.length)return false;
  if(letters.isOpen())return letters.turn(delta);
  if(!sheet.hidden){
   if([practiceButton,$('cheerBack')].includes(document.activeElement)){
    if(!practiceButton.hidden)(document.activeElement===practiceButton?$('cheerBack'):practiceButton).focus();
    return true;
   }
   const buttons=[...cards.children],i=buttons.indexOf(document.activeElement);
   buttons[i<0?0:(i+delta+buttons.length)%buttons.length]?.focus();return true;
  }
  select(ids[(ids.indexOf(active)+delta+ids.length)%ids.length],focus);return true;
 }
 // A row of portraits is a single stop. Left/right already browse the row,
 // so visiting more places must never add presses to reach the helpers.
 function vertical(direction){
  if(page.hidden||!ids?.length)return false;
  if(letters.isOpen())return letters.turn(direction);
  const current=document.activeElement,tab=document.querySelector('[aria-controls=cast]');
  if(sheet.hidden){
   if(direction>0&&current===open&&!$('promiseOpen').hidden){$('promiseOpen').focus();return true;}
   if(direction<0&&current===$('promiseOpen')){(open.hidden?row.querySelector('[aria-pressed=true]'):open).focus();return true;}
   if(direction>0&&(current===tab||$('castRow').contains(current)&&current!==open)){
    if(!open.hidden)open.focus();else if(!$('promiseOpen').hidden)$('promiseOpen').focus();else select(active,true);
   }else if(direction<0&&$('castRow').contains(current))tab.focus();
   else return false;
  }else if(direction>0&&(current===tab||current===$('cheerBack')||current===practiceButton)){
   (cards.querySelector('[aria-pressed=true]')??cards.firstElementChild)?.focus();
  }else if(direction<0&&current===cards.firstElementChild){
   (practiceButton.hidden?$('cheerBack'):practiceButton).focus();
  }else return false;
  return true;
 }
 $('castPrev').onclick=()=>turn(-1,false);
 $('castNext').onclick=()=>turn(1,false);
 cards.onkeydown=e=>{
  if(!['ArrowLeft','ArrowRight','ArrowUp','ArrowDown'].includes(e.key))return;
  e.stopPropagation();e.preventDefault();
  if(e.key==='ArrowUp'&&vertical(-1))return;
  turn(['ArrowLeft','ArrowUp'].includes(e.key)?-1:1);
 };
 row.onkeydown=e=>{
  const n={ArrowLeft:-1,ArrowRight:1,Home:0,End:0}[e.key];if(n==null)return;
  e.stopPropagation();e.preventDefault();
  if(n)turn(n);else select(e.key==='Home'?ids[0]:ids.at(-1),true);
 };
 // A visit offers a shortcut, never an automatic choice. Keep the invitation
 // off the stick, dismiss it on departure, and never replay it from a save.
 const invite=$('cheerInvite');
 let invitation=null,lastState,lastNotice;
 function greeting(s,spoken,practice){
  if(practice){
   invitation=null;
   if(!invite.hidden)invite.hidden=true;
   return;
  }
  if(lastState!==s||lastNotice!==s.notice){
   lastState=s;lastNotice=s.notice;invitation=null;
   if(!s.watch&&!s.gauntlet&&!s.uros?.hp&&!s.relicBoss?.hp){
    const sword=s.events.findLast(e=>e.type==='acquire'&&e.id==='sword'&&!e.stowed);
    const id=sword?'ifrit':spoken&&spiritIds.find(key=>name(key)===spoken.name);
    if(id&&id!==s.spirit&&metSpirit(s,id)){
     const start=s.clock+(sword ? .85 : 0);
     invitation={id,scene:s.scene,x:s.p.x,y:s.p.y,start};
    }
   }
  }
  if(invitation&&(s.scene!==invitation.scene||s.p.x!==invitation.x||s.p.y!==invitation.y||
     s.clock-invitation.start>6||s.spirit===invitation.id||s.hp<=0))invitation=null;
  const id=invitation&&s.clock>=invitation.start&&note.hidden?invitation.id:null;
  if(!id){if(!invite.hidden)invite.hidden=true;return;}
  if(invite.dataset.spirit!==id){
   invite.dataset.spirit=id;
   invite.setAttribute('aria-label',name(id)+' 응원 살펴보기');
   face(invite.firstElementChild,id,s,60);
  }
  if(invite.hidden)invite.hidden=false;
 }
 function acceptInvite(){
  if(!invitation||invite.hidden)return;
  const id=invitation.id;
  invitation=null;invite.hidden=true;
  showHelpers(id);
 }
 const note=$('spiritNote'),portrait=$('spiritFace');
 const result={burn:'피해 +1',heal:'체력 +1',guard:'방패',block:'막았다!'};
 let shown='';
 function field(s){
  if(!s.spirit&&!shown)return;
  const event=s.spirit&&s.events.findLast(e=>e.type==='spirit'&&e.scene===s.scene&&e.id===s.spirit);
  const action=wardUp(s)?'guard':event?.action==='guard'?'':event?.action??'';
  if(shown===action)return;
  shown=action;note.hidden=!shown;
  if(!shown)return;
  const id=s.spirit;
  note.dataset.spirit=id;
  note.setAttribute('aria-label',name(id)+' · '+result[action]);
  $('spiritResult').textContent=result[action];
  const paint=()=>{
   if(note.hidden||note.dataset.spirit!==id)return;
   portrait.hidden=!paintSpeaker(portrait,speakerCell(id,s,{...art,conversation:{id,at:s.clock}}));
  };
  paint();
  if(portrait.hidden)art.ensurePortrait('npcs').then(ok=>{if(ok)paint();});
 }
 return {turn,vertical,back,field,greeting,acceptInvite,letters,bookmark(s,practice){
  const tab=document.querySelector('[aria-controls=cast]');
  const available=!practice&&!s.watch&&!s.gauntlet&&spiritIds.some(id=>metSpirit(s,id));
  tab.toggleAttribute('data-help',available);
  tab.setAttribute('aria-label',available?'인물과 정령의 응원':'인물');
 },show(s,canHold,practice){
  run=s;hold=canHold;rehearsal=practice;
  const roster=castRoster(s,practice);ids=roster.ids;
  row.replaceChildren(...ids.map(id=>{
   const b=document.createElement('button'),icon=document.createElement('span');
   b.dataset.actor=id;b.setAttribute('aria-label',name(id));b.title=name(id);
   b.append(icon);b.onclick=()=>select(id,true);
   return b;
  }));
  for(const b of row.children)face(b.firstChild,b.dataset.actor);
  flip(false);helpers(practice);
  $('castPrev').disabled=$('castNext').disabled=ids.length<2;
  select(roster.focus);
  page.scrollTop=0;
 }};
}
