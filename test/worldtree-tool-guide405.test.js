import test from 'node:test';
import assert from 'node:assert/strict';
import {treasureUse,treasureActions} from '../worldtree-control-guide.js';
import {TREASURES,relic} from '../worldtree-journey-world.js';

test('equipment descriptions follow the current hands even when browsing a different item',()=>{
 const tool=relic('sword');
 assert.match(treasureActions.sword.action,/일반전/);
 assert.match(treasureActions.sword.detail,/지팡이/);
 for(const labels of [null,{Z:'A',X:'X',V:'LT'},{Z:'공격',X:'검',V:'돌진'}]){
  for(const item of TREASURES){
   const field=treasureUse(item,{labels,primary:'sword'});
   const arena=treasureUse(item,{labels,primary:'staff',boss:true,forced:'sword',tool});
   const key=labels?.Z??'Z';
   assert.ok(arena.includes(key+' · 지팡이'));
   assert.ok(arena.includes(key==='공격'?'검 버튼 · 내려찍기':'X · 검 내려찍기'));
   if(key==='공격')assert.doesNotMatch(field+arena,/[A-Z]/);
   if(key==='A')assert.doesNotMatch(field+arena,/\b[ZLV]\b/);
   if(item===tool)assert.ok(field.includes(key+' · 검 내려찍기'));
  }
 }
});
