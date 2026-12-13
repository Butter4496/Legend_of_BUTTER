import {relicBossPosition,OPAL_GEMS,NETI_COILS,BELITA_HOOKS} from './worldtree-relic-dungeons.js?v=impact309';
import {opalNodes,netiNodes} from './worldtree-boss-cycles.js?v=cycles308';
import {relicAttackPlan,relicWarningBounds,GROUND_PAD} from './worldtree-relic-attack-plan.js?v=cycles308';
import {PATROL_SIZE,PATROL_FOOT} from './worldtree-patrol-geometry.js?v=volley252';
import {SENTRY} from './worldtree-sentry.js?v=foundry68';
import {fitLandmarks} from './worldtree-reflection-view.js?v=cycles308';
import {duelClear,advanceDuelView} from './worldtree-duel-view.js?v=impact309';
import {blocked,DASH_STEP} from './worldtree-journey.js?v=impact309';
import {SCENES} from './worldtree-journey-world.js?v=impact309';
import {DIRECTIONS,shift,same} from './worldtree-world.js?v=relic23';
import {wardenOf} from './worldtree-mist-warden.js?v=hop244';
import {foePosition} from './worldtree-journey-combat.js?v=impact309';
import {mobileFoe} from './worldtree-foe-awareness.js?v=volley252';
import {butterBounds} from './worldtree-actor-density.js?v=focus187';
import {weightPosition} from './worldtree-river.js?v=impact309';
import {sluicePack} from './worldtree-sluice.js?v=sluice82';
import {bossScale,scaleBossBox} from './worldtree-boss-feedback.js?v=impact309';

