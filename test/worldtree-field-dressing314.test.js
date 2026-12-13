import test from 'node:test';
import assert from 'node:assert/strict';
import {FIELD_DRESSINGS,clearSceneryRoot} from '../worldtree-field-dressing.js';
import {SCENES} from '../worldtree-journey-world.js';
import {game,progress,blocked,activeProp,walk} from '../worldtree-journey.js';
import {prizeFor} from '../worldtree-journey-combat.js';

const owned=['staff','bow','sword','rope','shroud','crown'];
const fixture={v:1,intro:3,scene:'southwall',p:{x:12,y:3},face:'down',owned,equipped:'rope',hp:5,
 water:{spring:true,rubble:true,lake:3,hearth:1},trails:{orchardSpan:true,wicket:true,lantern:true,breach:true,roller:true,contacts:3},
 witch:{ring:true,ties:['west','east','reeds','rootspan','bell']},root:{cooled:true,crossed:true},purse:{stones:8}};
test('authored outdoor edge objects are visible, solid, non-interactive props on unique ground cells',()=>{
 let count=0;
 for(const [id,{cells}]of Object.entries(FIELD_DRESSINGS)){
  const map=SCENES[id],s=game({...fixture,scene:id});assert.ok(!map.relicDungeon&&!map.secret);
  const props=map.props.filter(p=>p.fieldEdge);assert.equal(props.length,cells.length);
  for(const p of props){
   count++;assert.equal(map.props.filter(o=>o.x===p.x&&o.y===p.y).length,1);assert.equal(map.tiles[p.y][p.x],'.');
   assert.ok(p.sceneryScale>0&&p.sceneryScale<1);assert.equal(p.label,undefined);assert.ok(activeProp(s,p));assert.ok(blocked(s,p));
   assert.ok(!map.exits.some(e=>e.x===p.x&&e.y===p.y));
  }
 }
 assert.equal(count,86);
});
test('the photographed north road has three clear lanes and real hedge footprints on both sides',()=>{
 const s=game(fixture);
 for(const y of [2,3]){
  for(const x of [11,12,13])assert.equal(blocked(s,{x,y}),false,x+','+y);
  for(const x of [10,14])assert.ok(SCENES.southwall.props.some(p=>p.fieldEdge&&p.x===x&&p.y===y));
 }
 const p=game({...fixture,p:{x:11,y:3},face:'left'});assert.equal(walk(p,'left'),false);assert.deepEqual(p.p,{x:11,y:3});
});
test('new scenery does not occupy a patrol endpoint or a monster reward home',()=>{
 for(const id of Object.keys(FIELD_DRESSINGS)){
  const s=game({...fixture,scene:id}),props=SCENES[id].props.filter(p=>p.fieldEdge);
  for(const f of s.foes)for(const p of [...f.ends,prizeFor(f.id).home])assert.ok(!props.some(o=>o.x===p.x&&o.y===p.y),id+' '+f.id+' '+p.x+','+p.y);
 }
});
test('an old position newly occupied by a hedge resumes beside it without losing belongings or moving regions',()=>{
 const base=progress(game(fixture)),old={...base,p:{x:14,y:3},checkpoint:{x:14,y:3}},s=game(old),after=progress(s);
 assert.equal(s.scene,'southwall');assert.equal(Math.abs(s.p.x-14)+Math.abs(s.p.y-3),1);assert.equal(blocked(s,s.p),false);
 for(const key of ['owned','equipped','previous','upgrades','secrets','cleared','hp','purse','water','trails','root'])assert.deepEqual(after[key],base[key],key);
 assert.deepEqual(progress(game(after)),after);
});
test('an unpaid old monster pickup under a new bush remains unpaid and reachable after resume',()=>{
 const s=game({...fixture,cleared:['fruit-fork'],patrolDown:['fruit-fork'],purse:{stones:8,drops:[['fruit-fork',{x:10,y:3}]],treats:['fruit-fork']}});
 assert.equal(s.purse.paid.has('fruit-fork'),false);assert.equal(s.purse.drops.size,1);assert.ok(s.purse.treats.has('fruit-fork'));
 const p=s.purse.drops.get('fruit-fork');assert.deepEqual(p,prizeFor('fruit-fork').home);assert.equal(blocked(s,p),false);
 assert.deepEqual(progress(game(progress(s))),progress(s));
});
test('the photographed stone column and wall no longer accept a tree root, while its dry verge does',()=>{
 assert.equal(clearSceneryRoot('southwall',304,59,.95),false);
 assert.equal(clearSceneryRoot('southwall',624,59,.95),false);
 assert.equal(clearSceneryRoot('southwall',272,123,.85),true);
 assert.equal(clearSceneryRoot('southwall',368,277,.85),false);
});
