import test from 'node:test';
import assert from 'node:assert/strict';
import {linkRun,linkTrial} from '../worldtree-link-practice.js';
import {use,tick,quickBow,pressAttack,previousTreasure,position,equip} from '../worldtree-journey.js';
import {foePosition} from '../worldtree-journey-combat.js';
import {bindingFor,bindWaist,drawBridle,waist,braceCel} from '../worldtree-link-cord.js';
import {gatherUnder,lineInHand} from '../worldtree-witch-art.js';
import {foeImpact} from '../worldtree-impact-art.js';
import {actionStroke} from '../worldtree-action-motion.js';
import {STAFF} from '../worldtree-strikes.js';
import {cloakWake,veilUnder,flankMark,carriedWind} from '../worldtree-link-air.js';
import {carriedLight,strikeLight} from '../worldtree-crown-fx.js';
import {bossPoint} from '../worldtree-boss-impact-art.js';
import {linkCue,returnedHit} from '../worldtree-link-response.js';
import {linkStage} from '../worldtree-link-panel.js';

function ink(draw){
 const ops=[],stack=[];
 const c=new Proxy({globalAlpha:1,
  save(){stack.push(this.globalAlpha);},restore(){assert.ok(stack.length);this.globalAlpha=stack.pop();}
 },{get(o,k){return o[k]??((...values)=>{
  assert.ok(values.every(Number.isFinite),k+' '+values);
  assert.ok(o.globalAlpha>=0&&o.globalAlpha<=1);
  ops.push([k,...values]);
 });}});
 draw(c);assert.equal(c.globalAlpha,1);assert.equal(stack.length,0);
 return ops;
}
const room=name=>linkRun(linkTrial('link-'+name));
function play(s,keys,frame,dt=1/60){
 const actions={X:use,Q:previousTreasure,V:quickBow,Z:pressAttack};
 for(const key of keys){
  actions[key](s);
  for(let n=0;n<5;n++){frame(s);tick(s,dt);}
 }
 for(let n=0;n<Math.ceil(1/dt);n++){frame(s);tick(s,dt);}
}

