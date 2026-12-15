import test from 'node:test';
import assert from 'node:assert/strict';
import {SCENES} from '../worldtree-journey-world.js';
import {loadCampaign,nearby,interact,exitLocked,progress,walk,tick} from '../worldtree-journey.js';
import {campaignDungeons,relicEntry,relicTrialId} from '../worldtree-relic-dungeons.js';
import {puzzleId,nextPuzzle} from '../worldtree-relic-trials.js';
import {maxHealth} from '../worldtree-health.js';
import {areaFor} from '../worldtree-region-map.js';

const road=SCENES.witch.exits.find(e=>e.to==='hub');
test('Mistletoe hands over the staff once, then its light opens the thicket',()=>{
 const s=loadCampaign({v:1,intro:99,p:{x:11,y:8},face:'up',scene:'witch'});
 assert.ok(exitLocked(s,road));
 assert.equal(nearby(s).kind,'mistletoe');
 interact(s);
 assert.equal(s.scene,'witch');assert.deepEqual(s.owned,['staff']);
 assert.ok(s.lanternOn);assert.equal(s.equipped,'staff');
 assert.equal(s.events.filter(e=>e.type==='acquire').length,1);
 assert.ok(exitLocked(s,road));
 interact(s);assert.equal(s.scene,'witch');assert.deepEqual(s.owned,['staff']);
 assert.equal(s.dungeons.cleared.size,0);
 const saved=progress(s);
 assert.deepEqual(progress(loadCampaign(saved)),saved);
 const short=loadCampaign({...saved,p:{x:22,y:9},checkpoint:{x:19,y:10}});
 assert.ok(short.p.x<17&&short.checkpoint.x<17);
 const hedge=loadCampaign({...saved,p:{x:16,y:9},face:'right'});
 assert.equal(walk(hedge,'right'),false);
 assert.equal(nearby(hedge).useTool,'staff');interact(hedge);
 assert.ok(hedge.expedition.bloom&&!exitLocked(hedge,road));
 const approach=loadCampaign({...progress(hedge),p:{x:road.x-1,y:road.y},face:'right'});
 assert.ok(walk(approach,'right'));tick(approach,.1);tick(approach,.1);
 assert.equal(approach.scene,'hub');
});
test('legacy lighthouse saves return beside Mistletoe without losing rewards or replaying the fight',()=>{
 for(const scene of Object.keys(SCENES).filter(id=>id.startsWith('relic-staff-')))for(const owned of [[],['staff'],['staff','bow']]){
  const raw={v:1,scene,owned,seen:['witch',scene],p:{x:12,y:4},checkpoint:{x:12,y:4},relicBossHp:3,
   hp:6,dungeons:{cleared:['staff'],keys:['staff','bow'],seals:['bow-west']}};
  const s=loadCampaign(raw);
  assert.equal(s.scene,'witch');assert.deepEqual(s.p,{x:11,y:8});assert.deepEqual(s.checkpoint,s.p);
  assert.equal(s.hp,6);assert.equal(maxHealth(s),6);assert.ok(!s.relicBoss&&!s.seen.has(scene));
  assert.equal(areaFor(scene),undefined);
  assert.ok(s.dungeons.keys.has('bow')&&s.dungeons.seals.has('bow-west'));
  assert.deepEqual(s.owned,owned);interact(s);assert.ok(s.owned.includes('staff'));
  assert.equal(exitLocked(s,road),owned.length<2);
 }
});
test('no retired entrance or rehearsal remains in the campaign',()=>{
 assert.deepEqual(campaignDungeons.map(([id])=>id),['bow','sword','rope','shroud','crown']);
 assert.equal(relicEntry('staff'),null);assert.equal(relicTrialId('boss-staff'),undefined);
 assert.equal(puzzleId('puzzle-staff'),undefined);assert.equal(nextPuzzle('puzzle-crown'),'puzzle-bow');
 assert.equal(relicEntry('bow').to,'relic-bow-entry');
});
