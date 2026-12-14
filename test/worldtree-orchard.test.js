import test from 'node:test';
import assert from 'node:assert/strict';
import {SCENES} from '../worldtree-journey-world.js';
import {game,tick,progress,quickBow,walk,snack,quickFood,blocked} from '../worldtree-journey.js';
import {APPLE_CAPACITY,APPLE_REGROW_MS,fruitTrees,ripe} from '../worldtree-orchard.js';
import {DIRECTIONS} from '../worldtree-world.js';
import {maxHealth} from '../worldtree-health.js';

const base={v:1,scene:'southwall',p:{x:20,y:5},face:'up',hp:3,intro:3,owned:['staff','bow','sword'],equipped:'sword'};
function field(overrides={}){
 const s=game({...base,...overrides},{campaign:true});s.foes=[];return s;
}
function pass(s,n=65){for(let i=0;i<n;i++)tick(s,.01);}
const tree=fruitTrees(SCENES.southwall).find(o=>o.x===20&&o.y===4);
test('each fruiting trunk has a legal approach, a solid root and a single dash pickup',()=>{
 const ids=new Set();
 for(const scene of ['hub','foot','millRace','southwall']){
  const list=fruitTrees(SCENES[scene]);assert.ok(list.length);
  for(const t of list){
   assert.ok(!ids.has(t.id));ids.add(t.id);
   const s=field({scene});assert.ok(blocked(s,t));
   const [face,[dx,dy]]=Object.entries(DIRECTIONS).find(([, [x,y]])=>!blocked(s,{x:t.x-x,y:t.y-y}));
   const p={x:t.x-dx,y:t.y-dy};s.p=p;s.face=face;
   assert.equal(walk(s,face),false);assert.equal(s.orchard.count,0);
   assert.ok(quickBow(s),t.id);pass(s);
   assert.deepEqual(s.p,p);assert.equal(s.orchard.count,1,t.id);assert.equal(s.hp,3);assert.ok(!ripe(s,t));
  }
 }
});
test('a multi-step dash harvests only on impact, and an interrupted bounce or reload cannot farm fruit',()=>{
 const s=field({p:{x:20,y:7}});assert.ok(quickBow(s));pass(s,10);
 assert.ok(!progress(s).orchard);pass(s,9);
 assert.ok(s.motion.recoil);const save=progress(s);assert.deepEqual(save.p,{x:20,y:5});
 const again=game(save);assert.deepEqual(progress(again),save);
 assert.ok(quickBow(again));pass(again);assert.equal(again.orchard.count,1);
 const deadline=again.orchard.ready.get(tree.id);
 assert.equal(ripe(again,tree,deadline-1),false);assert.equal(ripe(again,tree,deadline),true);
 assert.ok(APPLE_REGROW_MS===180000);
 assert.equal(again.orchard.ready.size,1);
});
test('a full pouch leaves the fruit and a full health bar leaves the snack',()=>{
 const s=field({hp:5,orchard:{count:99,ready:[['unknown',Date.now()+2000],null]}});
 assert.equal(s.orchard.count,APPLE_CAPACITY);assert.equal(s.orchard.ready.size,0);
 assert.ok(quickBow(s));pass(s);assert.ok(ripe(s,tree));
 assert.ok(!snack(s));assert.equal(s.orchard.count,APPLE_CAPACITY);
 const max=maxHealth(s);s.hp--;assert.ok(snack(s));assert.equal(s.hp,max);assert.equal(maxHealth(s),max);
 assert.ok(quickBow(s));pass(s);assert.equal(s.orchard.count,APPLE_CAPACITY);assert.ok(!ripe(s,tree));
});
test('the fast food slot saves bread for a bigger wound, and manual selection still works',()=>{
 const s=field({purse:{bun:true},orchard:{count:2}});
 assert.equal(quickFood(s),'bun');assert.ok(snack(s,'apple'));assert.equal(s.hp,4);
 assert.equal(quickFood(s),'apple');assert.ok(snack(s));assert.equal(s.hp,5);
 assert.equal(s.purse.bun,true);assert.equal(s.orchard.count,0);
 s.hp=1;assert.ok(snack(s));assert.equal(s.hp,3);
 assert.deepEqual(progress(game(progress(s))),progress(s));
});
test('a return trip renews harvested grass without resetting apple time, banked coins or loose drops',()=>{
 const collected='southwall/19,10',loose='southwall/8,5';
 const s=field({purse:{cut:[collected,loose],gathered:[collected],gold:1}});
 quickBow(s);pass(s);const ledger=progress(s).orchard;
 const back=field({...progress(s),scene:'hub',p:{x:12,y:16},face:'down'});
 assert.ok(walk(back,'down'));pass(back,15);assert.equal(back.scene,'southwall');
 assert.ok(!back.purse.cut.has(collected));assert.ok(back.purse.cut.has(loose));
 assert.deepEqual(progress(back).orchard,ledger);
 const restored=game(progress(back));assert.equal(restored.purse.gold,1);
 assert.deepEqual(progress(restored),progress(back));
});
