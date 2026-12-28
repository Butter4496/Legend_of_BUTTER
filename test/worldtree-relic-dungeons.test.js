import {spans,wisps,watchers,eyeRadius} from '../worldtree-relic-trials.js';
import test from 'node:test';
import assert from 'node:assert/strict';
import {SCENES,TREASURES} from '../worldtree-journey-world.js';
import {game,progress,nearby,interact,walk,tick,attack,quickBow,equip,use,blocked,exitLocked,shoot,buySupply,primaryWeapon} from '../worldtree-journey.js';
import {RELIC_DUNGEONS,relicPatrols,relicBossView,relicBossPoint,relicSwordBack,relicRopePeg,relicKnot} from '../worldtree-relic-dungeons.js';
import {DIRECTIONS,same,shift} from '../worldtree-world.js';
import {maxHealth} from '../worldtree-health.js';
import {grassReward} from '../worldtree-journey-forage.js';
import {RELIC_BOSS_HP,OPAL_GEMS,NETI_COILS,BELITA_HOOKS,relicBossPosition,relicBossAction} from '../worldtree-relic-bosses.js';
import {bossOpen,openBossDuel} from '../worldtree-boss-cycles.js';

const ids=TREASURES.map(item=>item.id);
const local=(scene,owned=ids,extra={})=>game({v:1,scene,owned,intro:3,...extra},{campaign:true});
function wait(s,seconds){
 for(let t=0;t<seconds;t+=.02)tick(s,Math.min(.02,seconds-t));
}
const step=(s,face)=>{assert.ok(walk(s,face),s.scene+' '+JSON.stringify(s.p)+' '+face);wait(s,.21);};
const faceToward=(from,to)=>Object.keys(DIRECTIONS).find(face=>{
 const [dx,dy]=DIRECTIONS[face];
 return dx?from.y===to.y&&(to.x-from.x)*dx>0:from.x===to.x&&(to.y-from.y)*dy>0;
});
function route(s,target){
 const map=SCENES[s.scene],queue=[{p:s.p,path:[]}],seen=new Set();
 for(const node of queue){
  if(same(node.p,target))return node.path;
  for(const [face,dir] of Object.entries(DIRECTIONS)){
   const p=shift(node.p,...dir),key=p.x+','+p.y;
   if(seen.has(key)||blocked(s,p)||map.exits.some(e=>same(e,p)))continue;
   seen.add(key);queue.push({p,path:[...node.path,face]});
  }
 }
 assert.fail(s.scene+' has no route to '+JSON.stringify(target));
}
function go(s,target){for(const face of route(s,target))step(s,face);}
function turn(s,face){
 if(s.face===face)return;
 // The offline model fixes facing before invoking the actual tool input.
 s.face=face;
}
function operate(s,device){
 const {tool,from,target}=device;
 if(tool==='staff'){
  go(s,{x:target.x,y:target.y+1});wait(s,.1);
  if(s.scene==='relic-bow-west'||SCENES[s.scene].relicDungeon.relay&&!device.relay){turn(s,'up');assert.ok(attack(s));wait(s,.45);}
 }
 if(tool==='bow'){go(s,from);turn(s,faceToward(from,target));assert.ok(quickBow(s));wait(s,.24);}
 if(tool==='sword'){
  const face=faceToward(from,target),at=shift(target,...DIRECTIONS[face],-1);
  go(s,at);turn(s,face);assert.ok(attack(s));wait(s,.45);
 }
 if(tool==='rope'){
  const face=faceToward(from,target),at=Math.abs(from.x-target.x)+Math.abs(from.y-target.y)<=2?from:shift(target,...DIRECTIONS[face],-1);
  go(s,at);turn(s,face);assert.equal(nearby(s)?.kind,'relicRope');interact(s);
 }
 if(tool==='shroud'){
  go(s,from);assert.ok(equip(s,'shroud'));assert.ok(use(s));
  for(const p of [...device.hazard,target])step(s,faceToward(s.p,p));
 }
 if(tool==='crown'){
  go(s,from);turn(s,faceToward(from,target));assert.ok(equip(s,'crown'));assert.ok(use(s));wait(s,2.1);
 }
}
function solveTrial(s,room){
 const act=(x,y,face,kind)=>{
  go(s,{x,y});turn(s,face);assert.equal(nearby(s)?.kind,kind,s.scene);
  interact(s);wait(s,.51);
 };
 if(room.lanes.length)operate(s,room.lanes[0]);
 switch(room.id){
 case 'bow':operate(s,room.lanes[1]);break;
 case 'sword':
  act(15,10,'right','relicStone');act(18,11,'up','relicStone');act(19,7,'left','relicStone');break;
 case 'rope':
  for(const span of spans)act(span.from.x,span.from.y,span.face,'relicRope');
  break;
 case 'shroud':
  for(const [i,q]of wisps.entries()){
   go(s,{x:q.x,y:q.y+1});
   const lit=(p,t)=>watchers(t).some(e=>Math.hypot(p.x-e.x,p.y-e.y)<eyeRadius+.1);
   for(let n=0;n<160&&(lit(s.p,s.clock)||lit(q,s.clock)||lit(q,s.clock+.4));n++)wait(s,.05);
   if(!s.worn){assert.equal(nearby(s)?.kind,'relicVeil');interact(s);wait(s,.04);}
   step(s,'up');assert.ok(s.dungeons.trials.shroud&(1<<i),'spirit '+i);
  }
  break;
 case 'crown':
  act(10,10,'right','relicMirror');act(10,7,'right','relicMirror');act(16,7,'right','relicMirror');break;
 }
}
for(const [index,id] of ids.entries())test(id+' dungeon has a guarded gift, safe first use, return loop and tool-specific guardian reward',()=>{
 const hall='relic-'+id+'-hall',prefix=ids.slice(0,index);
 const prerequisites={
  rig:{open:true,exposed:true,docked:true,compass:true},water:{spring:true,rubble:true},
  archive:{high:true,water:true,print:true,clasps:3},
  witch:{ring:true,ties:['reeds']},veil:{hemmed:true,stitches:3,reached:true,latch:true},court:{inside:true}
 };
 let s=local(hall,prefix,{...prerequisites,dungeons:{keys:[id]}});
 const findDoor=part=>SCENES[s.scene].exits.find(e=>e.to.endsWith('-'+part)&&!e.relicShortcut&&
  !(s.scene==='relic-rope-practice'&&part==='hall'&&!e.relicPractice));
 function through(part){
  const e=findDoor(part),[dx,dy]=DIRECTIONS[e.face];assert.equal(exitLocked(s,e),false,s.scene+' → '+part);
  go(s,shift(e,-dx,-dy));step(s,e.face);assert.equal(s.scene,e.to);
 }
 function solve(){
  // Isolate navigation/tool lessons from the separately exercised patrol AI.
  s.foes.length=0;
  const {device,relay}=SCENES[s.scene].relicDungeon;
  if(relay){
   assert.ok(blocked(s,{x:13,y:9}));
   operate(s,relay);
   assert.ok(s.dungeons.seals.has(id+'-relay'),s.scene+' first device');
   assert.ok(!s.dungeons.seals.has(id+'-east'));
   assert.ok(!blocked(s,{x:13,y:9}));
   const saved=progress(s);s=game(saved);assert.deepEqual(progress(s),saved);
   s.foes.length=0;assert.ok(!blocked(s,{x:13,y:9}));
  }
  const room=SCENES[s.scene].relicDungeon;
  if(room.trial)solveTrial(s,room);else operate(s,device);
  assert.ok(s.dungeons.seals.has(id+'-'+SCENES[s.scene].relicDungeon.part));
  if(s.focus){wait(s,.31);assert.ok(use(s));}
  if(s.worn){wait(s,.31);assert.ok(use(s));}
 }
 assert.equal(exitLocked(s,findDoor('ante')),true);
 if(!index){go(s,{x:12,y:9});turn(s,'up');interact(s);}
 else assert.equal(SCENES[hall].props.some(o=>o.kind==='relicPedestal'),false);
 if(id==='rope'){
  through('practice');assert.deepEqual(s.p,{x:8,y:12});
  assert.ok(exitLocked(s,findDoor('hall'))&&exitLocked(s,findDoor('treasure')));
  assert.ok(blocked(s,{x:9,y:10}));assert.ok(!s.foes.length);
 }
 function westWing(){through('west');assert.ok(s.foes.length);solve();}
 if(id!=='shroud'&&id!=='crown')westWing();
 if(index){
  const guarded=id==='shroud'?'west':'treasure';
  through('guard');assert.equal(s.foes.length,2);assert.ok(exitLocked(s,findDoor(guarded)));
  // Fix just the approach and enemy recovery to isolate actual Z damage,
  // death persistence and the resulting gate from the pursuit AI.
  for(const foe of s.foes){
   foe.phase='rest';foe.until=s.clock+30;s.p={x:foe.p.x,y:foe.p.y+1};turn(s,'up');
   for(let tries=0;tries<6&&foe.hp;tries++){assert.ok(attack(s));wait(s,.5);}
   assert.equal(foe.hp,0);
  }
  assert.equal(exitLocked(s,findDoor(guarded)),false);
  if(id==='shroud')westWing();
  through('treasure');
  assert.deepEqual(s.owned,prefix);go(s,{x:12,y:8});turn(s,'up');interact(s);
  assert.deepEqual(s.owned,ids.slice(0,index+1));through('practice');
  assert.ok(exitLocked(s,findDoor('hall')));assert.equal(s.foes.length,0,'safe first-use space');solve();through('hall');
  if(id==='rope')assert.deepEqual(s.p,{x:8,y:5});
 }else through('hall');
 assert.deepEqual(s.owned,ids.slice(0,index+1));
 if(index){
  const east=findDoor('east');
  assert.ok(exitLocked(s,east),'holding a treasure and using it in practice do not clear the hall');
  const dev=SCENES[hall].relicDungeon.passage;
  if(id==='crown'){
   assert.ok(exitLocked(s,findDoor('west')));
   operate(s,{...dev,target:dev.west});
   assert.ok(exitLocked(s,east));assert.ok(s.dungeons.westBeam);
   wait(s,.4);assert.ok(use(s));westWing();
   assert.ok(s.dungeons.seals.has('crown-west'));
   through('hall');
  }
  operate(s,dev);
  assert.ok(s.dungeons.seals.has(id+'-passage'),id+' hall obstacle');
  if(s.focus||s.worn){wait(s,.4);assert.ok(use(s));}
  const opened=progress(s);s=game(opened);assert.deepEqual(progress(s),opened);
 }
 through('east');assert.ok(s.foes.length);solve();
 assert.equal(SCENES[s.scene].props.some(o=>o.kind==='relicMasterChest'),false,'master key moved before guardian');
 const shortcut=SCENES[s.scene].exits.find(e=>e.relicShortcut),[dx,dy]=DIRECTIONS[shortcut.face];
 assert.equal(exitLocked(s,shortcut),false);go(s,shift(shortcut,-dx,-dy));step(s,shortcut.face);assert.equal(s.scene,hall);
 through('ante');assert.ok(exitLocked(s,findDoor('boss')));
 go(s,{x:15,y:7});turn(s,'right');interact(s);assert.ok(s.dungeons.master.has(id));
 const saved=progress(s);s=game(saved);assert.deepEqual(progress(s),saved);through('boss');
 const bossMap=SCENES[s.scene];assert.ok(s.relicBoss);
 const health=maxHealth(s);
 // Isolate the victory reward/exit from the encounter AI tested below.
 // Isolate the victory reward from mechanics (all three real mechanic cycles
 // are covered in worldtree-boss-cycles.test.js), then use actual Z contacts.
 const guardian=s.relicBoss;
 guardian.broken=3;guardian.baited=true;guardian.phase='stun';guardian.until=1e6;
 for(let n=0;n<RELIC_BOSS_HP[id]+1&&guardian.hp;n++){
  if(!bossOpen(guardian,s.clock)){guardian.phase='hunt';openBossDuel(s,guardian);}
  guardian.p={x:12,y:7};guardian.move=null;guardian.face='down';
  s.melee=null;s.motion=null;s.buffer=null;s.dashLeft=0;s.focus=false;s.worn=false;
  s.p={x:12,y:8};turn(s,'up');
  assert.ok(attack(s));wait(s,.45);
  wait(s,.7);
 }
 assert.equal(s.relicBoss.hp,0);
 assert.equal(maxHealth(s),health+1);
 assert.ok(s.dungeons.cleared.has(id));
 assert.equal(exitLocked(s,bossMap.exits.find(e=>e.relicVictory)),false);
 if(s.focus){wait(s,.32);use(s);}
 go(s,{x:12,y:5});step(s,'up');
 assert.equal(s.scene,RELIC_DUNGEONS[id].source[0]);
 assert.ok(!blocked(s,s.p),'shortcut arrival is walkable');
 assert.equal(maxHealth(game(progress(s))),health+1);
});
test('the main attack remains the sword with another tool selected, and a rejected shot spends no stones',()=>{
 const s=local('hub',ids.slice(0,4),{p:{x:12,y:7},equipped:'rope',purse:{stones:2}});
 assert.equal(primaryWeapon(s),'sword');
 assert.ok(attack(s));assert.equal(s.melee.weapon,'sword');assert.equal(s.equipped,'rope');
 assert.equal(shoot(s),false);assert.equal(s.purse.stones,2);
 wait(s,.5);assert.ok(shoot(s));assert.equal(s.purse.stones,1);assert.equal(shoot(s),false);
 assert.equal(game(progress(s)).purse.stones,1);
});
test('cut grass yields a heart, and the existing vendor sells finite stones',t=>{
 t.mock.method(Math,'random',()=>.1);
 const map=SCENES.hub,plant=map.props.find(o=>o.kind==='grass'&&o.reward==='heart'&&!o.extraPatch);
 const s=local('hub',ids.slice(0,3),{p:{x:plant.x,y:plant.y+1},face:'up',hp:2,purse:{stones:0,gold:4,caches:['crag-ledge']}});
 assert.equal(grassReward(s,plant),'heart');assert.ok(attack(s));wait(s,.5);
 assert.ok(s.purse.cut.has(plant.id));step(s,'up');assert.equal(s.hp,3);
 assert.ok(s.purse.gathered.has(plant.id));assert.equal(shoot(s),false);
 go(s,{x:10,y:7});assert.ok(buySupply(s,'stone'));assert.equal(s.purse.stones,6);assert.equal(s.purse.gold,2);
});

