import {duelApostle} from './worldtree-apostles.js?v=cast396';
import {DIRECTIONS,same,shift} from './worldtree-world.js?v=relic23';
import {towards} from './worldtree-facing.js?v=turn11';
import {staffReach,meetsBossEdge} from './worldtree-strikes.js?v=gale327';
import {nearestPoint} from './worldtree-contact-geometry.js?v=encounters301';
import {foeInvulnerable,markFoeHurt} from './worldtree-foe-hurt.js?v=combat201';
import {finishReflection} from './worldtree-glass.js?v=reflect247';
import {bodyPathsBlocked,bodyMix,heroBodyAt,shieldedEntry} from './worldtree-boss-path.js?v=body307';
import {bossLevel,bossFloor,chipBoss,bossOpen,restoreBossDuel,packBossDuel,openBossDuel,reformBossDuel,
 opalNodes,netiNodes,ropeNodes,supportTied,devicesBroken,nextOpalNode} from './worldtree-boss-cycles.js?v=weave339';
import {RELIC_BOSS_HP,RELIC_BOSS_HOME,OPAL_GEMS,NETI_COILS,BELITA_HOOKS,RELIC_ARENA as arena,
 relicLow as low,relicArenaObstacle as obstacle,relicAttackPlan,relicShot,relicHazardRadius,SHOT_STEP,RUSH_DURATION,RUSH_RADIUS,GROUND_PAD,SHOT_RADIUS} from './worldtree-relic-attack-plan.js?v=weave339';
export {RELIC_BOSS_HP,RELIC_BOSS_HOME,OPAL_GEMS,NETI_COILS,BELITA_HOOKS} from './worldtree-relic-attack-plan.js?v=weave339';

const routes=[{x:9,y:6},{x:15,y:6},{x:15,y:11},{x:9,y:11}];
const hyp=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y);
const cap=u=>Math.max(0,Math.min(1,u));
const mix=(a,b,u)=>({x:a.x+(b.x-a.x)*u,y:a.y+(b.y-a.y)*u});
const tile=p=>({x:Math.round(p.x),y:Math.round(p.y)});
const unit=(x,y)=>{const n=Math.hypot(x,y)||1;return {x:x/n,y:y/n};};
const floor=(map,p)=>map.tiles[Math.round(p.y)]?.[Math.round(p.x)]==='.';
const event=(s,type,at,extra={})=>s.events.push({type,at:{...at},t:s.clock,...extra});
const setPhase=(s,b,name,duration)=>{b.phase=name;b.since=s.clock;b.until=s.clock+duration;};

export function relicBossPosition(s,time=s.clock){
 const b=s.relicBoss;
 if(!b)return {...RELIC_BOSS_HOME};
 if(!b.move)return b.p;
 return mix(b.move.from,b.move.to,cap((time-b.move.start)/b.move.duration));
}
export function relicBossBack(b,at=b.p){
 return shift(at,...DIRECTIONS[b.face],-1);
}
export const opalLit=(s,at=relicBossPosition(s),hero=s.p)=>s.lanternOn&&hyp(hero,at)<=2.25;

