// The tray and its first-use card share the same verbs. Lore and the
// relationships between relics are kept on their full notebook pages.
export const treasureActions={
 staff:{short:'불 밝히기',action:'지팡이 휘두르기',detail:'X로 꽃과 등잔에 불빛을 옮겨요.'},
 bow:{short:'돌진',action:'바라보는 쪽으로 최대 네 칸',detail:'다른 보물을 들어도 돌진할 수 있어요.'},
 sword:{short:'내려찍기',action:'검으로 내려찍기',detail:'기본 무기가 바뀌었어요. 돌추도 밀 수 있어요.'},
 rope:{short:'당기기',action:'적이나 고리 당기기',detail:'적을 당기는 도중 Z로 한꺼번에 쳐요.'},
 shroud:{short:'숨기',action:'몸을 감추고 기습하기',detail:'은신 중 첫 근접 공격의 피해가 두 배예요.'},
 crown:{short:'빛 반사',action:'왕관 세우기',detail:'방향을 고르면 빛을 그쪽으로 되비춰요.'}
};

const actions=[
 ['이동','왼쪽 패드 밀기','방향키 · WASD','왼쪽 스틱 · 십자키'],
 ['공격','길게 누르면 연속','Z','A'],
 ['회피','아래로 밀어 반격','Shift','오른쪽 스틱 누르기'],
 ['새총','짱돌 숫자 누르기','Space · 우클릭','RT'],
 ['돌진','활을 얻으면 사용','V','LT'],
 ['조사','대상이나 조사 버튼','E · 대상 클릭','B'],
 ['보물 사용','오른쪽 보물 그림','X','X'],
 ['보물 선택','보물 버튼 · 도구 길게','Tab · 숫자 1~6','Y'],
 ['직전 보물','↶ 버튼','C','RB'],
 ['등불','등불 눌러 켜기 · 끄기','L','지팡이 장착 후 X'],
 ['간식','체력 옆 음식','H','LB'],
 ['수첩','START','M · Esc · Enter','START']
];

export function controlGuide(root){
 const devices=[...root.querySelectorAll('[data-device]')],list=root.querySelector('dl');
 function show(name){
  const index=['touch','keyboard','gamepad'].indexOf(name);
  if(index<0)return;
  devices.forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.device===name)));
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
