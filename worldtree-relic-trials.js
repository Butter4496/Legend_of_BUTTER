import {DIRECTIONS,same,shift} from './worldtree-world.js?v=relic23';

// Each room has its own walkable footprint. The underlying floor includes
// bridge spans, so exits and route tools can still use the final terrain.
export const puzzleNames={
 bow:'잔광을 쫓는 두 번의 질주',sword:'화로와 돌추',
 rope:'공중에 매달린 나루',shroud:'빛을 피해 숨은 혼불',crown:'세 거울의 회랑'
};
export const puzzleId=key=>Object.keys(puzzleNames).find(id=>key==='puzzle-'+id);
export function nextPuzzle(chapter){
 const ids=Object.keys(puzzleNames),id=puzzleId(chapter);
 return id?'puzzle-'+ids[(ids.indexOf(id)+1)%ids.length]:null;
}
const point=(x,y)=>({x,y});
const shapes={
 bow:[[5,9,8,12],[8,10,12,10],[12,9,14,12],[14,11,17,12],[17,7,17,11],[15,6,19,7],[16,5,17,5]],
 sword:[[5,9,8,11],[9,9,10,9],[7,11,10,12],[8,10,12,10],[12,8,15,12],[14,6,19,11],[16,5,18,5],[17,12,18,12]],
 rope:[[5,9,9,12],[7,8,9,8],[9,10,15,10],[13,10,15,12],[14,5,14,10],[14,6,18,6],[16,5,18,7]],
 shroud:[[5,9,8,11],[7,8,18,11],[8,6,12,8],[9,12,14,13],[14,6,17,8],[16,5,16,5],[16,9,19,12]],
 crown:[[5,9,8,11],[8,8,13,12],[10,6,18,8],[15,9,19,12],[13,10,15,11],[16,5,16,6]]
};
function lane(x,y,u,v){
 const n=Math.abs(u-x)+Math.abs(v-y);
 return {tool:'bow',from:point(x,y),target:point(u,v),hazard:Array.from({length:n-1},(_,i)=>point(x+(i+1)*Math.sign(u-x),y+(i+1)*Math.sign(v-y)))};
}
const jump=lane(8,10,12,10),spring=lane(17,11,17,7);
export const BOW_TIME=5;
export const FORGE_SLIDE=.29;
export const rails=[point(16,10),point(18,10),point(18,7),point(16,7)];
export const spans=[
 {from:point(9,10),hook:point(15,10),gap:[10,11,12].map(x=>point(x,10)),face:'right'},
 {from:point(14,10),hook:point(14,5),gap:[7,8,9].map(y=>point(14,y)),face:'up'},
 {from:point(14,6),hook:point(18,6),gap:[point(15,6)],face:'right'}
];
export const wisps=[point(10,7),point(12,12),point(17,9)];
export const mirrors=[point(11,10),point(11,7),point(17,7)];
export const sun=point(8,10),receiver=point(17,11);
export function shapeTrial(map,id){
 if(!shapes[id])return;
 for(const row of map.tiles)row.fill('#');
 for(const [l,t,r,b] of shapes[id])for(let y=t;y<=b;y++)for(let x=l;x<=r;x++)map.tiles[y][x]='.';
 const room=map.relicDungeon;
 room.trial=id;
 room.lanes=id==='bow'?[jump,spring]:id==='sword'?[jump]:[];
 // Stable landmarks for the map and the first-use view.
 room.device={
  bow:jump,sword:{tool:id,from:point(15,10),target:rails[0]},
  rope:{tool:id,from:spans[0].from,target:spans[0].hook},
  shroud:{tool:id,from:point(8,9),target:wisps[0]},
  crown:{tool:id,from:point(10,10),target:mirrors[0]}
 }[id];
}
export function restoreTrials(raw){
 const read=(id,max)=>Number.isInteger(raw?.[id])&&raw[id]>=0&&raw[id]<=max?raw[id]:0;
 return {sword:read('sword',2),rope:read('rope',2),shroud:read('shroud',7),crown:read('crown',7)};
}
export const trialDone=(s,id)=>s.dungeons.seals.has(id+'-east')||s.dungeons.cleared.has(id);
const crossed=(s,id)=>s.dungeons.seals.has(id+'-relay')||trialDone(s,id);
const available=(s,id)=>s.owned.includes(id)&&!trialDone(s,id);
export const energy=s=>Math.max(0,((s.springUntil??0)-s.clock)/BOW_TIME);
export const forgeIndex=s=>trialDone(s,'sword')?3:s.dungeons.trials.sword;
export const bridgeCount=s=>trialDone(s,'rope')?3:s.dungeons.trials.rope;
// Only correct the turn into a dead end. An intentional retreat or attack
// along open ground stays under the player's control.
function launchPlate(s,room){
 if(!s.dungeons||!room?.lanes?.length||!available(s,room.id)||!s.owned.includes('bow'))return null;
 const l=room.lanes[crossed(s,room.id)?1:0];
 return l&&same(s.p,l.from)&&(l!==spring||energy(s)>0)?l:null;
}
export function trialAim(s,room,tool){
 if(tool==='bow'){
  const l=launchPlate(s,room);
  if(l===spring&&s.face==='right')return 'up';
 }
 if(tool==='rope'&&room?.trial==='rope'&&s.dungeons&&available(s,'rope')){
  const n=bridgeCount(s),span=spans[n];
  if(n>0&&same(s.p,span.from)&&s.face===spans[n-1].face)return span.face;
 }
 return s.face;
}
export function trialJump(s,room,dir){
 const l=launchPlate(s,room);
 return !!l&&same(shift(s.p,...dir),l.hazard[0]);
}
export function trialSolid(s,room,p,airborne){
 const id=room.id;
 if(!airborne&&!trialDone(s,id)&&room.lanes.some(l=>(l!==jump||!crossed(s,id))&&l.hazard.some(q=>same(p,q))))return true;
 if(id==='sword')return same(p,rails[forgeIndex(s)]);
 if(id==='rope')return spans.some((span,i)=>same(p,span.hook)||i>=bridgeCount(s)&&span.gap.some(q=>same(q,p)));
 if(id==='crown')return [sun,...mirrors,receiver].some(q=>same(q,p));
 return false;
}
// The upper and lower watch lights cross the spirits' resting places. Use the
// same moving discs for gameplay and drawing, including reduced motion.
export const eyeRadius=1.22;
export function watchers(t){
 return [point(10+1.9*Math.sin(t*1.5),7),point(12+2.1*Math.cos(t*1.35),12),point(17,9+2.1*Math.sin(t*1.18))];
}
const seen=(p,t)=>watchers(t).some(q=>Math.hypot(q.x-p.x,q.y-p.y)<=eyeRadius);
export const mirrorAngles=bits=>bits^4;
export function rayPath(map,bits){
 const path=[sun];let p=sun,dx=1,dy=0;
 for(let n=0;n<60;n++){
  p=shift(p,dx,dy);
  if(map.tiles[p.y]?.[p.x]!=='.')break;
  path.push(p);
  if(same(p,receiver))break;
  const i=mirrors.findIndex(m=>same(m,p));
  if(i<0)continue;
  const flip=bits&(1<<i)?-1:1;
  [dx,dy]=[dy*flip,dx*flip];
 }
 return path;
}
function burst(s,at,from){
 s.events.push({type:'relicSpark',at,t:s.clock,life:.65});
 if(from)s.events.push({type:'relicRay',from,at,t:s.clock,life:.38});
 s.revision++;
}
export function trialAction(s,map,action,face,notify,finish){
 const room=map.relicDungeon,id=room.id,state=s.dungeons.trials;
 if(!available(s,id))return false;
 const ahead=shift(s.p,...DIRECTIONS[face]);
 if(action==='dashStep'&&s.relicRun&&room.lanes.length){
  if(same(s.relicRun,jump.from)&&same(s.p,jump.target)&&!crossed(s,id)){
   s.dungeons.seals.add(id+'-relay');burst(s,s.p);
   if(id==='bow')s.springUntil=s.clock+BOW_TIME;
   return true;
  }
  // Landing a running dash exactly on the charged corner earns a
  // second launch immediately. Never refresh mid-flight or after expiry.
  if(id==='bow'&&same(s.p,spring.from)&&energy(s)>0&&s.dashLeft===0&&s.face==='right'){
   s.dashReady=s.clock;burst(s,s.p);
  }
  // Validate at take-off, so the last fraction of a second is always fair.
  if(id==='bow'&&same(s.relicRun,spring.from)&&same(s.p,spring.target)&&crossed(s,id))return finish(s,room,s.p,notify);
 }
 if(id==='sword'&&action==='sword'&&same(ahead,rails[state.sword])){
  const i=state.sword,[dx,dy]=DIRECTIONS[face];
  const next=[i+1,i-1].find(n=>rails[n]&&Math.sign(rails[n].x-ahead.x)===dx&&Math.sign(rails[n].y-ahead.y)===dy);
  if(next===undefined){s.events.push({type:'forgeClink',at:ahead,t:s.clock,life:.8});notify(s,'돌추 밑에 홈이 파여 있다. 홈을 따라 밀어 보자.',2);return true;}
  if(s.clock<(s.forgeUntil??0))return true;
  s.forgeUntil=s.clock+FORGE_SLIDE;
  s.events.push({type:'forgeSlide',from:ahead,at:rails[next],t:s.clock,life:FORGE_SLIDE});
  if(next===3)return finish(s,room,rails[next],notify);
  state.sword=next;burst(s,rails[next]);return true;
 }
 if(id==='rope'&&action==='rope'){
  const span=spans[state.rope];
  if(!same(s.p,span.from)||face!==span.face)return false;
  burst(s,span.hook,span.from);
  if(state.rope===2)return finish(s,room,span.hook,notify);
  state.rope++;return true;
 }
 if(id==='shroud'&&action==='step'){
  const i=wisps.findIndex(q=>same(s.p,q));
  if(i<0||state.shroud&(1<<i))return false;
  if(!s.worn||seen(s.p,s.clock)){
   if(!s.worn)notify(s,'혼불이 멀어진다. 수의를 여미고 다시 다가가자.',1.6);
   return false;
  }
  state.shroud|=1<<i;burst(s,wisps[i]);
  if(state.shroud===7)finish(s,room,wisps[i],notify);
  else notify(s,'혼불을 품었다. 남은 혼불 '+wisps.filter((_,j)=>!(state.shroud&(1<<j))).length+'개',1.4);
  return true;
 }
 if(id==='crown'&&action==='crown'){
  const i=mirrors.findIndex(m=>same(m,ahead));if(i<0)return false;
  s.focus=false;state.crown^=1<<i;burst(s,ahead);
  if(same(rayPath(map,mirrorAngles(state.crown)).at(-1),receiver))return finish(s,room,receiver,notify);
  return true;
 }
 return false;
}
export function advanceTrial(s,room,p,notify,finish){
 if(!available(s,room.id))return;
 if(room.id==='bow'&&crossed(s,'bow')){
  if(same(s.p,jump.target)){
   if(!energy(s))s.events.push({type:'relicSpark',at:s.p,t:s.clock,life:.65});
   s.springUntil=s.clock+BOW_TIME;
  }else if(s.springUntil&&!energy(s)&&!s.leap){
   s.springUntil=0;
   notify(s,'잔광이 꺼졌다. 왼쪽 착지판을 다시 밟자.',2);
  }
 }
 if(room.id!=='shroud'||!s.worn)return;
 if(seen(p,s.clock)){
  s.worn=false;s.revision++;s.events.push({type:'veil',at:{...p},t:s.clock,on:false});
  notify(s,'빛에 수의가 벗겨졌다. 그늘에서 다시 여미자.',1.6);return;
 }

}
export function trialPrompt(s,room){
 const id=room.id,ahead=shift(s.p,...DIRECTIONS[s.face]);
 if(!available(s,id))return null;
 const lane=launchPlate(s,room);
 if(lane&&trialJump(s,room,DIRECTIONS[trialAim(s,room,'bow')]))return {...lane.hazard[0],kind:'jumpBank',useTool:'bow',label:lane===spring?'활로 북쪽 건너기':'활로 맞은편 건너기'};
 if(id==='sword'&&same(ahead,rails[forgeIndex(s)]))return {...ahead,kind:'relicStone',useTool:id,label:'검으로 돌추 밀기'};
 if(id==='rope'){
  const span=spans[bridgeCount(s)];
  if(same(s.p,span.from)&&trialAim(s,room,'rope')===span.face)return {...span.hook,kind:'relicRope',useTool:'rope',label:'밧줄로 건너편 다리 당기기'};
 }
 if(id==='shroud'&&!s.worn&&!seen(s.p,s.clock)&&!wisps.some(q=>same(s.p,q)))return {...s.p,kind:'relicVeil',useTool:id,label:'수의 여미기'};
 if(id==='crown'&&mirrors.some(m=>same(m,ahead)))return {...ahead,kind:'relicMirror',useTool:id,label:'왕관으로 거울 돌리기'};
 return null;
}
export function trialHint(s,room){
 const {id}=room,t=s.dungeons.trials;
 const hint=(p,title,clue,detail)=>[title,clue,detail,p.x,p.y];
 if(room.lanes.length&&!crossed(s,id))return hint(jump.from,'황동 발판에서 건너기','발판 끝의 화살깃이 건너편을 향하고 있다.','틈을 향해 활로 돌진하자.');
 switch(id){
 case 'bow':return hint(energy(s)?spring.from:jump.target,'잔광이 남은 동안 두 번째 틈 건너기','첫 착지판에 서면 바닥에 빛이 흐른다.','빛이 꺼지기 전에 오른쪽 끝에서 북쪽으로 돌진하자. 놓치면 첫 착지판으로 돌아가자.');
 case 'sword':return hint(rails[t.sword],'돌추를 화로에 끼우기','홈이 꺾이는 곳에서 돌추가 멈춘다.','검으로 돌추를 치자. 방향을 바꿀 때는 옆으로 돌아가야 한다.');
 case 'rope':return hint(spans[t.rope].from,'끊어진 다리 잇기','발판에 새긴 화살표가 건너편 고리를 가리킨다.','화살표 위에서 고리 쪽을 바라보고 밧줄을 걸자.');
 case 'shroud':return hint(wisps.find((_,i)=>!(t.shroud&(1<<i)))??wisps[0],'흩어진 혼불 세 개 모으기','빛이 비켜 간 틈에 수의를 여미고 혼불로 걸어 들어가자.','어둠 속에서 수의를 다시 여밀 수 있다. 혼불은 어느 쪽부터 모아도 된다.');
 case 'crown':return hint(mirrors.find((_,i)=>((t.crown^7)&1<<i))??receiver,'빛을 남동쪽 수정에 보내기','거울 앞에서 왕관을 쓰면 거울의 기울기가 바뀐다.','빛이 끊기는 곳부터 살펴보자. 빛줄기를 따라가면 다음 거울이 보인다.');
 }
}
