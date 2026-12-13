import {DIRECTIONS,same,shift} from './worldtree-world.js?v=relic23';
import {towards} from './worldtree-facing.js?v=turn11';
import {staffReach} from './worldtree-strikes.js?v=release291';
import {nearestPoint} from './worldtree-contact-geometry.js?v=encounters301';
import {foeInvulnerable,markFoeHurt} from './worldtree-foe-hurt.js?v=combat201';

export const RELIC_BOSS_HP={staff:5,bow:5,sword:8,rope:5,shroud:8,crown:8};
export const RELIC_BOSS_HOME={x:12,y:7};
export const OPAL_GEMS=[{x:9,y:8},{x:15,y:8}];
export const NETI_COILS=[{x:9,y:7},{x:15,y:7}];
export const BELITA_HOOKS=[{x:9,y:10},{x:15,y:10}];
const arena={left:8,right:16,top:5,bottom:12};
const routes=[{x:9,y:6},{x:15,y:6},{x:15,y:11},{x:9,y:11}];
const hyp=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y);
const cap=u=>Math.max(0,Math.min(1,u));
const mix=(a,b,u)=>({x:a.x+(b.x-a.x)*u,y:a.y+(b.y-a.y)*u});
const tile=p=>({x:Math.round(p.x),y:Math.round(p.y)});
const unit=(x,y)=>{const n=Math.hypot(x,y)||1;return {x:x/n,y:y/n};};
const floor=(map,p)=>map.tiles[Math.round(p.y)]?.[Math.round(p.x)]==='.';
const event=(s,type,at,extra={})=>s.events.push({type,at:{...at},t:s.clock,...extra});
const setPhase=(s,b,name,duration)=>{b.phase=name;b.since=s.clock;b.until=s.clock+duration;};
const low=b=>b.hp<=RELIC_BOSS_HP[b.id]/2;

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
 return {id,hp:Number.isInteger(savedHp)&&savedHp>0&&savedHp<=hp?savedHp:hp,
  p:{...location},face:valid&&DIRECTIONS[raw.face]?raw.face:'down',
  broken:valid&&Number.isInteger(raw.broken)&&raw.broken>=0&&raw.broken<=3?raw.broken:0,
  baited:valid&&!!raw.baited,lastSeen:null,tied:null,bindReady:0,chain:0,
  phase:'hunt',since:s.clock,until:s.clock+1.2,nextCast:s.clock+1.2,walkAt:s.clock+.65,
  round:0,marks:[],move:null,shots:[],hazards:[],updatedAt:s.clock,hitAt:-5,hurtUntil:-5,attack:null};
}
export function packRelicBoss(s){
 const b=s.relicBoss;if(!b?.hp)return null;
 return {v:1,id:b.id,hp:b.hp,p:tile(relicBossPosition(s)),face:b.face,broken:b.broken,baited:b.baited};
}
export function relicBossSolid(s,p,dashing){
 const b=s.relicBoss;if(!b?.hp)return false;
 if(b.id==='staff'&&OPAL_GEMS.some((at,i)=>!(b.broken&(1<<i))&&same(at,p)))return !same(p,s.p);
 if(b.id==='bow'&&NETI_COILS.some((at,i)=>!(b.broken&(1<<i))&&same(at,p)))return !dashing&&!same(p,s.p);
 if(b.id==='rope'&&BELITA_HOOKS.some(at=>same(at,p)))return !same(p,s.p);
 return !dashing&&hyp(p,relicBossPosition(s))<.72&&!same(p,s.p);
}
function stop(s,b){
 b.p={...relicBossPosition(s)};b.move=null;
}
function move(s,b,to,duration,rush=false){
 b.move={from:{...b.p},to:{...to},start:s.clock,duration,rush,checked:s.clock};
 b.face=towards(to.x-b.p.x,to.y-b.p.y,b.face);
}
function obstacle(map,p,b){
 if(p.x<arena.left||p.x>arena.right||p.y<arena.top||p.y>arena.bottom||!floor(map,p))return true;
 if(map.props.some(o=>same(o,p)))return true;
 const fixtures=b.id==='staff'?OPAL_GEMS:b.id==='bow'?NETI_COILS:BELITA_HOOKS;
 return (b.id==='staff'||b.id==='bow'||b.id==='rope')&&fixtures.some((at,i)=>same(at,p)&&(b.id==='rope'||!(b.broken&(1<<i))));
}
function nextStep(map,b,target,away=false){
 const start=tile(b.p),current=hyp(start,target);
 if(!away&&current<.4)return null;
 const candidates=Object.values(DIRECTIONS).map(d=>shift(start,...d)).filter(p=>!obstacle(map,p,b));
 candidates.sort((a,z)=>(hyp(a,target)-hyp(z,target))*(away?-1:1));
 const best=candidates[0];
 return best&&(away?hyp(best,target)>current:!same(best,start))?best:null;
}
function travelEnd(map,b,target,span){
 const dir=unit(target.x-b.p.x,target.y-b.p.y);
 let to={...b.p};
 for(let d=.2;d<=Math.min(span,hyp(b.p,target))+.01;d+=.2){
  const next={x:b.p.x+dir.x*d,y:b.p.y+dir.y*d};
  if(obstacle(map,next,b))break;
  to=next;
 }
 return to;
}
function deflect(s,b,at){
 const last=s.events.findLast(e=>e.type==='relicDeflect'&&e.id===b.id);
 if(!last||s.clock-last.t>.17)event(s,'relicDeflect',at,{id:b.id,life:.25});
}
function finish(s,b,notify){
 b.hp=0;b.shots=[];b.hazards=[];b.marks=[];b.move=null;
 s.dungeons.cleared.add(b.id);s.hp++;s.revision++;
 s.immuneUntil=Math.max(s.immuneUntil,s.clock+1.2);
 if(b.id==='crown')s.focus=false;
 setPhase(s,b,'salute',1.3);
 event(s,'relicCounter',b.p,{id:b.id,from:{...s.p},face:s.face,life:.68});
 event(s,'vigor',b.p,{life:3,body:'북쪽의 귀환 샛문이 열렸다.'});
 notify(s,'최대 체력 +1 · 북쪽 샛문이 열렸다.',4);
}
function hit(s,b,power,at,notify){
 if(foeInvulnerable(b,s.clock)){deflect(s,b,at);return true;}
 const before=b.hp;
 b.hp=Math.max(0,b.hp-power);b.hitAt=s.clock;markFoeHurt(b,s.clock);
 b.hurtUntil=Math.max(b.hurtUntil,s.clock+.64);s.revision++;
 event(s,'relicHit',at,{id:b.id,power,face:s.face,life:.3});
 if(!b.hp){stop(s,b);finish(s,b,notify);return true;}
 if(b.id==='shroud'&&before>RELIC_BOSS_HP.shroud/2&&low(b)){
  stop(s,b);b.attack='pounce';b.chain=1;b.attackAt={...s.p};
  b.face=towards(s.p.x-b.p.x,s.p.y-b.p.y,b.face);b.marks=[{...s.p}];
  setPhase(s,b,'wind',.76);
  event(s,'relicExpose',b.p,{id:b.id,life:.65});
 }
 // A hit interrupts pursuit. An attack already committed keeps its direction.
 if(b.phase==='hunt'){
  stop(s,b);b.walkAt=s.clock+.38;
 }
 return true;
}
function breakDevice(s,b,index,at){
 b.broken|=1<<index;s.revision++;
 event(s,'relicBreak',at,{id:b.id,index,life:.6});
 if(b.broken===3){
  stop(s,b);
  setPhase(s,b,'stun',1.2);b.nextCast=s.clock+1.7;
  event(s,'relicExpose',b.p,{id:b.id,life:1});
 }
}
const faces=(from,to,face,reach)=>{
 const [dx,dy]=DIRECTIONS[face],x=to.x-from.x,y=to.y-from.y;
 return hyp(from,to)<=reach&&x*dx+y*dy>.15&&Math.abs(x*dy-y*dx)<1.05;
};
export function relicBossAction(s,map,action,face,notify,origin=s.p){
 const b=s.relicBoss;if(!b?.hp)return false;
 const at=relicBossPosition(s),melee=action==='staff'||action==='sword';
 if(b.id==='rope'&&action==='rope'){
  const peg=BELITA_HOOKS.findIndex((p,i)=>!(b.broken&(1<<i))&&faces(origin,p,face,2.4));
  if(peg>=0){
   if(b.tied===peg)return true;
   b.tied=peg;event(s,'relicTied',BELITA_HOOKS[peg],{from:{...origin},life:.4});return true;
  }
  if(b.broken===3&&faces(origin,at,face,3.2)){
   if(s.clock<b.bindReady){deflect(s,b,at);return true;}
   stop(s,b);b.bindReady=s.clock+3.8;setPhase(s,b,'stun',1.6);b.nextCast=s.clock+1.9;
   event(s,'relicTied',at,{from:{...origin},life:.4});return true;
  }
 }
 if(b.id==='bow'&&action==='dashStep'){
  const coil=NETI_COILS.findIndex((p,i)=>!(b.broken&(1<<i))&&hyp(origin,p)<.9);
  if(coil>=0){breakDevice(s,b,coil,NETI_COILS[coil]);return true;}
  if(hyp(origin,at)<1.1){
   if(b.broken!==3){deflect(s,b,at);return true;}
   return hit(s,b,1,at,notify);
  }
 }
 if(b.id==='staff'&&action==='staff'){
  const gem=OPAL_GEMS.findIndex((p,i)=>!(b.broken&(1<<i))&&staffReach(origin,p,face,q=>!floor(map,q)));
  if(gem>=0){
   if(opalLit(s,OPAL_GEMS[gem],origin))breakDevice(s,b,gem,OPAL_GEMS[gem]);
   else deflect(s,b,OPAL_GEMS[gem]);
   return true;
  }
 }
 if(!melee||!staffReach(origin,at,face,p=>!floor(map,p)))return false;
 if(b.id==='bow'||b.id==='crown'){deflect(s,b,at);return true;}
 if(b.id==='staff'){
  if(b.broken!==3||!opalLit(s,at,origin)){deflect(s,b,at);return true;}
 }else if(b.id==='sword'){
  const [dx,dy]=DIRECTIONS[b.face],x=origin.x-at.x,y=origin.y-at.y;
  const forward=x*dx+y*dy;
  if(forward>hyp(origin,at)*.45){deflect(s,b,at);return true;}
  return hit(s,b,action==='sword'&&forward<-.2?2:1,at,notify);
 }else if(b.id==='rope'&&b.broken!==3){deflect(s,b,at);return true;}
 else if(b.id==='shroud'){
  const [dx,dy]=DIRECTIONS[b.face],back=(origin.x-at.x)*dx+(origin.y-at.y)*dy<-.15;
  if(!b.baited||!back){deflect(s,b,at);return true;}
  return hit(s,b,2,at,notify);
 }
 return hit(s,b,1,at,notify);
}
export function relicBossRopeTarget(s){
 const b=s.relicBoss;if(!b?.hp||b.id!=='rope')return null;
 const hook=BELITA_HOOKS.find((at,i)=>!(b.broken&(1<<i))&&b.tied!==i&&faces(s.p,at,s.face,2.4));
 if(hook)return hook;
 const at=relicBossPosition(s);
 return b.broken===3&&b.phase!=='stun'&&s.clock>=b.bindReady&&faces(s.p,at,s.face,3.2)?at:null;
}
function addHazard(s,b,at,wait=.65,radius=.73,duration=.25){
 b.hazards.push({at:{...at},start:s.clock+wait,end:s.clock+wait+duration,radius,hit:false,flashed:false});
}
function shot(s,b,from,target,{speed=4.6,gold=false,angle=0}={}){
 const dir=unit(target.x-from.x,target.y-from.y),cos=Math.cos(angle),sin=Math.sin(angle);
 b.shots.push({x:from.x,y:from.y,vx:(dir.x*cos-dir.y*sin)*speed,vy:(dir.y*cos+dir.x*sin)*speed,
  gold,turned:false,age:0,origin:{...from}});
}
function beginAttack(s,map,b,hero){
 stop(s,b);b.round++;b.attackAt={...hero};b.face=towards(hero.x-b.p.x,hero.y-b.p.y,b.face);
 const patterns={
  staff:low(b)&&b.round%2===0?'rush':'rain',
  bow:b.broken===3&&b.round%3===0?'rush':'rail',
  sword:low(b)&&b.round%3===0?'sweep':hyp(hero,b.p)>2.7?'rush':'cleave',
  rope:b.broken===3?'chain':b.round%2?'pendulum':'chain',
  shroud:'pounce',
  crown:b.round%3===0?'fan':'gold'
 };
 b.attack=patterns[b.id];
 if(b.id==='shroud')b.chain=low(b)?1:0;
 if(b.id==='shroud'){
  b.attackAt={...(b.lastSeen??hero)};
  b.face=towards(b.attackAt.x-b.p.x,b.attackAt.y-b.p.y,b.face);
 }
 const delay={rain:.8,rush:.85,rail:.9,cleave:.72,sweep:1.12,pendulum:.95,chain:.75,pounce:.95,gold:.9,fan:1.08}[b.attack];
 setPhase(s,b,'wind',delay*(low(b)?.86:1));
 b.marks=[{...b.attackAt}];
}
function release(s,map,b,hero){
 const at={...b.p},target=b.attackAt;
 event(s,'relicRelease',at,{id:b.id,attack:b.attack,life:.3});
 if(b.attack==='rush'||b.attack==='pounce'){
  const to=travelEnd(map,b,target,b.id==='sword'?5:4.8);
  setPhase(s,b,'rush',.45);
  move(s,b,to,.45,true);b.marks=[];
 }else{
  if(b.attack==='rain'){
   addHazard(s,b,target,.15,.85,.28);
   if(low(b))for(const d of [[1.3,0],[-1.3,0],[0,1.3],[0,-1.3]])addHazard(s,b,shift(target,...d),.48,.65,.22);
  }else if(b.attack==='rail'){
   const coils=NETI_COILS.filter((_,i)=>!(b.broken&(1<<i)));
   for(const from of coils.length?coils:[at]){
    shot(s,b,from,target,{speed:5.4});
    if(low(b))shot(s,b,from,target,{speed:4.7,angle:.22});
   }
  }else if(b.attack==='cleave'){
   const [dx,dy]=DIRECTIONS[b.face];
   for(let n=1;n<=3;n++)for(const side of [-1,0,1]){
    const p=shift(shift(at,dx,dy,n),-dy*side,dx*side);
    if(floor(map,p))addHazard(s,b,p,(n-1)*.07,.65,.18);
   }
  }else if(b.attack==='sweep'){
   for(let i=0;i<8;i++){
    const angle=i*Math.PI/4;
    const p={x:at.x+Math.cos(angle)*1.8,y:at.y+Math.sin(angle)*1.8};
    if(floor(map,p))addHazard(s,b,p,.04,.82,.3);
   }
  }else if(b.attack==='pendulum'){
   const right=b.round%4===1;
   for(let x=7;x<=17;x++)addHazard(s,b,{x,y:9},(right?x-7:17-x)*.075,.66,.13);
  }else if(b.attack==='chain'){
   for(const angle of low(b)?[-.44,-.22,0,.22,.44]:[-.22,0,.22])shot(s,b,at,target,{angle,speed:4.2});
  }else if(b.attack==='gold'){
   shot(s,b,at,target,{gold:true,speed:4.5});
   if(low(b))b.followShot={at:s.clock+.48,target:{...target}};
  }else{
   const heading=Math.atan2(target.y-at.y,target.x-at.x);
   for(let i=0;i<8;i++){
    const angle=heading+i*Math.PI/4;
    shot(s,b,at,{x:at.x+Math.cos(angle),y:at.y+Math.sin(angle)},{speed:3.3});
   }
  }
  b.marks=[];
  setPhase(s,b,'hunt',.1);b.nextCast=s.clock+(low(b)?1.05:1.45);b.walkAt=s.clock+.28;
  if(b.id==='sword')b.walkAt=s.clock+.72;
 }
}
function moveBoss(s,map,b,hero,harm){
 if(!b.move)return;
 const movement=b.move,from=relicBossPosition(s,movement.checked),now=relicBossPosition(s);
 if(movement.rush){
  if(hyp(nearestPoint(from,now,hero),hero)<.7&&!s.motion?.dash){
   harm(s,hero,'돌진에 맞았다.','relic',from);
   if(s.relicBoss!==b)return;
  }
  if(b.id==='sword'&&Math.floor(s.clock*9)!==b.trailBeat){
   b.trailBeat=Math.floor(s.clock*9);addHazard(s,b,now,.23,.43,1.4);
  }
 }
 movement.checked=s.clock;
 if(s.clock<movement.start+movement.duration)return;
 b.p={...movement.to};b.move=null;
 if(movement.rush){
  if(b.id==='shroud'&&low(b))addHazard(s,b,b.p,.62,1.5,.24);
  if(b.id==='shroud'&&s.worn&&hyp(hero,b.attackAt)>1.1){
   if(!b.baited){b.baited=true;s.revision++;event(s,'relicExpose',b.p,{id:b.id,life:.9});}
   setPhase(s,b,'search',1.8);b.nextCast=s.clock+1.8;
  }else if(b.id==='shroud'&&b.chain>0){
   b.chain--;
   b.attackAt={...(s.worn?(b.lastSeen??hero):hero)};
   b.face=towards(b.attackAt.x-b.p.x,b.attackAt.y-b.p.y,b.face);
   setPhase(s,b,'wind',.62);b.marks=[{...b.attackAt}];
  }else setPhase(s,b,'hunt',.1);
  b.nextCast=Math.max(b.nextCast,s.clock+(b.id==='sword'?.7:.9));b.walkAt=s.clock+.36;
 }
}
function travelShots(s,map,b,hero,dt,notify,harm){
 for(const pulse of b.shots){
  const from={x:pulse.x,y:pulse.y};
  if(pulse.turned){
   const at=relicBossPosition(s),dir=unit(at.x-from.x,at.y-from.y);
   pulse.vx=dir.x*7.2;pulse.vy=dir.y*7.2;
  }
  const to={x:from.x+pulse.vx*dt,y:from.y+pulse.vy*dt};
  pulse.age+=dt;
  if(pulse.turned&&hyp(nearestPoint(from,to,relicBossPosition(s)),relicBossPosition(s))<.7){
   pulse.gone=true;hit(s,b,2,relicBossPosition(s),notify);if(!b.hp)return;
  }else if(!pulse.turned&&hyp(nearestPoint(from,to,hero),hero)<.52){
   const facing=DIRECTIONS[s.face],direction=unit(pulse.origin.x-hero.x,pulse.origin.y-hero.y);
   if(pulse.gold&&s.focus&&facing[0]*direction.x+facing[1]*direction.y>.62){
    pulse.turned=true;pulse.x=hero.x+direction.x*.55;pulse.y=hero.y+direction.y*.55;
    event(s,'relicReflect',hero,{id:b.id,life:.28});continue;
   }
   if(!s.motion?.dash)harm(s,hero,'마력에 맞았다.','relic',pulse.origin);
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
   h.flashed=true;event(s,'relicImpact',h.at,{id:b.id,attack:b.attack,life:.3,radius:h.radius});
  }
  if(b.id==='rope'&&b.tied!==null&&h.at.y===9&&Math.abs(h.at.x-BELITA_HOOKS[b.tied].x)<.2){
   const index=b.tied;b.tied=null;breakDevice(s,b,index,BELITA_HOOKS[index]);
  }
  if(!h.hit&&hyp(h.at,hero)<h.radius+.18&&!s.motion?.dash){
   h.hit=harm(s,hero,'발밑의 공격에 맞았다.','relic',h.at);
   if(s.relicBoss!==b)return;
  }
 }
 b.hazards=b.hazards.filter(h=>s.clock<=h.end);
}
export function advanceRelicBoss(s,map,hero,notify,harm){
 const b=s.relicBoss;if(!b?.hp)return;
 const dt=Math.min(.08,Math.max(0,s.clock-b.updatedAt));b.updatedAt=s.clock;
 if(b.id==='shroud'&&!s.worn)b.lastSeen={...hero};
 moveBoss(s,map,b,hero,harm);if(s.relicBoss!==b||!b.hp)return;
 travelShots(s,map,b,hero,dt,notify,harm);if(s.relicBoss!==b||!b.hp)return;
 resolveHazards(s,b,hero,notify,harm);if(s.relicBoss!==b||!b.hp)return;
 if(b.followShot&&s.clock>=b.followShot.at){
  shot(s,b,relicBossPosition(s),b.followShot.target,{gold:true,speed:4.5});b.followShot=null;
 }
 if(b.phase==='stun'||b.phase==='search'){
  if(s.clock>=b.until)setPhase(s,b,'hunt',.1);
  return;
 }
 if(b.phase==='wind'){
  if(s.clock>=b.until)release(s,map,b,hero);
  return;
 }
 if(b.phase==='rush')return;
 if(!b.move&&s.clock>=b.nextCast){beginAttack(s,map,b,hero);return;}
 if(b.move||s.clock<b.walkAt)return;
 let target;
 if(b.id==='sword'||b.id==='shroud'){
  const goal=b.id==='shroud'&&s.worn?(b.lastSeen??hero):hero;
  b.face=towards(goal.x-b.p.x,goal.y-b.p.y,b.face);
  if(hyp(b.p,goal)>1.7)target=nextStep(map,b,goal);
 }else{
  const next=routes[(Math.floor(b.round/2)+(b.id==='crown'?1:0))%routes.length];
  target=nextStep(map,b,next);
 }
 b.walkAt=s.clock+.38;
 if(target&&hyp(target,hero)>.95)move(s,b,target,b.id==='shroud'?.31:.44);
}
