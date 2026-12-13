import test from 'node:test';
import assert from 'node:assert/strict';
import {SCENES,TREASURES} from '../worldtree-journey-world.js';
import {game,progress,nearby,interact,walk,tick,attack,quickBow,equip,use,blocked,exitLocked,shoot,buySupply,primaryWeapon} from '../worldtree-journey.js';
import {RELIC_DUNGEONS,relicPatrols,relicBossView,relicBossPoint,relicSwordBack,relicRopePeg,relicKnot} from '../worldtree-relic-dungeons.js';
import {DIRECTIONS,same,shift} from '../worldtree-world.js';
import {maxHealth} from '../worldtree-health.js';
import {grassReward} from '../worldtree-journey-forage.js';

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
 if(tool==='staff'){go(s,target);wait(s,.1);}
 if(tool==='bow'){go(s,from);turn(s,faceToward(from,target));assert.ok(quickBow(s));wait(s,.24);}
 if(tool==='sword'){
  const face=faceToward(from,target),at=shift(target,...DIRECTIONS[face],-1);
  go(s,at);turn(s,face);assert.ok(attack(s));wait(s,.45);
 }
 if(tool==='rope'){
  const face=faceToward(from,target),at=shift(target,...DIRECTIONS[face],-1);
  go(s,at);turn(s,face);assert.equal(nearby(s)?.kind,'relicRope');interact(s);
 }
 if(tool==='shroud'){assert.ok(equip(s,'shroud'));assert.ok(use(s));go(s,target);}
 if(tool==='crown'){
  go(s,from);turn(s,faceToward(from,target));assert.ok(equip(s,'crown'));assert.ok(use(s));wait(s,2.1);
 }
}
for(const [index,id] of ids.entries())test(id+' dungeon has traversable wings, an earned treasure and a tool-specific guardian reward',()=>{
 const hall='relic-'+id+'-hall',map=SCENES[hall],prefix=ids.slice(0,index);
const door=(label)=>map.exits.find(e=>e.to.endsWith('-'+label)&&!e.relicShortcut);
 const prerequisites={
  rig:{open:true,exposed:true,docked:true,compass:true},water:{spring:true,rubble:true},
  archive:{high:true,water:true,print:true,clasps:3},
  witch:{ring:true,ties:['reeds']},veil:{hemmed:true,stitches:3,reached:true,latch:true},court:{inside:true}
 };
 let s=local(hall,prefix,{...prerequisites,dungeons:{keys:[id]}});
 assert.equal(s.scene,hall);
 assert.equal(exitLocked(s,door('boss')),true);
 function claim(){go(s,{x:12,y:9});turn(s,'up');interact(s);}
 if(index){claim();assert.deepEqual(s.owned,prefix);}
 else claim();
 function wing(name){
  const exit=door(name),[dx,dy]=DIRECTIONS[exit.face];
  go(s,shift(exit,-dx,-dy));step(s,exit.face);assert.equal(s.scene,exit.to);
  const room=SCENES[s.scene];
  assert.ok(s.foes.some(e=>e.hp>0),'the wing contains a live field patrol');
  // Isolate the puzzle geometry from the separately tested keeper fighting.
  s.foes.length=0;
  operate(s,room.relicDungeon.device);assert.ok(s.dungeons.seals.has(id+'-'+name),room.id);
  if(s.focus){wait(s,.31);assert.ok(use(s));}
  if(name==='east'){
   if(s.worn){wait(s,.31);use(s);}
   go(s,{x:15,y:7});turn(s,'right');interact(s);
   assert.ok(s.dungeons.master.has(id));
  }
  const back=room.exits.at(name==='east'?-1:0),dir=DIRECTIONS[back.face];
  go(s,shift(back,-dir[0],-dir[1]));step(s,back.face);assert.equal(s.scene,hall);
 }
 wing('west');
 if(index)claim();
 assert.deepEqual(s.owned,ids.slice(0,index+1));
 assert.equal(exitLocked(s,door('east')),false);
 assert.equal(exitLocked(s,door('boss')),true);
 wing('east');
 const saved=progress(s);s=game(saved);assert.deepEqual(progress(s),saved);
 assert.equal(exitLocked(s,door('boss')),false);
 go(s,{x:12,y:5});step(s,'up');
 const bossMap=SCENES[s.scene];assert.ok(s.relicBoss);
 const health=maxHealth(s);
 if(id==='crown'){
  go(s,{x:12,y:11});turn(s,'up');assert.ok(use(s));wait(s,4.1);
 }else if(id==='shroud'){
  assert.ok(use(s));go(s,relicKnot);
 }else if(id==='bow'){
  go(s,{x:12,y:11});turn(s,'up');assert.ok(quickBow(s));wait(s,.26);
 }else if(id==='rope'){
  go(s,{x:15,y:11});turn(s,'up');assert.ok(use(s));wait(s,4.2);
 }else if(id==='sword'){
  for(let i=0;i<5&&s.relicBoss.hp;i++){
   const back=relicSwordBack(s.relicBoss);
   go(s,back);turn(s,faceToward(back,relicBossPoint));assert.ok(attack(s));wait(s,.46);
  }
 }else{
  go(s,{x:12,y:8});turn(s,'up');assert.ok(attack(s));wait(s,.45);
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
test('cut grass yields a heart, and the existing vendor sells finite stones',()=>{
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

test('Uros locks his final ring against physical attacks and falls to a returned shot',async()=>{
 const {strikeUros}=await import('../worldtree-uros.js');
 const scene='heartwell';
 const s=local(scene,ids,{p:{x:12,y:8},face:'up',equipped:'crown',battleHp:1,
  witch:{ties:['rootspan']},court:{inside:true,glass:true,procession:true},
  root:{altar:true,shown:true,cooled:true,crossed:true,marks:1}});
 assert.equal(s.scene,scene);assert.equal(s.uros.hp,1);
 s.uros.phase='open';s.uros.until=s.clock+.05;
 const hp=maxHealth(s);
 assert.ok(strikeUros(s,2,s.uros.p,()=>{}));assert.equal(s.uros.hp,1);
 // Ordinary in-flight gold shot returning along the same collision path.
 s.uros.shots.push({x:12,y:6.8,vx:0,vy:-7.15,turned:true,age:.1,origin:{x:12,y:8},span:2});
 wait(s,.08);
 assert.ok(s.root.defeated);assert.equal(maxHealth(s),hp+1);
});

test('named boss trials load local character art and preserve previously earned clears',async()=>{
 const {sceneSheets}=await import('../worldtree-art-library.js');
 const names=['오팔','네티','이프리트','벨리타','셰이디','에르핀'];
 const sheets=[null,'relicNeti','npcs','npcs','relicShadyIdle','queenHome'];
 const fixtures={bow:'relicNetiGear',shroud:'relicShadyGear'};
 for(const [i,id] of ids.entries()){
  const room='relic-'+id+'-boss',s=local(room,ids,{dungeons:{keys:[id],master:[id],seals:[id+'-west',id+'-east']}});
  assert.match(SCENES[room].name,new RegExp(names[i]));
  const required=sceneSheets(s);
  if(sheets[i])assert.ok(required.includes(sheets[i]));
  if(fixtures[id])assert.ok(required.includes(fixtures[id]));
  if(id==='shroud')for(const sheet of ['relicShadyAttack','relicShadyStrike'])assert.ok(required.includes(sheet));
  const progressed=progress(s);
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

test('Shady strikes the last seen tile and Neti requires the indicated dash starting plate',()=>{
 const shade=local('relic-shroud-boss',ids,{p:{x:14,y:10},face:'up',equipped:'shroud'});
 wait(shade,.15);assert.ok(use(shade));step(shade,'left');step(shade,'left');
 wait(shade,1.4);
 assert.equal(shade.relicBoss.phase,'wind');
 assert.ok(shade.relicBoss.marks.some(p=>same(p,{x:14,y:10})));
 assert.ok(!shade.relicBoss.marks.some(p=>same(p,shade.p)));
 const neti=local('relic-bow-boss',ids,{p:{x:12,y:9},face:'up',relicBossHp:3});
 assert.equal(neti.relicBoss.phase,'rest');
 assert.ok(quickBow(neti));wait(neti,.25);
 assert.ok(neti.relicBoss.hp,'dash contact away from the marked launch plate cannot trip the stop plate');
});

test("Erpin's bolt travels from the north and reflects only when it reaches the raised crown",()=>{
 const s=local('relic-crown-boss',ids,{p:{x:13,y:11},face:'up',equipped:'staff'});
 assert.equal(relicBossView(s).key,'X');
 assert.ok(use(s));
 assert.equal(s.equipped,'staff');
 assert.ok(s.focus);
 for(let n=0;n<240&&s.relicBoss.phase!=='strike';n++)wait(s,.02);
 assert.equal(s.relicBoss.phase,'strike');
 assert.equal(s.relicBoss.hp,1);
 assert.ok(s.events.some(e=>e.type==='relicStrike'&&e.marks.some(p=>p.y===8)));
 wait(s,.12);
 assert.equal(s.relicBoss.hp,1);
 wait(s,.24);
 assert.equal(s.relicBoss.phase,'return');
 assert.equal(s.relicBoss.hp,1);
 assert.equal(s.events.find(e=>e.type==='relicReturn').from.x,13);
 wait(s,.28);
 assert.equal(s.relicBoss.hp,0);
 assert.equal(s.relicBoss.phase,'salute');
 assert.equal(s.hp,6);
});
test('Erpin’s floor reflector matters even when Butter is wearing the crown and facing the bolt',()=>{
 const s=local('relic-crown-boss',ids,{p:{x:12,y:12},face:'up',equipped:'crown'});
 assert.equal(relicBossView(s).key,null);
 assert.ok(use(s));
 wait(s,3.9);
 assert.ok(s.relicBoss.hp);
 assert.equal(s.hp,4);
 assert.ok(!s.events.some(e=>e.type==='relicReturn'));
});

test('Belita is caught by her own moving pendulum, with no damage opening and no equipment swap',()=>{
 const s=local('relic-rope-boss',ids,{p:{x:15,y:11},face:'up',equipped:'bow',relicBossHp:2});
 const cue=relicBossView(s);
 assert.equal(cue.key,'X');
 assert.deepEqual(cue.marker,relicRopePeg);
 assert.equal(s.relicBoss.phase,'rest');
 assert.ok(use(s));
 assert.equal(s.equipped,'bow');
 assert.equal(s.relicBoss.hp,2);
 assert.ok(s.relicBoss.tied);
 walk(s,'right');wait(s,1);
 assert.equal(s.relicBoss.hp,2,'tying the peg must not count as a hit');
 wait(s,3);
 assert.equal(s.relicBoss.hp,0);
 assert.ok(s.events.some(e=>e.type==='vigor'));
});
test('the lantern and Ifrit’s facing decide contact even before an enemy attack',()=>{
 const opal=local('relic-staff-boss',['staff'],{p:{x:12,y:8},face:'up',lanternOn:false,relicBossHp:3});
 assert.equal(relicBossView(opal).key,'X');
 assert.ok(attack(opal));wait(opal,.45);assert.equal(opal.relicBoss.hp,3);
 assert.ok(use(opal));
 assert.equal(relicBossView(opal).key,'Z');
 assert.ok(attack(opal));wait(opal,.45);
 assert.equal(opal.relicBoss.hp,0);
 assert.equal(opal.relicBoss.round,0);

 const ifrit=local('relic-sword-boss',ids,{p:{x:12,y:8},face:'up'});
 assert.ok(attack(ifrit));wait(ifrit,.45);assert.ok(ifrit.relicBoss.hp);
 go(ifrit,{x:12,y:6});turn(ifrit,'down');
 assert.ok(attack(ifrit));wait(ifrit,.45);
 assert.equal(ifrit.relicBoss.hp,0);
});
test('Shady’s knot can be taken in concealment without ever waiting for an attack',()=>{
 const s=local('relic-shroud-boss',ids,{p:{x:relicKnot.x+1,y:relicKnot.y},face:'left',equipped:'sword'});
 step(s,'left');assert.ok(s.relicBoss.hp);
 assert.ok(use(s));wait(s,.02);
 assert.equal(s.equipped,'sword');
 assert.equal(s.relicBoss.hp,0);
 assert.equal(s.relicBoss.round,0);
});
test('legacy players already on a new fixture can resume at that tile and leave it',()=>{
 for(const [id,p] of [['bow',{x:12,y:9}],['rope',relicRopePeg]]){
  const s=local('relic-'+id+'-boss',ids,{p,face:'right',relicBossHp:2});
  assert.deepEqual(s.p,p);
  assert.equal(s.relicBoss.hp,2);
  step(s,'right');
  assert.equal(blocked(s,p),true);
  assert.deepEqual(progress(game(progress(s))),progress(s));
 }
});
