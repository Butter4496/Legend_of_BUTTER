import {GROVES,rootedOnLand} from './worldtree-tree-layout.js?v=lane336';
import {maxHealth} from './worldtree-health.js?v=dungeons293';

export const APPLE_CAPACITY=3,APPLE_REGROW_MS=180000;
const trees=new WeakMap();
const empty=[];
const fruiting=new Set(['oak','oakLean','youngOak','alder','orchard','orchardLow']);
// Use the planted root cell, never a canopy, decorative island or blocked
// approach. Drawing and collision share this list, including the short trees.
export function fruitTrees(map){
 const group=GROVES[map.id];
 if(!group)return empty;
 if(trees.has(map))return trees.get(map);
 const list=[];
 for(const tree of group){
  const [name,u,v,k=1]=tree;
  if(!fruiting.has(name)||!rootedOnLand(map,tree))continue;
  const x=Math.floor(u/32),y=Math.floor(v/32);
  const approach=(a,b)=>map.tiles[b]?.[a]==='.'&&!map.props.some(o=>o.fieldEdge&&o.x===a&&o.y===b);
  if(!approach(x-1,y)&&!approach(x+1,y)&&!approach(x,y-1)&&!approach(x,y+1))continue;
  const short=name==='youngOak'||name==='orchardLow';
  list.push({id:map.id+'/'+x+','+y,kind:'fruitTree',x,y,u,v,fruitY:v-Math.round(k*(short?24:37)),
   name:name==='orchard'?'oak':name==='orchardLow'?'youngOak':name,k:name==='orchardLow'?1.17*k:k});
 }
 trees.set(map,list);
 return list;
}
export function restoreOrchard(data,scenes,now=Date.now()){
 const count=Number.isInteger(data?.count)?Math.max(0,Math.min(APPLE_CAPACITY,data.count)):0;
 const ready=new Map();
 if(Array.isArray(data?.ready)){
  for(const id of Object.keys(GROVES))for(const tree of fruitTrees(scenes[id])){
   const row=data.ready.find(r=>Array.isArray(r)&&r[0]===tree.id);
   if(Number.isSafeInteger(row?.[1])&&row[1]>now)ready.set(tree.id,Math.min(row[1],now+APPLE_REGROW_MS));
  }
 }
 return {count,ready};
}
export function packOrchard({count,ready},now=Date.now()){
 const pending=[...ready].filter(([,time])=>time>now);
 return count||pending.length?{orchard:{count,ready:pending}}:{};
}
export const ripe=(s,tree,now=Date.now())=>(s.orchard.ready.get(tree.id)??0)<=now;
export function shakeTree(s,tree,notify,now=Date.now()){
 const bag=s.orchard,canPick=ripe(s,tree,now),picked=canPick&&bag.count<APPLE_CAPACITY;
 s.events.push({type:'shakeTree',tree,picked,at:{...s.p},face:s.face,t:s.clock,life:.62});
 if(!canPick){
  const left=Math.ceil((bag.ready.get(tree.id)-now)/1000);
  notify(s,'다음 사과까지 '+Math.floor(left/60)+':'+String(left%60).padStart(2,'0'),1.2);
 }else if(!picked)notify(s,'사과가 가득 찼다.  '+bag.count+' / '+APPLE_CAPACITY,1.3);
 else{
  // The fall is cosmetic. Record both sides of the pickup at impact so
  // quitting or crossing a room boundary mid-bounce cannot duplicate it.
  bag.ready.set(tree.id,now+APPLE_REGROW_MS);bag.count++;s.revision++;
  notify(s,'사과 +1  ·  '+bag.count+' / '+APPLE_CAPACITY+'  ·  먹으면 체력 1칸 회복',1.8);
 }
 return true;
}
export function eatApple(s,notify){
 if(!s.orchard.count||s.hp>=maxHealth(s))return false;
 s.orchard.count--;s.hp++;s.revision++;
 s.events.push({type:'eatApple',at:{...s.p},healed:1,t:s.clock,life:.8});
 notify(s,'사과 한 입!  체력 +1',1.35);return true;
}
