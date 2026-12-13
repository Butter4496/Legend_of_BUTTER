import test from 'node:test';
import assert from 'node:assert/strict';
import {game,progress,primaryWeapon,use,attack,tick} from '../worldtree-journey.js';
import {SCENES} from '../worldtree-journey-world.js';
import {relicBossAction,relicBossPosition,relicBossBack,advanceRelicBoss} from '../worldtree-relic-bosses.js';
import {urosTime,urosPosition,strikeUros} from '../worldtree-uros.js';
import {restoreBossDuel,BOSS_HP,bossLevel,bossFloor,bossOpen,OPEN_SECONDS,opalNodes,netiNodes,ropeNodes,nextOpalNode} from '../worldtree-boss-cycles.js';
import {maxHealth} from '../worldtree-health.js';
const ids=['staff','bow','sword','rope','shroud','crown'],notify=()=>{};
// Explicit state-machine/geometry fixtures. Native-input trials are separate;
// the empty harm callback isolates the authored mechanic from survival skill.
function encounter(id){
 const root={altar:true,shown:true,cooled:true,crossed:true};
 const s=game({v:1,scene:id==='uros'?'heartwell':'relic-'+id+'-boss',owned:ids,p:{x:12,y:11},intro:3,
  witch:{ties:['rootspan']},court:{inside:true,glass:true,procession:true},root},{campaign:true});
 s.foes=[];return s;
}
const actor=s=>s.relicBoss??s.uros;
const loc=s=>s.relicBoss?relicBossPosition(s):urosPosition(s);
function advance(s,seconds=.02){
 const t=s.clock;s.clock+=seconds;
 if(s.relicBoss)advanceRelicBoss(s,SCENES[s.scene],s.p,notify,()=>false);
 else urosTime(s,SCENES[s.scene],s.p,t,seconds,notify,()=>false);
}
function until(s,condition,seconds=20,onStep=()=>{}){
 const end=s.clock+seconds;
 while(!condition()&&s.clock<end){onStep();advance(s);}
 assert.ok(condition(),JSON.stringify({id:actor(s).id,phase:actor(s).phase,clock:s.clock}));
}
function steady(s){
 const b=actor(s);b.move=null;b.from=b.to=null;b.phase=s.uros?'watch':'hunt';b.until=b.nextCast=b.walkAt=s.clock+99;
}
function action(s,tool,origin,face='up'){
 s.p={x:Math.round(origin.x),y:Math.round(origin.y)};s.face=face;
 return relicBossAction(s,SCENES[s.scene],tool,face,notify,origin);
}
function reflect(s){
 const b=actor(s),at=loc(s);s.p={x:at.x,y:at.y+3};s.face='up';s.focus=true;
 if(s.uros){
  b.phase='loose';b.until=s.clock+99;
  b.shots.push({x:at.x,y:at.y+.52,vx:0,vy:5.45,turned:false,age:0,origin:{...at},span:3});
 }else b.shots.push({x:at.x,y:at.y+.1,vx:0,vy:4.5,gold:true,turned:false,age:0,origin:{...at}});
 const count=b.duel.returns;
 until(s,()=>b.duel.returns>count||bossOpen(b,s.clock),4);
}
function mechanic(s){
 const b=actor(s),level=bossLevel(b),hp=b.hp;steady(s);
 if(b.id==='staff'){
  s.lanternOn=true;
  for(let n=0;n<opalNodes(b).length;n++){
   const i=nextOpalNode(b)??n,p=opalNodes(b)[i];
   assert.ok(action(s,'staff',{x:p.x,y:p.y+1}));
  }
 }else if(b.id==='bow'){
  for(const p of netiNodes(b))assert.ok(action(s,'dashStep',p));
  if(level>1){assert.ok(!bossOpen(b,s.clock));assert.ok(action(s,'dashContact',{x:b.p.x,y:b.p.y+.72}));}
 }else if(b.id==='sword'){
  s.p={x:12,y:10};b.nextCast=s.clock;
  const before=s.events.filter(e=>e.type==='relicRelease').length;
  until(s,()=>b.phase==='recover'&&b.guardReady,15);
  assert.equal(s.events.filter(e=>e.type==='relicRelease').length-before,level,'one/two/three strikes precede the counter');
  const back=relicBossBack(b);const face=b.face;
  assert.ok(action(s,'sword',back,face));
 }else if(b.id==='rope'){
  for(const [i,p] of ropeNodes(b).entries()){
   assert.ok(action(s,'rope',{x:p.x,y:p.y+1}));b.nextCast=s.clock;
   until(s,()=>!!(b.broken&(1<<i)),14);
  }
  assert.ok(!bossOpen(b,s.clock));assert.ok(action(s,'rope',{x:b.p.x,y:b.p.y+1}));
 }else if(b.id==='shroud'){
  s.worn=true;b.lastSeen={x:12,y:11};s.p={x:14,y:11};b.nextCast=s.clock;
  const before=s.events.filter(e=>e.type==='relicRelease').length;
  let wind=-1;
  until(s,()=>bossOpen(b,s.clock),15,()=>{
   if(b.phase==='wind'&&b.since!==wind){wind=b.since;s.p={x:b.attackAt.x>12?b.attackAt.x-2:b.attackAt.x+2,y:b.attackAt.y};}
  });
  assert.equal(s.events.filter(e=>e.type==='relicRelease').length-before,level,'every lunge must finish before the opening');
 }else if(b.id==='crown'){
  for(let i=0;i<level;i++){reflect(s);if(i<level-1)assert.ok(!bossOpen(b,s.clock));}
 }else{
  if(level>1){
   b.phase='watch';b.until=s.clock;
   until(s,()=>b.phase==='forkGround',8);
   s.p={x:b.pin.at.x,y:b.pin.at.y+1};s.face='up';assert.ok(use(s));assert.ok(b.pin.hooked);
   const post=b.pin.post;s.p={x:post.x,y:post.y+1};s.face='up';advance(s,.32);assert.ok(use(s));
   until(s,()=>b.duel.bound,3);assert.equal(b.hp,hp,'binding is setup, not boss damage');
  }
  for(let i=0;i<(level===3?2:1);i++)reflect(s);
 }
 assert.equal(b.hp,hp,'the mechanic itself never damages the boss');
 assert.ok(bossOpen(b,s.clock),b.id+' mechanic opens the staff window');
}
function staff(s){
 s.worn=false;s.focus=false; // The normal attack input releases both held tools.
 const at=loc(s);s.p={x:Math.round(at.x),y:Math.round(at.y)+1};s.face='up';
 if(s.uros)return strikeUros(s,99,at,notify,'staff');
 return relicBossAction(s,SCENES[s.scene],'staff','up',notify,s.p);
}
for(const id of [...ids,'uros'])test(id+' requires three increasingly demanding mechanic clears and staff windows, then rewards victory once',()=>{
 const s=encounter(id),b=actor(s),health=maxHealth(s);
 for(let level=1;level<=3;level++){
  assert.equal(bossLevel(b),level);const hp=b.hp,floor=bossFloor(b);
  const at=loc(s);s.p={x:Math.round(at.x),y:Math.round(at.y)+1};s.face='up';
  staff(s);assert.equal(b.hp,hp,'ordinary attacks do not open an armoured boss');
  mechanic(s);assert.equal(primaryWeapon(s),'staff');
  const whole=progress(s);assert.deepEqual(progress(game(whole)),whole,'the actual opened window and remaining time survive reload');
  while(bossOpen(b,s.clock)){const before=b.hp;assert.ok(staff(s));assert.equal(b.hp,before-1);advance(s,.66);}
  assert.equal(b.hp,floor,'one opening stops at exactly this health segment');
  if(level<3){
   assert.equal(b.phase,'reform');assert.equal(b.broken,0);assert.equal(b.duel.returns,0);assert.equal(b.duel.bound,false);
   const next=b.hp;staff(s);assert.equal(b.hp,next);assert.equal(maxHealth(s),health);
   until(s,()=>b.phase!=='reform',3);
  }
 }
 assert.equal(b.hp,0);assert.equal(maxHealth(s),health+1);
 const after=progress(s);advance(s,.1);assert.equal(maxHealth(s),health+1);assert.deepEqual(progress(game(after)),after);
});
test('missing a window preserves damage but restores the mechanic instead of leaving permanent vulnerability',()=>{
 const s=encounter('staff'),b=actor(s);mechanic(s);staff(s);const hp=b.hp;
 advance(s,OPEN_SECONDS+.01);assert.equal(b.hp,hp);assert.equal(b.phase,'reform');assert.equal(b.broken,0);
 until(s,()=>b.phase!=='reform',3);staff(s);assert.equal(b.hp,hp);assert.ok(!bossOpen(b,s.clock));
});
test('an open window cannot be refreshed with a tool, pierced with a sword or bypassed by a sling',()=>{
 for(const id of ['bow','rope','crown','uros']){
  const s=encounter(id),b=actor(s);mechanic(s);const hp=b.hp,deadline=b.duel.openUntil,at=loc(s);
  if(s.relicBoss){action(s,id==='bow'?'dashContact':id,{x:at.x,y:at.y+1});action(s,'sword',{x:at.x,y:at.y+1});}
  else{strikeUros(s,99,at,notify,'sword');strikeUros(s,99,at,notify,'sling');}
  assert.equal(b.hp,hp);assert.equal(b.duel.openUntil,deadline);
 }
});
test('the actual attack input uses the same staff body in a boss room while X keeps Ifrits sword counter',()=>{
 const s=encounter('sword'),b=actor(s);mechanic(s);s.p={x:b.p.x,y:b.p.y+1};s.face='up';
 assert.ok(attack(s));assert.equal(s.melee.weapon,'staff');tick(s,.12);assert.equal(b.hp,7);
});

test('an empty restored timer at a nonzero respawn clock cannot invent an opening or reform',()=>{
 for(const raw of [null,{v:1,level:1,openLeft:0,reformLeft:0,returns:0,bound:false}]){
  const b={id:'staff',hp:5,phase:'hunt'};restoreBossDuel(b,raw,42);
  assert.equal(b.duel.openUntil,0);assert.equal(b.duel.reformUntil,0);assert.equal(b.phase,'hunt');assert.equal(bossOpen(b,42),false);
 }
});
test('the last required Crown return lowers the stance for approaching, while an incomplete return keeps its stance',()=>{
 const s=encounter('crown'),b=actor(s);mechanic(s);assert.equal(s.focus,false);
 assert.ok(s.events.some(e=>e.type==='crownRest'&&e.keepHeld));
 while(bossOpen(b,s.clock)){staff(s);advance(s,.66);}
 until(s,()=>b.phase!=='reform',3);steady(s);
 reflect(s);assert.equal(b.duel.returns,1);assert.equal(s.focus,true);assert.equal(bossOpen(b,s.clock),false);
 reflect(s);assert.equal(s.focus,false);assert.ok(bossOpen(b,s.clock));
});