test('ordinary dungeon keepers protect the small key, and opened doors and monster stone drops survive reload',()=>{
 const scene='relic-staff-entry',map=SCENES[scene],chest=map.props.find(o=>o.kind==='relicKeyChest'),door=map.exits.find(o=>o.relicKey);
 let s=local(scene,['staff'],{p:{x:chest.x,y:chest.y+1},face:'up',purse:{stones:1},dungeons:{earned:['staff']}});
 assert.equal(s.foes.length,2);
 interact(s);assert.equal(s.dungeons.keys.size,0);assert.ok(exitLocked(s,door));
 assert.ok(exitLocked(s,map.exits.find(o=>o.relicRetreat)));
 // Model the two approach positions, then let ordinary staff contacts earn
 // both defeats through the actual combat code and collect a real drop.
 for(const foe of s.foes){
  foe.phase='rest';foe.until=s.clock+4;
  s.p={x:foe.p.x,y:foe.p.y+1};s.face='up';
  assert.ok(attack(s));wait(s,.45);
  assert.ok(attack(s));wait(s,.45);
  assert.equal(foe.hp,0);
 }
 assert.deepEqual(s.foes.map(e=>e.id),relicPatrols[scene].map(([id])=>id));
 const drop=[...s.purse.drops.values()][0];assert.ok(drop);
 s.p={...drop};wait(s,.02);assert.equal(s.purse.stones,3);
 s.p={x:chest.x,y:chest.y+1};s.face='up';interact(s);
 assert.ok(s.dungeons.keys.has('staff'));assert.equal(exitLocked(s,door),false);
 const whole=progress(s);s=game(whole);assert.deepEqual(progress(s),whole);
 assert.equal(s.foes.length,0);
});

