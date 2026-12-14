import test from 'node:test';
import assert from 'node:assert/strict';
import {game,progress,interact,buySupply,snack} from '../worldtree-journey.js';
import {supplyVendor} from '../worldtree-journey-forage.js';

const cleared=['orchard-lookout','ticket-thief'];
const cart=extra=>game({v:1,scene:'hub',p:{x:11,y:6},face:'left',owned:['staff'],equipped:'staff',hp:1,
 cleared,purse:{gold:2,paid:cleared},...extra});

test('examining bread stock never spends the two early encounter rewards',()=>{
 for(const [scene,p,face] of [['hub',{x:11,y:6},'left'],['bakery',{x:11,y:9},'up']]){
  const s=cart({scene,p,face}),before=progress(s);
  assert.ok(supplyVendor(s));interact(s);assert.deepEqual(progress(s),before);
  assert.ok(buySupply(s,'bread'));assert.equal(s.purse.gold,0);assert.equal(s.purse.bun,true);
  assert.equal(buySupply(s,'bread'),false);assert.equal(s.purse.gold,0);
  assert.ok(snack(s));assert.equal(s.hp,3);assert.equal(s.purse.bun,false);
  assert.deepEqual(progress(game(progress(s))),progress(s));
 }
});

test('street stock cannot sell upgrades, passive displays cannot trade, and distant purchases remain rejected',()=>{
 for(const [scene,p] of [['hub',{x:11,y:6}]]){
  const s=cart({scene,p,purse:{gold:13,caches:['buried-side','freight-bank','reed-alcove'],paid:['foundry-sentry']},cleared:['foundry-sentry']}),before=progress(s);
  assert.equal(supplyVendor(s).wrap,false);assert.equal(buySupply(s,'wrap'),false);assert.deepEqual(progress(s),before);
 }
 const display=cart({scene:'bakery',p:{x:8,y:8},face:'right'}),displaySave=progress(display);assert.equal(supplyVendor(display),null);assert.equal(buySupply(display,'bread'),false);assert.equal(buySupply(display,'wrap'),false);assert.deepEqual(progress(display),displaySave);
 for(const p of [{x:12,y:6},{x:11,y:7}]){
  const s=cart({p}),before=progress(s);assert.equal(supplyVendor(s),null);
  assert.equal(buySupply(s,'bread'),false);assert.deepEqual(progress(s),before);
 }
 const recovering=cart();recovering.recoveryUntil=1;
 assert.equal(buySupply(recovering,'bread'),false);assert.equal(recovering.purse.gold,2);
});
