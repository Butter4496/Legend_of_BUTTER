import {pouch} from './worldtree-cargo.js?v=lane336';
import {maxHealth} from './worldtree-health.js?v=dungeons293';
import {INSPECTOR} from './worldtree-yard.js?v=circuit142';
import {DIRECTIONS,shift,same} from './worldtree-world.js?v=relic23';
import {prizeFor} from './worldtree-journey-combat.js?v=gather341';
import {SLUICE_STONE} from './worldtree-sluice.js?v=sluice82';
import {staffReach} from './worldtree-strikes.js?v=gale327';

// Patches grow on the shoulder, leaving a clear route even before Butter earns the sword.
const beds={
 southwall:[[5,9],[8,5,2],[19,10]],freightCut:[[5,8],[8,12]],millRace:[[4,7],[7,12,2],[16,10]],
 fenroad:[[5,12],[8,6,2],[17,10]],
 hub:[[7,7],[8,10,1,'hub/8,8'],[9,10],[14,10],[16,5,2],[19,6]],
 falls:[[17,12],[16,11],[8,11,2],[6,12]],
 lake:[[14,13],[15,13],[18,12,2],[8,5]],
 foot:[[7,8],[9,7],[15,6],[19,11,2]],
};
const key=(scene,p)=>scene+'/'+p.x+','+p.y;
export const BREAD_COST=2,WRAP_COST=8,STONE_COST=2,STONE_PACK=6,STONE_CAPACITY=24;
export const stoneCapacity=s=>STONE_CAPACITY+(pouch(s.cargo)?STONE_PACK:0);
export const GRASS_DROP_CHANCE=.35;
export const grassReward=(s,blade)=>s.purse?.emptyGrass?.has(blade.id)?null:s.dungeons?blade.reward??'coin':'coin';
export function gatherStones(s,count){
 const gain=Math.min(count,stoneCapacity(s)-s.purse.stones);
 if(gain>0){s.purse.stones+=gain;s.revision++;}
 return gain;
}
export const PANTRY_COUNTER={x:11,y:8},WRAP_STAND={x:14,y:8};
export const breadHealing=s=>s.purse.wrap?3:2;
export const breadCount=s=>s.purse.bun?(s.purse.spare?2:1):0;
export const breadCapacity=s=>s.archive.stair?2:1;
export const atPantry=s=>s.scene==='bakery'&&Math.abs(s.p.x-PANTRY_COUNTER.x)+Math.abs(s.p.y-PANTRY_COUNTER.y)===1;
const breadStalls={hub:{x:10,y:6}};
export function supplyVendor(s){
 if(atPantry(s))return {name:'에슈르의 진열대',wrap:true};
 const stall=breadStalls[s.scene];
 return stall&&Math.abs(s.p.x-stall.x)+Math.abs(s.p.y-stall.y)===1?
  {name:s.scene==='hub'?'에슈르의 빵수레':'우유빵 진열대',wrap:false}:null;
}
// A patch moved off the cart road keeps its original collectible ID in v1 saves.
const patchId=(scene,[x,y,,savedId])=>savedId??key(scene,{x,y});
const blade=(scene,row,i,reward)=>({kind:'grass',x:row[0],y:row[1],label:'풀숲 살펴보기',variant:i%3,id:patchId(scene,row),reward});
const values=new Map();
for(const [scene,bed] of Object.entries(beds))for(const row of bed)values.set(patchId(scene,row),row[2]??1);

