import test from 'node:test';
import assert from 'node:assert/strict';
import {loadCampaign,progress} from '../worldtree-journey.js';
import {SCENES} from '../worldtree-journey-world.js';
import {pickGold,stoneCapacity} from '../worldtree-journey-forage.js';
import {receiptPose,dropPose,chestPrize} from '../worldtree-reward-art.js';

test('the receipt reports what was credited, even at capacity, and is absent on reload',()=>{
 for(const space of [0,1,2]){
  const s=loadCampaign({v:1,owned:['staff'],scene:'southwall',p:{x:12,y:5},equipped:'staff',face:'left'});
  s.purse.stones=stoneCapacity(s)-space;
  s.cleared.add('orchard-lookout');
  s.purse.drops.set('orchard-lookout',{...s.p});
  const gold=s.purse.gold,take=()=>pickGold(s,SCENES[s.scene],()=>{});
  take();take();
  const marks=s.events.filter(e=>e.type==='coin');assert.equal(marks.length,1);
  assert.ok(marks[0].gold>0);assert.equal(marks[0].gold,s.purse.gold-gold);
  assert.equal(marks[0].ammo,space);assert.equal(marks[0].face,'left');
  assert.equal(marks[0].health,0);assert.equal(marks[0].t,s.clock);
  const stored=progress(s),loaded=loadCampaign(stored);
  assert.deepEqual(progress(loaded),stored);assert.ok(!loaded.events.some(e=>e.type==='coin'));
 }
});
test('the final blow reads first, then a single pickup settles clear of the face',()=>{
 assert.equal(dropPose(.04,false).scale,0);
 for(const quiet of [false,true]){
  assert.deepEqual(dropPose(.5,quiet),{scale:1,hop:0});
  assert.ok(dropPose(.18,quiet).scale>.96);
  if(quiet)assert.equal(dropPose(.2,true).hop,0);
  for(const side of [-1,1]){
   const p={x:3.25,y:5.2};
   for(const age of [.2,.32,.45,.55]){
    const pose=receiptPose(p,side,age,quiet);
    assert.ok(side*(pose.x-(p.x+.5)*32)>24);
    assert.equal(pose.alpha,1);
   }
   for(const age of [-.01,.76,.9])assert.equal(receiptPose(p,side,age,quiet).alpha,0);
  }
 }
});
test('only actual prizes have a chest animation and each uses its own lifetime',()=>{
 const draw=(kind,age,quiet)=>{
  let depth=0,paint=0;
  const c=new Proxy({globalAlpha:1,save(){depth++;},restore(){depth--;},fill(){paint++;}},{get:(o,k)=>o[k]??(()=>{})});
  chestPrize(c,10,20,kind,age,quiet);assert.equal(depth,0);
  return paint;
 };
 for(const quiet of [false,true]){
  assert.equal(draw('relicSwitch',.25,quiet),0);
  const small=draw('relicKeyChest',.32,quiet);
  assert.ok(small>0);assert.ok(draw('relicMasterChest',.32,quiet)>small);
  assert.ok(draw('relicSupplies',.36,quiet)>0);
  assert.equal(draw('relicSupplies',.81,quiet),0);
  assert.equal(draw('relicKeyChest',1.2,quiet),0);
 }
});
