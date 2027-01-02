// Optional visits. One open promise per friend. The scenery, the ordinary
// Inspect action and the existing food inventory remain authoritative.
import {metSpirit} from './worldtree-spirits.js?v=spirits397';
import {apostles} from './worldtree-apostles.js?v=cast396';

export const friends=['erpin','naia','gabia','ifrit'];
// A friend counts what she did while waiting. Keep a single postponement
// personal and use the native Korean counter form up to the save limit.
function count(n){
 if(n===20)return '스무';
 const tens=['','열','스물','서른','마흔','쉰','예순','일흔','여든','아흔'];
 const units=['','한','두','세','네','다섯','여섯','일곱','여덟','아홉'];
 return tens[Math.floor(n/10)]+units[n%10];
}
export const trips={
 cake:{id:'erpin',room:'bakery',prop:'pastryTable',place:'빵집의 딸기 케이크',pin:'딸기 머리핀',
  ask:'내 이름 적힌 케이크 봤어? 빵집에서 같이 잘라 먹자. 딸기는… 가서 생각할래!',
  yes:'내가 먼저 가서 포크 두 개 챙겨 둘게!',wait:'그럼 은박지에 네 이름도 적어 둘게.',
  again:n=>n===1?'아까 넣어 둔 포크, 다시 꺼내도 돼? 네 것도 챙겼어!':
   '포크를 벌써 '+count(n)+' 번이나 꺼냈다 넣었어. 오늘은 진짜로 같이 먹는 거지?',
  rejoin:'잠깐, 포크 어디 넣었더라… 찾았다! 버터 건 이거!',
  remind:'에슈르한테 큰 접시도 빌렸어. 케이크 위에 내 이름 보이지?',
  action:'에르핀과 케이크 자르기',line:'딸기 하나씩! …왜? 나도 나눠 먹을 줄 알거든!',
  note:'에르핀이 케이크를 반으로 잘랐다. 커다란 딸기가 얹힌 접시를 슬쩍 내 쪽으로 밀어 줬다.',
  later:'오늘도 포크 두 개 챙겼어! 이번엔 네가 잘라 줄래?'},
 ripple:{id:'naia',room:'millRace',prop:'millCup',place:'물레 여울의 물받이',pin:'물방울 구슬',
  ask:'물레 밑에 물받이 있잖아. 거기 귀를 대면 내 목소리가 둘이 된대. 같이 들어 볼까?',
  yes:'네 쪽 귀는 비워 둬. 물소리 들려줄게.',wait:'그럼 물방울 하나만 먼저 보내 놓을게.',
  again:n=>n===1?'물레 앞에서 버터야, 하고 불러 봤어. 뭐라고 대답했게?':
   '버터야, 하고 '+count(n)+' 번 불렀더니 물이 네 이름을 외웠나 봐.',
  rejoin:'물레한테 진짜 버터 목소리도 들려주러 가자!',
  remind:'물레 아래 물받이에 귀를 대 봐. 내가 먼저 불러 볼게.',
  action:'나이아와 물소리 듣기',line:'버터야아… 야아… 어? 뒤에 건 내가 안 했는데?',
  note:'물방울마다 나이아 목소리가 들어 있었다. 나는 제일 작은 소리를 골라 유리구슬에 담았다.',
  later:'그 구슬, 귀에 대 봐. 아직도 버터라고 불러.'},
 lily:{id:'naia',room:'palaceGarden',prop:'fountain',place:'왕궁 안뜰의 샘',pin:'연잎 우산',
  ask:'안뜰에 흘려보낸 잎사귀가 아직도 빙글빙글 돈대. 같이 건져 줄래?',
  yes:'내가 샘물 쪽을 볼게. 버터는 잎사귀 쪽!',wait:'조금 더 헤엄치고 싶을지도 몰라.',
  again:n=>n===1?'아까 그 잎이 내 코앞에서 쏙 빠져나갔어. 반대쪽을 좀 막아 줄래?':
   '잎사귀랑 술래잡기해서 '+count(n)+' 번 졌어. 우리 둘이면 잡을 수 있을 텐데!',
  rejoin:'안뜰에서 만나자! 뒤쪽은 내가 막을게.',
  remind:'나무 그늘에 있는 샘에 손을 담가 봐.',action:'나이아와 잎새 건지기',
  line:'여기 있었네. 버터, 비 오면 내 옆으로 쏙 들어와!',
  note:'나이아가 커다란 잎을 기울여 줬다. 내 귀는 보송보송한데 자기 어깨는 다 젖었다.',
  later:'잎새 밑에 우리 둘이 딱 맞았지?'},
 pebble:{id:'gabia',room:'basaltRun',prop:'earthSpring',place:'동굴 안 바위틈의 샘',pin:'조약돌 꽃',
  ask:'너, 평평한 돌 잘 찾아? 바위틈에 샘이 있는데… 거기 돌탑이 자꾸 쓰러져.',
  yes:'아래는 내가 잡을게. 꼭대기는 네 몫이야.',wait:'응. 돌은 도망 안 가니까.',
  again:n=>n===1?'네가 올릴 납작한 돌 하나 남겨 뒀어. …만져 볼래?':
   '돌이 '+count(n)+' 개야. …네가 못 올 때마다 하나씩 남겨 뒀어.',
  rejoin:'제일 예쁜 건… 네 손으로 꼭대기에 올려 줘.',
  remind:'뜨거운 돌밭에서 물소리 나는 틈. 거기 샘 옆에 쌓자.',
  action:'가비아와 돌탑 쌓기',line:'…안 쓰러진다. 둘이 잡으니까.',
  note:'가비아가 받쳐 준 돌탑 위에 내 조약돌을 올렸다. 손을 놓고 나서도 한참을 나란히 서 있었다.',
  later:'돌탑 아직 그대로야. …가끔 보러 가.'},
 hush:{id:'gabia',room:'nave',prop:'kneeler',place:'큰 예배당의 방석',pin:'작은 돌종',
  ask:'예배당에서 돌 두 개를 맞부딪치면… 종이 대답한대. 잠깐 앉았다 갈까?',
  yes:'작은 소리니까 조용히 걷자.',wait:'그럼 돌 두 개만 따뜻하게 쥐고 있을게.',
  again:n=>n===1?'아까는 돌을 들었다가… 그냥 내려놨어. 너랑 같이 치고 싶어서.':
   '예배당에 '+count(n)+' 번 다녀왔어. …아직 돌은 안 쳤어.',
  rejoin:'이쪽이 조금 더 맑은 소리가 나. …네 거야.',
  remind:'예배당 방석 옆에서 돌 하나씩 들어 보자.',action:'가비아와 돌종 울리기',
  line:'톡. …들었어? 저렇게 먼 데서도 대답해.',
  note:'돌 두 개를 부딪쳤다. 가비아가 가만히 웃었다. 메아리가 돌아오기 전에 웃음소리를 들었다.',
  later:'오늘은 네가 먼저 돌을 쳐 봐.'},
 toast:{id:'ifrit',room:'bakery',prop:'bakeOven',place:'에슈르 빵집의 화덕',pin:'밤송이 단추',
  ask:'이 밤송이 좀 봐! 에슈르 화덕 빌려서 구워 볼까? 이번엔 안 태워!',
  yes:'군밤 냄새 맡고도 모른 척하기 없기!',wait:'치. 불 조절 연습이나 더 해 두지, 뭐.',
  again:n=>n===1?'아까 딱 하나 태웠어. …껍질만! 이번엔 진짜 잘 구울 수 있어!':
   '군밤 굽기 연습만 '+count(n)+' 번 했어. 이젠 눈 감고도 굽는다구!',
  rejoin:'네가 고른 밤부터 굽자. …눈은 뜨고 할게!',
  remind:'화덕 가까이 가 봐. 불은 딱 한 번만 붙일 거야.',
  action:'이프리트와 군밤 굽기',line:'앗 뜨거! …네 건 내가 불어 놨어. 아 해 봐!',
  note:'이프리트가 노릇한 밤을 내 쪽으로 밀었다. 까만 건 원래 자기가 제일 좋아하는 거란다.',
  later:'군밤? 이번에도 네 것부터 식혀 줄게!'},
 ember:{id:'ifrit',room:'refuge',prop:'cot',place:'피난처의 담요',pin:'잠든 불씨',
  ask:'피난처 담요가 축축하더라. 불씨 몇 개만 데려가자. …진짜 조금만!',
  yes:'내가 밤새 지킬 테니까 넌 먼저 자.',wait:'알았어. 불씨는 아직 내 손에 있어.',
  again:n=>n===1?'불씨들이 담요 앞에 줄 서 있어. 야, 밀지 마! …버터도 올 거지?':
   '불씨들을 '+count(n)+' 번이나 줄 세웠어. 버터가 와야 얘들이 얌전해진다니까!',
  rejoin:'버터도 간대! 얘들아, 담요 한쪽씩만 맡는 거야!',
  remind:'피난처 침상 옆에 서 봐. 담요가 마를 때까지만!',action:'이프리트와 담요 말리기',
  line:'하아암… 나 안 잤어! 눈으로 불씨를 덮어 준 거야!',
  note:'밤을 새우겠다던 이프리트가 먼저 졸았다. 나는 마른 담요를 반쯤 접어 어깨에 덮어 줬다.',
  later:'쉿. 여기 불씨들 다 잔다.'}
};
// Two forks. A third friend brings her own way to carry a bite.
// Only her identity belongs to the record. Swapping helpers later must
// never rewrite who was in the bakery, even after saving on another device.
const tasters={
 naia:{
  line:'나이아, 크림을 물에 띄우면… 어? 뜨네! 내 것도 해 줘!',
  note:'나이아가 물방울에 케이크 한 입을 띄웠다. 에르핀이 자기 접시를 통째로 내밀었다.',
  later:'나이아한테 물어봐 줄래? 케이크 한 판도 띄울 수 있나?'},
 gabia:{
  line:'접시는 두 개뿐인데… 가비아, 그 돌 씻은 거지?',
  note:'가비아가 납작한 돌을 내밀었다. 에르핀이 거기다 얹어 준 한 입이 내 조각만 했다.',
  later:'나도 가비아처럼 돌 접시 만들었어. 내 건 이만해!'},
 ifrit:{
  line:'이프리트, 크림은 굽지 마! …어? 냄새 좋다. 한 입만!',
  note:'이프리트가 크림 끝을 살짝 그슬렸다. 에르핀은 한 입만 달라면서 포크를 두 개나 들었다.',
  later:'크림에서 군밤 맛이 났어. 이프리트 또 안 오나?'}
};
export function tripStory(s,key){
 const guest=key==='cake'&&s.promises?.erpin?.guest;
 return guest&&Object.hasOwn(tasters,guest)?tasters[guest]:trips[key];
}
export const tripKeys=Object.keys(trips);
const routes=Object.fromEntries(friends.map(id=>[id,tripKeys.filter(k=>trips[k].id===id)]));
export const friendName=id=>apostles[id]?.name;
export const quietVisit=s=>!!s.expedition&&!s.watch&&!s.gauntlet&&s.hp>0&&!s.relicBoss?.hp&&!s.uros?.hp;
// A wall between two rooms can leave two *tiles* very close together.
// In that case use the live patrol's actual awareness, not just its range.
export function friendAlert(s,p=s.p){
 return s.foes.some(e=>{
  if(e.hp<=0)return false;
  const d=Math.hypot(e.p.x-p.x,e.p.y-p.y);
  return d<2.35||d<6&&(e.phase==='wind'||e.phase==='strike'||e.awareness?.mode==='hunt');
 });
}
// A visit and its drawing must agree about whether the friend is here.
// Normal rest/healing remains usable while the friend is taking cover.
export function takingCover(s,p=s.p){
 return !!(s.worn||s.melee||s.aimFace||s.clock<s.recoveryUntil||s.veilRush||
  s.clock-s.pickupAt<1.9||s.hook||s.leap||s.glide||s.motion?.dash||s.finisher||friendAlert(s,p));
}
export function knowsFriend(s,id){
 return !!s.expedition&&(id==='erpin'?!!(s.court.met||s.court.inside):metSpirit(s,id));
}
export function withFriend(s,id){
 return knowsFriend(s,id)&&(id==='erpin'||s.spirit===id);
}
// The first place is described by a friend. Only the player can put it
// on the map. Later invitations are for a place already visited in person.
function available(s,key){
 const t=trips[key];
 return !!t&&knowsFriend(s,t.id)&&(routes[t.id][0]===key||s.seen.has(t.room));
}
export function unpackPromises(s,raw){
 if(!raw||typeof raw!=='object'||Array.isArray(raw))return;
 const all={};
 for(const id of friends){
  const r=raw[id];
  if(!r||typeof r!=='object'||Array.isArray(r)||!knowsFriend(s,id))continue;
  const allowed=routes[id].filter(k=>available(s,k));
  const kept=[];
  for(const k of allowed){
   if(!s.seen.has(trips[k].room)||!Array.isArray(r.kept)||!r.kept.includes(k))break;
   kept.push(k);
  }
  const next=allowed.find(k=>!kept.includes(k));
  const data={};
  if(kept.length)data.kept=kept;
  if(id==='erpin'&&kept.includes('cake')&&metSpirit(s,r.guest))data.guest=r.guest;
  if(next&&r.plan===next)data.plan=next;
  if(next&&Number.isSafeInteger(r.later)&&r.later>0)data.later=Math.min(99,r.later);
  if(id!=='erpin'&&['apple','bun'].includes(r.treat)){
   data.treat=r.treat;
   if(r.watch===true)data.watch=true;
  }
  if(Object.keys(data).length)all[id]=data;
 }
 if(Object.keys(all).length)s.promises=all;
}
export function packPromises(s){
 if(!s.promises)return {};
 const promises={};
 for(const id of friends){
  const data=s.promises[id];
  if(data)promises[id]={...data,...(data.kept?{kept:[...data.kept]}:{})};
 }
 return Object.keys(promises).length?{promises}:{};
}
export function invitation(s,id){
 if(!knowsFriend(s,id))return;
 const r=s.promises?.[id],kept=r?.kept??[];
 return routes[id].find(k=>!kept.includes(k)&&available(s,k));
}
export function keepsake(s,id){return s.promises?.[id]?.kept?.at(-1);}
export function recollection(s,id){
 const key=keepsake(s,id);
 return key&&tripStory(s,key).later;
}
export function openPage(s,id){
 return s.promises?.[id]?.plan??invitation(s,id)??keepsake(s,id);
}
export function pendingHere(s,id,scene=s.scene){
 const key=s.promises?.[id]?.plan;
 return key&&trips[key].room===scene?key:null;
}
export function visitAt(s,prop){
 if(!prop||!quietVisit(s))return;
 for(const id of [s.spirit,'erpin']){
  const key=pendingHere(s,id);
  if(key&&trips[key].prop===prop.kind&&!takingCover(s))return key;
 }
}
function record(s,id){
 const all=s.promises??={};
 s.revision++;
 return all[id]??={};
}
function moment(s,id,what,at,key,life=4){
 s.events.push({type:'visit',id,what,key,at:{x:at.x,y:at.y},t:s.clock,scene:s.scene,life});
}
// Validate the exact offer again on click. Switching helpers suspends
// a plan, and never silently accepts, declines or completes another one.
export function answer(s,id,key,yes){
 if(!key||!quietVisit(s)||!withFriend(s,id)||s.promises?.[id]?.plan||invitation(s,id)!==key||typeof yes!=='boolean')return false;
 const r=record(s,id);
 if(yes)r.plan=key;
 else r.later=Math.min(99,(r.later??0)+1);
 moment(s,id,yes?'yes':'wait',s.p,key);
 return true;
}
export function keepPromise(s,prop){
 const key=visitAt(s,prop);if(!key)return;
 const {id}=trips[key],r=record(s,id);
 (r.kept??=[]).push(key);
 if(key==='cake'&&metSpirit(s,s.spirit))r.guest=s.spirit;
 delete r.later;delete r.plan;
 moment(s,id,'kept',prop,key,5);
 return key;
}
export function rememberSnack(s,food){
 if(!s.spirit||!['apple','bun'].includes(food)||!quietVisit(s)||!withFriend(s,s.spirit))return;
 const id=s.spirit;
 const r=record(s,id);
 r.treat=food;r.watch=true;
 moment(s,id,'share',s.p,food,2.4);
}
// One thank-you at an ordinary recovery. Never replace the first medicine,
// a story line, an empty spring, a fulfilled promise, or the healing itself.
const quietSeats=new Set(['cot','hutBed','millCup','earthSpring','kneeler','fountain','bakeOven','sickCot']);
export function takeWatch(s,prop,gain){
 const id=s.spirit,r=s.promises?.[id];
 if(!(gain>0)||!r?.watch||!quietSeats.has(prop?.kind)||!quietVisit(s)||takingCover(s))return;
 const food=r.treat==='bun'?'우유빵':'사과';
 const thanks={
  naia:food+' 나눠 줬잖아. 이젠 내가 망볼게! …물한테도 부탁했어.',
  gabia:'['+food+' 반쪽, 고마웠어. …발소리는 내가 들을게.]',
  ifrit:food+' 잘 먹었다! 네가 쉬는 동안은 내가 지킨다구!'
 };
 delete r.watch;s.revision++;
 moment(s,id,'watch',prop,r.treat,4.4);
 return friendName(id)+'　“'+thanks[id]+'” 체력 +'+gain;
}
