import {duelApostle} from './worldtree-apostles.js?v=cast396';
import {advanceTrial,restoreTrials,shapeTrial,trialAction,trialHint,trialJump,trialPrompt,trialSolid} from './worldtree-relic-trials.js?v=flow331';
import {activeDevice,bars,relayDevice,relayOpen} from './worldtree-relic-relay.js?v=var330';
import {authorRelicLayout,relicCrownPulse,relicFloorPath} from './worldtree-relic-layout.js?v=stairs361';
import {DIRECTIONS, same, shift} from './worldtree-world.js?v=relic23';
import {remainingBossHealth,bossTool} from './worldtree-boss-cycles.js?v=weave339';
import {BOSS_WHISPERS} from './worldtree-boss-whispers.js?v=weave339';
import {RELIC_BOSS_HOME,RELIC_BOSS_HP,OPAL_GEMS,NETI_COILS,relicBossPosition,relicBossBack,opalLit,restoreRelicBoss,packRelicBoss,relicBossSolid,relicBossAction,relicBossRopeTarget,advanceRelicBoss} from './worldtree-relic-bosses.js?v=weave339';
export {RELIC_BOSS_HP,OPAL_GEMS,NETI_COILS,BELITA_HOOKS,relicBossPosition,packRelicBoss} from './worldtree-relic-bosses.js?v=weave339';

