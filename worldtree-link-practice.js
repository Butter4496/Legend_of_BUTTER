import {game} from './worldtree-journey.js?v=vault360';
import {TREASURES} from './worldtree-journey-world.js?v=gather341';

// Each exercise loads the real room with the equipment available at that
// chapter. Only the first patrol delay changes to let the player read.
export const links=[
 {id:'wind',title:'바람 추격',tool:'bow',scene:'southwall',x:4,y:7,face:'right',keys:'VZ',
  hint:'돌진으로 날린 적이 땅에 떨어질 때 바람으로 한 번 더 쳐요.',result:'착지하는 적을 바람으로 맞혔어요.'},
 {id:'drive',title:'몰아베기',tool:'rope',scene:'reedgate',x:8,y:11,face:'left',keys:'XVZ',
  hint:'팽팽한 줄을 잡고 함께 밀어요. 벽에 몰면 더 아파요.',result:'묶은 채로 밀어서 벴어요.'},
 {id:'reel',title:'되당기기',tool:'rope',scene:'southwall',x:4,y:7,face:'right',keys:'VXZ',
  hint:'먼저 날리고 줄을 걸어요. 떨어지기 전에 당기면 바닥에 부딪히지 않아요.',result:'날린 적을 끌어와 벴어요.'},
 {id:'shade',title:'그림자 기습',tool:'shroud',scene:'foot',x:10,y:6,face:'left',keys:'XVZ',
  hint:'적 뒤에 빈칸이 있을 때 숨어서 파고들면 등을 노릴 수 있어요.',result:'등 뒤에서 두 배로 쳤어요.'},
 {id:'silk',title:'그늘 매듭',tool:'shroud',previous:'rope',scene:'reedgate',x:8,y:11,face:'left',keys:'XCXZ',
  hint:'수의를 여미고 밧줄로 교체해 당겨요. 보랏빛 매듭 하나에 기습이 실려요.',result:'보랏빛 매듭을 단 적에게 두 배의 피해를 줬어요.'},
 {id:'light',title:'빛 반격',tool:'crown',scene:'heartwell',x:12,y:10,face:'up',keys:'XZ',
  hint:'금빛 탄을 돌려보내고 빛이 닿은 적을 향해 쳐요. 한 번만 멀리 닿아요.',result:'되비친 빛을 따라 지팡이가 닿았어요.'}
];
// An optional batting course uses the same three openers in approach
// lanes where enough unshielded enemies remain for all three contacts.
export const rallies=[
 {id:'rally',move:'wind',title:'도토리 랠리',delay:1.8,
  hint:'돌진으로 띄우고 도토리가 반짝일 때마다 공격! 세 번 받아치면 홈런이에요.'},
 {id:'rally2',move:'drive',title:'정비교 강타',scene:'gallery',x:15,y:8,face:'right',delay:5,
  hint:'밧줄로 끌고 돌진해 보세요. 뒤에 남은 동석을 도토리로 맞혀요.'},
 {id:'rally3',move:'silk',title:'돌길의 매듭',scene:'highpass',x:9,y:12,face:'up',delay:1.3,
  hint:'수의를 여민 채 밧줄로 바꿔 당겨요. 광전사가 달려들기 전에 홈런!'}
].map(round=>({...links.find(l=>l.id===round.move),...round}));
// In the optional cup the same three openings lead to different pitches.
// Times are measured from enemy contact, independent of flight distance,
// frame rate or menu pauses. No change to campaign health or hit windows.
const pitches=[
 [.56,.79,.49], // let the second one float
 [.46,.46,.81], // a pair of low returns, then a high lob
 [.78,.48,.43]  // wait for the first one, then two quick finishes
];
export const cup=rallies.map((l,i)=>({...l,id:l.id+'-cup',pitch:pitches[i],
 title:['황금 랠리','정비교 속구','돌길 결승'][i],lane:i}));
// Optional first lesson for the starter weapon. Both versions use the
// same positions, patrol AI, pellet, timings and unmodified two returns.
export const parries=[true,false].map(guided=>({
 id:guided?'parry':'parry-fast',title:guided?'새총 반격':'새총 반격 실전',
 tool:'staff',scene:'works',x:17,y:10,face:'up',interrupt:'yard-drone',guided,
 delay:.62,keys:'SZZ',hint:'드론이 조준할 때 새총으로 끊고, 돌아온 도토리를 두 번 받아쳐요.'
}));
// In the final yard drill the second patrol is free to rush in from
// behind. It uses its ordinary route and can hurt Butter.
parries.push({...parries[1],id:'parry-cross',title:'양쪽 반격',x:14,y:7,face:'right',
 delay:.8,cross:'yard',hint:'드론의 공격을 끊고 한 번 튕겨요. 등 뒤에서 달려들면 피하고 반격해요.'});
export const linkTrial=id=>parries.find(l=>'link-'+l.id===id)??links.find(l=>'link-'+l.id===id)??rallies.find(l=>'link-'+l.id===id)??cup.find(l=>'link-'+l.id===id);
export const linkFor=tool=>({staff:'parry',rope:'drive',shroud:'shade',crown:'light'})[tool]??'wind';
export function linkRun(l){
 const owned=TREASURES.slice(0,TREASURES.findIndex(t=>t.id===l.tool)+1).map(t=>t.id);
 const s=game({v:1,intro:3,scene:l.scene,p:{x:l.x,y:l.y},face:l.face,owned,equipped:l.tool,previous:l.previous,
  dungeons:{cleared:owned,earned:owned,master:owned},lanternOn:true,returned:true,
  water:{spring:true,hearth:1,lake:3,rubble:true,letter:true},
  witch:{shelf:'right',ties:['bell','reeds','rootspan'],ring:true},
  veil:{stitches:3,hemmed:true,reached:true,latch:true},court:{met:true,inside:true,glass:true,procession:true},
  root:{altar:true,shown:true,valve:'north',cooled:true,crossed:true},latches:['main','practice']
 },{campaign:true});
 if(l.pitch)s.cupPitches=l.pitch;
 for(const e of s.foes)e.until=s.clock+(l.interrupt&&e.id!==l.interrupt&&e.id!==l.cross?6:l.delay??6);
 return s;
}
