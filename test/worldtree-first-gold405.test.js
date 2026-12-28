import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {firstGoldPreview,wearCharm} from '../worldtree-charms.js';
import {loadCampaign,progress} from '../worldtree-journey.js';
import {SCENES} from '../worldtree-journey-world.js';
import {pickGold} from '../worldtree-journey-forage.js';
import {fieldNotices} from '../worldtree-field-notices.js';
const {first}=JSON.parse(readFileSync(new URL('fixtures/worldtree-g367-effects.json',import.meta.url)));
function pickup(s){
 const id='orchard-lookout';
 s.foes=s.foes.filter(e=>e.id!==id);
 s.cleared.add(id);s.patrolDown.add(id);s.purse.drops.set(id,{...s.p});
 pickGold(s,SCENES[s.scene],(s,body,life)=>{s.message=body;s.messageUntil=s.clock+life;s.notice++;});
}
test('only a fresh receipt can lead into the price comparison and never a purchase',()=>{
 const s=loadCampaign(first),nodes={};
 const el={dataset:{},querySelector:k=>nodes[k]??={}},notices=fieldNotices(el,()=>{});
 notices.show(s,'',false);
 pickup(s);
 const state=progress(s);
 notices.show(s,s.message,false);
 assert.equal(el.dataset.kind,'result');
 assert.match(nodes['[data-notice-body]'].textContent,/골드 \+1/);
 s.clock+=1.5;
 notices.show(s,'',false);
 assert.equal(el.dataset.kind,'charms');assert.equal(el.hidden,false);
 assert.match(nodes['[data-notice-body]'].textContent,/도토리 방울 1골드 .*자동 줍기\n새총 매듭 4골드 .*근접 \+1/);
 assert.deepEqual(progress(s),state);
 notices.show(s,'',true);assert.equal(el.hidden,true);
 s.clock+=5;notices.show(s,'',false);assert.equal(el.hidden,true);
 notices.show(loadCampaign(state),'',false);assert.equal(el.hidden,true);
 assert.equal(s.purse.gold,1);assert.equal(s.charms.worn,null);
});
test('waits out a telegraph, yields immediately to danger, and closes when a pin is bought',()=>{
 const s=loadCampaign(first),tip=firstGoldPreview(s),purchased=firstGoldPreview(s);
 pickup(s);
 const foe=s.foes[0];foe.phase='wind';assert.equal(tip(false,false),false);
 foe.phase='rest';assert.equal(tip(true,false),false);assert.equal(tip(false,false),true);
 s.clock+=.1;foe.phase='strike';assert.equal(tip(false,false),false);
 foe.phase='rest';assert.equal(tip(false,false),false);
 assert.equal(purchased(false,false),true);
 assert.ok(wearCharm(s,'bell',1));assert.equal(purchased(false,false),false);
});