export const RELIC_DUNGEONS = {
 staff: {
  title:'꺼진 등대', boss:'오팔', trial:'보석빛 시험', source:['witch','mistletoe'], color:'#9889ab',
  lanes:[[6,10,10,10],[18,10,14,10]], wind:'보석 낙하 지점', striking:'보석 낙하',
  hint:BOSS_WHISPERS.staff[0],
  greeting:'어머, 벌써 여기까지 왔니? 나랑 조금만 더 놀다 가렴.'
 },
 bow: {
  title:'묻힌 집의 시계실', boss:duelApostle('bow').name, trial:'발굴 장비 시험', sheet:'relicCast', source:['netiStore','bowShelf'], color:'#c49256',
  lanes:[[6,10,10,10],[18,8,14,8]], wind:'선로에서 옆으로 피하기', striking:'전류 통과',
  hint:BOSS_WHISPERS.bow[0],
  greeting:'저 전선은 내가 지킨다! 버터, 정면으로 와 봐!'
 },
 sword: {
  title:'불씨 제련소', boss:duelApostle('sword').name, trial:'불씨 대련', sheet:'duelNpcs', source:['hearth','ifrit'], color:'#ba6951',
  lanes:[[8,11,8,8],[16,7,16,10]], wind:'불길 밖으로 피하기', striking:'불길이 번진다',
  hint:BOSS_WHISPERS.sword[0],
  greeting:'검이 식기 전에… 하핫! 내가 먼저 간다!'
 },
 rope: {
  title:'매달린 왕궁', boss:duelApostle('rope').name, trial:'종추 매듭 시험', sheet:'duelNpcs', source:['witchCourt','belita'], color:'#a27367',
  lanes:[[6,10,9,10],[18,9,15,9]], wind:'종추가 지나갈 줄', striking:'종추가 휩쓴다',
  hint:BOSS_WHISPERS.rope[0],
  greeting:'내 손끝을 봐라. 저 종추도 춤추게 해 주마.'
 },
 shroud: {
  title:'안개 종묘', boss:duelApostle('shroud').name, trial:'그림자 추격전', sheet:'relicCast', source:['loomhouse','veroo'], color:'#659b91',
  lanes:[[7,11,7,8],[17,7,17,10]], wind:'마지막 발자국을 노림', striking:'그림자 사슬 베기',
  hint:BOSS_WHISPERS.shroud[0],
  greeting:'꽁꽁 숨어라~ 꼬리 그림자 다 보인다!'
 },
 crown: {
  title:'빛이 잠긴 회랑', boss:duelApostle('crown').name, trial:'왕관 빛 겨루기', sheet:'duelQueen', source:['throneHall','royalErpin'], color:'#caaa57',
  lanes:[[6,11,6,7],[18,7,18,11]], wind:'마력탄 준비', striking:'마력탄이 날아온다',
  hint:BOSS_WHISPERS.crown[0],
  greeting:'꿀처럼 반짝이는 게 네 몫이야! 어어, 또 나간다!'
 }
};
// Keep the old room definitions for reading historical data, but never
// offer the former lighthouse as a destination, replay or practice fight.
export const campaignDungeons=Object.entries(RELIC_DUNGEONS).filter(([id])=>id!=='staff');
export const relicTrialId=trial=>campaignDungeons.map(([id])=>id).find(id=>trial==='boss-'+id);
export const relicBossName=scene=>{
 const id=Object.keys(RELIC_DUNGEONS).find(id=>scene===`relic-${id}-boss`);
 return id?RELIC_DUNGEONS[id].boss:null;
};
const roomId = (id, part) => `relic-${id}-${part}`;
const residents={
 staff:['fork','drop'],bow:['raccoon','drone'],sword:['stone','bear'],
 rope:['raider','pumpkin'],shroud:['drop','wizard'],crown:['guard','drone']
};
export const relicGuardIds=id=>[0,1].map(i=>`relic-${id}-inner-guard-${i}`);
export const relicGuardsClear=(s,id)=>relicGuardIds(id).every(key=>s.cleared.has(key));
// Keep both patrol endpoints off the crossing and leave run-up space.
const eastPatrol={bow:[[8,12],[7,12]],rope:[[9,12],[8,12]]};
const keyPacks=id=>residents[id].map((kind,i)=>[`relic-${id}-keeper-${i}`,kind,i===0?[[8,8],[9,8]]:[[16,10],[17,10]]]);
export const relicPatrols=Object.fromEntries(Object.entries(residents).flatMap(([id,[a,b]])=>[
 [roomId(id,'entry'),keyPacks(id)],
 ...(id==='staff'?[]:[[roomId(id,'guard'),relicGuardIds(id).map((key,i)=>[key,i?b:a,i?[[15,8],[16,8]]:[[10,8],[10,9]]])]]),
 [roomId(id,'west'),[[`relic-${id}-west-patrol`,a,id==='bow'?[[15,6],[16,6]]:[[14,6],[15,6]]]]],
 [roomId(id,'east'),[[`relic-${id}-east-patrol`,b,eastPatrol[id]??[[9,12],[10,12]]]]]
]));
const point = (x,y) => ({x,y});
const distance = (a,b) => Math.abs(a.x-b.x)+Math.abs(a.y-b.y);
const toward = (from,to) => Object.keys(DIRECTIONS).find(face => {
 const [dx,dy]=DIRECTIONS[face];
 return dx ? from.y===to.y && (to.x-from.x)*dx>0 : from.x===to.x && (to.y-from.y)*dy>0;
});
const names = {staff:'지팡이',bow:'활',sword:'검',rope:'밧줄',shroud:'수의',crown:'왕관'};
const predecessor={staff:'staff',bow:'staff',sword:'bow',rope:'sword',shroud:'rope',crown:'shroud'};
const toolHints={
 staff:'등불이 켜진 채로 어두운 문양에 가까이 간다.',
 bow:'황동 발판에 서서 맞은편 문양을 향해 V로 돌진한다.',
 sword:'금 간 문양을 마주 보고 Z로 검을 내려친다.',
 rope:'고리에서 두 칸 안쪽에 서서 마주 보고 조사한다.',
 shroud:'수의를 여미고 감시 구역 끝의 실매듭을 밟는다.',
 crown:'빛이 출발하는 발판 위에서 목표를 향해 왕관을 세운다.'
};
const furniture={
 staff:[[[10,6],[10,7],[13,8],[15,12]],[[10,5],[11,5],[15,11],[16,11]]],
 bow:[[[13,6],[14,6],[14,7],[13,11]],[[9,7],[10,7],[15,10],[16,10]]],
 sword:[[[8,6],[9,6],[13,9],[13,10]],[[9,8],[10,8],[16,11],[17,11]]],
 rope:[[[8,8],[8,9],[14,8],[15,8]],[[11,6],[12,6],[17,11],[18,11]]],
 shroud:[[[9,9],[9,10],[13,8],[14,8]],[[9,6],[9,7],[16,11],[16,12]]],
 crown:[[[10,7],[10,8],[13,10],[14,10]],[[9,10],[10,10],[15,10],[16,10]]]
};
const wingNames = {
 staff:['첫 불씨','그늘 복도'],bow:['되감는 톱니','가로지르는 레일'],sword:['식힘 수로','불씨 저장실'],
 rope:['옆 종루','끊긴 들보'],shroud:['갈대 감시초소','물안개 제단'],crown:['서쪽 채광기','동쪽 반사판']
};