test('Uros final ring opens through the tool mechanic and falls only to the real staff contact',async()=>{
 const {strikeUros}=await import('../worldtree-uros.js');
 const scene='heartwell';
 const s=local(scene,ids,{p:{x:12,y:8},face:'up',equipped:'crown',battleHp:1,
  witch:{ties:['rootspan']},court:{inside:true,glass:true,procession:true},
  root:{altar:true,shown:true,cooled:true,crossed:true,marks:1}});
 assert.equal(s.scene,scene);assert.equal(s.uros.hp,1);
 s.uros.phase='open';s.uros.until=s.clock+.05;
 const hp=maxHealth(s);
 assert.ok(strikeUros(s,2,s.uros.p,()=>{}));assert.equal(s.uros.hp,1);
 s.uros.duel.bound=true;s.uros.duel.returns=1;
 // Ordinary in-flight gold shot returning along the same collision path.
 s.uros.shots.push({x:12,y:6.8,vx:0,vy:-7.15,turned:true,age:.1,origin:{x:12,y:8},span:2});
 wait(s,.08);
 assert.equal(s.uros.hp,1);assert.ok(bossOpen(s.uros,s.clock));
 assert.ok(strikeUros(s,1,s.uros.p,()=>{}));
 assert.ok(s.root.defeated);assert.equal(maxHealth(s),hp+1);
});

