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
 sword:{short:'내려찍기',action:'검으로 내려찍기',detail:'기본 무기가 바뀌었어요. 돌추도 밀 수 있어요.'},
 rope:{short:'당기기',action:'적이나 고리 당기기',detail:'당길 때 Z 한 번으로 몰아쳐요.'},
 shroud:{short:'숨기',action:'몸을 감추고 기습하기',detail:'은신 중 첫 근접 공격의 피해가 두 배예요.'},
 crown:{short:'빛 반사',action:'세워서 빛 반사하기',detail:'방향을 고르면 빛을 그쪽으로 되비춰요.'}
};

const actions=[
 ['이동','왼쪽 패드 밀기','방향키 · WASD','왼쪽 스틱 · 십자키'],
 ['공격','길게 누르면 연속','Z','A'],
 ['회피','누르거나 공격에서 밀기','Shift','오른쪽 스틱 누르기'],
 ['새총','새총 그림 누르기','Space · 우클릭','RT'],
 ['도토리 연사','공격 꾹','Z 꾹','A 꾹'],
 ['제자리 조준','버터에서 밀고 떼기','F + 방향 · F 떼기','오른쪽 스틱 밀고 놓기'],
 ['돌진','활 획득 후 · 공격에서 왼쪽','V','LT'],
 ['조사','대상이나 조사 버튼','E · 대상 클릭','B'],
 ['보물 사용','오른쪽 보물 그림','X','X'],
 ['보물 선택','보물 버튼 · 도구 길게','Tab · 숫자 1~6','Y'],
 ['보물 교체','교체 · 아래로 밀어 사용','Q · C','RB'],
 ['교체 짝 고정','보물 고르기에서 짝 고정','Tab → Q → 숫자','Y → RB → 선택'],
 ['등불','등불 눌러 켜기 · 끄기','L','지팡이 장착 후 X'],
 ['간식','체력 옆 음식','H','LB'],
 ['수첩','START','M · Esc · Enter','START']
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

export function controlGuide(root){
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
 function show(name){
  const index=['touch','keyboard','gamepad'].indexOf(name);
  if(index<0)return;
  devices.forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.device===name)));
  root.querySelector('#evadeKeys').textContent=[
   '발밑에 별이 뜨면 회피!', '발밑에 별이 뜨면 Shift!', '별이 뜨면 오른쪽 스틱을 눌러요.'
  ][index];
  root.querySelector('#replyKeys').textContent=[
   '회피에서 공격으로 쓸어내려요.', 'Z로 받아쳐요.', 'A로 받아쳐요.'
  ][index];
  root.querySelector('#acornKeys').textContent=[
   '새총을 꾹! 새총 숫자는 남은 돌이에요. 짧게 쏘면 공격으로 받아쳐요. 협공에선 회피에서 공격으로 쓸어내려요.',
   'Space 꾹! 짧게 쏘면 Z로 받아쳐요. 협공에선 Shift로 피한 뒤 Z로 반격해요.',
   'RT 꾹! 짧게 쏘면 A로 받아쳐요. 협공에선 오른쪽 스틱을 눌러 피한 뒤 A로 반격해요.'
  ][index];
  list.replaceChildren(...actions.map(row=>{
   const pair=document.createElement('div'),key=document.createElement('dt'),value=document.createElement('dd');
   key.textContent=row[0];value.textContent=row[index+1];pair.append(key,value);
   return pair;
  }));
 }
 for(const b of devices)b.onclick=()=>show(b.dataset.device);
 return device=>{
  show(device==='gamepad'||device==='keyboard'?device:matchMedia('(any-pointer:coarse)').matches?'touch':'keyboard');
  root.scrollTop=0;
 };
}
