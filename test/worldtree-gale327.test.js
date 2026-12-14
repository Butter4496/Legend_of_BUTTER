import test from 'node:test';
import assert from 'node:assert/strict';
import {game,tick,progress,interact,quickBow,nearby} from '../worldtree-journey.js';
import {dashThrow} from '../worldtree-rebound.js';
import {REFINEMENTS} from '../worldtree-treasure-growth.js';

const load=raw=>game({v:1,intro:3,owned:['staff','bow'],equipped:'staff',...raw},{campaign:true});
const run=(scene,x,y,face,up=true)=>load({scene,p:{x,y},face,upgrades:up?['bow']:[]});
function dash(s,dt=1/60){
 assert.ok(quickBow(s));
 for(let t=0;t<.65-1e-8;t+=dt)tick(s,Math.min(dt,.65-t));
}
const gust=s=>s.events.filter(e=>e.type==='rebound'&&e.gust);

test('the wind trial grants force once; the receipt describes the feeling and the notebook keeps both abilities',()=>{
 const s=load({scene:'secretBow',p:{x:17,y:4},face:'up',latches:['secretBow'],secrets:{found:['bow']}});
 assert.equal(nearby(s).kind,'secretReward');interact(s);
 assert.match(s.message,/돌진의 힘이 더 강해짐을 느낍니다/);
 assert.doesNotMatch(s.message+REFINEMENTS.bow.effect+REFINEMENTS.bow.brief,/kg|킬로|무게|\d/i);
 assert.match(REFINEMENTS.bow.effect,/밀어낸다.*꺾/);
 assert.equal(s.upgrades.has('bow'),true);
 const back=load(progress(s));assert.ok(back.upgrades.has('bow'));assert.notEqual(nearby(back)?.kind,'secretReward');
 assert.ok(!load({owned:['staff'],upgrades:['bow']}).upgrades.has('bow'));
});

test('old bow refinements launch heavy patrols at weight-dependent distances without equipping the bow',()=>{
 for(const [scene,x,y,face,id,end] of [
  ['southwall',9,12,'up','fruit-pit',{x:9,y:8}],
  ['southwall',19,10,'up','apple-bear',{x:19,y:7}],
  ['works',15,7,'right','yard-drone',{x:21,y:7}],
  ['highpass',8,8,'right','crag-axe',{x:13,y:8}]
 ]){
  for(const boosted of [false,true]){
   const s=run(scene,x,y,face,boosted),e=s.foes.find(f=>f.id===id),start={...e.p},hp=e.hp;
   dash(s);
   assert.deepEqual(e.p,boosted?end:start,id);assert.equal(gust(s).length,Number(boosted));
   assert.equal(e.hp,hp-1);assert.notDeepEqual(e.p,s.p);assert.equal(s.equipped,'staff');
  }
 }
});

test('a facing shield holds an ordinary dash but the earned wind dislodges it',()=>{
 for(const boosted of [false,true]){
  const s=run('works',6,12,'up',boosted),e=s.foes.find(f=>f.id==='yard-guard');
  Object.assign(e,{phase:'wind',face:'down',until:1,tip:{...s.p},targets:[s.p]});
  dash(s);
  assert.equal(s.events.some(a=>a.type==='guardBlock'),!boosted);
  assert.equal(e.p.y,boosted?6:10);assert.equal(e.hp,boosted?2:3);
 }
});

test('wind carries a bear into water or into a wall with the existing landing rules',()=>{
 for(const dt of [1/120,1/30,.12]){
  const s=run('fenroad',18,11,'left');dash(s,dt);
  const down=s.events.filter(e=>e.id==='reed-bear'&&e.type==='foeDown');
  assert.equal(down.length,1);assert.equal(down[0].surface,'water');
  assert.ok(s.purse.paid.has('reed-bear')||s.purse.drops.get('reed-bear')?.x===14);
  const wall=run('southwall',17,8,'right');dash(wall,dt);
  assert.equal(wall.foes.find(e=>e.id==='apple-bear').hp,1);
  assert.equal(wall.events.filter(e=>e.type==='bodyImpact'&&e.wall).length,1);
 }
});

test('the refinement respects hurt immunity, finishing attacks and all three midboss locks',()=>{
 for(const role of ['sentry','warden','guardian']){
  assert.equal(dashThrow({[role]:true,phase:'resting',hp:3},4,1,'left',true),0);
 }
 for(const hp of [1,3]){
  const s=run('southwall',19,10,'up'),bear=s.foes.find(e=>e.kind==='bear');
  bear.hp=hp;if(hp===3)bear.hurtUntil=.45;dash(s);
  assert.equal(gust(s).length,0);
  assert.equal(bear.hp,hp===1?0:3);
  if(hp===1)assert.ok(s.events.some(a=>a.cause==='finisher'));
 }
});