test('the lining travels from palm to just one foe, then survives both rush handoffs until the hit',()=>{
 for(const dt of [1/120,1/60,1/30]){
  const s=room('silk'),phase=new Set(),braced=new Set(),control=room('silk');
  play(control,'XQXVZ',()=>{},dt);
  play(s,'XQXVZ',()=>{
   const p=position(s),cel=braceCel(s),marked=s.foes.filter(e=>bindingFor(s,e)==='silk');
   if(s.lining)phase.add('palm');
   if(s.hook){
    assert.equal(s.hook.lines.filter(l=>l.lined).length,1);phase.add('cast');
   }
   if(cel!=null){
    assert.equal(marked.length,1);braced.add(cel);phase.add('brace');
   }
   if(s.melee?.shade&&!s.melee.hit){
    assert.deepEqual(marked.map(e=>e.id),[s.melee.shade]);phase.add('draw');
   }
   if(s.melee?.hit)assert.equal(marked.length,0);
   for(const quiet of [false,true]){
    const cast=ink(c=>gatherUnder(c,s,p,quiet,'G'));
    if(s.hook)assert.ok(!cast.some(op=>op[0]==='arc'&&op[3]>50));
    const lines=ink(c=>lineInHand(c,s,p,quiet,'G',[101,103]));
    if(s.lining)assert.ok(lines.some(op=>op[0]==='translate'&&op[1]===101&&op[2]===103));
    for(const e of marked)ink(c=>{
     const at=foePosition(e,s.clock),{x,y}=waist(at,e.kind==='drone',s.clock,quiet);
     drawBridle(c,s,p,e,at,'silk',quiet,cel);bindWaist(c,x,y,'silk',1,quiet);
    });
    for(const e of s.events)if(e.combo==='silk'){
     phase.add('release');
     const elapsed=s.clock-e.t;
     const ops=ink(c=>foeImpact(c,e,elapsed,quiet,s.foes));
     if(elapsed<.24)assert.ok(ops.length);
    }
   }
  },dt);
  assert.deepEqual([...phase],['palm','cast','brace','draw','release']);
  assert.ok(braced.size>=3);assert.deepEqual(s,control);
 }
});
test('an interrupted cast leaves no wrist or row, and a plain rope never marks an ambush',()=>{
 const s=room('silk');use(s);tick(s,.1);previousTreasure(s);tick(s,.1);use(s);
 for(let n=0;n<12;n++)tick(s,1/60);
 assert.ok(s.hook?.shade);equip(s,'sword');
 assert.equal(braceCel(s),undefined);
 assert.ok(s.foes.every(e=>!bindingFor(s,e)));
 assert.deepEqual(ink(c=>lineInHand(c,s,s.p,false,'G',[11,15])),[]);
 const r=room('drive');
 play(r,'XZ',()=>{for(const e of r.foes)assert.notEqual(bindingFor(r,e),'silk');});
});
test('the rising return and braced cut plant the weapon on contact in all directions without a wrist snap',()=>{
 for(const face of ['up','left','down','right'])for(const weapon of ['staff','sword']){
  const held={face,weapon,start:0,sequence:{beat:0},hookStrike:new Map([['a',{}]])};
  const draw={...held,reel:new Set(['a'])},push={...held,pursuit:new Map([['a',{tied:{}}]])};
  const pose=(s,t)=>actionStroke(s,t,weapon);
  assert.notEqual(pose(draw,0).cel,pose(push,0).cel);
  for(const s of [draw,push]){
   assert.notEqual(pose(s,STAFF.wind-.001).cel,11);
   assert.equal(pose(s,STAFF.wind).cel,11);
   const end=weapon==='sword'?STAFF.duration:STAFF.recovery;
   for(let t=0;t<end;t+=.001){
    const a=pose(s,t),b=pose(s,t+1/60);
    assert.ok(Number.isFinite(a.tip.x+a.tip.y));
    assert.ok(Math.abs(a.angle-b.angle)<.8,[face,weapon,t,a.angle,b.angle].join('/'));
   }
  }
 }
});

