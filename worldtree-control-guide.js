import {returnSample} from './worldtree-acorn-art.js?v=rally393';
import {pawBadge} from './worldtree-chain-art.js?v=chain395';
import {signal} from './worldtree-foe-awareness-art.js?v=field206';
import {attackMark} from './worldtree-attack-alert.js?v=alert401';
import {dodgeWings,dodgeWake,slipMark} from './worldtree-dodge-art.js?v=tempo385';
import {openingStar} from './worldtree-boss-cycle-art.js?v=break398';
import {glint,strike,honey} from './worldtree-effect-ink.js?v=ink368';
import {guardShield} from './worldtree-boss-impact-art.js?v=weave339';

// The tray and its first-use card share the same verbs. Lore and the
// relationships between relics are kept on their full notebook pages.
export const treasureActions={
 staff:{short:'불 밝히기',action:'지팡이 휘두르기',detail:'X로 꽃과 등잔 밝히기'},
 bow:{short:'돌진',action:'바라보는 쪽으로 최대 네 칸',detail:'다른 보물을 들어도 돌진할 수 있어요.'},
 sword:{short:'내려찍기',action:'일반전 · 검 내려찍기',detail:'보스전에서는 지팡이로 공격해요.'},
 rope:{short:'당기기',action:'적이나 고리 당기기',detail:'당길 때 Z 한 번으로 몰아쳐요.'},
 shroud:{short:'숨기',action:'몸을 감추고 기습하기',detail:'은신 중 첫 근접 공격의 피해가 두 배예요.'},
 crown:{short:'빛 반사',action:'세워서 빛 반사하기',detail:'방향을 고르면 빛을 그쪽으로 되비춰요.'}
};

// The device describes the hands, the current room decides what they hold.
// Reading another treasure must not make its name appear on the active button.
function bossHands(attack,tool,separator='　'){
 const strike=attack+' · 지팡이';
 if(!tool)return strike;
 const name=tool.id==='staff'?'등불':tool.short;
 const hand=attack==='공격'?name+' 버튼 · ':'X · '+name+' ';
 return strike+separator+hand+treasureActions[tool.id].short;
}
export function treasureUse(item,{labels,primary,tool,boss,forced}){
 const touch=labels?.Z==='공격',attack=labels?.Z??'Z';
 if(boss){
  const controls='보스전　'+bossHands(attack,tool,'\n');
  const other=forced&&item.id!==forced&&item.id!=='staff'?'다른 보물은 전투가 끝나면 쓸 수 있다. ':'';
  return controls+'\n'+other+item.use;
 }
 const key=touch?item.short+' 버튼':(labels?.X??'X');
 if(item.id==='sword')return (primary==='sword'?attack+' · 검 내려찍기':'획득 후 일반전에서 검으로 공격한다.')+
  ' 보스전의 기본 공격은 지팡이다. '+item.use;
 if(item.id==='staff'){
  const lamp=touch?'등불 버튼':labels?.Z==='A'?'지팡이 장착 후 X':'X 또는 L';
  return (primary==='staff'?attack+' · 지팡이 휘두르기':'보스전에서 지팡이로 공격한다.')+
   '\n'+lamp+' · 등불 켜기 / 끄기. '+item.use;
 }
 if(item.id==='bow')return (touch?'돌진 버튼':(labels?.V??'V')+' · 돌진')+'. '+item.use+' 다른 보물을 들어도 쓸 수 있다.';
 return key+' · '+treasureActions[item.id].short+'. '+item.use;
}