// Authored patches name the cells they can occupy. Filter after the map has
// all its doors, signs and floor, so a patch never sits on a threshold.
const clusters={
 hub:[[14,10,2],[18,5,3]],southwall:[[5,9,2],[8,5,3]],freightCut:[[5,8,2]],
 millRace:[[7,12,2]],fenroad:[[8,6,3]],falls:[[16,11,2]],
 lake:[[18,11,3]],foot:[[7,7,2]]
};
export const blades=scene=>(beds[scene]??[]).map((row,i)=>blade(scene,row,i,i%3===0?'heart':i%3===1?'stone':'coin'));
export function addGrassPatches(scenes, reserved){
 for(const [id,patches] of Object.entries(clusters)){
  const map=scenes[id];
  for(const [x,y,size] of patches){
   for(let row=0;row<size;row++)for(let col=0;col<size;col++){
    const p={x:x+col,y:y+row};
    if(map.tiles[p.y]?.[p.x]!=='.'||map.props.some(o=>same(o,p))||map.exits.some(o=>same(o,p))||reserved(map,p))continue;
    const n=row*size+col,grass=blade(id,[p.x,p.y],n,n%5===0?'heart':n%2===0?'coin':'stone');
    values.set(grass.id,1);map.props.push({...grass,extraPatch:true});
   }
  }
 }
}
const caches=[
 {id:'root-watch',scene:'rootLift',x:3,y:3,gold:3,name:'잔교 초소의 동전함'},
 {id:'orchard-hamper',scene:'southwall',x:19,y:6,gold:3,name:'과수원 수확함'},
 {id:'sluice-bank',scene:'lake',x:9,y:8,gold:4,name:'돌수문의 동전함',requires:SLUICE_STONE},
 {id:'buried-side',scene:'netiCave',x:19,y:7,gold:4,name:'낡은 동전함'},
 {id:'freight-bank',scene:'freightCut',x:16,y:3,gold:3,name:'수로 위 동전함'},
 {id:'reed-alcove',scene:'reedgate',x:20,y:11,gold:4,name:'갈대 둑의 동전함'},
 {id:'crag-ledge',scene:'highpass',x:20,y:10,gold:4,name:'고갯길 동전함'},
 {id:'dye-ledge',scene:'dyeYard',x:17,y:4,gold:4,name:'염색 마당의 동전함'}
];
const cacheValues=new Map(caches.map(cache=>[cache.id,cache.gold]));
export function recordedGold({huntGold,caches,gathered,paid,wrap},freightPay){
 return huntGold+freightPay+[...caches].reduce((sum,id)=>sum+cacheValues.get(id),0)+
  [...gathered].reduce((sum,id)=>sum+values.get(id),0)+[...paid].reduce((sum,id)=>sum+prizeFor(id).gold,0)-
  (wrap?WRAP_COST:0);
}
export const supplyCaches=scene=>caches.filter(cache=>cache.scene===scene).map(cache=>({...cache,kind:'coinChest',label:cache.name+' 열기'}));
const savedSet=(list,allow)=>new Set(Array.isArray(list)?list.filter(item=>allow.has(item)):[]);
export function provisions(old,cleared=new Set(),onGround=()=>true,freightPay=0,extraPocket=false,ammo=false,capacity=STONE_CAPACITY){
 const cut=savedSet(old?.cut,values),gathered=savedSet(old?.gathered,cut);
 const emptyGrass=savedSet(old?.emptyGrass,cut);
 for(const id of gathered)emptyGrass.delete(id);
 const claimed=savedSet(old?.caches,cacheValues);
 const paid=savedSet(old?.paid,cleared),drops=new Map();
 for(const record of Array.isArray(old?.drops)?old.drops:[]){
  if(!Array.isArray(record))continue;
  const [id,p]=record,prize=prizeFor(id);
  if(!prize||!cleared.has(id)||paid.has(id))continue;
  const valid=Number.isInteger(p?.x)&&Number.isInteger(p?.y)&&onGround(prize.scene,p);
  drops.set(id,valid?{x:p.x,y:p.y}:{...prize.home});
 }
 // Some cleared-drone saves have no remaining pickup. Its battery still has to
 // be collected before either contact can be powered by hand.
 if(cleared.has(INSPECTOR)&&!paid.has(INSPECTOR)&&!drops.has(INSPECTOR))
  drops.set(INSPECTOR,{...prizeFor(INSPECTOR).home});
 const huntGold=Number.isSafeInteger(old?.huntGold)?Math.min(1000000000,Math.max(0,old.huntGold)):0;
 const earned=recordedGold({huntGold,caches:claimed,gathered,paid},freightPay);
 const wrap=old?.wrap===true&&earned>=WRAP_COST,available=earned-(wrap?WRAP_COST:0);
 const gold=Number.isInteger(old?.gold)?Math.min(available,Math.max(0,old.gold)):available;
 return {...(ammo?{stones:Number.isInteger(old?.stones)?Math.max(0,Math.min(capacity,old.stones)):6}:{}),cut,emptyGrass,gathered,paid,drops,caches:claimed,treats:savedSet(old?.treats,drops),gold,huntGold,wrap,bun:old?.bun===true,spare:extraPocket&&old?.bun===true&&old?.spare===true};
}
export const packProvisions=p=>({...(Number.isInteger(p.stones)?{stones:p.stones}:{}),gold:p.gold,huntGold:p.huntGold,wrap:p.wrap,bun:p.bun,spare:p.spare,caches:[...p.caches],cut:[...p.cut],...(p.emptyGrass.size?{emptyGrass:[...p.emptyGrass]}:{}),gathered:[...p.gathered],paid:[...p.paid],treats:[...p.treats],drops:[...p.drops].map(([id,at])=>[id,{...at}])});
export function openCache(s,obj,notify){
 const cache=caches.find(item=>item.id===obj.id&&item.scene===s.scene&&same(item,obj));
 if(!cache||Math.abs(s.p.x-cache.x)+Math.abs(s.p.y-cache.y)>1)return false;
 if(cache.requires&&!s.cleared.has(cache.requires)){notify(s,'뚜껑의 돌 문양이 수문 곁 동석의 돌껍질과 함께 빛난다. 아직 열리지 않는다.');return true;}
 if(s.purse.caches.has(cache.id)){notify(s,'뚜껑이 열린 동전함이다. 안은 비어 있다.');return true;}
 s.purse.caches.add(cache.id);s.purse.gold+=cache.gold;s.revision++;
 s.events.push({type:'cacheOpen',id:cache.id,at:{...obj},t:s.clock,life:1.1});
 notify(s,cache.name+'에서 동전을 챙겼다. 골드 +'+cache.gold,2.8);return true;
}
export function cutGrass(s,map,notify,target=null){
 const front=target??shift(s.p,...DIRECTIONS[s.face]);
 const uncut=p=>p.kind==='grass'&&!s.purse.cut.has(p.id);
 const blade=map.props.find(p=>uncut(p)&&same(p,front))??(!target&&map.props.find(p=>uncut(p)&&same(p,s.p)));if(!blade)return false;
 s.purse.cut.add(blade.id);s.revision++;s.events.push({type:'snip',t:s.clock,at:{x:blade.x,y:blade.y},face:s.face});
 // Roll exactly once at harvest. Old saves without emptyGrass keep every loose pickup.
 if(s.dungeons&&Math.random()>=GRASS_DROP_CHANCE){s.purse.emptyGrass.add(blade.id);return true;}
 if(s.purse.cut.size===s.purse.emptyGrass.size+1)notify(s,'풀잎 사이에서 반짝이는 게 튀어나왔다.',2.1);
 if(same(blade,s.p))pickGold(s,map,notify);
 return true;
}
export function brushGrass(s,map,origin,face,solid,contacts,scale=1){
 for(const blade of map.props){
  if(blade.kind!=='grass'||s.purse.cut.has(blade.id)||contacts.has(blade.id)||!staffReach(origin,blade,face,solid,scale))continue;
  const sound=contacts.size===0;contacts.add(blade.id);
  // A blunt staff parts the existing patch; only the sword harvests it.
  s.events.push({type:'grassBrush',id:blade.id,at:{x:blade.x,y:blade.y},face,t:s.clock,life:.34,sound});
 }
}
// Check once, before contact creates fresh loot. A follow-up swing can
// gather nearby drops, while the rope still reaches distant monster loot.
export function sweepLoot(s,map,notify,origin,face,solid,scale){
 if(!s.dungeons)return;
 // A batted acorn carries its own drops visibly back to the bag. An
 // unrelated sweep or a step onto a coin still collects it immediately.
 const carried=s.melee?.bat&&s.acorn?.receipts;
 pickGold(s,map,notify,null,(p,id)=>!(carried&&carried.has(id))&&!solid(p)&&staffReach(origin,p,face,solid,scale));
}
// Payments, sounds and save records stay on their own contact frames.
// Only the currently visible result may add the next delivery. It outlives
// the individual effects, but never another message, a transfer or a load.
function announcePickup(s,notify,gold,ammo,health,candy,pulled=false){
 const active=s.messageUntil>s.clock;
 const r=s.lastPickup;
 const sameRoom=r&&r.scene===s.scene;
 const previous=active&&sameRoom&&r.notice===s.notice&&r.body===s.message?r:null;
 // Walking across the second coin must not erase the person we just
 // spoke to or the treasure we just opened between two deliveries.
 if(active&&!previous&&(pulled||sameRoom&&r.until>s.clock||
    s.dungeons&&(s.message.includes('“')||s.events.some(e=>e.type==='acquire'))))return;
 gold+=previous?.gold??0;ammo+=previous?.ammo??0;
 health+=previous?.health??0;candy+=previous?.candy??0;
 const words=[];
 if(gold)words.push('골드 +'+gold);
 if(health)words.push((candy===health?'사탕으로 ':'')+'체력 +'+health);
 if(ammo)words.push('짱돌 +'+ammo);
 const body=words.join(' · ');
 notify(s,body,health?1.85:gold?1.3:1.65);
 if(s.dungeons&&s.message===body)s.lastPickup={scene:s.scene,notice:s.notice,until:s.messageUntil,body,gold,ammo,health,candy};
}
export function pickGold(s,map,notify,remoteId=null,reach=p=>same(p,s.p)){
 let n=0,battery=false,treats=0,hearts=0,stones=0;
 if(!remoteId)for(const blade of map.props){
  if(blade.kind!=='grass'||!s.purse.cut.has(blade.id)||s.purse.gathered.has(blade.id)||!reach(blade))continue;
  const reward=grassReward(s,blade);if(!reward)continue;
  const canTake=reward==='heart'?s.hp+hearts<maxHealth(s):reward==='stone'?s.purse.stones+stones<stoneCapacity(s):true;
  if(canTake){
   s.purse.gathered.add(blade.id);
   if(reward==='heart')hearts++;
   else if(reward==='stone')stones+=2;
   else n+=values.get(blade.id);
  }
 }
 for(const [id,at] of s.purse.drops){
  const prize=prizeFor(id);if(!prize||prize.scene!==map.id)continue;
  if(remoteId instanceof Set?!remoteId.has(id):remoteId?id!==remoteId:!reach(at,id))continue;
  if(s.purse.treats.delete(id))treats++;
  s.purse.drops.delete(id);s.purse.paid.add(id);n+=prize.gold;if(s.dungeons)stones+=id===INSPECTOR?0:2;if(id===INSPECTOR)battery=true;
 }
 if(!n&&!hearts&&!stones)return;
 const ammo=stones?gatherStones(s,stones):0;
 const health=Math.min(hearts,maxHealth(s)-s.hp);s.hp+=health;
 if(!n){
  s.revision++;
  if(ammo||health)s.events.push({type:'supplyPickup',at:{...s.p},face:s.face,ammo,health,t:s.clock});
  if(ammo||health)announcePickup(s,notify,0,ammo,health,0);
  return;
 }
 s.purse.gold+=n;s.revision++;
 const healed=Math.min(treats,maxHealth(s)-s.hp);s.hp+=healed;
 if(healed)s.events.push({type:'candyHeal',at:{...s.p},t:s.clock});
 s.events.push({type:'coin',at:{...s.p},t:s.clock,face:s.face,gold:n,ammo,health:healed+health,battery});
 if(battery){
  notify(s,'골드 +'+n+' · 드론의 축전지를 챙겼다.'+(ammo?' · 짱돌 +'+ammo:''),2.8);
  return;
 }
 announcePickup(s,notify,n,ammo,health+healed,healed,remoteId instanceof Set);
}
export function buyBread(s,notify){
 if(s.purse.bun&&breadCount(s)>=breadCapacity(s)){notify(s,s.purse.spare?'보자기 두 칸에 우유빵이 하나씩 들었다.':'가방에 우유빵이 하나 있다. 체력 옆 빵 버튼이나 H로 먹을 수 있다.');return;}
 if(s.purse.gold<BREAD_COST){notify(s,'에슈르의 우유빵　“한 개에 2골드. 동전은 접시에 놓아 줘!”');return;}
 s.purse.gold-=BREAD_COST;s.purse.spare=s.purse.bun;s.purse.bun=true;s.revision++;s.events.push({type:'bread',at:s.p,t:s.clock});
 notify(s,'나무 접시에 2골드를 놓고 따끈한 우유빵을 챙겼다.');
}
export function eatBread(s,notify){
 if(!s.purse.bun||s.hp>=maxHealth(s))return false;
 const healed=Math.min(breadHealing(s),maxHealth(s)-s.hp);
 s.purse.bun=s.purse.spare;s.purse.spare=false;s.hp+=healed;s.revision++;
 s.events.push({type:'eatBread',at:{...s.p},healed,t:s.clock,life:.8});
 notify(s,'우유빵을 먹었다. 체력 +'+healed,2);return true;
}
export function purchaseSupply(s,item,notify){
 const vendor=supplyVendor(s);if(!vendor)return false;
 if(item==='stone'&&s.dungeons){
  if(s.purse.stones>=stoneCapacity(s)||s.purse.gold<STONE_COST)return false;
  s.purse.gold-=STONE_COST;
  const count=gatherStones(s,STONE_PACK);notify(s,'짱돌 +'+count+' · '+STONE_COST+'골드 사용');
  return true;
 }
 if(item==='bread'){
  const before=s.purse.gold;buyBread(s,notify);return s.purse.gold<before;
 }
 if(item!=='wrap'||!vendor.wrap||s.purse.wrap)return false;
 if(s.purse.gold<WRAP_COST){notify(s,'보온 보자기는 8골드다. 지금 가진 동전으로는 모자란다.');return false;}
 s.purse.gold-=WRAP_COST;s.purse.wrap=true;s.revision++;
 s.events.push({type:'warmWrap',at:{...s.p},t:s.clock,life:1.2});
 notify(s,'보온 보자기에 빵을 감쌌다. 이제 우유빵 한 개로 체력 3칸을 회복한다.',3.4);return true;
}

// A new visit restores harvested patches. Keep unclaimed drops on their
// original tiles and carry collected coin credit into the repeat-earnings ledger.
export function regrowGrass(s,map){
 if(!s.dungeons||!(s.purse.gathered.size||s.purse.emptyGrass.size))return;
 for(const o of map.props){
  if(o.kind!=='grass')continue;
  if(s.purse.emptyGrass.delete(o.id)){s.purse.cut.delete(o.id);continue;}
  if(!s.purse.gathered.delete(o.id))continue;
  s.purse.cut.delete(o.id);
  if(grassReward(s,o)==='coin')s.purse.huntGold+=values.get(o.id);
 }
}
