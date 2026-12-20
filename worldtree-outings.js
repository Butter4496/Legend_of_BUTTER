import {SECRET_PORTS} from './worldtree-secret-fields.js?v=secrets313';
import {REFINEMENTS} from './worldtree-treasure-growth.js?v=weave339';

// Existing, quiet landings. Only a place visited on foot is a destination.
// These are seats for the epilogue, never puzzle exits, roads or new latches.
export const STOPS=[
 {id:'witch',name:'겨우살이',x:11,y:8,face:'up',
  note:'지팡이를 처음 건네던 자리야. 여기서 같이 바람을 쐬자.'},
 {id:'hub',name:'에르피엔',x:12,y:15,face:'up',relic:'bow',
  note:'남쪽 성벽길에서 경첩 소리가 났어. 풀잎이 한쪽으로만 누운 곳이었는데…'},
 {id:'netiHut',name:'묻힌 옛집',x:11,y:12,face:'up',relic:'staff',
  note:'옛집 밖은 해도 안 드는데, 돌 틈에서 따뜻한 빛이 새어 나와.'},
 {id:'gabiaHall',name:'가비아의 동굴',x:5,y:13,face:'up',relic:'sword',
  note:'정령산의 무너진 돌길에 금이 길게 간 바위가 있대. 그 앞에만 돌가루가 소복하더라.'},
 {id:'refuge',name:'피난처',x:12,y:12,face:'up',
  note:'약초 냄새가 나더라. 포셔도 무사한지 궁금해.'},
 {id:'witchCourt',name:'마녀 왕궁',x:20,y:8,face:'left',relic:'rope',
  note:'종각에 매달린 해진 끈 말이야. 끝에 달린 놋쇠 고리는 어디랑 이어질까?'},
 {id:'loomhouse',name:'세 유령의 재봉소',x:5,y:12,face:'up',relic:'shroud',
  note:'왕궁 뒤 둑길에 바람이 멎어도 팔랑거리는 담쟁이가 있어. 천처럼 부드러웠어.'},
 {id:'throneHall',name:'요정 왕궁',x:20,y:7,face:'left',relic:'crown',
  note:'채광 회랑의 먼지 낀 유리에 햇빛이 비쳤어. 발밑에 가느다란 홈도 보이더라.'}
];
export const letterReady=s=>!!(s.root?.home&&s.root.ending&&s.root.defeated&&s.owned.includes('crown'));
export const visitedStops=s=>letterReady(s)?STOPS.filter(stop=>s.seen.has(stop.id)):[];
export function stopNote(s,stop){
 const key=stop.relic;
 if(key&&s.upgrades.has(key))return SECRET_PORTS[key].name+'에서 얻은 「'+REFINEMENTS[key].name+'」, 잘 쓰고 있지?';
 if(key&&s.secrets.found.has(key))return SECRET_PORTS[key].name+' 입구가 열려 있어. 안에 남은 것도 궁금해.';
 if(stop.id==='refuge'&&s.seen.has('dispensary'))return '포셔가 피난처 옆에 약방을 열었어. 그쪽은 늘 약초 향이 나.';
 return stop.note;
}
export function outingBlock(s){
 if(!letterReady(s))return '겨우살이에게 돌아간 뒤에 펼칠 수 있어요.';
 if(!STOPS.some(stop=>stop.id===s.scene))return '목록에 있는 쉼터에서만 출발할 수 있어요.';
 if(s.thread||s.tether||s.focus||s.worn)return '먼저 쓰던 보물을 거둬 주세요.';
 if(s.motion||s.finisher||s.hook||s.glide||s.leap||s.inFlight||s.dashLeft||s.attackReady>s.clock||
    s.recoveryUntil>s.clock||s.foes.some(e=>e.hp>0))return '발을 멈추고 잠시 쉰 뒤에 출발해요.';
 return '';
}
export function outingDoor(s,to){
 if(to===s.scene||outingBlock(s))return null;
 const stop=visitedStops(s).find(v=>v.id===to);
 return stop?{to,outing:true,arrive:{x:stop.x,y:stop.y},arriveFace:stop.face}:null;
}
