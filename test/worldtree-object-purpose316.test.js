import test from 'node:test';
import assert from 'node:assert/strict';
import {SCENES} from '../worldtree-journey-world.js';
import {game,progress,blocked,nearby,interact,walk,tick,exitLocked,buySupply,localTask} from '../worldtree-journey.js';
import {REDUNDANT_PROPS} from '../worldtree-object-purpose.js';
import {maxHealth} from '../worldtree-health.js';
import {AID_ROUTE} from '../worldtree-relief.js';
import {STONE_CAPACITY} from '../worldtree-journey-forage.js';
import {pencilTo} from '../worldtree-atlas.js';
import {crossingFloor} from '../worldtree-rebound-art.js';
const owned=['staff','bow','sword','rope','shroud','crown'];
const down=['fruit-fork','wall-track','orchard-run','orchard-lookout','fruit-pit','apple-bear'];
const run=extra=>game({v:1,intro:3,scene:'southwall',p:{x:12,y:1},face:'down',owned,cleared:down,patrolDown:down,water:{spring:true,rubble:true},witch:{ring:true},...extra},{campaign:true});
const tickStep=s=>{for(let n=0;n<30;n++)tick(s,.01);};
function beside(scene,kind,extra={}){
 const o=SCENES[scene].props.find(o=>o.kind===kind);assert.ok(o,scene+' '+kind);
 for(const [face,[dx,dy]]of Object.entries({up:[0,-1],right:[1,0],down:[0,1],left:[-1,0]})){
  const p={x:o.x-dx,y:o.y-dy},s=run({...extra,scene,p,face});
  if(s.scene===scene&&s.p.x===p.x&&s.p.y===p.y&&!blocked(s,p))return {s,o};
 }
 throw Error('No real adjacent floor: '+scene+' '+kind);
}
test('the south river has one crossing and a legacy opened-plank flag cannot recreate a second route or any bridge paint',()=>{
 const map=SCENES.southwall;
 assert.deepEqual([...new Set(map.openField.terrain.flatMap((r,y)=>r.flatMap(t=>t==='B'?[y]:[])))],[8]);
 assert.ok(!map.props.some(o=>['shoveBarrier','orchardPost','fruitCrate'].includes(o.kind)));
 for(const open of [false,true]){
  const s=run({trails:{orchardSpan:open}}),before=progress(s);
  for(const x of [11,12])assert.ok(blocked(s,{x,y:10}));
  assert.ok(pencilTo(s,s.scene,map.exits.find(e=>e.to==='freightCut')).some(p=>p.x===11&&p.y===8));
  const c=new Proxy({},{get(){return ()=>{throw Error('retired plank painter must not run');};}});crossingFloor(c,s);
  assert.deepEqual(progress(s),before);assert.doesNotMatch(localTask(s).detail,/널다리|말뚝|두 길/);
 }
});
test('old saves standing on either removed water cell recover to a dry bank with every earned field intact',()=>{
 const before=progress(run({equipped:'rope',hp:4,trails:{orchardSpan:true},purse:{gold:3,huntGold:3,stones:8}}));
 for(const x of [11,12]){
  const s=game({...before,p:{x,y:10},checkpoint:{x,y:10}},{campaign:true}),after=progress(s);
  assert.equal(s.scene,'southwall');assert.ok(!blocked(s,s.p));assert.notDeepEqual(s.p,{x,y:10});
  for(const k of Object.keys(before).filter(k=>!['p','checkpoint'].includes(k)))assert.deepEqual(after[k],before[k],k);
  assert.deepEqual(progress(game(after,{campaign:true})),after);
 }
});
test('redundant props and copied dungeon inspect plaques are absent, while every treasure device and gate still exists',()=>{
 for(const [id,kinds]of Object.entries(REDUNDANT_PROPS))for(const kind of kinds)assert.ok(!SCENES[id].props.some(o=>o.kind===kind),id+' '+kind);
 for(const map of Object.values(SCENES))if(map.relicDungeon){
  assert.ok(!map.props.some(o=>o.kind==='relicSign'),map.id);
  assert.ok(map.exits.length>0);if(map.relicDungeon.device)assert.ok(map.relicDungeon.device.target);
 }
});
test('the removed static lift frees the real worksite approach instead of leaving invisible collision',()=>{
 const s=run({scene:'works',p:{x:19,y:9},face:'down',cleared:['yard','yard-drone','yard-guard'],patrolDown:['yard','yard-drone','yard-guard']});
 assert.equal(blocked(s,{x:19,y:10}),false);assert.ok(walk(s,'down'));tickStep(s);assert.deepEqual(s.p,{x:19,y:10});
 assert.notEqual(nearby(s)?.kind,'hoist');
});
test('furniture and actual gaze cover keep their visible physical footprint without a descriptive-only action',()=>{
 for(const [scene,kind]of [['netiHut','hutStove'],['dispensary','herbPress'],['watchmere','watchOak'],['watchmere','dyeScreen'],['dyeYard','dyeVat'],['dyeYard','fullReeds'],['throneHall','teaTable']]){
  const {s,o}=beside(scene,kind,{owned,rig:{open:true,docked:true}});assert.ok(blocked(s,o));assert.equal(o.label,undefined);const action=nearby(s);assert.ok(action?.kind!==kind||action.useTool,'only a real tool action may replace a passive inspection');
 }
});
test('all bakery stock is sold at one counter, with the same prices, bread, ammunition and permanent wrap',()=>{
 const s=run({scene:'bakery',p:{x:11,y:9},face:'up',equipped:'rope',purse:{gold:20,huntGold:20,stones:0}});
 assert.equal(nearby(s)?.kind,'bakeryTill');assert.ok(buySupply(s,'wrap'));assert.ok(buySupply(s,'bread'));assert.ok(buySupply(s,'stone'));
 assert.equal(s.purse.gold,8);assert.equal(s.purse.wrap,true);assert.equal(s.purse.bun,true);assert.equal(s.purse.stones,6);assert.equal(s.equipped,'rope');assert.deepEqual(s.owned,owned);
 for(const p of [{x:14,y:9},{x:9,y:9}]){
  const other=run({...progress(s),p,face:'up'}),saved=progress(other);assert.ok(!['breadDisplay','breadWrap'].includes(nearby(other)?.kind));assert.equal(buySupply(other,'stone'),false);assert.deepEqual(progress(other),saved);
 }
});
test('a real recovery site is quiet at full health and remains usable when wounded',()=>{
 const {s:full,o}=beside('refuge','cot',{hp:999});assert.equal(full.hp,maxHealth(full));assert.notEqual(nearby(full)?.kind,'cot');assert.ok(blocked(full,o));
 const hurt=run({...progress(full),hp:2});assert.equal(nearby(hurt)?.kind,'cot');interact(hurt);assert.equal(hurt.hp,maxHealth(hurt));assert.notEqual(nearby(hurt)?.kind,'cot');
});
test('the distiller remains a real refill action for an empty earned flask and stops advertising work once full',()=>{
 const {s}=beside('dispensary','still',{witch:{medicine:true,ties:['west','east']},relief:{at:AID_ROUTE.length-1,flask:'empty'},hp:2});
 assert.equal(nearby(s)?.kind,'still');interact(s);assert.equal(s.relief.flask,'full');assert.equal(s.hp,2);assert.notEqual(nearby(s)?.kind,'still');
 const saved=progress(s);assert.deepEqual(progress(game(saved,{campaign:true})),saved);
});
test('one-time dungeon keys cease being an action after collection and their actual door unlock remains',()=>{
 const id='bow',scene='relic-bow-entry',keepers=['relic-bow-keeper-0','relic-bow-keeper-1'];
 const {s,o}=beside(scene,'relicKeyChest',{cleared:keepers,patrolDown:keepers});
 const door=SCENES[scene].exits.find(e=>e.relicKey);assert.ok(exitLocked(s,door));assert.equal(nearby(s)?.kind,'relicKeyChest');interact(s);assert.ok(s.dungeons.keys.has(id));assert.equal(exitLocked(s,door),false);assert.notEqual(nearby(s)?.kind,'relicKeyChest');assert.ok(blocked(s,o));
 const saved=progress(s);interact(s);assert.deepEqual(progress(s),saved);
});
test('full resources do not waste a one-time boss supply; a wound activates it, and it stays spent on reload',()=>{
 const {s,o}=beside('relic-bow-ante','relicSupplies',{hp:999,purse:{stones:STONE_CAPACITY}});
 assert.notEqual(nearby(s)?.kind,'relicSupplies');assert.ok(!s.dungeons.seals.has('bow-supplies'));
 const hurt=run({...progress(s),hp:2});assert.equal(nearby(hurt)?.kind,'relicSupplies');interact(hurt);assert.equal(hurt.hp,maxHealth(hurt));assert.ok(hurt.dungeons.seals.has('bow-supplies'));assert.notEqual(nearby(hurt)?.kind,'relicSupplies');assert.ok(blocked(hurt,o));
 const saved=progress(hurt);assert.deepEqual(progress(game(saved,{campaign:true})),saved);
});
test('an earned upgrade quiets its altar and reset; a still-unclaimed real reward remains available',()=>{
 const {s}=beside('secretBow','secretReward',{secrets:{found:['bow']},upgrades:['bow']});
 assert.notEqual(nearby(s)?.kind,'secretReward');
 const before=progress(s);interact(s);assert.deepEqual(progress(s),before);
 const unclaimed=run({...before,upgrades:[]});assert.equal(nearby(unclaimed)?.kind,'secretReward');
});