const volley=['도토리 연사','공격 꾹','Z 꾹','A 꾹'];
const actions=[
 ['이동','왼쪽 패드 밀기','방향키 · WASD','왼쪽 스틱 · 십자키'],
 ['공격','길게 누르면 연속','Z','A'],
 ['회피','누르거나 공격에서 밀기','Shift','오른쪽 스틱 누르기'],
 ['새총','새총 그림 누르기','Space · 우클릭','RT'],
 volley,
 ['제자리 조준','버터에서 밀고 떼기','F + 방향 · F 떼기','오른쪽 스틱 밀고 놓기'],
 ['돌진','활 획득 후 · 공격에서 왼쪽','V','LT'],
 ['조사','대상이나 조사 버튼','E · 대상 클릭','B'],
 ['보물 사용','오른쪽 보물 그림','X','X'],
 ['보물 선택','보물 버튼 · 도구 길게','Tab · 숫자 1~6','Y'],
 ['보물 교체','교체 · 아래로 밀어 사용','Q · C','RB'],
 ['교체 짝 고정','보물 고르기에서 짝 고정','Tab → Q → 숫자','Y → RB → 선택'],
 ['등불','등불 눌러 켜기 · 끄기','L','지팡이 장착 후 X'],
 ['간식','체력 옆 음식','H','LB'],
 ['수첩','오른쪽 위 수첩','M · Esc · Enter','START']
];

// Still samples use the field painters. They need no combat state, clock
// or particles running behind the open notebook.
const samples={
 pitch:c=>returnSample(c,'pitch'),sweet:c=>returnSample(c,'sweet'),turn:c=>returnSample(c,'turn'),
 notice:c=>{c.scale(1.6,1.6);signal(c,0,-5.5,false);},
 attack:c=>attackMark(c),rush:c=>attackMark(c,false,true),cut:c=>attackMark(c,true),
 warm:c=>{c.scale(1.26,1.26);dodgeWings(c,false,9,1,-.21);},
 evade:c=>{c.translate(0,5);c.scale(1.26,1.26);dodgeWings(c,true,9);},
 wake:c=>dodgeWake(c,3,6,{age:.08,side:1},true),
 slip:c=>slipMark(c,15),
 answer:c=>slipMark(c,15,true),
 opening:c=>glint(c,0,0,10,honey,.06),
 crest:c=>{c.scale(1.32,1.32);openingStar(c);},
 paw:c=>pawBadge(c,1),
 last:c=>pawBadge(c,2),
 hit:c=>{c.scale(1.3,1.3);strike(c,-2,0,1,0,.09,false);},
 block:c=>guardShield(c,2,0,1,0,.1,true,21)
};
export function paintSignals(panel){
 for(const canvas of panel.querySelectorAll('canvas[data-signal]')){
  canvas.width=156;canvas.height=102;
  const c=canvas.getContext('2d');
  c.setTransform(3,0,0,3,78,51);
  samples[canvas.dataset.signal](c);
 }
}

