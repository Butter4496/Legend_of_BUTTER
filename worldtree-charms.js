// One small keepsake fits on Butter's bag. Everything persists in the same
// save transaction as the purse. A flying drop, a marked foe and an evasion
// belong to the current fight only.
export const CHARMS=[
 {id:'bell',name:'도토리 방울',price:1,description:'가까이 떨어진 적의 전리품이 가방으로 날아와요. 벽 너머나 상자 속 물건은 그대로예요.'},
 {id:'knot',name:'새총 매듭',price:4,description:'새총을 맞은 일반 적에게 2.5초 동안 매듭이 생겨요. 지팡이나 검으로 매듭을 풀면 피해가 1칸 늘어요.'},
 {id:'feather',name:'제비깃',price:6,description:'회피 직후 반격을 맞히면 다음 회피를 더 빨리 쓸 수 있어요. 보스에게도 통해요.'},
 {id:'candy',name:'딸기 사탕',price:8,description:'일반 적을 세 마리 쓰러뜨릴 때마다 마지막 전리품에 체력 한 칸을 채워 줄 사탕이 들어요.'}
];
export const charm=id=>CHARMS.find(c=>c.id===id);
export const wearing=(s,id)=>s.charms?.worn===id;

export function restoreCharms(raw,spent){
 const owned=new Set();
 if(Array.isArray(raw?.owned))for(const id of raw.owned){
  const c=charm(id);
  if(!c||owned.has(id)||!(spent>=c.price))continue;
  owned.add(id);spent-=c.price;
 }
 return {owned,worn:owned.has(raw?.worn)?raw.worn:null,
  sweets:owned.has('candy')&&[1,2].includes(raw.sweets)?raw.sweets:0};
}
export function packCharms(s){
 const bag=s.charms;
 if(!bag?.owned.size)return {};
 return {charms:{owned:[...bag.owned],worn:bag.worn,...(bag.sweets?{sweets:bag.sweets}:{})}};
}
// The pocket guide and its spoken cue quote the same live catalogue.
export const firstPins=[['bell','전리품 자동 줍기'],['knot','새총 뒤 근접 +1']].map(([id,brief])=>({...charm(id),brief}));

// The caller must explicitly confirm the quoted price. A repeated purchase
// or an old button from another save cannot charge a second time.
export function wearCharm(s,id,price=0){
 const bag=s.charms;
 if(!bag||!s.owned.includes('staff')||bag.worn===id)return false;
 if(id!==null&&!bag.owned.has(id)){
  const c=charm(id);
  if(!c||price!==c.price||s.purse.gold<price)return false;
  s.purse.gold-=price;bag.owned.add(id);
 }else if(price!==0)return false;
 bag.worn=id;s.revision++;
 s.bellPull=null;
 if(s.pellet)delete s.pellet.knot;
 if(s.dodge)delete s.dodge.feather;
 for(const e of s.foes)delete e.knotUntil;
 return true;
}

export const KNOT_TIME=2.5;
export const knotted=(s,e)=>e.knotUntil>s.clock&&wearing(s,'knot');
// Call only after every armor, hit protection and shield check succeeds.
export function charmStrike(s,e,cause){
 if(e.sentry||e.guardian||e.warden||!wearing(s,'knot'))return false;
 if(cause==='sling'&&s.pellet?.knot){
  e.knotUntil=s.clock+KNOT_TIME;
 }else if((cause==='staff'||cause==='sword')&&knotted(s,e)){
  delete e.knotUntil;
  return true;
 }
 return false;
}
export function countSweet(s,e){
 if(!wearing(s,'candy')||e.sentry||e.guardian||e.warden)return;
 s.charms.sweets=(s.charms.sweets+1)%3;
 if(!s.charms.sweets)s.purse.treats.add(e.id);
}
export function rewardCounter(s){
 const d=s.dodge;
 if(d?.feather&&d.spent&&s.melee?.sequence?.counter&&wearing(s,'feather')&&d.returnedAt==null)
  d.returnedAt=s.clock;
}

// Receipts, combat and dialogue own the field. The first quiet stretch
// after an empty purse fills can point to the book once, on game time.
// A loaded purse has no new pickup, even if the player spent the money.
export function firstGoldPreview(s){
 const p=s.purse;
 let eligible=!!s.charms&&!s.charms.owned.size&&p?.gold===0&&!p.paid?.size&&!p.caches?.size&&!p.wrap&&!s.rig?.freight&&!p.huntGold;
 let earned=null,began=null;
 return (occupied,paused)=>{
  if(!eligible)return false;
  if(s.charms.owned.size){eligible=false;return false;}
  if(s.purse.gold<1)return false;
  earned??=s.clock;
  if(s.clock-earned>30||began!==null&&s.clock-began>4.6){eligible=false;return false;}
  if(paused)return false;
  if(occupied||s.motion?.exit||s.hook||s.dashLeft||s.finisher||s.relicBoss?.hp||s.uros?.hp||s.watch||
     s.pulses?.length||s.foes?.some(e=>e.hp&&(['wind','strike'].includes(e.phase)||Math.hypot(e.p.x-s.p.x,e.p.y-s.p.y)<3.15))){
   if(began!==null)eligible=false;
   return false;
  }
  began??=s.clock;
  return true;
 };
}
