import {pouch,seated,west} from './worldtree-cargo.js?v=lane336';
import {STONE_CAPACITY,STONE_PACK} from './worldtree-journey-forage.js?v=gather341';
import {maxHealth} from './worldtree-health.js?v=dungeons293';
import {contacts} from './worldtree-yard.js?v=circuit142';
import {same,shift,DIRECTIONS} from './worldtree-world.js?v=relic23';
import {SOUTH_FIELD,distanceToCourse} from './worldtree-openfield-layout.js?v=purpose316';

export const roadKey=(a,b)=>a<b?a+'~'+b:b+'~'+a;
export const TRAILS=[
 {ends:['hub','works'],stops:['hub','southwall','freightCut','works']},
 {ends:['works','falls'],stops:['works','millRace','falls']},
 {ends:['hub','marsh'],stops:['hub','fenroad','reedgate']}
];
const lanes=new Map();
for(const path of TRAILS){
 path.steps=path.stops.slice(1).map((id,i)=>roadKey(path.stops[i],id));
 for(const key of path.steps)lanes.set(key,path);
}
const shortLane=roadKey('southwall','works');
export const FREIGHT_SPAN={left:10,right:14,lane:5};
export const freightGap=p=>p.y===FREIGHT_SPAN.lane&&p.x>FREIGHT_SPAN.left&&p.x<FREIGHT_SPAN.right;
export const lostWalk=p=>p.y===9&&p.x>=10&&p.x<=14;
export const millDeck=p=>p.y===7&&p.x>=9&&p.x<=14;
export const orchardBridge=p=>p.y===8&&p.x>=9&&p.x<=13;
export const yardCrossing=p=>p.y>=11&&p.y<=12&&p.x>=10&&p.x<=14;

export const waterways={
 southwall:SOUTH_FIELD.river,
 freightCut:[[11,-2],[12.1,3.1],[11.8,6.5],[12.4,9],[12,12.7],[12.7,18.8]],
 millRace:[[-1,5.7],[5.5,8.6],[9.2,9.1],[11.6,10.2],[13.4,10.2],[18.5,7.7],[26,5.8]]
};
export const streamWidth={southwall:SOUTH_FIELD.width,freightCut:111,millRace:132};
export function streamDistance(id,x,y){
 return distanceToCourse(waterways[id],x,y);
}

