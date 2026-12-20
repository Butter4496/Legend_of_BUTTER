import test from 'node:test';
import assert from 'node:assert/strict';
import {interact,loadCampaign,progress,blocked,walk,tick,takeOuting} from '../worldtree-journey.js';
import {STOPS,letterReady,visitedStops,outingBlock,stopNote} from '../worldtree-outings.js';
import {SECRET_PORTS} from '../worldtree-secret-fields.js';
import {SCENES} from '../worldtree-journey-world.js';

const owned=['staff','bow','sword','rope','shroud','crown'];
const after={
 v:1,scene:'witch',p:{x:11,y:8},face:'up',owned,seen:STOPS.map(v=>v.id),
 dungeons:{cleared:owned.slice(1)},witch:{ties:['rootspan','bell','reeds'],ring:true},
 court:{inside:true,glass:true,procession:true},root:{altar:true,shown:true,cooled:true,crossed:true,defeated:true,ending:true,home:true},
 purse:{huntGold:4,gold:3},charms:{owned:['bell'],worn:'bell'}
};
const here=(values={})=>loadCampaign({...after,...values});
const savedOutsidePosition=s=>{
 const {p,checkpoint,face,scene,...all}=progress(s);
 return all;
};
test('a return to Mistletoe follows the real last quest and is announced only once',()=>{
 const home=here({root:{...after.root,home:false}});
 assert.ok(!letterReady(home));assert.deepEqual(visitedStops(home),[]);
 assert.equal(takeOuting(home,'hub'),false);
 interact(home);
 assert.ok(letterReady(home));
 const letter=home.events.find(e=>e.type==='homecoming');assert.equal(letter.notice,home.notice);
 assert.deepEqual(letter.at,home.p);assert.equal(visitedStops(home).length,8);
 interact(home);assert.equal(home.events.filter(e=>e.type==='homecoming').length,1);
 const resumed=loadCampaign(progress(home));
 assert.equal(resumed.events.some(e=>e.type==='homecoming'),false);
 assert.ok(letterReady(resumed));
});
test('an unknown stop, missing final flag, a dungeon, a practice entrance or active movement cannot be used to jump',()=>{
 for(const patch of [{seen:['witch']},{owned:owned.slice(0,5)},{scene:'secretStaff'},{scene:'southwall'},
  ...['home','ending','defeated','crossed','cooled'].map(id=>({root:{...after.root,[id]:false}}))]){
  const s=here(patch),before=progress(s);
  assert.equal(takeOuting(s,'hub'),false,JSON.stringify(patch));assert.deepEqual(progress(s),before);
 }
 for(const to of ['witch','throneHall-boss','secretStaff','heartwell','relic-bow-entry',null]){
  assert.equal(takeOuting(here(),to),false);
 }
 for(const live of [{motion:{}},{thread:[]},{hook:{}},{tether:{}},{focus:true},{worn:true},{attackReady:1},{inFlight:{}},{foes:[{hp:1}]}]){
  const s=Object.assign(here(),live);assert.ok(outingBlock(s));assert.equal(takeOuting(s,'hub'),false);
 }
});
test('every quiet landing works in both directions, reloads on dry ground and gives no free roads or progress',()=>{
 const s=here(),same=savedOutsidePosition(s);
 for(const source of STOPS)for(const target of STOPS){
  if(target===source)continue;
  if(s.scene!==source.id)assert.ok(takeOuting(s,source.id));
  assert.ok(takeOuting(s,target.id));assert.equal(s.scene,target.id);
  assert.deepEqual(savedOutsidePosition(s),same,source.id+' to '+target.id);
  assert.deepEqual(s.p,s.checkpoint);assert.ok(!blocked(s,s.p));
  assert.equal(s.sceneChanged,false);assert.equal(outingBlock(s),'');
  const copy=loadCampaign(progress(s));
  assert.deepEqual(copy.p,s.p);assert.deepEqual(copy.checkpoint,s.p);assert.ok(!blocked(copy,copy.p));
  assert.ok(!SCENES[target.id].exits.some(d=>d.x===s.p.x&&d.y===s.p.y));
  const step=['left','right','up','down'].some(face=>walk(copy,face));
  assert.ok(step,target.id);tick(copy,.1);tick(copy,.1);assert.notDeepEqual(copy.p,s.p,target.id);
 }
});
test('a travel note alludes to a material, never a hidden room name until that entrance was discovered',()=>{
 const s=here();
 for(const stop of STOPS.filter(v=>v.relic)){
  const id=stop.relic,name=SECRET_PORTS[id].name;
  assert.ok(!stopNote(s,stop).includes(name));
  s.secrets.found.add(id);assert.ok(stopNote(s,stop).includes(name));
  s.upgrades.add(id);assert.ok(stopNote(s,stop).includes('「'));
 }
});