test('named boss trials load local character art and preserve previously earned clears',async()=>{
 const {sceneSheets}=await import('../worldtree-art-library.js');
 const names=['오팔','네티','이프리트','벨리타','셰이디','에르핀'];
 const sheets=[null,'relicCast','duelNpcs','duelNpcs','relicCast','duelQueen'];
 const fixtures={bow:'relicNetiGear',shroud:'relicShadyGear'};
 for(const [i,id] of ids.entries()){
  const room='relic-'+id+'-boss',s=local(room,ids,{dungeons:{keys:[id],master:[id],seals:[id+'-west',id+'-east']}});
  assert.match(SCENES[room].name,new RegExp(names[i]));
  const required=sceneSheets(s);
  if(sheets[i])assert.ok(required.includes(sheets[i]));
  if(['sword','rope','crown'].includes(id))assert.ok(!required.includes('npcs')&&!required.includes('queenHome'),'arena uses the same designs for idle and walk');
  if(fixtures[id])assert.ok(required.includes(fixtures[id]));
  const progressed=progress(s);
  delete progressed.relicBossState;
  progressed.relicBossHp=2;
  assert.equal(game(progressed).relicBoss.hp,2);
  progressed.dungeons.cleared.push(id);
  const cleared=game(progressed);
  assert.equal(cleared.relicBoss,null);assert.ok(cleared.dungeons.cleared.has(id));
  if(fixtures[id]){
   assert.ok(sceneSheets(cleared).includes(fixtures[id]));
   assert.ok(!sceneSheets(cleared).includes(sheets[i]));
   assert.ok(!sceneSheets(cleared,'hub').includes(fixtures[id]));
  }
  assert.ok(!exitLocked(cleared,SCENES[room].exits.find(door=>door.relicVictory)));
 }
});

