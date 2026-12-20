import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {game,loadCampaign,progress,tick,snack,exitLocked} from '../worldtree-journey.js';
import {maxHealth} from '../worldtree-health.js';
import {SCENES} from '../worldtree-journey-world.js';
import {beginGauntlet,settleGauntlet,gauntletReady,gauntletRecord,fightTime,roster} from '../worldtree-gauntlet.js';

const home=JSON.parse(readFileSync(new URL('fixtures/worldtree-home390.json',import.meta.url)));
const campaign=(extra={})=>loadCampaign({...home,...extra});
const enter=s=>beginGauntlet(s,progress,game);
const story=s=>{const {gauntlet,...story}=progress(s);return story;};
// The integration test plays the real six fights. Here isolate the two
// possible outcomes, independent of boss timings or selected upgrades.
function win(c,s,seconds){
 const b=s.relicBoss??s.uros;
 b.hp=0;s.clock=seconds;s.hp++;
 assert.equal(settleGauntlet(c,s),true);
 assert.equal(settleGauntlet(c,s),false);
}
test('only a completed campaign offers a series, and never packs blank scores into old saves',()=>{
 const blank=campaign(),early=campaign({root:{...home.root,home:false}});
 assert.ok(gauntletReady(blank));assert.ok(!Object.hasOwn(progress(blank),'gauntlet'));
 assert.equal(enter(early),null);
 assert.equal(enter(loadCampaign(null)),null);
 const missing=campaign({dungeons:{cleared:['bow','sword','rope','shroud']}});
 assert.equal(enter(missing),null);
 assert.equal(enter(enter(blank)),null);
});
test('every arena uses its own live guardian, exits stay locked and saved upgrades follow Butter',()=>{
 let c=campaign({upgrades:['staff','bow','crown'],hp:2,orchard:{count:2},purse:{gold:1,huntGold:2,bun:false,stones:22},
  charms:{owned:['bell'],worn:'bell'}});
 const original=story(c);
 for(const [i,level] of roster.entries()){
  const s=enter(c);
  assert.equal(s.scene,level.scene);assert.equal((s.relicBoss??s.uros).id,level.id);
  assert.equal(s.gauntlet.index,i);assert.equal(s.gauntlet.prior,12500*i);
  assert.equal(s.hp,maxHealth(s));assert.equal(s.hp,i===5?11:10);
  assert.equal(s.purse.bun,true);assert.equal(s.purse.stones,12);assert.equal(s.orchard.count,0);
  assert.deepEqual([...s.upgrades],['staff','bow','crown']);assert.equal(s.charms.worn,'bell');
  assert.ok(Object.values(SCENES[s.scene].exits).every(door=>exitLocked(s,door)));
  win(c,s,12.5);assert.equal(s.gauntlet.done,i===5?'finish':'next');
  c=loadCampaign(progress(c));
  assert.deepEqual(story(c),original);
 }
 assert.deepEqual(c.gauntletRecord,{won:6,stars:63,best:75000,camp:null});
 assert.equal(fightTime(c.gauntletRecord.best),'1:15.0');
});
test('a healed hit costs the star and using rations carries forward, without taking anything from the adventure',()=>{
 const c=campaign(),s=enter(c),old=story(c);
 s.hp-=2;s.events.push({type:'hurt',t:0});assert.ok(snack(s));s.purse.stones=2;
 assert.equal(s.hp,10);assert.equal(settleGauntlet(c,s),false);
 s.hp-=4;win(c,s,10);
 assert.deepEqual(c.gauntletRecord.camp,{next:1,ms:10000,stars:0,hp:7,stones:2,bun:false});
 const restored=loadCampaign(progress(c)),next=enter(restored);
 assert.equal(next.hp,7);assert.equal(next.purse.stones,2);assert.equal(next.purse.bun,false);
 next.hp=1;next.clock=7;
 const retry=enter(restored);assert.equal(retry.hp,7);assert.equal(retry.clock,0);
 win(restored,retry,11);
 assert.equal(restored.gauntletRecord.stars,2);assert.equal(restored.gauntletRecord.camp.ms,21000);
 assert.deepEqual(old,story(restored));
});
test('taking lethal damage from a real guardian ends the attempt but leaves lifetime stars, time and campaign untouched',()=>{
 const c=campaign({gauntlet:{won:6,best:75044,stars:17}}),old=story(c);
 win(c,enter(c),13);
 const s=enter(c);
 for(let i=0;i<700&&!s.gauntlet.done;i++){tick(s,.05);settleGauntlet(c,s);}
 assert.equal(s.gauntlet.done,'loss');
 assert.deepEqual(c.gauntletRecord,{won:6,best:75044,stars:17,camp:null});
 assert.equal(enter(loadCampaign(progress(c))).gauntlet.index,0);
 assert.deepEqual(story(c),old);
});
test('a slower clear never overwrites a faster time, and invalid checkpoints cannot bypass the first fight',()=>{
 const camp={next:5,hp:2,stones:0,bun:true,ms:66000,stars:1};
 const valid={won:6,stars:9,best:81010,camp};
 for(const change of [{next:6},{next:-1},{next:.8},{ms:NaN},{hp:0},{stars:32},{bun:1},{stones:13}]){
  const raw={...valid,camp:{...camp,...change}};
  assert.equal(gauntletRecord(raw).camp,null);
  assert.equal(enter(campaign({gauntlet:raw})).gauntlet.index,0);
 }
 const c=campaign({gauntlet:valid}),s=enter(c);
 win(c,s,26);
 assert.equal(s.gauntlet.newBest,false);
 assert.deepEqual(c.gauntletRecord,{won:6,stars:41,best:81010,camp:null});
});
