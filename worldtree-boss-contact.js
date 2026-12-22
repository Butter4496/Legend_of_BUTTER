import {bossOpen} from './worldtree-boss-cycles.js?v=weave339';
import {DIRECTIONS,shift} from './worldtree-world.js?v=relic23';
import {movingContact} from './worldtree-contact-motion.js?v=contact208';
import {firstCover} from './worldtree-patrol.js?v=volley252';
import {relicBossPosition,relicBossAction,stopRelicBossAt} from './worldtree-relic-bosses.js?v=weave339';
import {urosPosition,stopUrosAt} from './worldtree-uros.js?v=gather341';
import {BOSS_BODY_RADIUS as R,bodyMix,bodyPathsBlocked} from './worldtree-boss-path.js?v=body307';

const distance=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y);
export function bossBody(s,time=s.clock){
 const relic=s.relicBoss?.hp?s.relicBoss:null,b=relic??(s.uros?.hp?s.uros:null);
 if(!b)return null;
 const airborne=!!(relic&&b.move?.leap&&time<b.move.start+b.move.duration);
 return {actor:b,id:relic?b.id:'uros',at:{...(relic?relicBossPosition(s,time):urosPosition(s,time))},
  airborne,phase:b.phase,rush:!!b.move?.rush,home:{...(b.move?.from??b.from??b.p)}};
}
export function bossWalkBlocked(s,from,to,duration){
 const body=bossBody(s);if(!body)return false;
 const end=bossBody(s,s.clock+duration),dx=to.x-from.x,dy=to.y-from.y;
 // A committed charge must not turn a clear sideways/retreating escape into
 // a forced hit. Its actual contact is resolved below, including late dodges.
 if(body.rush&&(from.x-body.at.x)*dx+(from.y-body.at.y)*dy>=-1e-8&&distance(to,end.at)>=R)return false;
 return bodyPathsBlocked(t=>bodyMix(from,to,(t-s.clock)/duration),t=>{
  const at=bossBody(s,t);return at&&!at.airborne?at.at:null;
 },s.clock,duration);
}
export function bossLandingBlocked(s,at){
 const b=bossBody(s);return !!b&&!b.airborne&&distance(at,b.at)<R-1e-8;
}
function clearHome(s,body,hero,solid){
 const start={...s.p},queue=[start],seen=new Set([start.x+','+start.y]);
 for(let i=0;i<queue.length;i++){
  const p=queue[i];
  // movingContact stops an incoming lunge at R - 1e-7. That planted
  // tile is tangential, not buried. A second contact (e.g. a dash)
  // must not kick the player a whole tile sideways or backwards.
  if(!solid(p)&&distance(p,body)>=R-1e-6){
   const foot=distance(hero,body)>=R-1e-6?hero:bodyMix(body,p,R/distance(p,body));
   if(!bodyPathsBlocked(t=>bodyMix(foot,p,t),()=>body,0,1,R-2e-6)&&
    !firstCover(foot,p,solid))return {home:p,foot};
  }
  if(distance(p,start)>=3)continue;
  const next=Object.values(DIRECTIONS).map(d=>shift(p,...d)).sort((a,b)=>distance(a,hero)-distance(b,hero));
  for(const q of next){
   const key=q.x+','+q.y;
   if(seen.has(key)||solid(q))continue;
   seen.add(key);queue.push(q);
  }
 }
 return null;
}
function stopBody(s,map,body,at,hero){
 if(body.id==='uros')stopUrosAt(s,at);
 else stopRelicBossAt(s,map,at,hero);
}
// Both bodies are swept over the same actual tick. Planning normally keeps
// walks apart; this also handles an interrupted walk, a dash, rush, pull or
// landing between frames. No new damage window or invulnerability is granted.
export function settleBossContact(s,map,fromHero,before,hero,notify,harm,solid){
 const after=bossBody(s);
 if(!before||!after||before.actor!==after.actor||after.airborne||s.leap)return;
 const initial=distance(fromHero,before.at),ending=distance(hero,after.at);
 const rx=fromHero.x-before.at.x,ry=fromHero.y-before.at.y;
 const vx=hero.x-fromHero.x-after.at.x+before.at.x,vy=hero.y-fromHero.y-after.at.y+before.at.y;
 if(!before.airborne&&initial<R&&ending>initial+1e-8&&rx*vx+ry*vy>=-1e-8)return;
 const contact=before.airborne?
  (ending<R-1e-8?{u:1,hero:{...hero},foe:{...after.at}}:null):
  movingContact(fromHero,hero,before.at,after.at,R-1e-7,true);
 if(!contact)return;
 const b=after.actor,m=s.motion,dashing=!!m?.dash&&!m.impact;
 if(distance(before.at,after.at)>1e-8||b.move&&!b.move.leap||b.phase==='float')
  stopBody(s,map,after,contact.foe,contact.hero);
 if(dashing){
  const accepted=after.id!=='uros'&&relicBossAction(s,map,'dashContact',m.face,notify,contact.hero);
  if(!b.hp)return;
  if(!accepted)s.events.push({type:after.id==='uros'?'urosShield':'relicDeflect',at:{...contact.foe},id:after.id,t:s.clock,life:.25});
 }
 if((before.rush||after.rush)&&!dashing){
  harm(s,contact.hero,'돌진에 맞았다.','relic',contact.foe,after.id);
  if(bossBody(s)?.actor!==b)return;
 }
 const body=bossBody(s).at;
 // A stationary recoil on the rim still owes the original recovery.
 // Don't restart that recovery every tick on sub-pixel roundoff.
 if((!m||m.impact&&m.recoil&&distance(m.to,body)>=R-1e-6)&&distance(hero,body)>=R-1e-6)return;
 const landing=clearHome(s,body,contact.hero,solid);
 if(!landing){
  if(distance(before.home,hero)>=R)stopBody(s,map,after,before.home,hero);
  return;
 }
 const {home,foot}=landing;
 s.p={...home};s.dashLeft=0;
 s.motion={from:{...foot},to:{...home},face:m?.face??s.face,dash:false,impact:true,recoil:true,start:s.clock,duration:dashing?.10:.12};
 // Crashing through Neti's guard can create the opening on this
 // very frame. Keep a real attack tap through the normal recoil.
 if(dashing&&bossOpen(b,s.clock))s.motion.rushStop=true;
 s.walkEnded=-1;s.revision++;
}
