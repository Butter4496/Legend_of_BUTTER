import test from 'node:test';
import assert from 'node:assert/strict';
import {butterExpression,headTransform,drawExpression} from '../worldtree-butter-expression.js';
import {stepFrames,model01,extraCount,hands,walkingPosture,walkingArms,strokeBody} from '../worldtree-butter-model.js';
import {paintPose} from '../tools/look348/poses.mjs';
import {game,progress,snack} from '../worldtree-journey.js';

const state=(clock,events=[],more={})=>({clock,hp:3,events,...more});
test('idle reactions are deterministic, give way to walking and respect the original blink windows',()=>{
 for(const [clock,expression] of [[0,null],[1.6,null],[2.55,'smile'],[5,'happy'],[8.1,'wow'],[12.3,'wink'],[13.3,null]]){
  assert.equal(butterExpression(state(clock)),expression);
  assert.equal(butterExpression(state(clock+15.9)),expression);
  assert.equal(butterExpression(state(clock),{moving:true}),null);
 }
 assert.equal(butterExpression(state(1,[],{message:'에르핀　“버터!”',messageUntil:3})),'smile');
 assert.equal(butterExpression(state(1,[],{message:'에르핀　“버터!”',messageUntil:1})),null);
 assert.equal(butterExpression(state(1,[],{hp:1}),{moving:true}),'worried');
 assert.equal(butterExpression(state(1,[],{hp:1}),{action:true}),'focus');
 assert.equal(butterExpression(state(1,[],{motion:{dash:true}})),'focus');
});
test('snack reaction follows the existing food event without touching progress or the clock',()=>{
 for(const food of ['apple','bread']){
  const s=game({v:1,scene:'hub',p:{x:12,y:9},face:'down',hp:2,intro:99,owned:['staff'],equipped:'staff',purse:{bun:true},orchard:{count:1}});
  snack(s,food);
  const before=progress(s),frozen=structuredClone(s);
  for(const [dt,name] of [[0,'chew'],[.21,'nibble'],[.35,'chew'],[.51,'nibble'],[.68,'happy'],[.81,null]]){
   assert.equal(butterExpression({...s,clock:s.clock+dt},{moving:true}),name);
  }
  assert.deepEqual(s,frozen);assert.deepEqual(progress(s),before);
 }
});
test('gift, healing and damage are timed independently of invincibility and unrelated events',()=>{
 const offered={type:'acquire',t:0};
 assert.equal(butterExpression(state(.16),{offered}),'wow');
 assert.equal(butterExpression(state(.3),{offered}),'sparkle');
 assert.equal(butterExpression(state(.4,[{type:'cacheOpen',t:0}])),'sparkle');
 assert.equal(butterExpression(state(.4,[{type:'coin',t:.1}])),'happy');
 assert.equal(butterExpression(state(.4,[{type:'spring',t:0}])),'happy');
 const events=[{type:'hurt',t:0},{type:'coin',t:0}];
 assert.equal(butterExpression(state(.2,events),{action:true}),'ouch');
 assert.equal(butterExpression(state(.54,events)),'worried');
 assert.equal(butterExpression(state(.81,events,{immuneUntil:1.35})),null);
 drawExpression(null,'wink',model01,{},3);
});
test('G and K facial details follow the actual atlas painter across steps, stops and both strike sheets',t=>{
 const old=globalThis.Path2D;globalThis.Path2D=class{rect(){}};
 t.after(()=>{if(old)globalThis.Path2D=old;else delete globalThis.Path2D});
 const noop=()=>{};
 for(const design of ['G','K'])for(const [row,face] of ['down','left','right'].entries()){
  const side=row!==0,layout={...model01,design};
  const frames=Array.from({length:model01.columns+extraCount},(_,i)=>({i}));
  for(const {i,sample} of frames.concat(stepFrames.map(sample=>({i:sample.pose,sample})))){
   const walk=walkingPosture(side,i,design,sample),body=strokeBody(i);
   const hand={...hands(face,i,design,sample),walk,body,arms:walk&&walkingArms(side,false,i,design,sample)};
   let at,rotation,baked;
   const c={save:noop,restore:noop,scale:noop,beginPath:noop,ellipse:noop,clip:noop,fillRect:noop,stroke:noop,fill:noop,
    translate(x,y){if(x===-84&&y===-150)baked={x:at[0]-84,y:at[1]-150,tilt:rotation};at=[x,y]},
    rotate(a){rotation=a},drawImage(){assert.ok(baked)}};
   paintPose(c,design==='K',{},row,body?8:i,hand);
   const live=headTransform(body?{...layout,frames:null}:layout,{pose:body?i-model01.columns:i,sample},side);
   for(const key of ['x','y','tilt'])assert.ok(Math.abs(baked[key]-live[key])<1e-8,[design,face,i,key].join(' '));
  }
 }
});
