import {DIRECTIONS, same, shift} from './worldtree-world.js?v=relic23';

export const RELIC_DUNGEONS = {
 staff: {title:'꺼진 등대', boss:'그늘 지기', source:['witch','mistletoe'], color:'#9889ab', lanes:[[6,10,10,10],[18,10,14,10]], hint:'등불을 든 채 보라색 눈 가까이 다가가 지팡이로 친다.'},
 bow: {title:'묻힌 집의 시계실', boss:'태엽 수문장', source:['netiStore','bowShelf'], color:'#c49256', lanes:[[6,10,10,10],[18,8,14,8]], hint:'황동 발판에서 맞은편 태엽을 향해 활로 돌진한다.'},
 sword: {title:'불씨 제련소', boss:'용광로 갑주', source:['hearth','ifrit'], color:'#ba6951', lanes:[[8,11,8,8],[16,7,16,10]], hint:'갑주가 찍어 내린 자리에서 옆으로 피하고, 열린 이음새를 검으로 내려친다.'},
 rope: {title:'매달린 왕궁', boss:'종추 파수꾼', source:['witchCourt','belita'], color:'#a27367', lanes:[[6,10,9,10],[18,9,15,9]], hint:'공격 뒤 늘어진 고리를 마주 보고 밧줄을 걸어 종추를 당긴다.'},
 shroud: {title:'안개 종묘', boss:'안개 감시자', source:['loomhouse','veroo'], color:'#659b91', lanes:[[7,11,7,8],[17,7,17,10]], hint:'수의를 여미고 감시자의 등 뒤에 있는 실매듭으로 조용히 접근한다.'},
 crown: {title:'빛이 잠긴 회랑', boss:'거울 파수꾼', source:['throneHall','royalErpin'], color:'#caaa57', lanes:[[6,11,6,7],[18,7,18,11]], hint:'바닥의 빛줄기에 서서 파수꾼을 향해 왕관을 세운다.'}
};
const roomId = (id, part) => `relic-${id}-${part}`;
const residents={
 staff:['fork','drop'],bow:['raccoon','drone'],sword:['stone','bear'],
 rope:['raider','pumpkin'],shroud:['drop','wizard'],crown:['guard','drone']
};
const keyPacks=id=>residents[id].map((kind,i)=>[`relic-${id}-keeper-${i}`,kind,i===0?[[8,8],[9,8]]:[[16,10],[17,10]]]);
export const relicPatrols=Object.fromEntries(Object.entries(residents).flatMap(([id,[a,b]])=>[
 [roomId(id,'entry'),keyPacks(id)],
 [roomId(id,'west'),[[`relic-${id}-west-patrol`,a,[[14,6],[15,6]]]]],
 [roomId(id,'east'),[[`relic-${id}-east-patrol`,b,[[9,12],[10,12]]]]]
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
   [door(12,14,entry,[12,5],'down','문지기 방'),door(4,9,west,[18,10],'left',wingNames[id][0]),
    door(20,9,east,[6,10],'right',wingNames[id][1]),door(13,7,east,[16,6],'down','보물방 안쪽 샛길',{relicShortcut:true}),door(12,4,boss,[12,13],'up',data.boss,{relicSeal:true})],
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
    doors.push(door(16,5,hall,[13,6],'up','갈림방 안쪽 샛길',{relicShortcut:true}));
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
  }
  build(boss,data.boss,'boss',[[9,11,15,14],[7,5,17,12],[10,4,14,6]],
   [door(12,14,hall,[12,5],'down','갈림방'),door(12,4,source,[returnPoint.x,returnPoint.y],'up','돌아가는 샛문',{relicVictory:true,arriveFace:'up',transfer:'relicVisit'})],
   [{kind:'relicSign',x:10,y:12,label:'파수꾼 문양 살피기'}],[12,13]);
 }
}