const hero=butterBounds;
// The unchanged 51px drone cell, floating rotor, armour wings and hit recoil.
// Include the whole figure, rather than its ground point behind the equipment.
const drone=p=>{
 const side=Math.max(.4,PATROL_SIZE.drone/64-.5+.03);
 const head=Math.max(.85,(PATROL_SIZE.drone*PATROL_FOOT+7.5)/32-.88);
 return {id:'sentry',left:p.x-side,right:p.x+1+side,top:p.y-head,bottom:p.y+1.08};
};
const mark=p=>({id:'aim',left:p.x-.2,right:p.x+1.2,top:p.y+.4,bottom:p.y+1.3});
const creature=(at,id)=>({id,left:at.x-.45,right:at.x+1.45,top:at.y-1.95,bottom:at.y+1.10});
export function encounterArrival(s){
 const m=s.motion;if(!m)return null;
 let to=m.to,seconds=Math.max(0,m.start+m.duration-s.clock);
 if(!m.dash||m.impact||m.exit)return {to,seconds:0};
 const direction=DIRECTIONS[s.dashFace??m.face],map=SCENES[s.scene];
 // A bow dash is four ordinary short steps. Reserve the actual remaining
 // run now, rather than discovering its last step beside a touch button.
 // Observe the same walls/props/gates and stop at a room boundary; this does
 // not move the player, spend a cooldown, or speculate through an obstacle.
 for(let n=0;n<s.dashLeft;n++){
  if(map.exits.some(door=>same(door,to)))break;
  const next=shift(to,...direction),time=m.start+m.duration+(n+1)*DASH_STEP;
  const door=map.exits.find(door=>same(door,next));
  if(blocked(s,next,time,true)||door&&!door.road&&!door.groundEntry&&door.face!==m.face)break;
  to=next;seconds+=DASH_STEP;
 }
 return {to,seconds};
}
const fieldDrone=e=>e.kind==='drone'&&mobileFoe(e);
// Keep the room in the follow path after a kill, so its established offset
// can ease back to ordinary exploration instead of disappearing in one frame.
// The root bridge already frames its runner and scout together as one encounter.
export const fieldDroneRoom=s=>s.scene!=='rootLift'&&(s.foes??[]).some(fieldDrone);
const ordinaryFoe=e=>mobileFoe(e)&&!e.sentry&&!e.guardian&&!e.warden&&e.kind!=='drone';
export const ordinaryEncounterRoom=s=>(s.foes??[]).some(ordinaryFoe);
export const sluiceEncounterRoom=s=>s.scene==='lake'&&(s.foes??[]).some(e=>e.guardian);
// Use the established combat follow for a nearby, actually noticed creature.
// Reserve its full head/label envelope before damage, so a hit does not start
// a new zoom. Unseen patrols behind a wall must not pull the camera toward them.
export function ordinaryEncounterComposition(s,p){
 const foes=(s.foes??[]).filter(e=>ordinaryFoe(e)&&e.hp>0&&e.phase!=='tumble'&&
  (e.awareness?.visible||s.clock-e.hitAt<.42)&&Math.hypot(foePosition(e,s.clock).x-p.x,foePosition(e,s.clock).y-p.y)<=3.6);
 if(!foes.length)return null;
 const live=[{...hero(p),top:p.y-1.45}];
 for(const e of foes){
  const at=foePosition(e,s.clock);
  live.push(creature(at,'ordinary:'+e.id));
  if(['wind','strike'].includes(e.phase))for(const at of e.targets)live.push({...mark(at),id:'ordinary-aim:'+e.id});
 }
 const landmarks=[...live],landing=encounterArrival(s);
 if(landing)landmarks.push({...hero(landing.to),top:landing.to.y-1.45,id:'arrival'});
 return {id:'sentry-fight',landmarks,liveLandmarks:live,dashSeconds:landing?.seconds??0,
  dashDistance:landing?Math.hypot(landing.to.x-p.x,landing.to.y-p.y):0};
}
// The lake's western water-puzzle view must yield to its nearby guardian.
// Fit only the figures and warnings actually here, plus the close physical
// counterweight. The distant ford, quiet cache bank and arrival stay unchanged.
export function sluiceEncounterComposition(s,p){
 if(!sluiceEncounterRoom(s))return null;
 const e=s.foes.find(e=>e.guardian&&(e.hp>0||s.clock-e.hitAt<.8));
 if(!e)return null;
 const at=foePosition(e,s.clock),landing=encounterArrival(s);
 if(![p,landing?.to].filter(Boolean).some(q=>q.y>=9&&Math.hypot(q.x-at.x,q.y-at.y)<=4.5))return null;
 const ordinary=ordinaryEncounterComposition(s,p),live=ordinary?[...ordinary.liveLandmarks]:[{...hero(p),top:p.y-1.45}];
 // This authored support watches/heals its partner without necessarily
 // noticing Butter. Include its nearby actual body too, never a distant pack.
 for(const ally of s.foes){
  const pos=foePosition(ally,s.clock),id='ordinary:'+ally.id;
  if(ally.guardian||!sluicePack(ally)||ally.hp<=0||ally.phase==='tumble'||Math.hypot(pos.x-p.x,pos.y-p.y)>4.5||live.some(b=>b.id===id))continue;
  live.push(creature(pos,id));
  if(['wind','strike'].includes(ally.phase))for(const at of ally.targets)live.push({...mark(at),id:'ordinary-aim:'+ally.id});
 }
 live.push(creature(at,'guardian:'+e.id));
 if(e.hp>0&&['wind','strike'].includes(e.phase))for(const at of e.targets)live.push({...mark(at),id:'guardian-aim:'+e.id});
 const weight=weightPosition(s);
 if(weight&&Math.hypot(weight.x-p.x,weight.y-p.y)<=3.6)
  live.push({id:'sluice-weight',left:weight.x-.5,right:weight.x+1.5,top:weight.y-1.25,bottom:weight.y+1.1});
 const landmarks=[...live];
 if(landing)landmarks.push({...hero(landing.to),top:landing.to.y-1.45,id:'arrival'});
 return {id:'sentry-fight',context:'sluice-guardian',landmarks,liveLandmarks:live,dashSeconds:landing?.seconds??0,
  dashDistance:landing?Math.hypot(landing.to.x-p.x,landing.to.y-p.y):0};
}
export function fieldDroneComposition(s,p){
 if(!fieldDroneRoom(s))return null;
 const pack=(s.foes??[]).filter(fieldDrone);
 const shots=(s.pulses??[]).filter(shot=>pack.some(e=>e.id===shot.owner&&
  (shot.fired||e.hp>0&&e.phase==='strike')));
 const foes=pack.filter(e=>e.hp>0?e.awareness?.visible||['wind','strike'].includes(e.phase):s.clock-e.hitAt<.4);
 if(!foes.length&&!shots.length)return null;
 const live=[hero(p)];
 for(const e of foes){
  live.push({...drone(foePosition(e,s.clock)),id:'drone:'+e.id});
  if(e.tip&&['wind','strike'].includes(e.phase))live.push({...mark(e.tip),id:'aim:'+e.id});
 }
 for(const shot of shots){
  live.push({...mark(shot.to),id:'pulse:'+shot.owner});
  // A fired pulse can outlive the shooter. Keep its visible flight origin
  // and impact mark in view until it lands, including during a retreat.
  if(!foes.some(e=>e.id===shot.owner))live.push({...drone(shot.base),id:'source:'+shot.owner});
 }
 const landmarks=[...live],landing=encounterArrival(s);
 if(landing)landmarks.push({...hero(landing.to),id:'arrival'});
 return {id:'sentry-fight',landmarks,liveLandmarks:live,dashSeconds:landing?.seconds??0,
  dashDistance:landing?Math.hypot(landing.to.x-p.x,landing.to.y-p.y):0};
}
export function sentryComposition(s,p){
 const warden=wardenOf(s);
 if(s.scene!=='serviceHall'&&!warden)return null;
 const e=warden??s.foes.find(e=>e.id===SENTRY&&(e.hp>0||s.clock-e.hitAt<.8));
 if(!e)return null;
 const shots=(s.pulses??[]).filter(shot=>shot.owner===SENTRY);
 if(Math.hypot(e.p.x-p.x,e.p.y-p.y)>7.5&&!['wind','strike'].includes(e.phase)&&!shots.length)return null;
 const live=[hero(p),drone(warden?foePosition(e,s.clock):e.p)];
 if(['wind','strike'].includes(e.phase))live.push(...e.targets.map(mark));
 live.push(...shots.map(shot=>mark(shot.to)));
 const landmarks=[...live];
 // Prepare for the player's committed walk/dash without putting the current
 // actor under a button while the camera follows that destination.
 const landing=encounterArrival(s);if(landing)landmarks.push({...hero(landing.to),id:'arrival'});
 return {id:'sentry-fight',landmarks,liveLandmarks:live,dashSeconds:landing?.seconds??0,
  dashDistance:landing?Math.hypot(landing.to.x-p.x,landing.to.y-p.y):0};
}
export function fitSentry(base,space,composition,previous=null){
 if(!composition)return base;
 if(previous&&duelClear(previous,space,composition))return previous;
 const start=previous?{...previous,tile:Math.min(base.tile,previous.tile)}:base;
 return fitLandmarks(start,space,composition,{margin:12,gap:8,minRatio:.4,centerPortrait:false});
}
export function advanceSentryView(previous,target,dt,space,composition){
 if(!previous||!composition.dashSeconds||dt<=0||Math.abs(target.tile/previous.tile-1)>.01)return advanceDuelView(previous,target,dt,space,composition);
 const {width,height}=space.viewport,tile=target.tile;
 const from={tile,left:previous.left+width/previous.tile/2-width/tile/2,top:previous.top+height/previous.tile/2-height/tile/2};
 const live={landmarks:composition.liveLandmarks};
 // A straight diagonal pan can sweep the drone through the boss meter even
 // when both endpoints are clear. Test the entire swept envelope, then use
 // a clear horizontal/vertical corner instead of repeatedly snapping out.
 const clear=(a,b)=>{
  const dx=b.left-a.left,dy=b.top-a.top;
  return duelClear(a,space,{landmarks:live.landmarks.map(r=>({...r,
   left:r.left-Math.max(0,dx),right:r.right-Math.min(0,dx),
   top:r.top-Math.max(0,dy),bottom:r.bottom-Math.min(0,dy)}))},8,4);
 };
 let path;
 if(clear(from,target))path=[target];
 else{
  const corners=[{...from,left:target.left},{...from,top:target.top}]
   .filter(c=>clear(from,c)&&clear(c,target))
   .sort((a,b)=>Math.hypot(b.left-from.left,b.top-from.top)-Math.hypot(a.left-from.left,a.top-from.top));
  if(corners.length)path=[corners[0],target];
 }
 if(!path)return advanceDuelView(previous,target,dt,space,composition);
 // Follow the real remaining dash speed with a small lead. The fixed spatial
 // budget prevents a late whole-corner correction; no gameplay time advances.
 let budget=1.5*composition.dashDistance/composition.dashSeconds*Math.min(.1,dt),next=from;
 for(const to of path){
  const distance=Math.hypot(to.left-next.left,to.top-next.top);
  if(distance<=budget){next=to;budget-=distance;continue;}
  const u=budget/distance;next={tile,left:next.left+(to.left-next.left)*u,top:next.top+(to.top-next.top)*u};break;
 }
 return duelClear(next,space,live,8,4)?next:advanceDuelView(previous,target,dt,space,composition);
}

