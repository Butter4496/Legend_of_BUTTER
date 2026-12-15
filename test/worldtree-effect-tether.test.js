import test from 'node:test';
import assert from 'node:assert/strict';
import {throwLine,catchPull,chime} from '../worldtree-tether-art.js';
import {lineInHand} from '../worldtree-witch-art.js';
import {forkBursts} from '../worldtree-frontier-art.js';
import {forkActor} from '../worldtree-roots-art.js';

function trace(fn){
 const ops=[],stack=[];
 const c=new Proxy({globalAlpha:1,save(){stack.push(this.globalAlpha);},restore(){this.globalAlpha=stack.pop();}},
  {get:(o,k)=>o[k]??((...a)=>{
   assert.ok(a.every(n=>Number.isFinite(n)||n==='evenodd'),String(k));
   ops.push([k,...a]);
  })});
 fn(c);assert.equal(c.globalAlpha,1);assert.equal(stack.length,0);return ops;
}
const hero={x:6,y:4},palm=[223.6,142.2],ring={x:9,y:4};
test('the braid follows both endpoints on contact, pays out before a catch and keeps the face clear',()=>{
 const line=amount=>trace(c=>throwLine(c,hero,...palm,208,64,amount,8,amount===1));
 const end=amount=>line(amount).find(([op])=>op==='quadraticCurveTo').slice(-2);
 assert.deepEqual(end(.5),[215.8,103.1]);assert.deepEqual(end(1),[208,64]);
 assert.ok(line(1).some(([op,rule])=>op==='clip'&&rule==='evenodd'));
 for(const quiet of [false,true]){
  const s={p:hero,clock:1,face:'right',events:[{type:'relicRay',at:ring,t:1,life:.45}]};
  const before=structuredClone(s);
  const draw=()=>trace(c=>lineInHand(c,s,hero,quiet,null,palm));
  const ops=draw(),curve=ops.findIndex(([op])=>op==='quadraticCurveTo');
  assert.deepEqual(ops[curve-1],['moveTo',...palm]);
  assert.deepEqual(ops[curve].slice(-2),[304,134]);
  assert.deepEqual(s,before);
  s.clock+=.24;assert.ok(draw().length);
  assert.ok(!draw().some(([op,x,y])=>op==='moveTo'&&x===palm[0]&&y===palm[1]));
  s.clock+=.3;assert.deepEqual(draw(),[]);
  s.events=[{type:'throwRope',loot:'gold',to:ring,t:s.clock}];
  s.lootRope={id:'gold',cancelled:true};
  assert.deepEqual(draw(),[]);
 }
});
test('only a real knot transfers the line to a stump, and overlapping pins sit behind the head',()=>{
 const pin={at:hero,origin:{x:6,y:1},post:ring,pulled:{x:8,y:4},hooked:true};
 const s={p:hero,clock:2.1,events:[],uros:{pin,phase:'forkGround',since:2,until:3,face:'down'}};
 assert.ok(forkActor(null,s,null,hero,false).y<hero.y);
 const start=()=>trace(c=>forkBursts(c,s,false,hero,palm)).filter(([op],i,a)=>op==='moveTo'&&a[i+1]?.[0]==='quadraticCurveTo');
 assert.deepEqual(start()[0],['moveTo',...palm]);
 pin.hooked=false;assert.deepEqual(start(),[]);
 s.uros.phase='forkPull';assert.ok(start().some(([,x,y])=>x===304&&y===(ring.y+.88)*32-9));
 s.uros.phase='forkBack';assert.deepEqual(start(),[]);
 for(const quiet of [false,true]){
  const pulse=t=>trace(c=>{catchPull(c,50,40,t,quiet);chime(c,50,40,t,quiet);});
  assert.deepEqual(pulse(-.01),[]);assert.ok(pulse(0).length);assert.deepEqual(pulse(1.06),[]);
 }
});