// Keep the saved switch positions visible, but teach the actions that
// work in the room where the player opened the notebook.
function instructions({boss,assist,hold,guided,sling,lesson,tool},index){
 const aim=boss?'보스전에서는 버터가 보는 쪽으로 지팡이를 휘둘러요. 먼저 보스 쪽으로 돌아서요.':
  !assist?'보는 쪽으로 공격해요. 적을 향해 방향을 잡고 공격하세요.':
  '방향을 놓으면 가까운 적을 돌아봐요.'+(hold?' 헛치면 옆에서 공격을 준비한 적에게 한 번 돌아서요.':'');
 const repeat=boss?bossHands(['공격','Z','A'][index],tool)+'\n'+
  '꾹 누르면 지팡이를 계속 휘둘러요. 도토리 연사는 일반전에서만 나와요.':
  guided?'응원 연습에서는 설정과 관계없이 공격을 꾹 누르면 연사가 이어져요.':
  hold?'제자리에서 공격을 꾹 누르면 적을 잡은 뒤 도토리를 쏴요.'+(sling?' 새총도 금빛일 때 꾹 누르면 받아쳐요.':''):
  lesson?'이 연습에서는 공격을 꾹 눌러도 도토리가 자동으로 이어지지 않아요.':
  !assist?'자동으로 도토리를 받으려면 방향 보조와 꾹 연사를 모두 켜세요.':
  '꾹 누르면 평타만 나가요. 발바닥이 뜰 때 다시 눌러 파고들어요.';
 const shot=['새총','Space','RT'][index],attack=['공격','Z','A'][index];
 const reply=['공격으로','Z로','A로'][index];
 const acorn=(boss?'보스전에서는 도토리가 나오지 않아요. ':'')+
  (index===0?'새총 숫자는 남은 돌이에요. ':'')+
  (sling?shot+' 꾹! 짧게 쏘면 '+reply+' 받아쳐요. '+[
   '협공에선 회피에서 공격으로 쓸어내려요.','협공에선 Shift로 피한 뒤 Z로 반격해요.','협공에선 오른쪽 스틱을 눌러 피한 뒤 A로 반격해요.'
  ][index]:boss?'일반전에서 적의 공격을 끊을 때는 '+shot+' 버튼을 써요.':
   shot+' 버튼으로 쏜 뒤 금빛 원에 맞춰 '+attack+' 버튼을 눌러요.');
 return {aim,repeat,acorn};
}
export function controlGuide(root,settings){
 for(const panel of root.querySelectorAll('#battleSignals,#acornSignals')){
  panel.addEventListener('toggle',()=>{
   if(!panel.open)return;
   document.fonts.ready.then(()=>paintSignals(panel));
   // Keep the warning and its response together when the summary is at
   // the very bottom of a small phone. Only scroll inside the notebook.
   const box=root.getBoundingClientRect();
   if(panel.querySelector('li:nth-child(2)').getBoundingClientRect().bottom>box.bottom)
    root.scrollTop+=panel.getBoundingClientRect().top-box.top;
  });
 }
 const devices=[...root.querySelectorAll('[data-device]')],list=root.querySelector('dl');
 let selected;
 function show(name){
  const index=['touch','keyboard','gamepad'].indexOf(name);
  if(index<0)return;
  selected=name;
  const mode=settings(),help=instructions(mode,index);
  root.querySelector('#meleeHelp').textContent=help.aim;
  root.querySelector('#holdHelp').textContent=help.repeat;
  root.querySelector('#acornKeys').textContent=help.acorn;
  devices.forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.device===name)));
  root.querySelector('#evadeKeys').textContent=[
   '발밑에 별이 뜨면 회피!', '발밑에 별이 뜨면 Shift!', '별이 뜨면 오른쪽 스틱을 눌러요.'
  ][index];
  root.querySelector('#replyKeys').textContent=[
   '회피에서 공격으로 쓸어내려요.', 'Z로 받아쳐요.', 'A로 받아쳐요.'
  ][index];
  const rows=mode.boss||mode.lesson?actions:[...actions,
   ['소리로 유인','버터에서 밀어 물결이 뜨는 빈 곳에 쏘기','F로 물결이 뜨는 빈 곳을 겨눠 쏘기','오른쪽 스틱으로 물결이 뜨는 빈 곳을 겨눠 쏘기']];
  list.replaceChildren(...rows.map(row=>{
   if(row===volley){
    if(mode.boss)row=['보스 조준','패드로 방향 잡기','방향키 · WASD','왼쪽 스틱 · 십자키'];
    else if(!mode.hold)row=['도토리 받기','금빛 원에 공격','금빛 원에 Z','금빛 원에 A'];
   }
   const pair=document.createElement('div'),key=document.createElement('dt'),value=document.createElement('dd');
   key.textContent=row[0];value.textContent=row[index+1];pair.append(key,value);
   return pair;
  }));
 }
 for(const b of devices)b.onclick=()=>show(b.dataset.device);
 return (device,refresh=false)=>{
  if(refresh&&selected){show(selected);return;}
  show(device==='gamepad'||device==='keyboard'?device:matchMedia('(any-pointer:coarse)').matches?'touch':'keyboard');
  root.scrollTop=0;
 };
}