export function addRelicDungeons(scenes, scene, exit) {
 for(const [id, data] of Object.entries(RELIC_DUNGEONS)) {
  const [source,kind]=data.source;
  const origin=scenes[source], npc=origin.props.find(p=>p.kind===kind);
  const returnPoint=[[0,1],[-1,0],[1,0],[0,-1]].map(([dx,dy])=>shift(npc,dx,dy)).find(p=>
   origin.tiles[p.y]?.[p.x]==='.'&&!origin.props.some(o=>same(o,p))&&!origin.exits.some(o=>same(o,p)));
  const ids=['hall','west','east','boss'].map(part=>roomId(id,part));
  const [hall,west,east,boss]=ids,entry=roomId(id,'entry');
  const door=(x,y,to,arrive,face,label,extra={})=>exit(x,y,to,arrive,face,label,{arriveFace:face,...extra,relicDoor:true});
  const build=(room,title,part,rooms,doors,props,spawn)=>{
   scenes[room]=scene(room,data.title+' · '+title,origin.region,rooms,doors,props,{spawn:point(...spawn),relicDungeon:{id,part}});
  };
  const keyPoint=id==='bow'||id==='rope'||id==='crown'?[17,6]:[7,6];
  const entries=[[10,11,14,14],[6,7,18,12],[6,5,10,7],[14,5,18,7],[10,4,14,7]];
  build(entry,'문지기 방','entry',entries,[
   door(12,14,source,[returnPoint.x,returnPoint.y],'down','밖으로',{relicRetreat:true,arriveFace:'down',transfer:'relicVisit'}),
   door(12,4,hall,[12,13],'up','작은 열쇠가 필요한 문',{relicKey:true})
  ],[{x:keyPoint[0],y:keyPoint[1],kind:'relicKeyChest',label:'작은 열쇠 상자 열기'}],[12,13]);
  const entryMap=scenes[entry];
  for(const x of [9,10,14,15])for(const y of [9,10])entryMap.tiles[y][x]='#';
  build(hall,'갈림방','hall',[[9,11,15,14],[6,7,18,12],[11,4,13,8],[4,8,6,10],[18,8,20,10]],
   [door(12,14,entry,[12,5],'down','문지기 방',id==='staff'?{needs:'staff'}:{}),door(4,9,west,[18,10],'left',wingNames[id][0]),
    door(20,9,east,[6,10],'right',wingNames[id][1],{relicKey:true,needs:id}),door(17,13,east,[16,6],'down','동쪽 회랑 샛길',{relicShortcut:true}),door(12,4,boss,[12,13],'up',data.boss+' · '+data.trial,{relicSeal:true})],
   [{kind:'relicPedestal',x:12,y:8,label:names[id]+' 받기'}],[12,13]);
  for(const [i,room] of [[0,west],[1,east]]) {
   const side=i===0?'west':'east';
   const tool=i===0?predecessor[id]:id;
   const [ax,ay,bx,by]=i===0&&tool==='bow'?[6,10,10,10]:data.lanes[i];
   const from=point(ax,ay),target=point(bx,by);
   const hazard=Array.from({length:distance(from,target)-1},(_,n)=>shift(from,...DIRECTIONS[toward(from,target)],n+1));
   const blocks=i===0?[[11,5],[11,6],[11,7],[11,8],[11,11],[11,12],[11,13]]:[[13,5],[13,6],[13,7],[13,11],[13,12],[13,13]];
   const bounds=i===0?[[5,7,10,12],[8,5,16,13],[15,9,19,11]]:[[5,9,9,11],[8,5,17,13],[14,7,19,12]];
   const back=i===0?door(19,10,hall,[5,9],'right','갈림방'):door(5,10,hall,[19,9],'left','갈림방');
   const sign=i===0?point(17,9):point(7,9);
   const doors=[back],props=[{...sign,kind:'relicSign',label:'방의 문양 살피기'}];
   if(i===1){
    doors.push(door(16,5,hall,[17,12],'up','갈림방 안쪽 샛길',{relicShortcut:true}));
    props.push({x:16,y:7,kind:'relicMasterChest',label:'큰 열쇠 상자 열기'});
   }
   build(room,wingNames[id][i],side,bounds,doors,props,i===0?[18,10]:[6,10]);
   const map=scenes[room];
   for(const [x,y] of [...blocks,...furniture[id][i]])map.tiles[y][x]='#';
   if(i===1){
    for(const [x,y] of [[16,5],[16,6],[15,7],[16,7],[17,7],[16,8]])map.tiles[y][x]='.';
    // A shroud approach needs to cross the narrow center before turning north.
    if(tool==='shroud')map.tiles[10][16]='.';
   }
   map.relicDungeon.device={tool,from,target,hazard};
   if(i===1&&id==='staff')map.relicDungeon.relay=relayDevice();
   else if(i===1)shapeTrial(map,id);
  }
  build(boss,data.boss+' · '+data.trial,'boss',[[9,11,15,14],[7,5,17,12],[10,4,14,6]],
   [door(12,14,hall,[12,5],'down','갈림방'),door(12,4,source,[returnPoint.x,returnPoint.y],'up','돌아가는 샛문',{relicVictory:true,arriveFace:'up',transfer:'relicVisit'})],
   [],[12,13]);
  authorRelicLayout({id,data,scenes,scene,door,source,returnPoint});
 }
}

export function restoreDungeonProgress(raw) {
 const keys=Object.keys(RELIC_DUNGEONS);
 const valid=(values,allowed)=>new Set(Array.isArray(values)?values.filter(id=>allowed.includes(id)):[]);
 const seals=valid(raw?.seals,keys.flatMap(id=>['west','east','practice','passage','supplies','relay'].map(part=>`${id}-${part}`)));
 const westBeam=raw?.westBeam===true&&seals.has('crown-practice')&&seals.has('crown-passage');
 return {trials:restoreTrials(raw?.trials),cleared:valid(raw?.cleared,keys),keys:valid(raw?.keys,keys),master:valid(raw?.master,keys),earned:valid(raw?.earned,keys),seals,westBeam};
}
export const packDungeons = d => ({...(d.westBeam?{westBeam:true}:{}),...(Object.values(d.trials).some(Boolean)?{trials:{...d.trials}}:{}),cleared:[...d.cleared],keys:[...d.keys],master:[...d.master],earned:[...d.earned],seals:[...d.seals]});
export const relicGiftReady=(s,room)=>room.id==='staff'||relicGuardsClear(s,room.id)&&
 (room.id==='crown'?s.dungeons.keys.has(room.id):s.dungeons.seals.has(room.id+'-west'));
