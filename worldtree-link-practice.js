import {game,blocked} from './worldtree-journey.js?v=vault360';
import {observeFoe} from './worldtree-foe-awareness.js?v=gather341';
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
 delay:.62,keys:'SZZ',hint:'느낌표 옆에 금빛이 보이면 새총을 쏘고, 돌아온 도토리를 두 번 받아쳐요.'
}));
// In the final yard drill the second patrol is free to rush in from
// behind. It uses its ordinary route and can hurt Butter.
parries.push({...parries[1],id:'parry-cross',title:'양쪽 반격',x:14,y:7,face:'right',
 delay:.8,cross:'yard',hint:'드론의 공격을 끊고 한 번 튕겨요. 등 뒤에서 달려들면 피하고 반격해요.'});
// The same two groups can be found in the campaign. The live orchard
// starts on the ordinary .8 s patrol clock. No practice-only damage or HP.
const orchard={chain:true,tool:'staff',scene:'southwall',x:7,y:8,face:'up',keys:'ZZZZ'};
export const chains=[
 {...orchard,id:'chain',title:'이어치기',guided:true,delay:2.6,
  hint:'방향을 놓고 공격을 꾹 누르면 제자리 연사, 한 번 더 톡 누르면 파고들기.'},
 {...orchard,id:'chain-fast',title:'성벽길 실전',delay:.8,
  hint:'이번엔 멈추지 않아요. 하나를 잡고 뒤쪽 둘까지 이어쳐요.'},
 {id:'chain-bat',chain:true,bat:true,title:'늪의 광전사',tool:'sword',scene:'reedgate',x:4,y:11,face:'right',keys:'ZZZZ',delay:4.6,
  hint:'루파루를 벤 뒤에도 공격을 계속 누르면 광전사에게 도토리를 되받아쳐요.'}
];
export const spiritTrials=[
 {spirit:'ifrit',hint:'공격을 꾹 누르면 첫 도토리에 이프리트의 불씨가 붙어요.'},
 {spirit:'naia',hint:'끝까지 공격을 꾹! 나이아가 샘물을 보내 줘요.'},
 {spirit:'gabia',hint:'공격을 꾹 누르다가 돌방패가 보이면 손을 떼세요.'}
].map(a=>({...chains[2],...a,id:'chain-help-'+a.spirit,title:'정령의 응원',delay:.8}));
// The spring and the stone hall precede the sword. Practice there should
// use the familiar orchard, the player's staff and the slingshot only.
export const orchardTrials=[
 {spirit:'naia',hint:'공격을 계속 누르면 두 적에게서 샘물을 한 모금씩 받아요.'},
 {spirit:'gabia',hint:'돌방패가 생기면 손을 떼고 동석의 공격을 기다려 보세요.'}
].map(a=>({...orchard,...a,tool:'bow',carry:'staff',id:'chain-orchard-'+a.spirit,title:'성벽길 응원',delay:.8}));
// Only the first encounter waits on the live tell. The next two run
// at field speed and reuse that same input against different threats.
export const replies=[
 {id:'reply',reply:'paw',guided:true,title:'첫 반격',scene:'southwall',x:12,y:4,face:'down',tool:'staff',
  hint:'발밑 별이 빛날 때 피하고, 스친 순간 공격해요.'},
 {id:'reply-pulse',reply:'pulse',title:'드론 되치기',scene:'relic-bow-east',x:6,y:10,face:'right',tool:'bow',
  hint:'탄을 피하고 공격을 꾹 눌러 도토리를 돌려보내요.'},
 {id:'reply-book',reply:'book',title:'책등 베기',scene:'firstLeaf',x:16,y:8,face:'up',tool:'sword',
  hint:'책이 떨어질 때 제자리에서 피하고 검으로 받아쳐요.'}
];
const byTrial=new Map([...replies,...orchardTrials,...spiritTrials,...chains,...parries,...links,...rallies,...cup].map(l=>['link-'+l.id,l]));
export const linkTrial=id=>byTrial.get(id);
export const linkFor=tool=>({staff:'parry',rope:'drive',shroud:'shade',crown:'light'})[tool]??'wind';
export function linkRun(l){
 const owned=TREASURES.slice(0,TREASURES.findIndex(t=>t.id===l.tool)+1).map(t=>t.id);
 if(l.reply){
  const earned=owned.slice(1),book=l.reply==='book';
  return game({v:1,intro:3,scene:l.scene,p:{x:l.x,y:l.y},face:l.face,owned,equipped:l.tool,
   dungeons:{earned,cleared:book?earned:[]},water:{rubble:book},archive:{water:book,print:book,clasps:book?1:0}
  },{campaign:true});
 }
 const s=game({v:1,intro:3,scene:l.scene,p:{x:l.x,y:l.y},face:l.face,owned,equipped:l.carry??l.tool,previous:l.previous,
  dungeons:{cleared:owned,earned:owned,master:owned},lanternOn:true,returned:true,
  water:{spring:true,hearth:1,lake:3,rubble:true,letter:true},
  ...(l.spirit?{spirit:l.spirit,earth:{met:true}}:{}),
  witch:{shelf:'right',ties:['bell','reeds','rootspan'],ring:true},
  veil:{stitches:3,hemmed:true,reached:true,latch:true},court:{met:true,inside:true,glass:true,procession:true},
  root:{altar:true,shown:true,valve:'north',cooled:true,crossed:true},latches:['main','practice']
 },{campaign:true});
 if(l.pitch)s.cupPitches=l.pitch;
 if(l.spirit)s.hp-=2;
 for(const e of s.foes){
  e.until=s.clock+(l.interrupt&&e.id!==l.interrupt&&e.id!==l.cross?6:l.delay??6);
  // A frozen start has no idle tick. Let the patrol see Butter before a
  // delayed first frame can include both the opening hit and first sight.
  if(l.chain)observeFoe(s,e,s.p,p=>blocked(s,p),e.p);
 }
 return s;
}
