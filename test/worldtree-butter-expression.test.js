import test from 'node:test';
import assert from 'node:assert/strict';
import {butterExpression,headTransform,drawExpression} from '../worldtree-butter-expression.js';
import {drawButter} from '../worldtree-sprites.js';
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
test('G holds the same lids through both bites, mirrors the profile and fades the complete face once',t=>{
 const noop=()=>{},gradient=()=>({addColorStop:noop});
 function canvas(){
  const surface={},alphas=[];
  const ctx={canvas:surface,paths:[],layers:[],globalAlpha:1,
   translate:noop,rotate:noop,scale:noop,ellipse:noop,beginPath:noop,stroke:noop,clearRect:noop,
   createLinearGradient:gradient,createRadialGradient:gradient,
   save(){alphas.push(this.globalAlpha)},restore(){this.globalAlpha=alphas.pop()},
   fill(path){if(path)this.paths.push(path.d)},
   drawImage(sheet){this.layers.push({sheet,alpha:this.globalAlpha})}
  };
  surface.getContext=()=>ctx;
  return surface;
 }
 for(const [name,value] of Object.entries({document:{createElement:canvas},Path2D:class{constructor(d){this.d=d}}})){
  const old=globalThis[name];
  globalThis[name]=value;
  t.after(()=>{if(old===undefined)delete globalThis[name];else globalThis[name]=old});
 }
 const atlas={naturalWidth:168*model01.columns},sourceLayout={...model01,design:'G'};
 function render(face,expression,hurt=false,clock=.28){
  const c=canvas().getContext('2d');
  drawButter(c,atlas,84,200,face,clock,{sourceLayout,size:128,expression,hurt});
  assert.equal(c.globalAlpha,1);
  return c.layers;
 }
 const marks=layers=>layers[1].sheet.getContext('2d').paths;
 const neutral=marks(render('down')),chew=render('down','chew');
 assert.ok(neutral.length>0 && marks(chew).length>neutral.length);
 assert.deepEqual(marks(chew),marks(render('down','nibble')));
 assert.deepEqual(marks(chew),marks(render('down',null,false,1.6)));
 const side=render('left','chew');
 assert.equal(marks(side).length*2,marks(chew).length);
 assert.equal(side[1].sheet,render('right','chew')[1].sheet);
 assert.deepEqual(render('up','chew'),[{sheet:atlas,alpha:1}]);
 const flash=render('down','chew',true);
 assert.equal(flash.length,1);
 assert.equal(flash[0].alpha,.6);
 assert.deepEqual(flash[0].sheet.getContext('2d').layers,chew);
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