export function restoreDungeonProgress(raw) {
 const keys=Object.keys(RELIC_DUNGEONS);
 const valid=(values,allowed)=>new Set(Array.isArray(values)?values.filter(id=>allowed.includes(id)):[]);
 return {cleared:valid(raw?.cleared,keys), keys:valid(raw?.keys,keys), master:valid(raw?.master,keys), earned:valid(raw?.earned,keys), seals:valid(raw?.seals,keys.flatMap(id=>[`${id}-west`,`${id}-east`]))};
}
export const packDungeons = d => ({cleared:[...d.cleared],keys:[...d.keys],master:[...d.master],earned:[...d.earned],seals:[...d.seals]});
export const relicGiftReady=(s,room)=>room.id==='staff'||s.dungeons.seals.has(room.id+'-west');
const sealId=room=>`${room.id}-${room.part}`;
export const relicSealed=(s,room)=>!!s.dungeons&&!['west','east'].every(part=>s.dungeons.seals.has(`${room.id}-${part}`));
export const relicRoomCleared=(s,room)=>!s.dungeons||s.dungeons.cleared.has(room.id);
export const relicDeviceCleared=(s,room)=>!s.dungeons||s.dungeons.seals.has(sealId(room));
export function relicEntry(id) {
 const data=RELIC_DUNGEONS[id];
 return {to:roomId(id,id==='staff'?'hall':'entry'),arrive:{x:12,y:13},arriveFace:'up',label:data.title};
}
export function relicReplay(s,map,obj) {
 if(!s.dungeons)return null;
 const pair=Object.entries(RELIC_DUNGEONS).find(([id,d])=>d.source[0]===map.id&&d.source[1]===obj.kind&&s.owned.includes(id)&&!s.dungeons.cleared.has(id));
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
  if(s.dungeons.keys.has(room.id))return ['북쪽 작은 열쇠 문으로','자물쇠가 풀렸다.','북쪽의 열린 문으로 나아가자.',12,4];
  const chest=map.props.find(p=>p.kind==='relicKeyChest');
  return ['문지기를 쓰러뜨리고 작은 열쇠 찾기','문지기들이 상자의 자물쇠를 지키고 있다.','양옆 통로로 돌아가 문지기부터 한 마리씩 상대하자.',chest.x,chest.y];
 }
 if(room.part==='hall'){
  if(!s.owned.includes(room.id)&&!relicGiftReady(s,room))return ['서쪽 방에서 받침대 봉인 풀기','보물 받침대의 서쪽 문양이 꺼져 있다.',toolHints[predecessor[room.id]],4,9];
  if(!s.owned.includes(room.id))return [`${names[room.id]} 받기`,'갈림방 중앙에 보물이 놓여 있다.',data.hint,12,8];
  if(room.id==='staff'&&!s.dungeons.keys.has('staff'))return ['남쪽 문지기 방에서 작은 열쇠 찾기','남쪽 방에 열쇠 상자가 있다.','지팡이로 문지기를 쓰러뜨리고 상자를 열자.',12,14];
  if(!relicSealed(s,room)&&!s.dungeons.master.has(room.id))return ['동쪽 보물방의 큰 열쇠 얻기','두 문양이 켜지자 동쪽 상자의 빛이 달라졌다.','상자를 열면 북쪽 파수꾼의 문을 열 수 있다.',20,9];
  if(!relicSealed(s,room))return ['북쪽 파수꾼의 문 열기','두 문양에 불이 들어왔다.',data.hint,12,4];
  return ['양쪽 방의 문양 작동시키기','서쪽과 동쪽 양쪽 문양이 북쪽 문과 연결된다.',data.hint,12,8];
 }
 if(room.part==='boss')return relicRoomCleared(s,room)?['북쪽 샛문으로 귀환','파수꾼 뒤의 문이 열렸다.','북쪽 빛을 따라 나가자.',12,4]:[data.boss,data.hint,'붉게 표시된 바닥에서 벗어난 뒤 보물을 써 보자.',12,8];
 if(room.part==='east'&&relicDeviceCleared(s,room)&&!s.dungeons.master.has(room.id)&&!relicSealed(s,room))
  return ['큰 열쇠 상자 열기','북쪽 샛길 아래 상자의 자물쇠가 풀렸다.','상자를 조사한 뒤 샛길로 돌아간다.',16,7];
 return relicDeviceCleared(s,room)?['갈림방으로 돌아가기','이 방의 문양이 켜졌다.','들어왔던 문으로 돌아가자.',map.exits[0].x,map.exits[0].y]:['보물로 문양 작동시키기',toolHints[room.device.tool],'바닥의 발판과 장치를 살피자.',room.device.target.x,room.device.target.y];
}

