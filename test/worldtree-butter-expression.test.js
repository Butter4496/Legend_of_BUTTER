import test from 'node:test';
import assert from 'node:assert/strict';
import {butterExpression,headTransform,drawExpression} from '../worldtree-butter-expression.js';
import {drawButter} from '../worldtree-sprites.js';
import {stepFrames,model01,extraCount,passStart,hands,walkingPosture,walkingArms,strokeBody} from '../worldtree-butter-model.js';
import {STAFF} from '../worldtree-strikes.js';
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
test('G keeps her eyes through windup, squeezes at contact and sights along the sling with one eye',t=>{
 const prior=globalThis.Path2D;
 globalThis.Path2D=class{constructor(d){this.d=d;}};
 t.after(()=>{if(prior)globalThis.Path2D=prior;else delete globalThis.Path2D;});
 const noop=()=>{},gradient=()=>({addColorStop:noop});
 function render(face,pose,strokeAge,page={},expression='focus'){
  const sourceLayout={...model01,design:'G',...page},atlas={naturalWidth:168*sourceLayout.columns};
  const marks=[],crops=[],stack=[],eyeline=sourceLayout.design==='K'?127:face==='down'?122:123;
  let eye=false;
  const c={globalAlpha:1,beginPath:noop,scale:noop,rotate:noop,createLinearGradient:gradient,createRadialGradient:gradient,
   save(){stack.push(eye);},restore(){eye=stack.pop();},
   translate(x,y){if(y===eyeline)eye=true;},
   ellipse(){if(eye)marks.push('iris');},
   stroke(path){if(path)marks.push([eye,path.d]);},fill(path){this.stroke(path);},
   drawImage(sheet,...args){if(sheet===atlas&&args[2]<168)crops.push(args);}
  };
  drawButter(c,atlas,84,200,face,.28,{sourceLayout,expression,strokeAge},{pose,left:0,top:0,width:168,height:256});
  assert.equal(stack.length,0);
  return {lids:marks.filter(m=>m[0]===true),iris:marks.includes('iris'),marks,crops};
 }
 for(const face of ['down','left','right']){
  const wind=render(face,6,STAFF.wind-.01),contact=render(face,7,STAFF.wind),release=render(face,8,STAFF.wind+.08);
  for(const still of [wind,release,render(face,17)]){
   assert.deepEqual(still.lids,[]);assert.deepEqual(still.crops,[]);assert.equal(still.iris,false);
  }
  assert.notDeepEqual(wind.marks,release.marks);
  assert.ok(contact.lids.length>0);
  // Column four means contact only on the older in-between page.
  assert.deepEqual(render(face,4,STAFF.wind+.04,{frames:null}).marks,contact.marks);
  assert.deepEqual(render(face,4,STAFF.wind-.01,{frames:null,poseBase:passStart}).marks,wind.marks);
  assert.deepEqual(render(face,14).marks,contact.marks);
  const aim=render(face,20),shot=render(face,21);
  assert.equal(aim.lids.length,face==='down'?contact.lids.length/2:0);
  assert.deepEqual(shot.lids,[]);
  assert.deepEqual(shot.crops,face==='down'?[[67,114,35,16,67,114,35,16]]:[[71,371,14,16,71,115,14,16]]);
  assert.deepEqual(shot.marks,render(face,22).marks);
  assert.deepEqual(render(face,21,undefined,{},'ouch').crops,[]);
  assert.equal(render(face,6,0,{design:'K'}).iris,true);
 }
 assert.deepEqual(render('up',7,STAFF.wind).marks,[]);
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