test('naru has no empty lamp-cleaning task, and every old stepping-stone position recovers without losing its rewards',()=>{
 const lamp=SCENES.fenroad.props.find(p=>p.kind==='ferryLamp');assert.ok(lamp);assert.equal(lamp.label,undefined);
 const base=progress(run({scene:'fenroad',p:{x:8,y:9},face:'up',trails:{lantern:true},cleared:['lamp-drop'],patrolDown:['lamp-drop'],purse:{gold:2,huntGold:2,stones:6}}));
 const standing=run(base);assert.notEqual(nearby(standing)?.kind,'ferryLamp');interact(standing);assert.deepEqual(progress(standing),base);assert.doesNotMatch(localTask(standing).detail,/닦|징검돌/);
 for(let x=10;x<=14;x++){
  const s=game({...base,p:{x,y:9},checkpoint:{x,y:9}},{campaign:true}),after=progress(s);assert.equal(s.scene,'fenroad');assert.ok(!blocked(s,s.p));assert.notDeepEqual(s.p,{x,y:9});
  for(const k of Object.keys(base).filter(k=>!['p','checkpoint'].includes(k)))assert.deepEqual(after[k],base[k],k);
  assert.ok(pencilTo(s,s.scene,SCENES.fenroad.exits.find(e=>e.to==='reedgate')));
 }
 const unpaid=game({...base,purse:{...base.purse,drops:[['lamp-drop',{x:12,y:9}]],paid:[]}},{campaign:true});
 assert.equal(unpaid.purse.paid.has('lamp-drop'),false);assert.ok(unpaid.purse.drops.has('lamp-drop'));assert.ok(!blocked(unpaid,unpaid.purse.drops.get('lamp-drop')));
});