export function restoreRelicBoss(s,id,legacyHp,raw){
 const hp=RELIC_BOSS_HP[id],valid=raw?.id===id&&raw.v===1;
 const location=valid&&Number.isFinite(raw.p?.x)&&Number.isFinite(raw.p?.y)&&
  raw.p.x>=arena.left&&raw.p.x<=arena.right&&raw.p.y>=arena.top&&raw.p.y<=arena.bottom?raw.p:RELIC_BOSS_HOME;
 const savedHp=valid?raw.hp:legacyHp;
 const b={id,hp:Number.isInteger(savedHp)&&savedHp>0&&savedHp<=hp?savedHp:hp,
  p:{...location},face:valid&&DIRECTIONS[raw.face]?raw.face:'down',
  broken:valid&&Number.isInteger(raw.broken)&&raw.broken>=0&&raw.broken<=7?raw.broken:0,
  baited:valid&&!!raw.baited,lastSeen:null,tied:null,bindReady:0,chain:0,
  phase:'hunt',since:s.clock,until:s.clock+1.2,nextCast:s.clock+1.2,walkAt:s.clock+.65,
  round:0,marks:[],move:null,shots:[],hazards:[],updatedAt:s.clock,hitAt:-5,hurtUntil:-5,attack:null,plan:null,guardReady:false};
 restoreBossDuel(b,valid?raw.duel:null,s.clock);
 if(id==='rope'&&b.duel.saved&&!bossOpen(b,s.clock)){
  // Only knots on intact fixtures of this seal survive a reload. A knot
  // never counts as a broken support, and old saves have no knots.
  const tied=raw.tied;
  if(tied==='both'&&ropeNodes(b).length===2&&!b.broken||
     Number.isInteger(tied)&&tied>=0&&tied<ropeNodes(b).length&&!(b.broken&(1<<tied)))b.tied=tied;
 }
 b.legacyReady=valid&&!raw.duel&&(raw.broken===3&&['staff','bow','rope'].includes(id)||id==='shroud'&&raw.baited);
 return b;
}
export function packRelicBoss(s){
 const b=s.relicBoss;if(!b?.hp)return null;
 const duel=packBossDuel(b,s.clock);
 return {v:1,id:b.id,hp:b.hp,p:tile(relicBossPosition(s)),face:b.face,broken:b.broken,baited:b.baited,
  ...(b.id==='rope'&&b.tied!=null?{tied:b.tied}:{}),...(duel?{duel}:{})};
}
export function relicBossSolid(s,p,dashing){
 const b=s.relicBoss;if(!b?.hp)return false;
 if(b.phase==='leap')return false;
 if(b.id==='staff'&&opalNodes(b).some((at,i)=>!(b.broken&(1<<i))&&same(at,p)))return !same(p,s.p);
 if(b.id==='bow'&&netiNodes(b).some((at,i)=>!(b.broken&(1<<i))&&same(at,p)))return !dashing&&!same(p,s.p);
 if(b.id==='rope'&&BELITA_HOOKS.some(at=>same(at,p)))return !same(p,s.p);
 // A body is not a wall: walking and dash contact share the timed body paths.
 return false;
}
function stop(s,b){
 b.p={...relicBossPosition(s)};b.move=null;
}
function move(s,b,to,duration,rush=false){
 b.move={from:{...b.p},to:{...to},start:s.clock,duration,rush,checked:s.clock};
 b.face=towards(to.x-b.p.x,to.y-b.p.y,b.face);
}
function nextStep(s,map,b,target,hero){
 const start=tile(b.p),current=hyp(start,target);
 if(current<.4)return null;
 const duration=b.id==='shroud'?.31:.44;
 const candidates=Object.values(DIRECTIONS).map(d=>shift(start,...d)).filter(p=>!obstacle(map,p,b)&&
  !bodyPathsBlocked(t=>bodyMix(b.p,p,cap((t-s.clock)/duration)),t=>heroBodyAt(s,hero,t),s.clock,duration));
 candidates.sort((a,z)=>hyp(a,target)-hyp(z,target));
 const best=candidates[0];
 return best&&!same(best,start)?best:null;
}
// A weapon glancing off a live guard prompts ONE response on the next
// normal walking beat, never during a cast, stagger, chase or exposed hit.
// Every candidate still goes through nextStep's arena and swept-body tests.
function guardStep(s,map,b,hero,actor){
 const stamp=b.duel?.chipUntil;
 if(!actor||!stamp||stamp===b.answered||s.clock>stamp+2.1)return null;
 b.answered=stamp;
 if(actor.role==='tank'){
  const coil=netiNodes(b).filter((p,i)=>!(b.broken&(1<<i)))
   .sort((p,q)=>hyp(p,hero)-hyp(q,hero))[0];
  if(!coil)return null;
  const front=towards(hero.x-coil.x,hero.y-coil.y,b.face);
  const screen=shift(coil,...DIRECTIONS[front]);
  return nextStep(s,map,b,screen,hero);
 }
 if(actor.position==='back'&&actor.attackType==='magic'&&hyp(hero,b.p)<2.35){
  // A fixed pendulum, broken hooks and returning light must stay aligned.
  if(b.tied!=null||b.id==='rope'&&devicesBroken(b)||b.shots.some(shot=>shot.turned))return null;
  const delta=unit(b.p.x-hero.x,b.p.y-hero.y);
  const away=nextStep(s,map,b,{x:b.p.x+delta.x*2,y:b.p.y+delta.y*2},hero);
  return away&&hyp(away,hero)>hyp(b.p,hero)?away:null;
 }
 return null;
}
function deflect(s,b,at,face=s.face){
 const last=s.events.findLast(e=>e.type==='relicDeflect'&&e.id===b.id);
 if(!last||s.clock-last.t>.17)event(s,'relicDeflect',at,{id:b.id,face,life:.25});
}
function finish(s,b,notify){
 b.hp=0;b.shots=[];b.hazards=[];b.marks=[];b.move=null;b.plan=null;
 s.dungeons.cleared.add(b.id);s.hp++;s.revision++;
 s.immuneUntil=Math.max(s.immuneUntil,s.clock+1.2);
 if(b.id==='crown')s.focus=false;
 setPhase(s,b,'salute',1.3);
 event(s,'relicCounter',b.p,{id:b.id,from:{...s.p},face:s.face,life:.68});
 event(s,'vigor',b.p,{life:3,body:'북쪽의 귀환 샛문이 열렸다.'});
 notify(s,'최대 체력 +1 · 북쪽 샛문이 열렸다.',4);
}
function hit(s,b,power,at,notify,face=s.face){
 if(!bossOpen(b,s.clock)){deflect(s,b,at,face);return true;}
 if(foeInvulnerable(b,s.clock)){deflect(s,b,at,face);return true;}
 const floor=bossFloor(b);power=Math.min(1,b.hp-floor);
 b.hp-=power;if(b.hp===floor)b.duel.quarters=0;b.hitAt=s.clock;markFoeHurt(b,s.clock);
 b.hurtUntil=Math.max(b.hurtUntil,s.clock+.64);s.revision++;
 event(s,'relicHit',at,{id:b.id,power,face,life:.32,segment:b.hp===floor,down:b.hp===0});
 if(!b.hp){stop(s,b);finish(s,b,notify);return true;}
 if(b.hp===floor)rearm(s,b);
 return true;
}
function expose(s,b){
 stop(s,b);
 if(openBossDuel(s,b)){
  if(b.id==='crown')finishReflection(s,{keepHeld:true});
  event(s,'relicExpose',b.p,{id:b.id,life:.8});
 }
}
function rearm(s,b){
 stop(s,b);reformBossDuel(s,b);b.nextCast=b.until+.5;b.walkAt=b.until+.25;
}
function breakDevice(s,b,index,at){
 b.duel.saved=true;
 b.broken|=1<<index;s.revision++;
 event(s,'relicBreak',at,{id:b.id,index,life:.6});
 if(devicesBroken(b)){
  stop(s,b);
  if(b.id==='staff'||b.id==='bow'&&bossLevel(b)===1)expose(s,b);
  else{b.guardReady=true;b.nextCast=s.clock+.9;b.walkAt=s.clock+.6;event(s,'relicExpose',b.p,{id:b.id,life:.6});}
 }
}
const faces=(from,to,face,reach)=>{
 const [dx,dy]=DIRECTIONS[face],x=to.x-from.x,y=to.y-from.y;
 return hyp(from,to)<=reach&&x*dx+y*dy>.15&&Math.abs(x*dy-y*dx)<1.05;
};
export function relicBossAction(s,map,action,face,notify,origin=s.p){
 const b=s.relicBoss;if(!b?.hp)return false;
 const at=relicBossPosition(s),melee=action==='staff'||action==='sword';
 if(b.duel.openUntil>0&&!bossOpen(b,s.clock))return false;
 if(b.id==='sword'&&b.phase==='leap'&&melee)return false;
 if(bossOpen(b,s.clock)){
  const solid=p=>!floor(map,p);
  if(!melee||s.melee?.lit!==b.id&&!staffReach(origin,at,face,solid)&&
      !(action==='staff'&&meetsBossEdge(s,origin,at,face,solid)))return false;
  if(action==='staff')return hit(s,b,1,at,notify,face);
  deflect(s,b,at);return true;
 }
 // The rings are already back on the rail while Belita raises her
 // shield. They can take a line, but the shield still protects her.
 if(b.id==='rope'&&action==='rope'){
  const peg=ropeNodes(b).findIndex((p,i)=>!(b.broken&(1<<i))&&faces(origin,p,face,2.4));
  if(peg>=0){
   if(supportTied(b,peg))return true;
   b.tied=b.tied==null?peg:'both';b.duel.saved=true;s.revision++;
   event(s,'relicTied',BELITA_HOOKS[peg],{from:{...origin},life:.4});return true;
  }
  if(b.phase!=='reform'&&devicesBroken(b)&&faces(origin,at,face,3.2)){
   expose(s,b);
   event(s,'relicTied',at,{from:{...origin},life:.4});return true;
  }
 }
 if(b.phase==='reform'){
  if(melee&&staffReach(origin,at,face,p=>!floor(map,p))){deflect(s,b,at);return true;}
  return false;
 }
 if(b.id==='bow'&&(action==='dashStep'||action==='dashContact')){
  const coil=action==='dashStep'?netiNodes(b).findIndex((p,i)=>!(b.broken&(1<<i))&&hyp(origin,p)<.9):-1;
  if(coil>=0){breakDevice(s,b,coil,netiNodes(b)[coil]);return true;}
  if(action==='dashContact'&&hyp(origin,at)<1.1){
   if(!devicesBroken(b)){deflect(s,b,at);return true;}
   expose(s,b);return true;
  }
 }
 if(b.id==='staff'&&action==='staff'){
  const gem=opalNodes(b).findIndex((p,i)=>!(b.broken&(1<<i))&&staffReach(origin,p,face,q=>!floor(map,q)));
  if(gem>=0){
   if(opalLit(s,opalNodes(b)[gem],origin)&&(nextOpalNode(b)===null||nextOpalNode(b)===gem))breakDevice(s,b,gem,opalNodes(b)[gem]);
   else deflect(s,b,OPAL_GEMS[gem]);
   return true;
  }
 }
 if(!melee||!staffReach(origin,at,face,p=>!floor(map,p)))return false;
 if(b.id==='sword'&&action==='sword'&&b.phase==='recover'&&b.guardReady){
  const [dx,dy]=DIRECTIONS[b.face],x=origin.x-at.x,y=origin.y-at.y;
  const forward=x*dx+y*dy;
  if(forward>hyp(origin,at)*.45){deflect(s,b,at);return true;}
  expose(s,b);return true;
 }
 if(action==='staff'&&chipBoss(s,b,origin,at,face))return true;
 deflect(s,b,at);return true;
}
export function relicBossRopeTarget(s){
 const b=s.relicBoss;if(!b?.hp||b.id!=='rope')return null;
 if(bossOpen(b,s.clock))return null;
 const hook=ropeNodes(b).find((at,i)=>!(b.broken&(1<<i))&&!supportTied(b,i)&&faces(s.p,at,s.face,2.4));
 if(hook||b.phase==='reform')return hook??null;
 const at=relicBossPosition(s);
 return devicesBroken(b)&&faces(s.p,at,s.face,3.2)?at:null;
}
function addHazard(s,b,at,wait=.65,radius=.73,duration=.25,kind=b.attack){
 b.hazards.push({at:{...at},created:s.clock,start:s.clock+wait,end:s.clock+wait+duration,radius,kind,hit:false,flashed:false});
}
function shot(s,b,from,target,{speed=4.6,gold=false,angle=0}={}){
 b.shots.push(relicShot(from,target,{speed,gold,angle}));
}
function beginAttack(s,map,b,hero){
 stop(s,b);b.round++;b.attackAt={...hero};b.face=towards(hero.x-b.p.x,hero.y-b.p.y,b.face);
 const patterns={
  staff:low(b)&&b.round%2===0?'rush':'rain',
  bow:devicesBroken(b)?'rush':'rail',
  sword:b.round%3===0?'campfire':hyp(hero,b.p)>2.7?'scorch':'cleave',
  rope:devicesBroken(b)?'chain':b.round%2?'pendulum':'chain',
  shroud:'pounce',
  crown:b.round%3===0?'fan':'gold'
 };
 b.attack=patterns[b.id];
 if(b.id==='shroud'||b.id==='sword')b.chain=bossLevel(b)-1;
 if(b.id==='shroud'){
  b.attackAt={...(b.lastSeen??hero)};
  b.face=towards(b.attackAt.x-b.p.x,b.attackAt.y-b.p.y,b.face);
 }
 const delay={rain:.8,rush:.85,rail:.9,cleave:.72,scorch:.9,campfire:1.0,pendulum:.95,chain:.75,pounce:.95,gold:.9,fan:1.08}[b.attack];
 setPhase(s,b,'wind',Math.max(.7,delay*(low(b)?.86:1)));
 b.plan=relicAttackPlan(map,b);
 b.marks=[{...b.attackAt}];
}
function nextIfritStrike(s,map,b,hero){
 b.chain--;b.guardReady=false;b.attackAt={...hero};
 b.face=towards(hero.x-b.p.x,hero.y-b.p.y,b.face);
 b.attack=bossLevel(b)===3&&b.chain===0?'campfire':hyp(hero,b.p)>2.7?'scorch':'cleave';
 setPhase(s,b,'wind',.76);b.plan=relicAttackPlan(map,b);b.marks=[{...hero}];
}
function ifritRecovery(s,b){
 b.guardReady=b.chain===0;
 setPhase(s,b,b.chain?'chainWait':'recover',b.chain?.32:1.2);
 b.walkAt=b.until;b.nextCast=b.until+.65;
}
function release(s,map,b){
 const plan=b.plan??relicAttackPlan(map,b),at={...b.p};
 b.plan=plan;
 event(s,'relicRelease',at,{id:b.id,attack:b.attack,plan,life:b.attack==='rain'?.6:.38});
 if(plan.leap){
  setPhase(s,b,'leap',plan.leap.duration);
  move(s,b,plan.leap.to,plan.leap.duration);b.move.leap=true;b.face=plan.face;b.marks=[];
 }else if(plan.dash){
  setPhase(s,b,'rush',RUSH_DURATION);
  move(s,b,plan.dash.to,RUSH_DURATION,true);b.marks=[];
 }else{
  for(const h of plan.hazards)addHazard(s,b,h.at,h.wait,h.radius,h.duration,h.kind);
  for(const pulse of plan.shots)b.shots.push({...pulse,origin:{...pulse.origin}});
  if(plan.followDelay)b.followShot={at:s.clock+plan.followDelay,target:{...plan.target}};
  b.marks=[];
  setPhase(s,b,'hunt',.1);b.nextCast=s.clock+(low(b)?1.05:1.45);b.walkAt=s.clock+.28;
  if(b.id==='sword')ifritRecovery(s,b);
 }
}

