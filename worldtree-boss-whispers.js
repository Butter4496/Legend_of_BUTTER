import {devicesBroken,bossTool} from './worldtree-boss-cycles.js?v=cycles308';

// Observations from Mistletoe, not a second HUD for the boss state machine.
// There are no buttons, phase counts, deadlines or exact safe positions here.
export const BOSS_WHISPERS={
 staff:[
  '양산보다 주변 보석이 빛을 받아내고 있구나. 버터, 네 지팡이 불빛을 조금 가까이 가져가 보렴.',
  '보석들이 모두 같은 빛을 내지는 않네. 먼저 반짝이는 쪽을 눈여겨보고 있니?'
 ],
 bow:[
  '저 장비들, 가느다란 선으로 네티와 이어져 있네. 저 선이 끊어지면 무슨 일이 생길까?',
  '선이 아주 팽팽하구나. 천천히 건드리기보다는, 네가 얻은 그 빠른 발을 믿어 보렴.'
 ],
 sword:[
  '이프리트는 앞을 단단히 지키고 있구나. 저 큰 검을 거둘 때까지 한 번 지켜볼까?',
  '힘껏 내리친 뒤에는 손목에 힘이 빠지네. 네 검으로 그 자세를 흔들 수 있겠니?'
 ],
 rope:[
  '종추가 지나갈 때마다 난간이 울리는구나. 느슨한 고리가 신경 쓰이지 않니?',
  '밧줄로 고리를 붙들어 두면, 저 무거운 종추가 대신 힘을 써줄지도 모르겠네.'
 ],
 shroud:[
  '네가 숨은 뒤에도 검끝은 아까 있던 자릴 향하네. 셰이디는 무엇을 보고 쫓아오는 걸까?',
  '천이 얼굴을 가려도 바닥의 그림자까지 없어지진 않는구나. 한 자리에 오래 서 있지는 말렴.'
 ],
 crown:[
  '전부 같은 빛은 아닌가 보구나. 왕관의 보석이 어느 쪽에 반응하는지 보렴.',
  '분홍빛에는 보석이 조용한데, 금빛이 다가오면 꼭 답하려는 것 같네.'
 ],
 uros:[
  '가지를 조이는 빛이 왕관에도 비치고 있구나. 저 빛이 제 주인에게 돌아가면 어떨까?',
  '그 큰 몸을 지탱하는 힘도 저 빛에서 오는 모양이야. 보석을 향해 다가오는 빛을 잘 보렴.'
 ]
};
export const bossWhisperId=s=>s.relicBoss?.hp>0?s.relicBoss.id:s.uros?.hp>0?'uros':null;
export function bossWhisper(s,detail=false){
 const id=bossWhisperId(s);if(!id)return null;
 const b=s.relicBoss??s.uros;
 if(id==='uros'&&bossTool(b)==='rope')return detail?
  '네 힘만으로 당길 필요는 없단다. 주변에 밧줄 끝을 맡길 만큼 튼튼한 것이 없니?':
  '가시가 깊이 박혔구나. 우로스가 저걸 다시 거두지 못한다면 어떨까?';
 if(id==='bow'&&devicesBroken(b))return detail?
  '네티가 달려올 때, 네 쪽에서도 세게 부딪힐 수 있겠니?':
  '장비는 멎었는데 네티는 아직 달릴 생각인 모양이야. 혼자 달리게 두는 게 좋을까?';
 if(id==='rope'&&devicesBroken(b))return detail?
  '이제 밧줄을 거는 데 방해가 될 것은 없어 보이는구나.':
  '난간의 고리는 다 떨어졌네. 이번에는 벨리타 쪽을 살펴볼까?';
 return BOSS_WHISPERS[id][detail?1:0];
}
// One entrance line per visited arena in this UI session. Retries, new phases
// and tool changes do not chatter. This record never enters the campaign save.
export function bossWhispers(){
 let state,seen=new Set(),current=null;
 return (s,paused=false)=>{
  if(state!==s){state=s;seen=new Set();current=null;}
  const id=bossWhisperId(s);if(!id){current=null;return null;}
  if(!paused&&!seen.has(s.scene)){
   seen.add(s.scene);current={scene:s.scene,notice:'winter-boss:'+s.scene,
    text:'겨우살이　“'+bossWhisper(s)+'”',duration:6,until:s.clock+6};
  }
  return current?.scene===s.scene&&s.clock<current.until?current:null;
 };
}