export const relicPracticeReady=(s,room)=>s.dungeons?.seals.has(room.id+'-practice')||s.dungeons?.cleared.has(room.id);
const sealId=room=>room.id+'-'+(room.passage?'passage':room.part);
// A previously completed wing is proof of passage for older campaigns.
// Never synthesize practice, small keys, health, supplies or a boss kill.
// The beam can hold one unsolved shutter at a time. Finishing a wing
// leaves its own catch raised. A V404 passage always meant the east one.
export function collectorOpen(s,side){
 if(!s.expedition)return true;
 const d=s.dungeons;
 return s.owned.includes('crown')&&(d.cleared.has('crown')||d.seals.has('crown-'+side)||
  d.seals.has('crown-passage')&&!!d.westBeam===(side==='west'));
}
export const passageOpen=(s,room)=>room.id==='crown'?collectorOpen(s,'east'):
 !s.expedition||s.dungeons.cleared.has(room.id)||s.dungeons.seals.has(room.id+'-east')||s.dungeons.seals.has(room.id+'-passage');
const passageReady=(s,room)=>!room.passage||s.owned.includes(room.id)&&relicPracticeReady(s,room);
export function restorePassage(s,room,legacy){
 if(!s.expedition||!room||room.id==='staff'||passageOpen(s,room))return;
 if(legacy&&s.owned.includes(room.id)&&['east','ante','boss'].includes(room.part)){
  s.dungeons.seals.add(room.id+'-passage');
 }
}
export function hallBarrier(s,room,p){
 if(!room?.passage||p.y!==9)return false;
 if(room.passage.west&&p.x===8)return !collectorOpen(s,'west');
 if(passageOpen(s,room))return false;
 return room.id==='bow'?p.x>=15&&p.x<=17:room.id==='shroud'?p.x>room.passage.from.x&&p.x<=room.passage.target.x:p.x===16;
}
export function passageNote(s,room){
 if(s.owned.includes(room.id)&&!passageReady(s,room))return '보물방 뒤의 장치와 한 쌍인 빗장이다.';
 return {bow:'바닥이 끊겼다. 양쪽에 똑같은 깃 무늬가 있다.',sword:'열을 머금은 돌에 길게 금이 갔다.',rope:'틈 건너편에 묵직한 고리가 매달려 있다.',shroud:'눈이 버터를 따라 움직인다. 시선 아래 그림자가 비었다.',crown:'둥근 홈에 떨어진 빛이 흩어졌다. 유리잎은 아직 어둡다.'}[room.id];
}
export const relicSealed=(s,room)=>!!s.dungeons&&!['west','east'].every(part=>s.dungeons.seals.has(`${room.id}-${part}`));
export const relicRoomCleared=(s,room)=>!s.dungeons||s.dungeons.cleared.has(room.id);
export const relicDeviceCleared=(s,room)=>room.passage?passageOpen(s,room)&&(!room.passage.west||collectorOpen(s,'west')):!s.dungeons||
 (room.part==='practice'?relicPracticeReady(s,room):s.dungeons.seals.has(sealId(room)));
