// A launcher rehearsal borrows a real adventure save for its starting
// position. Its chapter and destination may have nothing to do with the
// rehearsal. Read the current, temporary run each time Notes is opened.
import {friendName,invitation,knowsFriend,trips,withFriend} from './worldtree-promises.js?v=promise407';
import {letterFace,illustrateLetter} from './worldtree-promise-book.js?v=promise407';
import {castEntry,castRoster} from './worldtree-cast-book.js?v=cast396';
import {bossWhisper} from './worldtree-boss-whispers.js?v=weave339';
import {speechLine} from './worldtree-speech.js?v=shed342';

const rooms={
 rails405:['나란히 놓인 레일','먼 쪽 레일 끝에도 여기와 같은 깃이 새겨져 있어.'],
 bell405:['종탑 아래','판자가 오갈 때마다 끝에 매달린 고리도 따라 움직여.'],
 veil405:['깜박이는 눈','수의 밑에선 발소리도 작아져. 저 눈이 아주 가까이 오면 숨을 곳이 있을까?'],
 mirror405:['갈라진 햇살','거울 하나를 돌리면 빛이 닿는 자리도 바뀌어.'],
 breeze405:['벽 틈의 바람','막힌 길인데 풀잎이 안쪽으로 눕네.'],
 bump405:['좁은 오솔길','앞에 선 녀석이 몸을 돌릴 때, 그 뒤로 하나가 더 보여.'],
 ore405:['매달린 광석','광석을 받친 걸쇠가 헐거워 보여. 저게 떨어지면 달려오던 녀석도 멈추겠지?'],
 loft405:['잔교의 방패병','방패를 정면에서 두드리면 소리만 요란해. 내 발소리가 사라질 때 저 녀석 등이 보여.'],
 first:['성벽 아래','느낌표가 뜨고 나서 내 쪽으로 달려들기까지, 딱 한 번 몸을 낮춰.'],
 bud:['지팡이를 쥐고','묵직한 지팡이인데도 걸으면서 휘두르면 다음 발이 쏙 나가.'],
 gold:['검을 쥐고','검을 거뒀다가 다시 내밀 때 양발의 자리가 바뀌어.'],
 rope:['흔들리는 다리','고리를 잡으면 줄이 팽팽해져. 다리와 함께 내 팔도 따라 움직여.'],
 ward2:['안개 사이로','후드를 쓰면 저 녀석이 방금 내가 서 있던 자리만 노려봐.'],
 lining:['고요한 안감방','문에서 잠깐 멈췄어. 눈이 깜박일 때 빛이 멀어졌다가 다시 돌아와.'],
 cart:['포셔의 약수레','수레가 흔들릴 때마다 안에서 약병이 달그락거려. 포셔가 자꾸 뒤를 봐.'],
 tailors:['세 유령의 바늘땀','실과 천 사이로 목소리가 들려. 가까이 다가가서 한 명씩 얘길 들어 보자.'],
 sentry:['날아다니는 눈','저 조그만 렌즈가 자꾸 내 쪽을 보네. 좀 떨어져서 새총으로 겨눠 볼까?'],
 pass:['무너진 돌길','좁은 길에 몰렸어. 바위 사이로 혼자 빠져나갈 틈이 있을까?'],
 codex:['책장이 펄럭일 때','표지가 내 쪽으로 기울어졌어. 책이 앞으로 튀어나올 때까지 기다려 볼까?'],
 watch:['빵수레 옆에서','멀리선 새총을 겨눌 수 있어. 수레 옆까지 바짝 붙으면 어쩌지?'],
 bag:['가방에 달아 보기','모아 둔 동전을 꺼냈어. 어느 장식이 내 가방에 잘 어울릴까?'],
 run:['여섯 번의 겨루기','이번에는 다음 상대가 바로 기다리고 있어.']
};
const bosses={neti:'네티',ifrit:'이프리트',belita:'벨리타',shady:'셰이디',erpin:'에르핀',uros:'우로스'};
const secrets={rails405:'빛이 건너편 레일까지 이어졌어.',bell405:'고리가 멎으니 두 발로 디딜 곳이 생겼어.',
 veil405:'눈길이 닿지 않는 쪽으로 넘어왔어.',mirror405:'거울 끝의 빛이 문에 닿았어.',
 breeze405:'벽 뒤로 바람이 다니던 길을 찾았어.',bump405:'길이 조용해졌어. 이제 뒤에 서 있던 녀석도 없어.',
 ore405:'광석이 내려와서 길을 막았어. 사슬이 다시 감기고 있어!',
 loft405:'초소가 비었어. 방패도 더는 길을 막지 않아.'};
