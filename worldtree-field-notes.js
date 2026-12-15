import {rubbleNote,freeWater} from './worldtree-river.js?v=gather341';
import {secretObservation} from './worldtree-secrets.js?v=weave339';

// Observations are local. The notebook never needs to inspect an unseen
// room, search the world graph or name an undiscovered side reward.
const scents={
 staff:'불빛을 받은 꽃잎이 기지개를 켜.',
 bow:'갈라진 양쪽 턱에 똑같은 깃 무늬가 있어.',
 sword:'쪼개진 돌 사이로 비스듬한 홈이 보여.',
 rope:'움직이는 판자 끝에 놋쇠 고리가 달렸어.',
 shroud:'눈이 감길 때면 그 아래로 긴 그림자가 져.',
 crown:'금빛이 유리 면에 닿으면 각도가 달라져.'
};
function chamber(s,{id,part,device}){
 const d=s.dungeons,on=seal=>d.seals.has(id+'-'+seal);
 switch(part){
  case 'entry':return d.keys.has(id)?'열쇠와 문고리에 같은 흠집이 나 있어.':'문지기가 한 발 움직일 때마다 상자 안에서도 짤랑 소리가 나.';
  case 'hall':return on('east')&&on('west')?'양쪽의 빛이 한곳에 모였어.':on('passage')?'닫혀 있던 회랑에서 바람이 불어와.':scents[id];
  case 'west':return on('west')?'벽을 타고 건너방까지 빛이 번졌어.':scents[device?.tool];
  case 'guard':return '문마다 서로 다른 발자국이 남았어.';
  case 'treasure':return s.owned.includes(id)?scents[id]:'빈 자리인 줄 알았는데… 먼지 속에서 반짝여.';
  case 'practice':return on('practice')?'갈림방의 소리가 바로 곁에서 들려.':scents[id];
  case 'east':return on('east')?'갈림방에서 빗장 소리가 났어.':scents[id];
  case 'ante':return d.master.has(id)?'아주 큰 열쇠네. 안쪽에서 누군가 기다리고 있어.':'상자 안에서 묵직한 쇳소리가 들려.';
  case 'boss':return d.cleared.has(id)?'바깥 공기 냄새가 나.':'저 아이도 보물의 힘을 쓰고 있어. 버터가 본 적 있는 빛이야.';
 }
}
export function clockNote(s,taut){
 if(s.latches.has('main'))return '시간문의 빗장이 올라간 채 멈췄다.';
 if(Number.isFinite(s.pinAt))return '셔터가 올라가면서 쇠줄이 팽팽해진다.';
 if(taut)return '발판이 가벼워졌다. 세 불씨가 빠르게 꺼진다.';
 if(s.rig.open)return '셔터가 올라가며 발판 아래 쇠줄이 늘어졌다.';
 if(s.rig.exposed)return '창살 너머 금 간 제동핀이 떨린다.';
 return '발판에 연결된 쇠줄이 바닥을 타고 권양기까지 이어진다.';
}
export function fieldNote(s,map,taut){
 const r=s.root,w=s.witch;
 if(map.relicDungeon)return chamber(s,map.relicDungeon)??'불빛이 돌벽에 어른거려.';
 if(map.secret)return secretObservation(s);
 switch(s.scene){
  case 'witch':return r.home?'우리, 다음엔 그냥 같이 책을 읽자.':r.ending?'낯익은 등불이야. 버터가 처음 뛰어나온 자리야.':!s.expedition.bloom?'모든 가시 끝에 작은 꽃눈이 달렸어.':s.water.rubble?'계단 아래에서 익숙한 잉크 냄새가 나.':rubbleNote(s);
  case 'hub':return r.ending?'광장에 햇빛이 돌아왔어.':s.veil.latch?'왕궁의 천막이 늪에서 보던 천이랑 닮았어.':'사람들이 오가던 광장이야. 요즘은 수레 자국만 남았어.';
  case 'southwall':return '돌길이 흙길로 바뀌는 데서 작은 발자국이 뒤섞여.';
  case 'freightCut':return '물소리 사이로 쇠바퀴 구르는 소리가 섞여.';
  case 'works':return s.latches.has('main')||s.expedition.formerMill?'멎어 있던 물레에서 물방울이 튀어.':'두 작업구의 사슬이 땅속에서 연결돼 있어.';
  case 'entry':return clockNote(s,taut);
  case 'cache':return s.rig.docked?'하역장 저울에 실린 광차가 문을 받치고 있어.':'낡은 선로 위에 바퀴가 한 쌍뿐이야. 바닥에 난 자국은 두 갈래인데.';
  case 'netiHut':case 'netiStore':return '아주 큰 생활 도구 사이에 손바닥만 한 장난감이 남았어.';
  case 'gallery':case 'falls':case 'millRace':return scents.bow;
  case 'lake':case 'hearth':return freeWater(s,s.scene)?'물살이 멎었어. 돌추가 홈에 꼭 맞네.':s.scene==='hearth'?'내가 살던 곳 입구에도 저 불꽃이 있었어. 열기가 느껴져.':'물방울을 새긴 돌추야. 바퀴 자국이 꺾이는 곳이 있네.';
  case 'gabiaHall':case 'basaltRun':return '모래에 파인 긴 자국이 딱 바위 앞에서 끝나.';
  case 'stackroom':return '책장 발치에 서로 다른 방향으로 긴 흠집이 났어.';
  case 'archiveHall':case 'rainStacks':case 'letterpress':return '회랑의 양쪽 벽 너머에서 물소리와 철컥이는 소리가 들려.';
  case 'firstLeaf':return '혼자 펼쳐지는 책에 빨간 끈이 남았어.';
  case 'ashmarket':case 'rootLift':return scents.rope;
  case 'belfry':return w.ties.has('bell')?'큰 종이 울릴 때마다 계단 아래 작은 종이 따라 울려.':scents.rope;
  case 'reedgate':return w.ring?'안개 속에서도 두 종소리가 또렷해.':w.ties.has('reeds')&&!w.ties.has('bell')?'웅웅 울리던 큰 종소리가 들리지 않아.':'판자 아래의 가느다란 줄이 종에 매달려 있어.';
  case 'watchmere':return s.veil.latch?'물문이 열리니 둑 너머의 왕궁까지 보여.':scents.shroud;
  case 'loomhouse':return '실이 다니던 길만 마룻바닥이 반질반질해.';
  case 'throneHall':return s.owned.includes('crown')?scents.crown:'에르핀 옆에 케이크가 셋이나 떠다녀. 그림자를 드리우면 잠깐 흐려져.';
  case 'sunPorch':return s.court.glass?'회랑 아래 물받이에 금빛이 고였어.':'아까운 햇빛이 그냥 벽에 부딪히고 있어.';
  case 'palaceGarden':return s.court.procession?'잎과 씨앗이 나란히 빛나.':s.court.glass?'수레 유리에 비친 잎맥이 두 갈래로 갈라져.':'유리잎 위에 먼지가 쌓였어. 볕이 안 들어온 지 한참 됐나 봐.';
  case 'nave':return r.altar?'제단 밑에서 물소리가 나.':'빛이 모이는 자리마다 잎이 하나씩 새겨져 있어.';
  case 'rootCellar':return r.shown?'움직이는 돌의 코를 따라 물줄기가 나뉘어.':'말라붙은 샘에서 처음 보던 꽃망울이 보여.';
  case 'emberway':return r.crossed?'재 너머에서도 활시위 소리가 또렷해.':s.expedition.ash?scents.bow:'검은 천의 그늘에선 불씨가 파랗게 식어.';
  case 'heartwell':return r.defeated?'조용해졌네. 한가운데서 아주 작은 잎이 돋았어.':'저 금빛은 왕궁에서 본 빛이야. 땅에 박힌 가시에는 고리가 달렸어.';
  default:return map.name+'에서 들리는 소리가 지팡이 너머까지 전해져.';
 }
}

// Name a chapter from events that have already happened. Even the picture
// on the page comes from the last treasure actually held.
export function chapterSeen(s,map){
 const r=s.root,hand=s.owned.at(-1);
 const title=r.home?'버터의 귀환':r.ending?'다시 만날 약속':r.defeated?'세계수의 새눈':
  r.crossed?'활시위 소리':r.altar?'뿌리 아래의 불씨':s.court.procession?'빛이 닿은 제단':
  hand==='crown'?'왕궁에 비친 햇살':s.veil.latch?'물안개 너머':hand==='shroud'?'고요한 방죽':
  hand==='rope'?'두 개의 종':s.water.rubble?'타다 남은 책':hand==='sword'?'바위에 난 홈':
  s.returned?'물레가 돌아가는 소리':hand==='bow'?'시간문의 쇠줄':s.rig.docked?'묻힌 집':
  s.expedition.bloom?'멈춰 선 광차':'겨우살이의 등불';
 return {title,image:r.defeated?'bud':r.crossed?'uros':hand??'staff',place:map.name.split(' · ')[0]};
}