export function trailFields(scene,exit,prop){
 return {
  southwall:scene('southwall','에르피엔 · 남쪽 성벽길','hub',
   [[10,2,14,4],[8,4,14,6],[5,5,10,8],[4,7,8,11],[5,10,8,13],[8,10,10,12],[8,7,9,9],[9,8,13,8],
    [13,7,16,10],[13,9,19,11],[17,11,21,13],[14,4,18,5],[17,5,20,7],[18,7,21,10],[16,9,20,11]],
   [exit(12,2,'hub',[12,14],'up','에르피엔 광장'),exit(21,12,'freightCut',[3,9],'right','모나티엄 화물 수로'),
    exit(6,13,'works',[4,8],'down','발굴장 화물 샛문',{trail:'wicket'})],
   [],
   {trail:true,spawn:{x:12,y:3}}),
  freightCut:scene('freightCut','모나티엄 · 화물 수로','works',
   [[2,8,6,10],[4,7,8,10],[9,9,9,9],[6,5,9,8],[8,4,10,6],[10,5,14,5],[14,4,17,5],[15,3,17,5],
    [5,9,8,12],[7,10,10,13],[10,11,14,12],[14,9,18,13],[16,8,20,10],[17,11,21,14],[20,7,21,9]],
   [exit(4,7,'switchyard',[21,3],'up','검수 선로 연락교',{yard:true}),exit(2,9,'southwall',[20,12],'left','에르피엔 남쪽 성벽길'),exit(20,14,'works',[12,2],'down','모나티엄 발굴 공사장'),exit(21,7,'cache',[5,11],'up','지하 화물 승강기',{freight:true})],
   [prop('freightBrake',16,4,'도르래의 돌림통'),prop('workTicket',8,10,'하역 작업표 살피기')],
   {trail:true,spawn:{x:3,y:9}}),
  millRace:scene('millRace','정령산 길목 · 물레 여울','works',
   [[18,8,22,11],[15,7,19,10],[13,6,16,9],[9,7,14,7],[5,5,9,8],[2,4,6,7],
    [4,8,7,11],[6,10,10,13],[9,12,15,13],[14,10,18,13],[17,9,20,11]],
   [exit(22,10,'works',[2,6],'right','모나티엄 발굴장'),exit(2,6,'falls',[21,10],'left','정령산 대폭포')],
   [prop('millCup',6,8,'물레의 물받이'),prop('trailCairn',17,9,'대폭포를 가리키는 돌무더기')],
   {trail:true,spawn:{x:21,y:10}}),
  fenroad:scene('fenroad','유령 늪 외곽 · 등불 나루','hub',
   [[2,10,6,13],[5,8,9,12],[7,6,11,9],[9,6,14,7],[13,5,17,8],[16,4,21,6],[19,3,22,6],
    [6,11,11,13],[10,12,15,13],[14,10,18,12],[17,7,19,11],[18,5,20,8],[15,8,16,10]],
   [exit(2,11,'hub',[21,4],'left','에르피엔 외곽'),exit(22,4,'reedgate',[3,10],'right','유령 늪의 나무길')],
   [prop('ferryLamp',8,8),prop('reedBoat',14,10,'풀로 엮은 나룻배'),prop('ferryRing',20,5,'끝이 닳은 뱃고리')],
   {trail:true,spawn:{x:3,y:11}})
 };
}