test('every guardian moves under its own clock, commits a readable attack and resists an immediate finish',()=>{
 for(const id of ids){
  const s=local('relic-'+id+'-boss',ids,{p:{x:12,y:11},face:'up'});
  const initial={...relicBossPosition(s)};
  wait(s,1.1);assert.ok(Math.hypot(relicBossPosition(s).x-initial.x,relicBossPosition(s).y-initial.y)>.4,id);
  wait(s,2.2);assert.ok(s.relicBoss.round>0,id);
  assert.equal(s.relicBoss.hp,RELIC_BOSS_HP[id]);
  assert.ok(!s.dungeons.cleared.has(id));
 }
});
test('Opal’s two supports must be broken before lantern melee can wear down the moving core',()=>{
 const s=local('relic-staff-boss',['staff'],{p:{x:12,y:8},face:'up',lanternOn:true});
 const b=s.relicBoss;b.phase='stun';b.until=1e6;
 assert.ok(attack(s));wait(s,.45);assert.equal(b.hp,5);
 for(const gem of OPAL_GEMS){
  s.p={x:gem.x,y:gem.y+1};turn(s,'up');assert.ok(attack(s));wait(s,.45);
 }
 assert.equal(b.broken,3);
 s.p={x:12,y:8};assert.ok(attack(s));wait(s,.45);
 assert.equal(b.hp,4);assert.ok(!s.dungeons.cleared.has('staff'));
 wait(s,.7);
 const saved=progress(s);assert.equal(saved.relicBossState.broken,3);
 assert.deepEqual(progress(game(saved)),saved);
});
test('Neti’s coils accept any actual dash contact, while the protected body takes no damage',()=>{
 const s=local('relic-bow-boss',ids,{p:{x:12,y:9},face:'up'});
 const b=s.relicBoss;b.phase='stun';b.until=1e6;
 assert.ok(quickBow(s));wait(s,.26);assert.equal(b.hp,5);
 for(const coil of NETI_COILS){
  s.p={x:coil.x,y:11};s.motion=null;s.buffer=null;s.dashLeft=0;turn(s,'up');
  wait(s,.55);assert.ok(quickBow(s));wait(s,.26);
 }
 assert.equal(b.broken,3);
 s.p={x:12,y:9};s.motion=null;s.buffer=null;s.dashLeft=0;turn(s,'up');
 wait(s,.55);assert.ok(quickBow(s));wait(s,.26);assert.equal(b.hp,5);assert.ok(bossOpen(b,s.clock));
 s.p={x:12,y:8};s.motion=null;s.face='up';assert.ok(attack(s));wait(s,.45);assert.equal(b.hp,4);
});
test('Ifrit needs a real sword counter from his lowered guard before staff damage respects hurt protection',()=>{
 const s=local('relic-sword-boss',ids,{p:{x:12,y:8},face:'up'});
 const b=s.relicBoss;b.phase='recover';b.guardReady=true;b.until=1e6;
 assert.ok(use(s));wait(s,.45);assert.equal(b.hp,8);assert.ok(!bossOpen(b,s.clock));
 s.p={x:12,y:6};turn(s,'down');
 assert.ok(use(s));wait(s,.15);assert.equal(b.hp,8);assert.ok(bossOpen(b,s.clock));
 wait(s,.45);assert.ok(attack(s));wait(s,.15);assert.equal(b.hp,7);
 assert.ok(relicBossAction(s,SCENES[s.scene],'staff','down',()=>{}));assert.equal(b.hp,7);
 wait(s,.75);assert.ok(attack(s));wait(s,.15);assert.equal(b.hp,6);
});
test('Belita’s pendulum breaks the tied support without killing her, and rope can then bind her body',()=>{
 const s=local('relic-rope-boss',ids,{p:{x:9,y:11},face:'up',equipped:'staff'});
 const b=s.relicBoss;
 assert.ok(use(s));assert.equal(b.tied,0);assert.equal(b.hp,5);
 b.phase='wind';b.attack='pendulum';b.round=1;b.until=s.clock;b.attackAt={...s.p};
 wait(s,.6);assert.equal(b.broken,1);assert.equal(b.hp,5);assert.ok(!s.dungeons.cleared.has('rope'));
 b.p={x:12,y:7};b.move=null;s.p={x:12,y:9};turn(s,'up');wait(s,.31);assert.ok(use(s));
 assert.ok(bossOpen(b,s.clock));s.p={x:12,y:8};
 assert.ok(attack(s));wait(s,.7);assert.ok(attack(s));wait(s,1.6);
 assert.equal(b.hp,3);assert.equal(b.broken,0);
 s.p={x:9,y:11};turn(s,'up');assert.ok(use(s));
 b.phase='wind';b.attack='pendulum';b.round=1;b.until=s.clock;b.attackAt={...s.p};b.plan=null;
 wait(s,.6);assert.equal(b.broken,1);
 s.p={x:15,y:11};wait(s,.31);turn(s,'up');assert.ok(use(s));
 b.phase='wind';b.attack='pendulum';b.round=3;b.until=s.clock;b.attackAt={...s.p};
 wait(s,.9);assert.equal(b.broken,3);assert.equal(b.hp,3);
 b.p={x:12,y:7};b.move=null;s.p={x:12,y:9};turn(s,'up');wait(s,.31);
 assert.ok(use(s));assert.equal(b.phase,'stun');assert.equal(s.equipped,'staff');
});
test('a second line stays fast and both directions of the pendulum really have to reach each knot',()=>{
 for(const hp of [3,1])for(const round of [1,3]){
  const s=local('relic-rope-boss',ids,{p:{x:9,y:11},face:'up',equipped:'rope',
   relicBossState:{v:1,id:'rope',hp,duel:{v:1,level:hp===3?2:3,reformLeft:.26}}});
  const b=s.relicBoss;
  assert.equal(b.phase,'reform');
  assert.equal(nearby(s)?.kind,'relicRope');
  interact(s);assert.equal(b.tied,0);assert.equal(b.broken,0);
  assert.equal(b.phase,'reform');assert.equal(b.hp,hp);
  // A cold reload between hooks keeps a physical knot, never an automatic break.
  const cold=game(JSON.parse(JSON.stringify(progress(s))),{campaign:true});
  assert.equal(cold.relicBoss.tied,0);assert.equal(cold.relicBoss.broken,0);
  wait(s,.35);s.p={x:15,y:11};assert.ok(use(s));assert.equal(b.tied,'both');
  assert.equal(nearby(s)?.kind==='relicRope',false);
  const saved=progress(s),load=game(saved,{campaign:true});
  assert.equal(load.relicBoss.tied,'both');assert.equal(load.relicBoss.broken,0);
  wait(s,.31);assert.ok(use(s));assert.equal(b.tied,'both');
  b.phase='wind';b.attack='pendulum';b.round=round;b.until=s.clock;b.attackAt={...s.p};b.plan=null;
  wait(s,.12);assert.equal(b.broken,0);
  wait(s,.2);assert.equal(b.broken,round===1?1:2);
  assert.equal(b.tied,round===1?1:0);
  const half=game(progress(s),{campaign:true}).relicBoss;
  assert.equal(half.tied,b.tied);assert.equal(half.broken,b.broken);
  wait(s,.5);assert.equal(b.tied,null);assert.equal(b.broken,3);
  // The player still has to catch Belita herself and attack.
  assert.equal(b.hp,hp);assert.ok(!bossOpen(b,s.clock));
  assert.ok(!s.dungeons.cleared.has('rope'));
  b.p={x:12,y:7};b.move=null;s.p={x:12,y:9};
  assert.ok(use(s));assert.ok(bossOpen(b,s.clock));assert.equal(b.hp,hp);
 }
});
test('restoring a duel ignores old, broken, inactive and malformed knots',()=>{
 for(const [hp,tied,broken] of [[5,'both',0],[5,1,0],[3,undefined,0],[3,'both',2],[3,0,1],[1,4,0],[1,-1,0],[3,'0',0]]){
  const s=local('relic-rope-boss',ids,{relicBossState:{v:1,id:'rope',hp,broken,tied,duel:{v:1,level:hp===5?1:hp===3?2:3}}});
  assert.equal(s.relicBoss.tied,null);assert.equal(s.relicBoss.broken,broken);
  assert.ok(!bossOpen(s.relicBoss,s.clock));
 }
});
test('Shady pursues the last visible footprint, stays at the lunge landing and loses the ward to a concealed escape',()=>{
 const s=local('relic-shroud-boss',ids,{p:{x:12,y:11},face:'right',equipped:'sword'});
 const b=s.relicBoss;
 wait(s,1.6);
 assert.equal(b.phase,'wind');const target={...b.attackAt};
 assert.ok(use(s));step(s,'right');step(s,'right');
 wait(s,1.8);
 assert.ok(b.baited);assert.equal(b.hp,8);
 assert.ok(Math.hypot(b.p.x-target.x,b.p.y-target.y)<.5);
 const landing={...b.p};wait(s,.4);assert.deepEqual(b.p,landing);
 assert.equal(progress(game(progress(s))).relicBossState.baited,true);
});
test('crown reflection is a physical return shot from any floor tile, and pink shots still require avoidance',()=>{
 const s=local('relic-crown-boss',ids,{p:{x:12,y:10},face:'up',equipped:'staff'});
 const b=s.relicBoss;b.phase='stun';b.until=1e6;
 assert.ok(use(s));assert.equal(s.equipped,'staff');assert.ok(s.focus);
 b.shots.push({x:12,y:9.8,vx:0,vy:4.5,gold:true,turned:false,age:0,origin:{x:12,y:7}});
 wait(s,.02);assert.ok(b.shots[0].turned);assert.equal(b.hp,8);
  wait(s,.5);assert.equal(b.hp,8);assert.ok(bossOpen(b,s.clock));assert.equal(s.hp,5);
  // A separate armoured state isolates pink-projectile contact from the
  // cleared projectiles intentionally removed during a real opening.
  b.duel.openUntil=0;b.phase='hunt';b.nextCast=b.walkAt=s.clock+99;
 b.shots.push({x:12,y:9.8,vx:0,vy:4.5,gold:false,turned:false,age:0,origin:{x:12,y:7}});
 wait(s,.02);assert.equal(s.hp,4);
 assert.equal(b.hp,8);
});
test('Erpin’s burst aims one pink shot at the committed location and cannot be camped behind a raised crown',()=>{
 const s=local('relic-crown-boss',ids,{p:{x:12,y:10},face:'up',equipped:'crown'});
 const b=s.relicBoss;
 assert.ok(use(s));
 b.phase='wind';b.attack='fan';b.attackAt={...s.p};b.round=3;b.until=s.clock;
 wait(s,1.3);
 assert.equal(s.hp,4);
 assert.equal(b.hp,8);
 assert.ok(!b.shots.some(shot=>shot.turned));
});
test('a saved encounter retains its damage and broken equipment, and a cleared room never awards health twice',()=>{
 const s=local('relic-bow-boss',ids,{p:{x:9,y:7},relicBossHp:2});
 assert.deepEqual(s.p,{x:9,y:7});
 step(s,'right');assert.equal(blocked(s,{x:9,y:7}),true);
 const whole=progress(s);assert.deepEqual(progress(game(whole)),whole);
 whole.dungeons.cleared.push('bow');
 const cleared=game(whole),hp=cleared.hp;
 wait(cleared,4);assert.equal(cleared.hp,hp);assert.equal(cleared.relicBoss,null);
});

test('a fast rope stroke on a real hook takes the raised hand without a free staff hit',()=>{
 for(const delay of [.015,.05,.11])for(const face of ['left','right']){
  const s=local('relic-rope-boss',ids,{p:{x:10,y:10},face,equipped:'rope'}),b=s.relicBoss;
  assert.ok(attack(s));const ready=s.attackReady;
  wait(s,delay);
  assert.ok(attack(s));assert.ok(s.lastMelee.follow);
  if(face==='left'){
   assert.ok(use(s));assert.equal(b.tied,0);
   assert.ok(!s.melee&&!s.lastMelee.follow);
   assert.equal(s.attackReady,ready);
   wait(s,.17);
   assert.ok(!s.events.some(e=>e.type==='staffSwing'));
   assert.equal(s.events.filter(e=>e.type==='relicTied').length,1);
   wait(s,.39);
   assert.ok(!s.events.some(e=>e.type==='staffSwing'));
   assert.equal(b.broken,0);assert.equal(b.hp,5);
  }else{
   assert.ok(!use(s));assert.ok(s.melee);
   wait(s,.22);assert.ok(s.events.some(e=>e.type==='staffSwing'));
   assert.equal(b.tied,null);
  }
 }
});
