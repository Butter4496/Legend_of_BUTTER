import {duelApostle} from './worldtree-apostles.js?v=cast396';
import {pendingCounter,confirmCounter} from './worldtree-dodge.js?v=tempo385';
import {beginFork,drawnTowardRoot,thornTime} from './worldtree-thorn.js?v=weave339';
import {DIRECTIONS} from './worldtree-world.js?v=relic23';
import {towards} from './worldtree-facing.js?v=turn11';
import {nearestPoint} from './worldtree-journey-combat.js?v=gather341';
import {foeInvulnerable,markFoeHurt} from './worldtree-foe-hurt.js?v=combat201';
import {recoveringContact} from './worldtree-contact-feedback.js?v=weave339';
import {finishReflection} from './worldtree-glass.js?v=reflect247';
import {bodyPathsBlocked,heroBodyAt,shieldedEntry} from './worldtree-boss-path.js?v=body307';
import {remainingBossHealth,BOSS_HP,bossLevel,bossFloor,chipBoss,bossOpen,bossTool,restoreBossDuel,packBossDuel,openBossDuel,reformBossDuel} from './worldtree-boss-cycles.js?v=weave339';

export const UROS_HP=BOSS_HP.uros;
export const WAVE_DURATION=1.78,WAVE_SPEED=5.85,SEED_RADIUS=.76,WAVE_PAD=.31,ARROW_RADIUS=.54;
const perches=[{x:12,y:6},{x:9,y:7},{x:15,y:7}];
const clamp=v=>Math.min(1,Math.max(0,v));
const length=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y);
const event=(s,type,at,more={})=>s.events.push({type,t:s.clock,at:{...at},...more});
const mix=(a,b,u)=>({x:a.x+(b.x-a.x)*u,y:a.y+(b.y-a.y)*u});
const unit=(dx,dy)=>{const d=Math.hypot(dx,dy)||1;return {x:dx/d,y:dy/d};};
const mapFloor=(map,p)=>map.tiles[Math.round(p.y)]?.[Math.round(p.x)]==='.';
function phase(s,name,duration){
 const b=s.uros;b.phase=name;b.since=s.clock;b.until=s.clock+duration;
}
export function enterUros(s,savedHp,raw){
 s.bossPellet=null;s.uros=null;
 if(s.scene!=='heartwell'||s.root.defeated)return;
 const checkpoint=s.root.marks?4:UROS_HP;
 const valid=raw?.v===1&&Number.isInteger(raw.hp)&&raw.hp>0&&raw.hp<=UROS_HP;
 const hp=valid?raw.hp:Number.isInteger(savedHp)&&savedHp>0&&savedHp<=checkpoint?savedHp:checkpoint;
 const location=valid&&Number.isFinite(raw.p?.x)&&Number.isFinite(raw.p?.y)&&raw.p.x>=4&&raw.p.x<=20&&raw.p.y>=5&&raw.p.y<=12?raw.p:perches[0];
 s.uros={id:'uros',p:{...location},from:null,to:null,perch:valid&&[0,1,2].includes(raw.perch)?raw.perch:0,face:valid&&DIRECTIONS[raw.face]?raw.face:'down',hp,phase:'rise',since:s.clock,until:s.clock+1.1,
  turn:0,pin:null,primed:false,shots:[],marks:[],wave:null,aim:null,openHits:0,lastStrike:-4,hitAt:-4,shieldAt:-5};
 restoreBossDuel(s.uros,valid?raw.duel:null,s.clock);
 s.uros.legacyBound=!valid&&s.root.bound&&bossLevel(s.uros)>1;
}
export function packUros(s){
 const b=s.uros;if(!b?.hp)return null;
 const duel=packBossDuel(b,s.clock);if(!duel)return null;
 const at=urosPosition(s);
 return {v:1,hp:b.hp,p:{x:Math.round(at.x),y:Math.round(at.y)},face:b.face,perch:b.perch,duel};
}
export function urosPosition(s,time=s.clock){
 const b=s.uros;if(!b)return null;
 const hauled=drawnTowardRoot(s,time);if(hauled)return hauled;
 if(b.phase!=='float'||!b.to)return b.p;
 const u=clamp((time-b.since)/(b.until-b.since));return mix(b.from,b.to,u*u*(3-2*u));
}
export function coverBetween(map,from,to){
 return map.props.some(o=>o.kind==='rootStump'&&length(nearestPoint(from,to,o),o)<.60);
}
function applyHit(s,power,notify){
 const b=s.uros,before=b.hp;
 const floor=bossFloor(b);power=Math.min(1,b.hp-floor);
 b.hp-=power;if(b.hp===floor)b.duel.quarters=0;b.hitAt=s.clock;markFoeHurt(b,s.clock);
 event(s,'urosHit',urosPosition(s),{id:'uros',face:s.melee?.face??s.face,segment:b.hp===floor,down:b.hp===0});s.revision++;
 if(!b.hp){
  s.root.defeated=true;s.root.marks=1;s.hp=Math.max(s.hp+(s.dungeons?1:0),2);s.immuneUntil=s.clock+2;s.focus=false;
  b.shots=[];b.marks=[];b.wave=null;b.pin=null;b.primed=false;phase(s,'fall',1.38);event(s,'urosDown',b.p);
  if(s.dungeons)event(s,'vigor',b.p,{life:3,body:'세계수의 방에 빛이 돌아왔다.'});
  notify(s,'우로스의 갈래 사이에서 시위가 끊겼다. 세계수 뿌리를 조이던 붉은 실이 바닥으로 떨어진다.',5.7);return;
 }
 if(before>4&&b.hp<=4){
  s.root.marks=1;event(s,'urosCrack',b.p);
 }
 if(b.hp===floor)rearmUros(s);
}
export function urosOpening(s){
 const b=s.uros;
 return !!b?.hp&&bossOpen(b,s.clock)&&!foeInvulnerable(b,s.clock);
}
export function strikeUros(s,power,at,notify,weapon='staff',origin=s.p){
 const b=s.uros;if(!b?.hp||length(urosPosition(s),at)>.86)return false;
 if(foeInvulnerable(b,s.clock)){recoveringContact(s,b,at);return true;}
 if(!urosOpening(s)||weapon!=='staff'){
  // Between the two required returns, striking back through the
  // expanding wave makes Uros answer in place with another gold shot.
  // Even at the last quarter the counter can draw that shot, never KO.
  const reply=weapon==='staff'&&b.phase==='rootWave'&&b.duel.bound&&
   b.duel.returns===1&&bossLevel(b)===3&&pendingCounter(s)&&b.wave?.slip===s.dodge.hit;
  if(reply){
   b.wave.answered=true;
   b.until=Math.min(b.until,s.clock+.36);
  }
  if(weapon==='staff'&&chipBoss(s,b,origin,at,s.melee?.face??s.face))return true;
  if(reply){confirmCounter(s,at);return true;}
  if(s.clock-b.shieldAt>.29){b.shieldAt=s.clock;event(s,'urosShield',urosPosition(s));}
  return true;
 }
 b.openHits++;b.lastStrike=s.clock;applyHit(s,1,notify);return true;
}
function exposeUros(s){
 const b=s.uros,at=urosPosition(s);b.p={...at};b.from=b.to=null;b.pin=null;b.openHits=0;
 if(openBossDuel(s,b)){
  finishReflection(s,{keepHeld:true});event(s,'urosStagger',b.p);
 }
}
function rearmUros(s){
 const b=s.uros;b.p={...urosPosition(s)};b.from=b.to=null;b.pin=null;b.turn=0;b.primed=false;
 reformBossDuel(s,b);
}
function reflectedHit(s,notify){
 const b=s.uros;if(bossOpen(b,s.clock)||b.phase==='reform')return;
 if(bossLevel(b)>1&&!b.duel.bound){event(s,'urosShield',urosPosition(s));return;}
 b.duel.returns++;b.duel.saved=true;s.revision++;event(s,'returnLight',b.p,{face:b.face});
 if(b.duel.returns>=(bossLevel(b)===3?2:1))exposeUros(s);
}
function boundFork(s,power,notify){
 const b=s.uros;b.duel.bound=true;b.duel.saved=true;b.turn=0;s.root.bound=true;s.focus=false;s.revision++;
 phase(s,'watch',.7);event(s,'urosStagger',b.p);return true;
}
function trackPellet(s,t0,notify){
 const shot=s.bossPellet,b=s.uros;if(!shot||!b.hp)return;
 const a=mix(shot.from,shot.to,clamp((t0-shot.t)/shot.flight)),z=mix(shot.from,shot.to,clamp((s.clock-shot.t)/shot.flight));
 const monster=urosPosition(s),hit=nearestPoint(a,z,monster);
 if(length(hit,monster)<.59){
  const hp=b.hp;strikeUros(s,1,monster,notify,'sling');shot.surface=b.hp<hp?'foe':'shield';shot.boss=true;
  shot.to=hit;shot.flight=Math.max(.001,length(shot.from,hit)*.038);s.bossPellet=null;
 }else if(s.clock>=shot.t+shot.flight)s.bossPellet=null;
}
export function urosArrow(origin,at){
 const d=unit(at.x-origin.x,at.y-origin.y),v=5.45;
 return {x:origin.x+d.x*.52,y:origin.y+d.y*.52,vx:d.x*v,vy:d.y*v,gold:true,turned:false,age:0,origin:{...origin},span:length(origin,at)};
}
function arrow(s,origin,at){
 s.uros.shots.push(urosArrow(origin,at));
 event(s,'urosLoose',origin);
}
function travelArrows(s,map,hero,dt,notify,injure){
 const b=s.uros;
 for(const shot of b.shots){
  const a={x:shot.x,y:shot.y},z={x:a.x+shot.vx*dt,y:a.y+shot.vy*dt};shot.age+=dt;
  const wall=!mapFloor(map,z)||coverBetween(map,a,z);
  if(wall){event(s,'arrowBark',z);shot.gone=true;continue;}
  if(shot.turned){
   const at=urosPosition(s),hit=nearestPoint(a,z,at);
   if(length(hit,at)<.73){shot.gone=true;reflectedHit(s,notify);if(!b.hp)return;continue;}
  }else if(length(nearestPoint(a,z,hero),hero)<ARROW_RADIUS){
   if(s.focus&&bossTool(b)==='crown'){
    const at=urosPosition(s),toward=unit(at.x-hero.x,at.y-hero.y),[dx,dy]=DIRECTIONS[s.face];
    // The faceted stone catches a fan within the aimed quadrant. A wrong
    // bearing still sends a visible arrow in that direction.
    const matches=dx*toward.x+dy*toward.y>=(s.upgrades?.has('crown')?.38:.67),dir=matches?toward:{x:dx,y:dy};
    shot.vx=dir.x*7.15;shot.vy=dir.y*7.15;shot.x=hero.x+dir.x*.53;shot.y=hero.y+dir.y*.53;shot.turned=true;shot.origin={...hero};shot.span=length(hero,at);
    event(s,'returnLight',hero,{face:s.face});continue;
   }
   if(!s.motion?.dash&&!shieldedEntry(s,hero,a,z,ARROW_RADIUS,s.clock-dt))injure(s,hero,'금빛 탄환이 스쳤다. 시위가 팽팽해지는 순간을 보고 옆으로 피할 수 있다.','arrow',shot.origin);
   if(s.uros!==b)return;shot.gone=true;continue;
  }
  shot.x=z.x;shot.y=z.y;if(shot.age>5.3)shot.gone=true;
 }
 b.shots=b.shots.filter(a=>!a.gone);
}
function shadowAim(s,map,hero){
 if(!s.worn||s.motion)return {...hero};
 const choices=[[2,0],[-2,0],[0,2],[0,-2]];
 for(const [dx,dy] of choices){const p={x:Math.round(hero.x)+dx,y:Math.round(hero.y)+dy};if(mapFloor(map,p))return p;}
 return {...hero};
}
function mark(s,map,hero){
 const b=s.uros,p=shadowAim(s,map,hero),tiles=[];
 const add=(dx,dy,delay)=>{const q={x:Math.round(p.x)+dx,y:Math.round(p.y)+dy};if(mapFloor(map,q))tiles.push({...q,fire:s.clock+1.12+delay,fell:false});};
 add(0,0,0);const cross=b.turn%2?[[1,0],[-1,0]]:[[0,1],[0,-1]];
 for(const [i,[dx,dy]] of cross.entries())add(dx,dy,.18+i*.15);
 if(bossLevel(b)===3){add(1,1,.48);add(-1,-1,.63);}
 b.marks=tiles;phase(s,'rain',1.78);event(s,'urosSign',p);
}
function nock(s,b,target){
 b.face=towards(target.x-b.p.x,target.y-b.p.y,'down');
 b.aim=target;phase(s,'aim',b.hp>4?1.05:.90);event(s,'urosNock',b.p);
}
function nextAttack(s,map,hero){
 const b=s.uros,pattern=bossLevel(b)===1?['gold','rain']:['gold','wave','rain','gold'];
 if(bossLevel(b)>1&&!b.duel.bound){s.focus=false;beginFork(s,map,b.p,shadowAim(s,map,hero));return;}
 const type=pattern[b.turn++%pattern.length];b.openHits=0;
 const target=shadowAim(s,map,hero);
 if(type==='gold'){nock(s,b,target);return;}
 b.face=towards(target.x-b.p.x,target.y-b.p.y,'down');
 if(type==='rain'){mark(s,map,hero);return;}
 if(type==='fork'){beginFork(s,map,b.p,target);return;}
 phase(s,'rootWind',1.0);b.wave={origin:{...b.p},radius:0,last:0,hit:false};event(s,'urosRoot',b.p);
}
function relocate(s,hero){
 const b=s.uros;
 // Keep the next perch and its approach clear of the player's committed step.
 const choices=[1,2].map(n=>(b.perch+n)%perches.length);
 const actor=duelApostle(b.id);
 // If cornered, return behind the roots. While a fork is binding the
 // archer or a wave is live, keep its origin and the original route.
 if(actor?.position==='back'&&actor.role==='supporter'&&!b.pin&&!b.wave&&length(b.p,hero)<2.65)
  choices.sort((i,j)=>length(perches[j],hero)-length(perches[i],hero));
 const index=choices.find(i=>!bodyPathsBlocked(t=>{
  const u=clamp((t-s.clock)/.79);return mix(b.p,perches[i],u*u*(3-2*u));
 },t=>heroBodyAt(s,hero,t),s.clock,.79));
 if(index===undefined){phase(s,'watch',.52);return;}
 b.from={...b.p};b.perch=index;b.to={...perches[b.perch]};
 b.face=towards(b.to.x-b.p.x,b.to.y-b.p.y,b.face);phase(s,'float',.79);
}
export function stopUrosAt(s,at){
 const b=s.uros;if(!b?.hp)return;
 b.p={...at};
 if(b.phase==='float'){b.to=null;b.from=null;phase(s,'watch',.52);}
 else if(b.phase==='forkPull'&&b.pin){b.pin.origin={...at};b.pin.pulled={...at};}
}
function progressUros(s,map,hero){
 const b=s.uros;
 switch(b.phase){
  case 'rise':case 'watch':nextAttack(s,map,hero);break;
  case 'aim':arrow(s,b.p,b.aim);phase(s,'loose',2.5);break;
  case 'loose':relocate(s,hero);break;
  case 'rain':b.marks=[];relocate(s,hero);break;
  case 'rootWind':phase(s,'rootWave',WAVE_DURATION);event(s,'rootWave',b.p);break;
  case 'rootWave':{
   const answer=b.wave?.answered;b.wave=null;
   if(answer)nock(s,b,shadowAim(s,map,hero));
   else relocate(s,hero);
   break;
  }
  case 'open':case 'stun':
  relocate(s,hero);break;
  case 'float':b.p={...b.to};b.to=null;b.from=null;phase(s,'watch',.52);break;
  case 'fall':s.uros=null;break;
 }
}
export function urosTime(s,map,hero,t0,dt,notify,injure){
 const b=s.uros;if(!b)return;
 if(!b.hp){if(s.clock>=b.until)s.uros=null;return;}
 if(b.legacyBound){b.legacyBound=false;b.duel.bound=true;}
 b.duel.saved=true;
 trackPellet(s,t0,notify);if(!b.hp)return;
 if(b.duel.openUntil>0){if(!bossOpen(b,s.clock))rearmUros(s);return;}
 if(b.phase==='reform'){
  if(s.clock>=b.until)phase(s,'watch',.65);
  return;
 }
 travelArrows(s,map,hero,dt,notify,injure);if(!b.hp||s.uros!==b)return;
 if(thornTime(s,map,hero,notify,injure,boundFork,bossTool(b)))return;
 if(b.phase==='aim'&&s.clock-b.since<.35){
  b.aim=shadowAim(s,map,hero);b.face=towards(b.aim.x-b.p.x,b.aim.y-b.p.y,'down');
 }
 for(const m of b.marks){
  if(!m.fell&&s.clock>=m.fire){
   m.fell=true;event(s,'urosThorn',m);
   if(length(hero,m)<SEED_RADIUS&&!s.motion?.dash)injure(s,hero,'붉은 씨앗이 떨어졌다. 꽃잎이 오므라들기 전에 자리를 옮길 수 있다.','seed');
   if(s.uros!==b)return;
  }
 }
 if(b.phase==='rootWave'){
  const wave=b.wave;wave.last=wave.radius;wave.radius=(s.clock-b.since)*WAVE_SPEED;
  const d=length(hero,wave.origin);
  if(!wave.hit&&d>=wave.last-WAVE_PAD&&d<=wave.radius+WAVE_PAD&&!coverBetween(map,wave.origin,hero)){
   wave.hit=true;
   if(!s.motion?.dash){
    injure(s,hero,'뿌리의 불길이 퍼졌다. 굵은 그루터기 뒤로 숨거나 활로 불턱을 건너자.','wave',wave.origin);
    if(s.dodge?.hit===s.clock)wave.slip=s.clock;
   }
   if(s.uros!==b)return;
  }
 }
 if(s.clock+1e-8>=b.until)progressUros(s,map,hero);
}
export function urosBossView(s){
 const b=s.uros;
 return b?.hp?{name:'프론티어 우로스',hp:remainingBossHealth(b),maxHp:UROS_HP}:null;
}