// An old return-room checkpoint may be on the far side of the new shaft.
// Only its lower ledge is safe until the counterweight really caught.
export function unsafeRelicLanding(s,room,p){
 if(!s.dungeons)return false;
 if(room?.device?.lift&&p.x>=10)return !s.owned.includes('rope')||!relicPracticeReady(s,room);
 if(room?.passage?.west&&p.x<=8)return !collectorOpen(s,'west');
 if(room?.passage&&room.id==='shroud'&&p.y<9&&p.x>=10&&!passageOpen(s,room))return true;
 return room?.passage&&p.x>=16&&!passageOpen(s,room);
}
export function relicEntry(id) {
 if(id==='staff')return null;
 const data=RELIC_DUNGEONS[id];
 return {to:roomId(id,'entry'),arrive:{x:12,y:13},arriveFace:'up',label:data.title};
}
export function relicReplay(s,map,obj) {
 if(!s.dungeons)return null;
 const pair=campaignDungeons.find(([id,d])=>d.source[0]===map.id&&d.source[1]===obj.kind&&s.owned.includes(id)&&!s.dungeons.cleared.has(id));
 return pair?.[0]??null;
}
export function claimRelicKey(s, map, at, notify){
 const {id}=map.relicDungeon;
 const master=at.kind==='relicMasterChest',keys=master?s.dungeons.master:s.dungeons.keys;
 if(keys.has(id)){notify(s,'상자는 비어 있다.');return;}
 if(master&&relicSealed(s,map.relicDungeon)){
  notify(s,'상자의 두 문양이 갈림방 양쪽 장치와 연결되어 있다.');return;
 }
 if(!master&&s.foes.some(foe=>foe.hp>0)){
  notify(s,'상자에 달린 자물쇠가 떨린다. 살아 있는 문지기를 먼저 쓰러뜨리자.');return;
 }
 keys.add(id);s.revision++;
 s.events.push({type:'relicSpark',at,t:s.clock,life:1.2});
 notify(s,master?'큰 열쇠 획득 · 파수꾼의 문이 열렸다.':'작은 열쇠 획득 · 북쪽 문이 열렸다.',3);
}
export function relicHint(s, map) {
 const room=map.relicDungeon;
 if(!room||!s.dungeons)return null;
 const data=RELIC_DUNGEONS[room.id];
 if(room.part==='entry'){
  if(room.id==='staff'&&!s.owned.includes('staff'))return ['갈림방으로 돌아가기','북쪽 문 너머에 지팡이가 있다.','갈림방 중앙의 받침대를 살펴보자.',12,4];
  if(s.dungeons.keys.has(room.id))return ['북쪽 작은 열쇠 문으로','자물쇠가 풀렸다.','북쪽의 열린 문으로 나아가자.',12,4];
  const chest=map.props.find(p=>p.kind==='relicKeyChest');
  if(!s.foes.some(e=>e.hp>0))return ['작은 열쇠 상자 열기','상자에 달린 두 보석이 빛난다.',chest.x<12?'북서쪽에 있는 상자를 열자.':'북동쪽에 있는 상자를 열자.',chest.x,chest.y];
  return ['문지기를 쓰러뜨리고 작은 열쇠 찾기','문지기들이 상자의 자물쇠를 지키고 있다.','양옆 통로로 돌아가 문지기부터 한 마리씩 상대하자.',chest.x,chest.y];
 }
 if(room.part==='hall'){
  if(room.id==='staff'&&!s.owned.includes('staff'))return ['받침대의 지팡이 받기','겨우살이가 남긴 지팡이에서 희미한 빛이 새어 나온다.','가까이 가서 지팡이를 받자.',12,8];
  if(!s.dungeons.keys.has(room.id))return ['남쪽 문지기 방에서 작은 열쇠 찾기','남쪽 방에 열쇠 상자가 있다.','문지기와 상자의 자물쇠가 같은 빛을 낸다.',12,14];
  if(room.id==='crown'&&!s.owned.includes('crown'))return ['쌍거울 홀','채광실의 빛이 텅 빈 홈으로 떨어진다.','홀 안쪽의 파수실에도 같은 문양이 있다.',9,5];
  if(room.id==='shroud'&&!s.owned.includes('shroud'))return ['눈길 회랑','눈이 닿지 않는 그늘에 갈대가 흔들린다.','빗장은 회랑 끝에서 걸려 있다.',5,8];
  if(room.id==='rope'&&!s.owned.includes('rope'))return ['종탑 아래층','위층 발판이 보이지 않는다. 아래쪽에서 쇳소리가 들린다.','종탑의 두 문은 높이가 다르다.',4,9];
  if(!s.owned.includes(room.id))return ['서쪽 회랑 너머 보물방 찾기','서쪽 장치 뒤에 안쪽으로 이어지는 문이 있다.',toolHints[predecessor[room.id]],4,9];
  if(room.passage&&!relicDeviceCleared(s,room)){
   const {x,y}=room.passage.from,note=passageNote(s,room);
   return ['갈림방의 문턱',note,note,x,y];
  }
  if(!relicSealed(s,room))return ['북쪽 전실로','두 문양에서 뻗은 빛이 북쪽 문에서 만난다.','파수꾼 앞에서 준비를 마치자.',12,4];
  return ['아직 꺼져 있는 회랑 살피기','양쪽 장치의 선이 북쪽 문으로 이어진다.','새 보물이 반응하는 장치를 찾아보자.',s.dungeons.seals.has(room.id+'-west')?20:4,9];
 }
 if(room.part==='guard')return relicGuardsClear(s,room.id)?[room.id==='shroud'?'갈대 감시초소':'안쪽 보물방으로','문지기와 연결된 자물쇠가 풀렸다.','북쪽 문이 열렸다.',16,4]:['보물방의 문지기','두 문지기가 보물방의 빗장을 지키고 있다.','기둥을 사이에 두고 한 마리씩 상대할 수 있다.',16,4];
 if(room.part==='treasure')return s.owned.includes(room.id)?['보물방 뒤 귀환로로','동쪽 문 너머에는 방금 받은 보물과 닮은 장치가 있다.','보물을 직접 써 보고 갈림방으로 돌아가자.',20,8]:[`${names[room.id]} 받기`,'안쪽 받침대의 봉인이 풀렸다.','서쪽 장치와 문지기를 지나 보물에 닿았다.',12,7];
 if(room.part==='ante'){
  const stocked=!s.dungeons.seals.has(room.id+'-supplies');
  if(!s.dungeons.master.has(room.id))return ['큰 열쇠 상자 열기','두 문양이 상자의 자물쇠까지 이어진다.',stocked?'상자와 보급품을 살피고 파수꾼에게 가자.':'큰 열쇠를 챙기면 북쪽의 파수꾼에게 갈 수 있어.',16,7];
  return ['파수꾼의 문으로','북쪽 큰 열쇠 문이 열렸다.',stocked?'왼쪽 보급 상자에서 체력과 돌을 채울 수 있다.':'준비는 끝났어. 열린 북쪽 문으로 올라가자.',12,4];
 }
 if(room.part==='boss')return relicRoomCleared(s,room)?['북쪽 샛문으로 귀환','파수꾼 뒤의 문이 열렸다.','북쪽 빛을 따라 나가자.',12,4]:[data.boss+' · '+data.trial,data.hint,'장치와 파수꾼이 움직이는 방향을 살피자.',12,8];
 if(room.device?.lift&&!s.owned.includes('rope'))return ['종탑 아래층','발판이 아래에 가라앉아 있다.','옆 종루에서 종소리가 들린다.',6,13];
 const forward=map.exits.find(e=>e.relicWing||e.relicPractice||e.relicShortcut)||map.exits[0];
 if(relicDeviceCleared(s,room))return [forward.relicShortcut?'북쪽 샛길로 갈림방 복귀':'열린 문으로 나아가기','장치가 맞물리며 빗장이 올라갔다.','새로 열린 통로를 따라가자.',forward.x,forward.y];
 if(room.trial)return trialHint(s,room);
 const dev=activeDevice(s,room),stand=['bow','crown','shroud'].includes(dev.tool)?dev.from:dev.target;
 const clue=room.id==='staff'&&dev===room.device&&room.relay?'불을 켠 지팡이로 두 번째 등잔을 두드린다.':toolHints[dev.tool];
 return [dev.relay?'빗장에 이어진 장치 살피기':'방 안의 장치 살피기',clue,dev.relay?'바닥의 홈이 가운데 철문으로 이어진다.':'바닥의 홈 끝에 있는 문을 살피자.',stand.x,stand.y];
}

