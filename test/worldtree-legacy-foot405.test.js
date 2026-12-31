import test from 'node:test';
import assert from 'node:assert/strict';
import {loadCampaign,progress,blocked,walk,tick} from '../worldtree-journey.js';
import {changedFootprint} from '../tools/worldtree-offline/landings.js';

const tools=['staff','bow','sword','rope','shroud','crown'];
const record=(scene,x,y,n,seals=[])=>({
 v:1,expedition:{bloom:true},intro:3,scene,p:{x,y},checkpoint:{x,y},hp:4,
 owned:tools.slice(0,n),equipped:tools[n-1],dungeons:{keys:tools.slice(1,n+1),earned:tools.slice(1,n),seals}
});
for(const raw of [
 record('hub',9,7,1),
 record('relic-rope-hall',7,12,3),
 record('relic-rope-practice',16,6,4,['rope-west','rope-practice']),
 record('relic-shroud-hall',15,9,4),
 record('relic-shroud-hall',15,9,5,['shroud-west','shroud-practice']),
 record('relic-crown-hall',7,7,5),
 record('relic-crown-west',18,10,5)
])test('changed floor imports safely in '+raw.scene+' with '+raw.owned.length+' treasures',()=>{
 const s=loadCampaign(raw),save=progress(s);
 assert.notDeepEqual([save.scene,save.p],[raw.scene,raw.p]);
 assert.equal(changedFootprint(raw,save),true);
 assert.equal(blocked(s,s.p),false);
 assert.equal(blocked(s,s.checkpoint),false);
 assert.deepEqual(save.owned,raw.owned);assert.equal(save.hp,raw.hp);
 assert.deepEqual(save.dungeons.seals,raw.dungeons.seals);
 assert.deepEqual(progress(loadCampaign(save)),save);
});
test('V404’s old bakery approach now loads in place, and three straight steps enter the shop',()=>{
 const legacy=record('hub',8,7,1),arrived=progress(loadCampaign(legacy));
 assert.deepEqual(arrived.p,legacy.p);assert.deepEqual(arrived.checkpoint,legacy.p);
 assert.equal(changedFootprint(legacy,arrived),false);
 let s=loadCampaign(record('hub',8,8,1));
 for(const y of [7,6]){
  assert.ok(walk(s,'up'));tick(s,.1);tick(s,.05);
  assert.deepEqual(s.p,{x:8,y});s=loadCampaign(progress(s));
  assert.deepEqual(s.p,{x:8,y});
 }
 assert.ok(walk(s,'up'));tick(s,.1);tick(s,.05);
 assert.equal(s.scene,'bakery');assert.deepEqual(s.p,{x:12,y:12});
 assert.ok(walk(s,'down'));tick(s,.1);tick(s,.05);
 assert.equal(s.scene,'hub');assert.deepEqual(s.p,{x:8,y:6});
 assert.ok(walk(s,'down'));tick(s,.1);tick(s,.05);
 assert.deepEqual(s.p,{x:8,y:7});
});
test('invalid positions still fail the portable save check',()=>{
 for(const raw of [
  record('hub',-1,7,1),record('relic-rope-hall',7,13,4),
  record('relic-shroud-hall',16,7,5),record('relic-crown-hall',4,9,5),
  record('relic-crown-west',19,10,5),record('relic-crown-west',18.5,10,5),
  record('relic-rope-practice',16,6,3),record('witch',0,0,2)
 ])assert.equal(changedFootprint(raw,progress(loadCampaign(raw))),false);
});
for(const [scene,x,y] of [['freightCut',14,9],['foot',14,11],['works',16,13]]){
 test('an older corner checkpoint leads back to open ground in '+scene,()=>{
  const raw=record(scene,x,y,1);
  let s=loadCampaign(raw);
  assert.deepEqual(s.checkpoint,raw.p);
  for(let step=1;step<=2;step++){
   assert.ok(walk(s,'right'));
   tick(s,.1);tick(s,.1);
   s=loadCampaign(progress(s));
   assert.deepEqual(s.p,{x:x+step,y});
   assert.equal(s.hp,raw.hp);
   assert.deepEqual(s.checkpoint,raw.p);
  }
 });
}