export function relicBossComposition(s,p){
 const boss=s.relicBoss;if(!boss?.hp)return null;
 const at=relicBossPosition(s);
 const bossBox=(p,id)=>scaleBossBox(creature(p,id),p,boss.id);
 const live=[{...hero(p),top:p.y-1.45},bossBox(at,'relic-boss')];
 const fixtures={staff:opalNodes(boss),bow:netiNodes(boss),rope:BELITA_HOOKS}[boss.id]??[];
 for(const [i,fixture] of fixtures.entries()){
  if(!(boss.broken&(1<<i)))live.push({...mark(fixture),top:fixture.y-1.2,id:'relic-fixture-'+i});
 }
 if(boss.move?.rush)live.push(bossBox(boss.move.to,'relic-landing'));
 if(boss.plan?.leap&&(boss.phase==='wind'||boss.phase==='leap')){
  for(const p of [boss.plan.leap.from,boss.plan.leap.to]){
   const bound=bossBox(p,'ifrit-air');live.push({...bound,top:bound.top-1.85*bossScale(boss.id)});
  }
 }
 if(boss.phase==='wind'){
  const plan=boss.plan??relicAttackPlan(SCENES[s.scene],boss);
  for(const bounds of relicWarningBounds(plan)){
   if(p.x+4.5<bounds.left||p.x-3.5>bounds.right||p.y+4.5<bounds.top||p.y-3.5>bounds.bottom)continue;
   live.push({id:'relic-attack-warning',...bounds});
  }
 }
 for(const h of boss.hazards){
  if(Math.hypot(h.at.x-p.x,h.at.y-p.y)<3.2){
   const r=h.radius+GROUND_PAD;
   live.push({id:'relic-warning',left:h.at.x+.5-r,right:h.at.x+.5+r,top:h.at.y+.5-r,bottom:h.at.y+.5+r});
  }
 }
 const landing=encounterArrival(s);
 const landmarks=landing?[...live,{...hero(landing.to),top:landing.to.y-1.45,id:'arrival'}]:[...live];
 return {id:'sentry-fight',context:'relic-boss',landmarks,liveLandmarks:live,dashSeconds:landing?.seconds??0,
  dashDistance:landing?Math.hypot(landing.to.x-p.x,landing.to.y-p.y):0};
}