function moveBoss(s,map,b,hero,harm){
 if(!b.move)return;
 const movement=b.move,from=relicBossPosition(s,movement.checked),now=relicBossPosition(s);
 if(movement.rush){
  if(hyp(nearestPoint(from,now,hero),hero)<RUSH_RADIUS&&!s.motion?.dash){
   harm(s,hero,'돌진에 맞았다.','relic',from,b.id);
   if(s.relicBoss!==b)return;
  }
 }
 movement.checked=s.clock;
 if(s.clock<movement.start+movement.duration)return;
 b.p={...movement.to};b.move=null;
 finishTravel(s,map,b,movement,hero);
}
// A real body contact ends travel using the same landing/search/chain state
// as a completed move; it must not leave a boss stuck in an empty rush phase.
export function stopRelicBossAt(s,map,at,hero){
 const b=s.relicBoss;if(!b?.hp)return;
 const movement=b.move;b.p={...at};b.move=null;
 if(movement)finishTravel(s,map,b,movement,hero);
 b.walkAt=Math.max(b.walkAt,s.clock+.18);
}
function finishTravel(s,map,b,movement,hero){
 if(movement.leap){
  for(const h of b.plan.hazards)addHazard(s,b,h.at,h.wait,h.radius,h.duration,h.kind);
  setPhase(s,b,'land',.65);b.walkAt=b.until;b.nextCast=b.until+.6;
  return;
 }
 if(movement.rush){
  if(b.id==='shroud'&&bossLevel(b)===3&&b.chain===0)addHazard(s,b,b.p,.7,1.5,.24,'landing');
  if(b.id==='shroud'&&b.chain>0){
   b.chain--;
   // Follow-up lunges commit to the newly visible shadow once, then stop
   // tracking. Cloaking once and camping outside the first mark is not enough.
   b.attackAt={...hero};
   b.face=towards(b.attackAt.x-b.p.x,b.attackAt.y-b.p.y,b.face);
   setPhase(s,b,'wind',.7);b.marks=[{...b.attackAt}];b.plan=relicAttackPlan(map,b);
  }else if(b.id==='shroud'&&s.worn&&hyp(hero,b.attackAt)>1.1){
   b.baited=true;expose(s,b);
  }else setPhase(s,b,'hunt',.1);
  b.nextCast=Math.max(b.nextCast,s.clock+(b.id==='sword'?.7:.9));b.walkAt=s.clock+.36;
 }
}
function travelShots(s,map,b,hero,start,dt,notify,harm){
 for(const pulse of b.shots){
  const from={x:pulse.x,y:pulse.y};
  if(pulse.turned){
   const at=relicBossPosition(s),dir=unit(at.x-from.x,at.y-from.y);
   pulse.vx=dir.x*7.2;pulse.vy=dir.y*7.2;
  }
  const to={x:from.x+pulse.vx*dt,y:from.y+pulse.vy*dt};
  pulse.age+=dt;
  if(pulse.turned&&hyp(nearestPoint(from,to,relicBossPosition(s)),relicBossPosition(s))<.7){
   pulse.gone=true;
   if(b.id==='crown'&&!bossOpen(b,s.clock)&&b.phase!=='reform'){
    b.duel.returns++;b.duel.saved=true;s.revision++;event(s,'relicReflect',b.p,{id:b.id,life:.35});
    if(b.duel.returns>=bossLevel(b)){expose(s,b);return;}
   }
  }else if(!pulse.turned&&hyp(nearestPoint(from,to,hero),hero)<SHOT_RADIUS){
   const facing=DIRECTIONS[s.face],direction=unit(pulse.origin.x-hero.x,pulse.origin.y-hero.y);
   if(pulse.gold&&s.focus&&facing[0]*direction.x+facing[1]*direction.y>(s.upgrades?.has('crown')?.38:.62)){
    pulse.turned=true;pulse.x=hero.x+direction.x*.55;pulse.y=hero.y+direction.y*.55;
    event(s,'relicReflect',hero,{id:b.id,life:.28});continue;
   }
   if(!s.motion?.dash&&!shieldedEntry(s,hero,from,to,SHOT_RADIUS,start))harm(s,hero,'마력에 맞았다.','relic',pulse.origin);
   if(s.relicBoss!==b)return;pulse.gone=true;
  }
  pulse.x=to.x;pulse.y=to.y;
  if(!floor(map,to)||pulse.age>5)pulse.gone=true;
 }
 b.shots=b.shots.filter(pulse=>!pulse.gone);
}
function resolveHazards(s,b,hero,notify,harm){
 for(const h of b.hazards){
  if(s.clock<h.start||s.clock>h.end)continue;
  if(!h.flashed){
   h.flashed=true;event(s,'relicImpact',h.at,{id:b.id,attack:h.kind??b.attack,life:.3,radius:h.radius});
  }
  if(b.id==='rope'&&b.tied!=null&&h.at.y===9){
   const index=BELITA_HOOKS.findIndex((p,i)=>supportTied(b,i)&&Math.abs(h.at.x-p.x)<.2);
   if(index!==-1){
    b.tied=b.tied==='both'?1-index:null;s.revision++;
    breakDevice(s,b,index,BELITA_HOOKS[index]);
   }
  }
  const repeat=h.kind==='scorch'&&s.clock>=(h.nextHit??0);
  if((!h.hit||repeat)&&hyp(h.at,hero)<relicHazardRadius(h,s.clock)+GROUND_PAD&&!s.motion?.dash){
   h.hit=harm(s,hero,'발밑의 공격에 맞았다.','relic',h.at,h.kind==='cleave'?b.id:undefined);
   if(h.hit&&h.kind==='scorch')h.nextHit=s.clock+1.35;
   if(s.relicBoss!==b)return;
  }
 }
 b.hazards=b.hazards.filter(h=>s.clock<=h.end);
}
export function advanceRelicBoss(s,map,hero,notify,harm){
 const b=s.relicBoss;if(!b?.hp)return;
 const start=b.updatedAt,dt=Math.min(SHOT_STEP,Math.max(0,s.clock-start));b.updatedAt=s.clock;
 b.duel.saved=true;
 if(b.legacyReady){b.legacyReady=false;expose(s,b);return;}
 if(b.duel.openUntil>0){
  if(!bossOpen(b,s.clock))rearm(s,b);
  return;
 }
 if(b.phase==='reform'){
  if(s.clock>=b.until){setPhase(s,b,'hunt',.1);b.nextCast=s.clock+.5;b.walkAt=s.clock+.25;}
  return;
 }
 if(b.id==='shroud'&&(!s.worn||!b.lastSeen))b.lastSeen={...hero};
 moveBoss(s,map,b,hero,harm);if(s.relicBoss!==b||!b.hp)return;
 travelShots(s,map,b,hero,start,dt,notify,harm);if(s.relicBoss!==b||!b.hp)return;
 resolveHazards(s,b,hero,notify,harm);if(s.relicBoss!==b||!b.hp)return;
 if(b.followShot&&s.clock>=b.followShot.at){
  shot(s,b,relicBossPosition(s),b.followShot.target,{gold:false,speed:4.6});b.followShot=null;
 }
 if(b.phase==='chainWait'){
  if(s.clock>=b.until)nextIfritStrike(s,map,b,hero);
  return;
 }
 if(b.phase==='recover'){
  if(s.clock>=b.until){b.guardReady=false;setPhase(s,b,'hunt',.1);b.nextCast=s.clock+.65;}
  return;
 }
 if(b.phase==='stun'||b.phase==='search'||b.phase==='land'){
  if(b.phase==='land'&&s.clock>=b.until&&b.id==='sword'){ifritRecovery(s,b);return;}
  if(s.clock>=b.until)setPhase(s,b,'hunt',.1);
  return;
 }
 if(b.phase==='wind'){
  b.plan??=relicAttackPlan(map,b);
  if(s.clock>=b.until)release(s,map,b);
  return;
 }
 if(b.phase==='rush'||b.phase==='leap')return;
 if(!b.move&&s.clock>=b.nextCast){beginAttack(s,map,b,hero);return;}
 if(b.move||s.clock<b.walkAt)return;
 const actor=duelApostle(b.id);
 let target;
 if(actor?.position==='front'&&actor.role==='dealer'){
  // Shady follows a footprint when the body has vanished. Ifrit can
  // keep pressing the current position with a close-range spell.
  const goal=actor.race==='phantom'&&s.worn?b.lastSeen:hero;
  b.face=towards(goal.x-b.p.x,goal.y-b.p.y,b.face);
  if(hyp(b.p,goal)>1.7)target=nextStep(s,map,b,goal,hero);
 }else{
  const next=routes[(Math.floor(b.round/2)+(b.id==='crown'?1:0))%routes.length];
  target=guardStep(s,map,b,hero,actor)??nextStep(s,map,b,next,hero);
 }
 b.walkAt=s.clock+.38;
 if(target&&hyp(target,hero)>.95)move(s,b,target,b.id==='shroud'?.31:.44);
}
