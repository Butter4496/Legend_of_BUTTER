import test from 'node:test';
import assert from 'node:assert/strict';
import {game, progress, walk, tick, gateOpen, localTask, quickBow, interact} from '../worldtree-journey.js';
import {WINCH} from '../worldtree-journey-world.js';

function start(extra={}){
 return game({v:1,scene:'entry',p:{x:12,y:14},face:'up',owned:['staff'],equipped:'staff',...extra},{campaign:true});
}
function wait(s,frames){
 for(let i=0;i<frames;i++)tick(s,1/60);
}
function steps(s,face,n){
 for(let i=0;i<n;i++){assert.ok(walk(s,face));wait(s,10);}
}

test('the first descent and a reload both point east before the timed gate',()=>{
 const s=start({scene:'works',p:{x:19,y:11},face:'down'});
 steps(s,'down',1);
 assert.equal(s.scene,'entry');
 assert.match(s.message,/겨우살이.*권양기/);
 const restored=start(progress(s));
 steps(restored,'up',3);
 assert.deepEqual(restored.p,{x:12,y:11});
 assert.match(restored.message,/오른쪽.*권양기/);
 assert.ok(restored.events.some(e=>e.type==='rigTug'));
 const task=localTask(restored);
 assert.match(task.title,/권양기.*덮개/);
 assert.deepEqual({x:task.x,y:task.y},WINCH.drum);
 steps(restored,'right',4);
 interact(restored);
 assert.ok(restored.rig.exposed);
 assert.match(restored.message,/제동핀.*새총/);
 assert.match(localTask(restored).title,/새총.*제동핀/);
});

test('two walking attempts still time out but never suggest the same impossible retry',()=>{
 const s=start();
 steps(s,'up',4);
 for(let i=0;i<2;i++){
  assert.ok(gateOpen(s));
  steps(s,'up',3);
  assert.equal(walk(s,'up'),false);
  assert.match(s.message,/오른쪽.*권양기/);
  assert.doesNotMatch(s.message,/다시 올라/);
  const notice=s.notice;
  wait(s,4);walk(s,'up');
  assert.equal(s.notice,notice);
  steps(s,'down',3);
 }
 assert.ok(!s.latches.has('main'));
});

test('the instruction follows the pin, open shutter, slack cable and powered return route',()=>{
 for(const [extra,pattern] of [
  [{rig:{exposed:true}},/새총.*제동핀/],
  [{rig:{open:true,exposed:true}},/동쪽.*셔터/],
  [{owned:['staff','bow'],rig:{open:true}},/정비교/],
  [{owned:['staff','bow'],rig:{open:true},latches:['practice']},/발판.*질주/]
 ]){
  const s=start({...extra,p:{x:12,y:7}});
  assert.equal(walk(s,'up'),false);
  assert.match(s.message,pattern);
  assert.deepEqual(progress(start(progress(s))),progress(s));
 }
 const s=start({owned:['staff','bow'],rig:{open:true},latches:['practice'],p:{x:12,y:11}});
 steps(s,'up',1);
 assert.match(s.message,/질주/);
 assert.ok(quickBow(s));wait(s,16);
 assert.ok(s.latches.has('main'));
 assert.match(localTask(s).title,/지상/);
});