export function trailState(old,alreadyReturned){
 const steps=new Set(Array.isArray(old?.steps)?old.steps.filter(key=>lanes.has(key)||key===shortLane):[]);
 // Preserve retired plank/lantern-route flags in v1 saves; neither grants a route.
 return {steps,orchardSpan:old?.orchardSpan===true,oreChute:old?.oreChute===true,breach:old?.breach===true,roller:old?.roller===true,contacts:contacts(old?.contacts),wicket:old?.wicket===true||!old&&alreadyReturned,lantern:old?.lantern===true};
}
export const packTrails=trails=>({...trails,steps:[...trails.steps]});
export function travelTrail(s,from,to){
 const key=roadKey(from,to),path=lanes.get(key);
 if(!path&&key!==shortLane)return false;
 s.trails.steps.add(key);
 if(key===shortLane)s.roads.add(roadKey('hub','works'));
 else if(path.steps.every(step=>s.trails.steps.has(step)))s.roads.add(roadKey(...path.ends));
 return true;
}
export function trailSolid(s,p,jumping=false,airborne=s.leap){
 if(s.scene==='freightCut')return freightGap(p)&&!(airborne&&jumping);
 return false;
}
export function trailJump(s,[dx,dy],distance){
 const {left,right,lane}=FREIGHT_SPAN;
 if(s.scene!=='freightCut'||s.p.y!==lane||dy!==0)return false;
 return s.p.x===left&&s.p.x+dx*distance===right||s.p.x===right&&s.p.x+dx*distance===left;
}
export function trailInteract(s,o,notify){
 switch(o.kind){
 case 'freightBrake':
  if(!s.trails.wicket){s.trails.wicket=true;s.revision++;s.events.push({type:'wicket',at:o,t:s.clock});
   notify(s,'돌림통의 걸쇠를 풀자 쇠줄이 팽팽해졌다. 발굴장과 성벽 사이의 화물 샛문이 들렸다.',4.5);}
  else notify(s,'걸쇠가 위에 물렸다. 양쪽 끝의 화물 샛문이 열려 있다.');
  return true;
 case 'millCup':s.hp=maxHealth(s);s.revision++;s.events.push({type:'millWater',at:o,t:s.clock});notify(s,'물레가 작은 홈통에 맑은 물을 부었다. 버터가 두 손에 받아 마셨다. 체력이 찼다.');return true;
 case 'workTicket':{
  const bonus='짱돌 주머니  '+STONE_CAPACITY+' → '+(STONE_CAPACITY+STONE_PACK)+'개';
  const job=pouch(s.cargo)?'하역 완료  ·  '+bonus:
   (!seated(s.cargo,west)?'서쪽  ·  상자로 금 간 울타리 부수기':'동쪽  ·  남쪽 부두의 상자를 번개 발판에 올린 뒤 하역대로')+'  /  보상 '+bonus;
  const cart=s.rig.freight?'동쪽 승강기 운행 중  ·  운반 수당 지급 완료':'지하 광차로 상단 광석통에서 하역장까지 한 차  ·  수당 3골드';
  notify(s,job+(s.latches.has('main')?'\n'+cart:''),s.latches.has('main')?5:3.5);return true;
 }
 default:return false;
 }
}
export const trailTraces={
 southwall:'돌다리와 과수원 흙길 모두 동쪽 수레 자국으로 모인다. 서쪽 샛문 위의 쇠줄은 모나티엄으로 이어진다.',
 freightCut:'북쪽 수로에 마주 보는 황동 턱이 있다. 건너편 돌림통에서 서쪽 성벽까지 쇠줄이 이어진다.',
 millRace:'물레 위 잔교는 서쪽 대폭포로 이어진다. 아래 둑에는 풀과 물받이가 있다.',
 fenroad:'푸른 등불이 서쪽 나루를 밝힌다. 북쪽 널길과 남쪽 둑길은 동쪽 나무길 앞에서 만난다.'
};
export function trailLead(s){
 switch(s.scene){
 case 'southwall':return ['남쪽 성벽 아래 돌다리를 건너 화물 수로로','성문 아래 길이 개울의 돌다리로 이어져.','돌다리를 건넌 뒤 오른쪽 수레 자국을 따라가. 과수원은 큰길에서 갈라지는 샛길이야.',SOUTH_FIELD.exits.freight.x,SOUTH_FIELD.exits.freight.y];
 case 'freightCut':{
  const bow=s.owned.includes('bow'),island=s.p.x>=14&&s.p.y<=5;
  if(bow&&!s.trails.wicket)return island?
   ['돌림통으로 화물 샛문 열기','돌림통에서 서쪽으로 쇠줄이 이어져.','위쪽 돌림통의 걸쇠를 풀어. 발굴장과 성벽 사이에 돌아갈 길이 열려.',16,4]:
   ['북쪽 끊긴 턱을 건너 화물 샛문 열기','북쪽 수로 양쪽 턱에 똑같은 황동판이 보여.','왼쪽 턱에서 활로 오른쪽을 향해 건너고 돌림통을 조사해. 남쪽 중앙 철교는 발굴장이야.',16,4];
  if(bow&&island)return ['황동 턱에서 왼쪽 수로 건너기','화물 샛문은 열렸어. 이 둑 아래쪽은 물로 끊겨 있네.','들어온 황동 턱으로 돌아가 왼쪽을 보고 활로 건너. 건넌 뒤 아래쪽 중앙 철교로 내려가면 발굴장이야.',14,5];
  return ['화물 수로의 철교','수레가 다니던 철교야.','물살 너머에서 광차 소리가 들려.',12,14];
 }
 case 'millRace':return ['물레를 지나 서쪽 대폭포에 가기','위쪽 잔교나 아래쪽 낮은 길, 둘 다 물레 뒤로 이어져.','물이 흘러오는 서쪽의 흰 돌길로 들어가.',2,6];
 case 'fenroad':return ['등불 나루에서 동쪽 나무길로','푸른 등불이 나루를 밝히고 있어. 물가 길이 북동쪽으로 이어져.','위쪽 널길을 따라가거나 아래쪽 풀과 물가를 둘러봐. 두 길은 동쪽 나무길 앞에서 만나.',22,4];
 default:return null;
 }
}