// Only legacy practice maps render these glints. Floor alone is not
// evidence that a shutter or the middle of a watched crossing is passable.
export function hallRoute(s,map,x,y){
 const goal={x,y:map.relicDungeon.id==='staff'&&y===8?9:y};
 return relicFloorPath(map,{x:12,y:10},goal,p=>relicBlocks(s,map,p,false)||
  map.exits.some(d=>same(p,d)&&!same(p,goal)));
}

const bossPoint=RELIC_BOSS_HOME;
const shroudKnot={x:10,y:6};
const bowStart={x:12,y:11};
export const relicRopePeg={x:15,y:10};
export const relicRopeCatch={x:15,y:9};
export const relicCrownPlates=[{x:11,y:11},{x:12,y:11},{x:13,y:11}];
const bowRail=[{x:12,y:10},{x:12,y:9},{x:12,y:8}];
export const relicReturnSeconds=.26;
const useTools=new Set(['staff','sword','rope','shroud','crown']);
export function forcedRelicTool(s){
 if(s.uros?.hp)return bossTool(s.uros);
 const id=s.relicBoss?.id;
 return s.relicBoss?.hp&&useTools.has(id)&&s.owned.includes(id)?id:null;
}
export function relicUseTool(s){
 return forcedRelicTool(s)??s.equipped;
}
export function enterRelicRoom(s,map,hp,raw) {
 const room=map.relicDungeon;
 s.springUntil=0;s.forgeUntil=0;
 s.relicBoss=room?.part==='boss'&&!relicRoomCleared(s,room)?restoreRelicBoss(s,room.id,hp,raw):null;
}
export function relicJump(s,map,dir){
 const room=map.relicDungeon,dev=activeDevice(s,room);
 if(room?.trial)return trialJump(s,room,dir);
 if(dev?.tool!=='bow'||relicDeviceCleared(s,room)||!passageReady(s,room))return false;
 if(room.passage)return same(s.p,dev.from)&&dir[0]===1;
 return same(s.p,dev.from)&&same(shift(s.p,...dir),dev.hazard[0])||
  same(s.p,dev.target)&&same(shift(s.p,...dir),dev.hazard.at(-1));
}
export function relicBlocks(s,map,p,dashing,airborne=s.leap) {
 const room=map.relicDungeon;
 if(!room||!s.dungeons)return false;
 if(room.part==='entry')return false;
 if(room.passage&&room.id==='shroud'&&!passageOpen(s,room)&&p.x===12&&p.y===8)return true;
 if(hallBarrier(s,room,p)){
  if(!passageReady(s,room))return true;
  if(room.id==='bow')return !(dashing&&airborne);
  if(room.id==='shroud'){
   // Block entry from the perpendicular halls. A player who deliberately
   // drops the cloak halfway can always retrace their steps to the shade.
   return dashing||s.p.y!==9||!s.worn&&p.x>=s.p.x;
  }
  return true;
 }
 if(room.part==='hall'||room.part==='treasure')return map.props.some(o=>o.kind==='relicPedestal'&&!s.owned.includes(room.id)&&same(o,p));
 if(room.part==='boss')return relicBossSolid(s,p,dashing);
 if(!room.device)return false;
 if(room.trial)return trialSolid(s,room,p,dashing&&airborne);
 if(room.relay&&(same(p,room.relay.target)||!relayOpen(s,room)&&bars.some(q=>same(q,p))))return true;
 if(['staff','rope'].includes(room.device.tool)&&same(p,room.device.target)){
  return room.part!=='practice'||!relicDeviceCleared(s,room);
 }
 if(room.device.tool==='sword'&&!relicDeviceCleared(s,room)&&same(p,room.device.target))return true;
 if(room.part==='practice'&&room.device.tool==='shroud'&&!s.worn&&!relicDeviceCleared(s,room)&&same(room.device.hazard[0],p)&&s.p.x<room.device.hazard[0].x)return true;
 if(room.part==='practice'&&room.device.tool==='rope'&&!relicDeviceCleared(s,room)&&room.device.hazard.some(at=>same(p,at)))return true;
 return room.device.tool==='bow'&&!relicDeviceCleared(s,room)&&!(dashing&&airborne)&&room.device.hazard.some(at=>same(at,p));
}
export const relicSwordBack=b=>relicBossBack(b);
export const relicLampLifts=(s,p=s.p)=>opalLit(s,relicBossPosition(s),p);
function lightSeal(s,room,at,notify) {
 const relay=!relayOpen(s,room),seal=relay?room.id+'-relay':sealId(room);
 if(s.dungeons.seals.has(seal))return false;
 s.dungeons.seals.add(seal);s.revision++;
 s.events.push({type:'relicSpark',at,t:s.clock,life:.85});
 if(relay){
  s.events.push({type:'relayLift',at:bars[1],t:s.clock,life:.75});
  notify(s,'가운데 철문이 올라갔다.',1.6);return true;
 }
 if(room.passage){
  const text={bow:'착지판이 내려가고 발밑에서 다리가 펼쳐진다.',sword:'돌이 갈라져 문턱이 드러났다.',rope:'고리가 당겨지며 틈에 판자가 걸렸다.',shroud:'눈이 감기고 가운데 빗장이 풀렸다.',crown:'왕관에서 꺾인 빛이 유리잎을 채웠다.'};
  s.events.push({type:'passageOpen',at,t:s.clock,life:.85,tool:room.id});
  notify(s,text[room.id],2.3);return true;
 }
 if(room.trial&&!s.expedition)s.events.push({type:'sealPath',from:{...s.p},t:s.clock,life:3.6});
 if(room.device?.lift){notify(s,'종추가 걸리자 위층 발판이 올라왔다.',2.1);return true;}
 if(room.part==='east'&&s.nextPuzzleName){notify(s,'북쪽 샛길 · 다음 방은 '+s.nextPuzzleName,3);return true;}
 notify(s,room.part==='east'?'북쪽 샛길이 열렸다.':room.part==='practice'?'귀환로의 빗장이 올라갔다.':'장치가 맞물렸다. 문 위 자물쇠가 풀린다.',2.4);
 return true;
}
export function relicAction(s,map,action,face,notify,origin=s.p) {
 const room=map.relicDungeon;
 if(!room||!s.dungeons||room.part==='entry'||room.part==='hall'&&(!room.passage||!passageReady(s,room)||passageOpen(s,room))||!s.owned.includes(activeDevice(s,room)?.tool??room.id))return false;
 const [dx,dy]=DIRECTIONS[face];
 const ready=(p)=>closeAndFacing(s.p,p,face);
 if(room.part==='boss')return relicBossAction(s,map,action,face,notify,origin);
 if(!activeDevice(s,room))return false;
 if(room.trial)return trialAction(s,map,action,face,notify,lightSeal);
 const dev=activeDevice(s,room),{from,target,tool}=dev;
 const at=distance(s.p,target),looking=ready(target);
 const touch=s.expedition&&room.id==='bow'&&room.part==='west';
 const hit=tool==='staff'&&at<=1&&(touch?(action==='staff'||action==='light')&&looking:
   s.lanternOn&&(room.relay&&!dev.relay?action==='staff'&&looking:action==='step'))||
  tool==='bow'&&action==='dashStep'&&same(s.p,target)&&s.relicRun&&same(s.relicRun,from)||
  tool==='sword'&&action==='sword'&&same(shift(s.p,dx,dy),target)||
  tool==='rope'&&action==='rope'&&looking||
  tool==='shroud'&&action==='step'&&s.worn&&same(s.p,target);
 if(hit&&action==='rope'&&!relicDeviceCleared(s,room))s.events.push({type:'relicRay',from:{...s.p},at:target,t:s.clock,life:.45});
 return hit&&lightSeal(s,room,target,notify);
}
const closeAndFacing=(p,target,face)=>distance(p,target)<=2&&toward(p,target)===face;
export function relicPrompt(s,map){
 const room=map.relicDungeon,dev=activeDevice(s,room);
 if(!room||!s.dungeons||s.motion||relicDeviceCleared(s,room)||!passageReady(s,room))return null;
 if(room.trial)return trialPrompt(s,room);
 if(dev&&s.owned.includes(dev.tool)){
  const {tool,from,target}=dev;
  if(tool==='shroud'&&!s.worn&&same(s.p,from))return {...from,kind:'relicVeil',useTool:tool,label:'수의 여미기'};
  if(tool==='crown'&&!s.focus&&same(s.p,from))return {...from,kind:'relicMirror',useTool:tool,label:dev.west?'왕관으로 빛 돌리기':'왕관 세우기'};
  if(distance(s.p,target)===1&&toward(s.p,target)===s.face){
   if(tool==='staff'&&s.expedition&&room.id==='bow')return {...target,kind:'relicLamp',useTool:'staff',label:'등잔에 불빛 건네기'};
   if(tool==='staff'&&!s.lanternOn)return {...target,kind:'lantern',label:'지팡이 등불 켜기'};
   if(tool==='staff'&&room.relay&&!dev.relay)return {...target,kind:'relicBell',label:'지팡이로 등잔 두드리기'};
   if(tool==='sword')return {...target,kind:'relicStone',useTool:tool,label:'검으로 돌 깨기'};
  }
 }
 if((dev?.tool??room.id)!=='rope'||!s.owned.includes('rope'))return null;
 const target=room.part==='boss'?relicBossRopeTarget(s):dev?.target;
 if(!target||distance(s.p,target)>2||toward(s.p,target)!==s.face)return null;
 return {...target,kind:'relicRope',label:dev?.lift?'밧줄로 종추 고정':'고리에 밧줄 걸기'};
}
const onMark=(p,at)=>Math.abs(at.x-p.x)<.55&&Math.abs(at.y-p.y)<.55;
function splitLight(s,room,notify){
 const dev=room.passage;
 if(!s.focus||s.equipped!=='crown'||!same(s.p,dev.from)||s.clock<s.settingFacetUntil||
    !['left','right'].includes(s.face)||!relicCrownPulse(s.clock,dev).arrived)return;
 const west=s.face==='left',at=west?dev.west:dev.target;
 if(collectorOpen(s,west?'west':'east')||s.clock<(s.splitAt??0))return;
 // A single packet cannot light both doors if the thumb changes direction
 // in the middle of the .20 s contact.
 s.splitAt=s.clock+.21;
 s.dungeons.seals.add('crown-passage');s.dungeons.westBeam=west;s.revision++;
 // Retargeting can close the only way out of the last arrival bay.
 // Repair that checkpoint now, before saving or ever respawning there.
 if(s.checkpoint&&unsafeRelicLanding(s,room,s.checkpoint))s.checkpoint={...dev.from};
 s.events.push({type:'relicSpark',at,t:s.clock,life:.85},{type:'passageOpen',at,t:s.clock,life:.85,tool:'crown'});
 notify(s,west?'서쪽 유리잎에 빛이 맺혔다.':'동쪽 유리잎에 빛이 맺혔다.',2.1);
}
export function advanceRelicRoom(s,map,p,notify,harm){
 const room=map.relicDungeon;
 if(!room||!s.dungeons)return;
 if(room.trial)return advanceTrial(s,room,p,notify,lightSeal);
 const dev=activeDevice(s,room);
 if(dev){
  const {from,target,hazard,tool}=dev;
  if(!passageReady(s,room))return;
  if(relicDeviceCleared(s,room)||!s.owned.includes(tool))return;
  if(dev.west)return splitLight(s,room,notify);
  if(tool==='crown'&&s.focus&&same(s.p,from)&&toward(from,target)===s.face&&relicCrownPulse(s.clock,dev).arrived)lightSeal(s,room,target,notify);
  if(tool==='staff'&&!(s.expedition&&room.id==='bow')&&(!room.relay||dev.relay)&&s.lanternOn&&distance(s.p,target)<=1)lightSeal(s,room,target,notify);
  if(tool==='shroud'&&!room.passage&&room.part!=='practice'&&!s.worn&&[...hazard,target].some(at=>onMark(p,at)))harm(s,p,'감시 문양이 버터를 발견했다. 수의를 여며 보자.','relic');
  return;
 }
 advanceRelicBoss(s,map,p,notify,harm);
}
export function relicBossView(s) {
 const b=s.relicBoss;
 return b?.hp?{name:RELIC_DUNGEONS[b.id].boss,hp:remainingBossHealth(b),maxHp:RELIC_BOSS_HP[b.id]}:null;
}

export const relicBossPoint=bossPoint;
export const relicKnot=shroudKnot;
export const relicBowStart=bowStart;
export const relicBowRail=bowRail;
