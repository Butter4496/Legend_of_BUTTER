import {wearing} from './worldtree-charms.js?v=bag390';
import {firstCover} from './worldtree-patrol.js?v=volley252';
import {loosePrize} from './worldtree-journey-combat.js?v=gather341';
import {pickGold} from './worldtree-journey-forage.js?v=gather341';

const radius=2.5;
const distance=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y);

// Track one real drop. The purse owns its original spot right up to
// collection, so walking onto it, a sweep, a rope, reloading and leaving the
// room can all win the race without a duplicate payment or a lost coin.
export function advanceBell(s,map,hero,solid,notify){
 if(!wearing(s,'bell'))return;
 const drops=s.purse.drops;
 const paused=s.motion?.exit||s.lootRope||s.leap||s.glide||s.secretCaughtUntil>s.clock||s.recoveryUntil>s.clock;
 if(!drops.size||paused){s.bellPull=null;return;}
 const clear=at=>!solid(at)&&!firstCover(at,hero,solid);
 const pull=s.bellPull;
 if(pull){
  const at=drops.get(pull.id);
  if(!at||pull.scene!==s.scene||at!==pull.at||distance(at,hero)>radius+1||!clear(at))s.bellPull=null;
  else{
   if(s.clock>=pull.start+pull.duration){
    s.bellPull=null;pickGold(s,map,notify,pull.id);
   }
   return;
  }
 }
 let best=radius;
 for(const [id,at] of drops){
  if(s.acornPull?.has(id)||!loosePrize(id,s.scene))continue;
  const d=distance(at,hero);
  if(d>best||!clear(at))continue;
  // Keep the initial toss, especially when it includes a piece of candy.
  if(s.events.some(e=>e.id===id&&e.type==='foeDown'&&s.clock-e.t<.33))continue;
  best=d;
  s.bellPull={id,scene:s.scene,at,start:s.clock,duration:.13+.047*d};
 }
}
export function bellPosition(s,id,at,hero,quiet){
 const pull=s.bellPull;
 if(!pull||pull.id!==id||pull.at!==at||s.lootRope||pull.scene!==s.scene)return at;
 const t=Math.max(0,Math.min(1,(s.clock-pull.start)/pull.duration)),u=quiet?t:t*t*(2-t);
 return {x:at.x+(hero.x-at.x)*u,y:at.y+(hero.y-at.y)*u,
  lift:quiet?0:Math.sin(Math.PI*t)*9+u*10};
}