test('each confirmed technique has its own silhouette even with motion reduced',()=>{
 const at={x:3,y:4},from={x:3,y:7};
 for(const quiet of [true,false])for(const face of ['left','right','down','up']){
  const ordinary={type:'foeHit',face,t:1,at,from,power:1,cause:'sword'};
  const results=new Set();
  for(const combo of [null,'wind','drive','silk','windKnot','shade','reel']){
   const e={...ordinary,combo:combo==='windKnot'?'silk':combo,wind:combo==='wind',linked:combo==='windKnot'};
   const render=age=>ink(c=>foeImpact(c,e,age,quiet,[]));
   const frame=render(0);
   assert.ok(frame.length);assert.deepEqual(render(-.002),[]);assert.deepEqual(render(.24),[]);
   results.add(JSON.stringify(frame));
   assert.deepEqual(render(0),frame,'hit stop is stable');
  }
  assert.equal(results.size,7);
 }
});
test('crossing the guard and launching a foe leave different short wakes tied to their actual bodies',()=>{
 const s=room('shade'),wind=room('wind'),effects=new Set();
 play(s,'XVZ',()=>{
  const pass=s.events.find(e=>e.type==='veilPass');
  if(!pass)return;
  for(const quiet of [false,true]){
   const a=ink(c=>veilUnder(c,pass,position(s),s.clock-pass.t,quiet));
   if(a.length)effects.add('slip');
   assert.equal(ink(c=>veilUnder(c,pass,position(s),pass.life,quiet)).length,0);
   assert.ok(ink(c=>cloakWake(c,16,22,s.face,.42,quiet)).length);
   assert.ok(ink(c=>flankMark(c,32,40,s.face,.14,quiet)).length);
  }
 });
 play(wind,'VZ',()=>{
  for(const e of wind.foes){
   const at=foePosition(e,wind.clock),ops=ink(c=>carriedWind(c,e,at,wind.clock,false));
   if(!ops.length)continue;
   assert.equal(e.phase,'tumble');
   const center=ops.find(op=>op[0]==='translate');
   assert.equal(center[1],(at.x+.5)*32);
   assert.deepEqual(ink(c=>carriedWind(c,{...e,shove:{...e.shove,tied:{}}},at,wind.clock,false)),[]);
   effects.add('launch');
  }
 });
 assert.deepEqual([...effects],['slip','launch']);
});
test('the gold lens spends on the matching damage tick, never a shield, previous return or unrelated hit',()=>{
 const from={x:3,y:7},at={x:3,y:3},ray={type:'lightStrike',face:'up',t:2,life:.29,boss:true,at,from};
 const hit={type:'urosHit',id:'uros',t:2,at,face:'up'};
 const none=[ray,{...hit,type:'urosShield'},{...hit,t:1.97},{...hit,type:'foeHit',combo:'light'}];
 assert.equal(returnedHit(none,ray),undefined);
 assert.equal(returnedHit([...none,hit],ray),hit);
 assert.equal(returnedHit(none,{...ray,boss:false}),none.at(-1));
 for(const quiet of [false,true])for(const size of [18,32,56]){
  const point=bossPoint(hit);
  const paint=age=>ink(c=>strikeLight(c,ray,age,quiet,size,point));
  assert.ok(ink(c=>carriedLight(c,from,'up',.045,.84,quiet,size)).length);
  assert.deepEqual(ink(c=>carriedLight(c,from,'up',1.65,0,quiet,size)),[]);
  assert.deepEqual(paint(-.001),[]);assert.deepEqual(paint(.29),[]);
  assert.ok(paint(0).some(([op,x,y])=>op==='translate'&&x===point.x&&y===point.y));
 }
});
test('one response per simultaneous sweep preserves the lining, even on the last foe',()=>{
 const a={type:'foeHit',t:1,combo:'drive'},b={type:'foeDown',combo:'silk',linked:true,t:1},d={t:.98,combo:'shade'};
 assert.equal(linkCue([d,a,b],a),'windKnot');
 assert.equal(linkCue([b,a,d],a),'windKnot');
 assert.equal(linkCue([d,a],a),'drive');
 assert.equal(linkCue([{...b,linked:false},a],a),'silk');
 assert.equal(linkCue([d],{t:1,ambush:true}),'ambush');
});

test('practice keeps the primed attack through a push, airborne delay or buffered reel until damage',()=>{
 for(const dt of [1/120,1/60,1/30]){
  for(const [id,keys,stages] of [['wind','VZ',[1]],['silk','XQXVZ',[1,2,3]],['drive','XVZ',[1,2]],['reel','VXZ',[1,2]]]){
   const s=room(id),seen=[];
   let hit;
   play(s,keys,()=>{
    hit??=s.events.find(e=>e.combo===id);
    if(hit)return;
    const step=linkStage(s,id);
    if(step!==seen.at(-1))seen.push(step);
   },dt);
   assert.ok(hit,id);
   if(id==='silk')assert.ok(hit.linked&&hit.ambush);
   assert.deepEqual(seen,stages,id+' at '+dt);
  }
 }
});

test('the next step clears on a missed window and a plain rope does not claim the dash',()=>{
 for(const [id,keys,stage] of [['wind','V',1],['silk','XQXV',3],['drive','XV',2]]){
  const s=room(id),seen=new Set();
  play(s,keys,()=>seen.add(linkStage(s,id)));
  for(let i=0;i<30;i++)tick(s,1/60);
  assert.ok(seen.has(stage));assert.equal(linkStage(s,id),0);
 }
 const s=room('drive');
 play(s,'XZ',()=>assert.notEqual(linkStage(s,'drive'),2));
});
