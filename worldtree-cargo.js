// A box occupies a socket on its own track. The same sockets drive the
// floor paint, hit test, slide stops and saved position. No map mutation.
import {DIRECTIONS,same,shift} from './worldtree-world.js?v=relic23';
import {APPLE_CAPACITY,APPLE_REGROW_MS} from './worldtree-orchard.js?v=apple322';

function track(id,cells){
 const path=cells.map(([x,y])=>({x,y}));
 return {id,path,home:path[0],end:path.at(-1),last:path.length-1};
}
export const west=track('west',[[7,7],[7,8],[7,9],[8,9],[9,9]]);
export const east=track('east',[[19,13],[19,12],[19,11],[19,10],[19,9],[18,9],[18,10],[17,10],[16,10],[16,9],[17,9],[17,8],[18,8],[16,8]]);
const joint=5;
export const rollers=east.path.slice(joint),relay=rollers[2];
export const mill=track('mill',[[19,9],[20,9],[20,8],[19,8],[18,8],[17,8],[17,9],[17,10]]);
export const briar=mill.path[5];
function circuit(id,side){
 return track(id,[[8,8],[8,7],[9,7],[9,6],[9,5],[8,5],[7,5]].map(([x,y])=>[side?24-x:x,y]));
}
const left=circuit('left',false),right=circuit('right',true);
export const spring=r=>r===left||r===right;
const tracks={freightCut:[west,east],millRace:[mill],serviceHall:[left,right]};
export const rails=scene=>tracks[scene]??[];
export const seated=(cargo,r)=>cargo?.[r.id]===r.last;
export const pouch=cargo=>seated(cargo,west)&&seated(cargo,east);
export const paired=cargo=>seated(cargo,left)&&seated(cargo,right);
export const boxAt=(cargo,r)=>seated(cargo,r)?null:r.path[cargo?.[r.id]??0];
// v1 recorded indices from the old, shorter tracks. Keep every old stop
// on the same tile and translate the two seated terminals to their new ends.
const legacyStops={east:[0,6,7,8,9,10,11,12,13],mill:[0,3,4,5,6,7],left:[0,1,6],right:[0,1,6]};
export function packCargo(cargo){
 return Object.keys(cargo).length?{cargo:{...cargo,version:2}}:{};
}
export function restoreCargo(raw,now=Date.now()){
 const cargo={};
 for(const r of Object.values(tracks).flat()){
  const saved=raw?.[r.id];
  if(!Number.isInteger(saved))continue;
  const n=raw.version===2||r===west?saved:legacyStops[r.id][saved];
  if(Number.isInteger(n)&&n>0&&n<=r.last)cargo[r.id]=n;
 }
 if(raw?.live===true||boxAt(cargo,east)===relay)cargo.live=true;
 if(seated(cargo,east)&&!cargo.live)delete cargo.east;
 if(raw?.cut===true||cargo.mill>=mill.path.indexOf(briar))cargo.cut=true;
 if(seated(cargo,mill)&&Number.isSafeInteger(raw.ready)&&raw.ready>now)cargo.ready=Math.min(raw.ready,now+APPLE_REGROW_MS);
 return cargo;
}
export function cargoAt(s,p){
 for(const r of rails(s.scene)){
  const box=boxAt(s.cargo,r);
  if(box&&same(box,p))return r;
 }
 return null;
}
export function cargoSolid(s,p){
 return s.scene==='freightCut'&&same(p,west.end)&&!seated(s.cargo,west)||!!cargoAt(s,p);
}
function slot(r,at,face){
 const next=shift(at,...DIRECTIONS[face]);
 const index=r.path.findIndex(p=>same(p,at));
 // Parallel runs don't connect sideways. Only the nine rollers allow turns
 // in both axes. The loading spur enters at the middle right roller.
 return r.path.findIndex((p,i)=>same(p,next)&&(Math.abs(i-index)===1||
  r===east&&index>=joint&&i>=joint));
}
const thorns='가시덩굴이 바퀴에 엉켰다. 이프리트의 검으로 베어 내자.';
const tension='용수철이 도로 튕겨 낸다. 낯선 자의 활로 상자에 돌진하자.';
function obstruction(s,r,next,dash){
 if(next<0)return '';
 if(r===mill&&!s.cargo.cut&&r.path[next]===briar)return thorns;
 if(r===east&&next===r.last&&!s.cargo.live)return '하역대 전원이 꺼져 있다. 번개 발판부터 눌러야 한다.';
 if(spring(r)&&next===r.last&&!dash)return tension;
 return '';
}
export function shearBriar(s,at,notify){
 if(s.scene!=='millRace'||s.cargo.cut||!same(at,briar))return false;
 s.cargo.cut=true;s.revision++;
 s.events.push({type:'cargoCut',at:briar,t:s.clock,life:.5});
 notify(s,'가시덩굴이 끊어졌다. 수레가 모퉁이를 돌 수 있다.',1.9);
 return true;
}
export function cargoPrompt(s){
 if(s.motion||!tracks[s.scene])return null;
 const front=shift(s.p,...DIRECTIONS[s.face]),r=cargoAt(s,front);
 if(r){
  const n=slot(r,front,s.face),can=n>=0,reset=!can&&!same(front,r.home);
  if(spring(r)&&n===r.last)return {...front,kind:'cargoDash',label:'활로 돌진해 단자에 꽂기'};
  if(obstruction(s,r,n,false))return {...front,kind:'cargoHint',label:r===east?'꺼진 하역대 전원 확인':'엉킨 덩굴 살피기'};
  return {...front,kind:reset?'cargoReset':can?'cargoPush':'cargoHint',
   label:reset?'화물 원위치로':can?'화물 밀기':'바퀴 자국 살피기'};
 }
 if(s.scene==='millRace'&&!s.cargo.cut&&same(front,briar))return s.owned.includes('sword')?{...front,kind:'cargoVine',useTool:'sword',label:'검으로 가시덩굴 베기'}:{...front,kind:'cargoHint',label:'가시덩굴 살피기'};
 if(s.scene==='millRace'&&seated(s.cargo,mill)&&same(front,mill.end)&&s.orchard.count<APPLE_CAPACITY)
  return {...front,kind:'cargoApple',label:Date.now()>=(s.cargo.ready??0)?'물레 바구니에서 사과 받기':'다음 사과까지 확인'};
 if(s.scene!=='freightCut')return null;
 if(!seated(s.cargo,west)&&same(front,west.end))return {...front,kind:'cargoFence',label:'금 간 울타리 살피기'};
 if(!seated(s.cargo,east)&&(same(front,relay)||same(front,east.end)))return {...front,kind:'cargoRelay',label:'하역대 전선 살피기'};
 return null;
}
export function cargoHint(s){
 if(s.scene==='serviceHall')return '두 상자를 위쪽 단자에 꽂으면 드론의 전원이 끊긴다. 마지막 한 칸은 활로 돌진하자.';
 if(s.scene==='millRace'&&!s.cargo.cut)return thorns;
 if(s.scene==='millRace')return '물레에서 뻗은 홈통 끝에 사과가 그려져 있다. 바퀴 자국은 둑 쪽으로 꺾인다.';
 if(!seated(s.cargo,west)&&s.p.x<12)return '울타리의 금과 상자 앞의 쇠촉이 맞는다. 모퉁이에선 상자 옆으로 돌아가 밀자.';
 return s.cargo.live?'전선에 불이 들어왔다. 상자를 불이 켜진 하역대에 밀어 넣자.':'번개 발판에서 하역대로 전선이 이어진다. 상자 무게로 발판을 눌러 보자.';
}
export function millApple(s,notify){
 const now=Date.now(),seconds=Math.ceil(((s.cargo.ready??0)-now)/1000);
 if(seconds>0){notify(s,'물레 바구니에 다음 사과가 오기까지 '+seconds+'초',1.8);return;}
 if(s.orchard.count>=APPLE_CAPACITY){notify(s,'물레가 돌기 시작했다. 가방이 비면 여기서 사과를 받을 수 있다.');return;}
 s.cargo.ready=now+APPLE_REGROW_MS;s.orchard.count++;s.revision++;
 s.events.push({type:'cargoFruit',at:mill.end,t:s.clock,life:.68});
 notify(s,'물레 바구니에서 사과 +1  ·  '+s.orchard.count+' / '+APPLE_CAPACITY,2.2);
}
export function resetBox(s,r,occupied,notify){
 if(!r||seated(s.cargo,r)||!s.cargo[r.id])return;
 if(same(r.home,s.p)||occupied(r.home)){notify(s,'처음 놓였던 칸을 비워야 한다.',1.2);return;}
 const from=boxAt(s.cargo,r);
 delete s.cargo[r.id];s.revision++;
 s.events.push({type:'cargoReset',at:r.home,from,t:s.clock,life:.34});
}
// A running bump travels along a straight run. Corners and an unpowered
// switch catch the wheels. A normal step always advances exactly one cell.
export function pushBox(s,r,face,dash,occupied,notify){
 const cargo=s.cargo,from=boxAt(cargo,r);
 let at=from,n=-1,reason='';
 do{
  const next=slot(r,at,face);
  if(next<0)break;
  const dest=r.path[next];
  reason=obstruction(s,r,next,dash);
  if(reason)break;
  if(occupied(dest)){reason='상자 앞을 몬스터가 막고 있다.';break;}
  n=next;at=dest;
  if(at===r.end||r===east&&at===relay&&!cargo.live)break;
 }while(dash);
 if(n<0){
  if(reason&&(s.message!==reason||s.clock>s.messageUntil))notify(s,reason,1.45);
  return false;
 }
 const live=r===east&&at===relay&&!cargo.live;
 if(live)cargo.live=true;
 cargo[r.id]=n;s.revision++;
 const duration=dash ? .08+.04*Math.hypot(from.x-at.x,from.y-at.y) : .23;
 const done=at===r.end;
 s.events.push({type:'cargoMove',id:r.id,from,at,face,dash,duration,live,done,t:s.clock,life:duration+.66});
 if(reason)notify(s,reason,1.8);
 if(live)notify(s,'철컥! 하역대에 불이 들어왔다.',1.45);
 return {duration,done};
}