function reached(s,id){
 const seals=s.dungeons?.seals;
 switch(id){
  case 'rails405':return seals?.has('bow-relay')&&seals.has('bow-east');
  case 'bell405':return seals?.has('rope-practice');
  case 'veil405':return seals?.has('shroud-passage');
  case 'mirror405':return seals?.has('crown-passage');
  case 'breeze405':return s.secrets?.found?.has('bow');
  case 'bump405':return ['fruit-fork','orchard-run'].every(k=>s.cleared.has(k));
  case 'ore405':return s.scene==='works'&&s.oreLift?.down;
  case 'loft405':return ['loft-shield','loft-scout'].every(k=>s.cleared.has(k));
  default:return false;
 }
}
function outing(s,key){
 const face=letterFace(s,key),{id,kept,planned}=face;
 if(!knowsFriend(s,id)||!kept&&invitation(s,id)!==key)return;
 const name=friendName(id);
 const title=kept?name+'의 '+trips[key].pin:name+(planned?'의 약속':'의 쪽지');
 return {...face,title,choose:key==='cake'&&planned,
  letter:kept?'추억 펼치기':!withFriend(s,id)?name+' 부르기':planned?'약속 보기':'쪽지 읽기'};
}
function watch(s){
 const id=['ifrit','gabia','naia'].find(k=>s.promises?.[k]?.treat==='bun');
 if(!id)return s.purse?.bun?
  {title:'따끈한 우유빵',body:s.spirit?friendName(s.spirit)+'도 빵 냄새를 맡았어. 반으로 나누면 둘이 먹을 수 있겠다.':'혼자 먹기엔 제법 큰 빵이야. 같이 먹을 친구가 있을까?',choose:!s.spirit}:
  {title:'빈 빵 봉지',body:'빵을 다 먹어 버렸어. 다음엔 친구 몫도 남겨 둬야지.'};
 const name=friendName(id);
 if(s.promises[id].watch)return {title:'반쪽씩 나눈 빵',body:id===s.spirit?
  name+' 옆에 빵 부스러기가 남았어. 이제 침상에 기대서 좀 쉬고 싶어.':
  '아까 빵을 나눠 먹은 '+name+'한테도 쉬어 가자고 할까?',choose:id!==s.spirit};
 return {title:name+'의 답례',body:'눈을 붙인 사이에 '+name+' 쪽에서 기척이 났어. 고개를 드니까 가만히 문을 보고 있었어.'};
}
export function practiceNote(s,id,lesson){
 if(lesson)return {title:lesson.title,body:lesson.hint};
 if(!id)return;
 if(id==='share407')return watch(s);
 if(id==='lure407'){
  const heard=s.scene==='falls'&&s.foes.some(e=>e.heardUntil>0);
  return heard?{title:'돌이 떨어진 곳',body:'딱! 돌이 땅에 닿는 소리에 저 녀석이 고개를 돌렸어.'}:
   {title:'폭포 옆 발자국',body:'새총을 오래 겨누면 빈 땅도 노릴 수 있어. 돌이 떨어지는 소리가 저기까지 들릴까?'};
 }
 const k=id.endsWith('407')?id.slice(0,-3):'';
 if(Object.hasOwn(trips,k))return outing(s,k);
 if(id.startsWith('talk-')){
  const actor=id==='talk-garden'?'maison':id.slice(5);
  if(actor==='erpin'&&knowsFriend(s,actor))return outing(s,'cake');
  const said=speechLine(s.message),name=friendName(actor)??'겨우살이';
  const speaking=said?.name===name;
  return {actor:castRoster(s,true).ids.includes(actor)?actor:null,
   title:speaking?name+'의 목소리':name,
   body:speaking?said.body:castEntry(s,actor)};
 }
 if(Object.hasOwn(bosses,id)){
  const voice=bossWhisper(s);
  if(voice)return {title:'겨우살이의 전음',body:voice};
  return {title:bosses[id],body:'잠시 숨을 돌렸어. 방금 맞부딪친 순간을 기억해 두자.'};
 }
 if(!Object.hasOwn(rooms,id))return;
 const [title,body]=rooms[id];
 return {title,body:reached(s,id)?secrets[id]:body};
}
// Only mounted by the offline launcher's memory-only practice button.
// A nested lesson keeps its own pages until the player returns to this run.
export function mountPracticeNote($,art,id,showCast){
 const notes=$('notes'),panel=$('scenePaper'),photo=$('scenePhoto');
 const turn=$('sceneRead'),choose=$('sceneParty');
 let current;
 return (s,active,lesson)=>{
  const card=current=active&&practiceNote(s,id,lesson);
  notes.toggleAttribute('data-rehearsal',!!card);
  panel.hidden=!card;
  if(!card)return;
  $('sceneCaption').textContent=card.title;
  $('sceneLine').textContent=card.body;
  const painted=!!(card.key&&(card.kept||card.later||card.planned));
  $('sceneMark').hidden=painted;photo.hidden=!painted;
  panel.toggleAttribute('data-picture',painted);
  if(painted)illustrateLetter(photo,art,card,()=>card===current);
  choose.hidden=!card.choose;
  if(!choose.hidden)choose.textContent=s.spirit?friendName(s.spirit)+' · 바꾸기':'동행 고르기';
  turn.hidden=!card.letter&&!card.actor;
  if(!turn.hidden)turn.textContent=card.letter||'인물 보기';
  turn.onclick=()=>showCast(card.id||card.actor,card.key);
  choose.onclick=()=>showCast();
 };
}
