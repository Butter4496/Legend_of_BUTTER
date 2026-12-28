import test from 'node:test';
import assert from 'node:assert/strict';
import {loadCampaign,progress,blocked} from '../worldtree-journey.js';
import {changedFootprint} from '../tools/worldtree-offline/landings.js';

const tools=['staff','bow','sword','rope','shroud','crown'];
const record=(scene,x,y,n,seals=[])=>({
 v:1,expedition:{bloom:true},intro:3,scene,p:{x,y},checkpoint:{x,y},hp:4,
 owned:tools.slice(0,n),equipped:tools[n-1],dungeons:{keys:tools.slice(1,n+1),earned:tools.slice(1,n),seals}
});
for(const raw of [
 record('hub',8,7,1),
 record('relic-rope-hall',7,12,3),
 record('relic-rope-practice',16,6,4,['rope-west','rope-practice']),
 record('relic-shroud-hall',15,9,4),
 record('relic-shroud-hall',15,9,5,['shroud-west','shroud-practice']),
 record('relic-crown-hall',7,7,5),
 record('relic-crown-west',18,10,5)
])test('changed V404 floor imports safely in '+raw.scene+' with '+raw.owned.length+' treasures',()=>{
 const s=loadCampaign(raw),save=progress(s);
 assert.notDeepEqual([save.scene,save.p],[raw.scene,raw.p]);
 assert.equal(changedFootprint(raw,save),true);
 assert.equal(blocked(s,s.p),false);
 assert.equal(blocked(s,s.checkpoint),false);
 assert.deepEqual(save.owned,raw.owned);assert.equal(save.hp,raw.hp);
 assert.deepEqual(save.dungeons.seals,raw.dungeons.seals);
 assert.deepEqual(progress(loadCampaign(save)),save);
});
test('invalid positions still fail the portable save check',()=>{
 for(const raw of [
  record('hub',-1,7,1),record('relic-rope-hall',7,13,4),
  record('relic-shroud-hall',16,7,5),record('relic-crown-hall',4,9,5),
  record('relic-crown-west',19,10,5),record('relic-crown-west',18.5,10,5),
  record('relic-rope-practice',16,6,3),record('witch',0,0,2)
 ])assert.equal(changedFootprint(raw,progress(loadCampaign(raw))),false);
});