const bossPoint=point(12,7);
const shroudKnot=point(12,6);
const coreSize=3;
export function enterRelicRoom(s,map,hp) {
 s.relicBoss=map.relicDungeon?.part==='boss'&&!relicRoomCleared(s,map.relicDungeon)?{
  hp:Number.isInteger(hp)&&hp>0&&hp<=coreSize?hp:coreSize,phase:'rest',until:s.clock+1.5,round:0,marks:[]
 }:null;
}
export function relicBlocks(s,map,p,dashing) {
 const room=map.relicDungeon;
 if(!room||!s.dungeons)return false;
 if(room.part==='entry')return false;
 if(room.part==='hall')return !s.owned.includes(room.id)&&same(p,{x:12,y:8});
 if(room.part==='boss')return !!s.relicBoss?.hp&&(room.id!=='bow'||!dashing)&&same(p,bossPoint);
 return room.device.tool==='bow'&&!relicDeviceCleared(s,room)&&!dashing&&room.device.hazard.some(at=>same(at,p));
}
function lightSeal(s,room,at,notify) {
 const seal=sealId(room);
 if(s.dungeons.seals.has(seal))return false;
 s.dungeons.seals.add(seal);s.revision++;
 s.events.push({type:'relicSpark',at,t:s.clock,life:.85});
 notify(s,'문양이 켜졌다. 갈림방의 북쪽 문에 빛이 닿는다.',2.4);
 return true;
}
function hitCore(s,room,notify) {
 const boss=s.relicBoss;
 if(!boss?.hp||boss.phase==='recoil')return false;
 boss.hp--;boss.marks=[];s.revision++;
 s.events.push({type:'relicSpark',at:bossPoint,t:s.clock,life:.65});
 if(boss.hp){
  boss.phase='recoil';boss.until=s.clock+.75;
  notify(s,'파수꾼의 문양 하나가 깨졌다.',1.25);
 }else{
  s.dungeons.cleared.add(room.id);s.hp++;
  s.events.push({type:'vigor',at:bossPoint,t:s.clock,life:3,body:'북쪽의 귀환 샛문이 열렸다.'});
  notify(s,'최대 체력 +1 · 북쪽 샛문이 열렸다.',4);
 }
 return true;
}
export function relicAction(s,map,action,face,notify) {
 const room=map.relicDungeon;
 if(!room||!s.dungeons||room.part==='hall'||room.part==='entry'||!s.owned.includes(room.device?.tool??room.id))return false;
 const [dx,dy]=DIRECTIONS[face];
 const ready=(p)=>distance(s.p,p)<=2&&toward(s.p,p)===face;
 if(room.part==='boss'){
  const boss=s.relicBoss;if(!boss?.hp||boss.phase!=='open')return false;
  const hit=room.id==='sword'&&action==='sword'&&same(shift(s.p,dx,dy),bossPoint)||
   room.id==='staff'&&action==='staff'&&s.lanternOn&&ready(bossPoint)||
   room.id==='rope'&&action==='rope'&&ready(bossPoint)||
   room.id==='bow'&&action==='dashStep'&&same(s.p,bossPoint)||
   room.id==='shroud'&&action==='step'&&s.worn&&same(s.p,shroudKnot);
  if(hit&&action==='rope')s.events.push({type:'relicRay',from:{...s.p},at:bossPoint,t:s.clock,life:.45});
  return hit&&hitCore(s,room,notify);
 }
 const {from,target,tool}=room.device;
 const at=distance(s.p,target),looking=ready(target);
 const hit=tool==='staff'&&action==='step'&&s.lanternOn&&at<=1||
  tool==='bow'&&action==='dashStep'&&same(s.p,target)&&s.relicRun&&same(s.relicRun,from)||
  tool==='sword'&&action==='sword'&&same(shift(s.p,dx,dy),target)||
  tool==='rope'&&action==='rope'&&looking||
  tool==='shroud'&&action==='step'&&s.worn&&same(s.p,target);
 if(hit&&action==='rope'&&!relicDeviceCleared(s,room))s.events.push({type:'relicRay',from:{...s.p},at:target,t:s.clock,life:.45});
 return hit&&lightSeal(s,room,target,notify);
}
export function relicPrompt(s,map){
 const room=map.relicDungeon;if(!room||!s.dungeons||(room.device?.tool??room.id)!=='rope'||s.motion)return null;
 const target=room.part==='boss'?(s.relicBoss?.phase==='open'?bossPoint:null):room.device?.target;
 if(!target||distance(s.p,target)>2||toward(s.p,target)!==s.face||relicDeviceCleared(s,room))return null;
 return {...target,kind:'relicRope',label:'고리에 밧줄 걸기'};
}
const floor=(map,p)=>map.tiles[p.y]?.[p.x]==='.';
function warning(map,p,round,id){
 const centre=point(Math.round(p.x),Math.round(p.y));
 const ends=id==='sword'||id==='shroud'?[-2,-1,0,1,2].map(i=>point(centre.x+i,centre.y)):
  id==='rope'||id==='bow'?[-2,-1,0,1,2].map(i=>point(centre.x,centre.y+i)):
  [centre,...Object.values(DIRECTIONS).map(([x,y])=>shift(centre,x,y))];
 if(round%3===0)ends.push(...Object.values(DIRECTIONS).map(([x,y])=>shift(centre,x*2,y*2)));
 return ends.filter(at=>floor(map,at));
}
const onMark=(p,at)=>Math.abs(at.x-p.x)<.55&&Math.abs(at.y-p.y)<.55;
export function advanceRelicRoom(s,map,p,notify,harm){
 const room=map.relicDungeon;
 if(!room||!s.dungeons)return;
 if(room.part==='west'||room.part==='east'){
  const {from,target,hazard,tool}=room.device;
  if(relicDeviceCleared(s,room)||!s.owned.includes(tool))return;
  if(tool==='crown'&&s.focus&&same(s.p,from)&&toward(from,target)===s.face&&s.clock%2<.65)lightSeal(s,room,target,notify);
  if(tool==='staff'&&s.lanternOn&&distance(s.p,target)<=1)lightSeal(s,room,target,notify);
  if(tool==='shroud'&&!s.worn&&[...hazard,target].some(at=>onMark(p,at)))harm(s,p,'감시 문양이 버터를 발견했다. 수의를 여며 보자.','relic');
  return;
 }
 const boss=s.relicBoss;
 if(!boss?.hp||s.clock<boss.until)return;
 if(boss.phase==='wind'){
  if(room.id==='crown'&&s.focus&&s.face==='up'&&boss.marks.some(at=>onMark(p,at))){
   s.events.push({type:'relicRay',from:{...s.p},at:bossPoint,t:s.clock,life:.48});
   hitCore(s,room,notify);return;
  }
  if(boss.marks.some(at=>onMark(p,at)))harm(s,p,'파수꾼의 공격에 맞았다. 붉은 바닥에서 벗어나자.','relic');
  if(s.relicBoss!==boss)return;
  boss.phase='open';boss.until=s.clock+2.5;boss.marks=[];
 }else if(boss.phase==='open'){
  boss.phase='rest';boss.until=s.clock+.55;
 }else{
  boss.phase='wind';boss.until=s.clock+1.25;
  boss.round++;
  boss.marks=room.id==='crown'?[8,9,10,11,12,13].map(y=>point(12,y)):warning(map,p,boss.round,room.id);
 }
}
export const relicBossView = s => s.relicBoss?.hp ? {
 name:RELIC_DUNGEONS[s.scene.split('-')[1]].boss,
 status:s.relicBoss.phase==='open'?'보물로 반격':s.relicBoss.phase==='wind'?'공격 예고':'문양 '+s.relicBoss.hp+'개'
}:null;
export const relicBossPoint=bossPoint;
export const relicKnot=shroudKnot;
