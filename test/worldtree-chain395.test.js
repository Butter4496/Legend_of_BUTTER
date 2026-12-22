import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {loadCampaign,progress,pressAttack,chainTarget,tick,pressDirection,blocked} from '../worldtree-journey.js';
import {linkRun,linkTrial} from '../worldtree-link-practice.js';
import {CHAIN,planChain} from '../worldtree-follow-through.js';
import {chainLesson} from '../worldtree-chain-lesson.js';
import {dodge} from '../worldtree-dodge.js';
import {STAFF} from '../worldtree-strikes.js';
import {canBat} from '../worldtree-acorn.js';

const {first}=JSON.parse(readFileSync(new URL('fixtures/worldtree-g367-effects.json',import.meta.url)));
const orchard=()=>linkRun(linkTrial('link-chain'));
const enemy=(s,id='orchard-run')=>s.foes.find(e=>e.id===id);
const seen=(s,type)=>s.events.filter(e=>e.type===type);
const close=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,a+' vs '+b);
function until(s,time,dt=.02,hold=false,onTick){
 while(s.clock<time-1e-8){
  tick(s,Math.min(dt,time-s.clock),null,hold);
  onTick?.(s);
 }
}
function tap(s,t,dt){
 until(s,t,dt);
 assert.ok(pressAttack(s,true),'attack at '+t);
}
function ready(){
 const s=orchard();
 tap(s,0);tap(s,.43);until(s,.68);
 assert.equal(chainTarget(s)?.id,'orchard-run');
 return s;
}

test('a confirmed melee knockout opens one short invitation, independent of paint rate',()=>{
 for(const dt of [.008,.016,.04,.085,.12]){
  const s=orchard();
  tap(s,0,dt);until(s,.4,dt);
  assert.equal(chainTarget(s),null);
  tap(s,.43,dt);
  const hit=STAFF.recovery+STAFF.wind;
  until(s,hit+CHAIN.opens-.001,dt);
  assert.equal(enemy(s,'fruit-fork').hp,0);
  assert.equal(chainTarget(s),null);
  until(s,hit+CHAIN.opens,dt);
  const target=chainTarget(s);
  assert.equal(target.beat,1);
  assert.equal(target.steps,1);
  assert.equal(target.face,'down');
  assert.equal(target.id,'orchard-run');
  until(s,hit+CHAIN.until+.001,dt);
  assert.equal(chainTarget(s),null);
  assert.deepEqual(s.p,{x:7,y:8});
  assert.equal(enemy(s).hp,2);
 }
});

test('the early tap waits for recovery, one step and contact. A second hit lands on a different enemy',()=>{
 const s=ready(),hp=s.hp;
 tap(s,.68);
 assert.equal(s.motion.chain,1);
 assert.equal(pressAttack(s,true),false);
 until(s,.83);
 assert.deepEqual(s.p,{x:7,y:9});
 assert.equal(s.buffer.chain.steps,0);
 assert.equal(chainTarget(s),null);
 until(s,.9799);
 close(s.melee.start,.86);
 assert.equal(enemy(s).hp,2);
 until(s,.99);
 assert.equal(enemy(s).hp,0);
 const [hit]=seen(s,'chainHit');
 close(hit.t,.98);
 assert.equal(hit.t,seen(s,'foeDown').find(e=>e.id===hit.id).t);
 assert.equal(hit.beat,1);
 until(s,1.12);
 assert.equal(chainTarget(s).id,'fruit-pit');
 assert.equal(chainTarget(s).beat,2);
 tap(s,1.2);until(s,1.44);
 assert.equal(enemy(s,'fruit-pit').hp,0);
 assert.equal(seen(s,'chainHit').at(-1).beat,2);
 assert.equal(seen(s,'foeDown').at(-1).power,3);
 // A fresh body in range can't extend the finisher into an endless attack.
 const extra=enemy(s,'wall-track');extra.p={x:8,y:8};
 until(s,1.63);
 assert.equal(chainTarget(s),null);
 until(s,1.99);
 assert.equal(s.hp,hp);
 assert.equal(s.purse.gold,4);
 assert.equal(s.purse.drops.size,0);
 assert.equal(extra.hp,2);
 const saved=progress(s),back=loadCampaign(saved);
 assert.equal(chainTarget(back),null);
 assert.deepEqual(progress(back),saved);
 until(back,.6);assert.equal(back.purse.gold,4);
});

test('reloading during either stride, wind-up or payout keeps the last landing and every unpaid drop',()=>{
 const s=orchard();
 let strides=0,pulls=0;
 for(let i=0;i<209;i++){
  if([0,43,68,120].includes(i))assert.ok(pressAttack(s,true));
  tick(s,.01);
  if(s.motion?.chain)strides++;
  if(s.acornPull?.size)pulls++;
  const data=progress(s);
  const r=loadCampaign(JSON.parse(JSON.stringify(data)));
  assert.deepEqual(progress(r),data);
  assert.deepEqual(r.p,s.p);
  assert.equal(chainTarget(r),null);
  assert.ok(!r.motion&&!r.buffer&&!r.melee&&!r.acornPull);
  // Nothing in a restored save may finish the interrupted strike or
  // pay a pickup from the old animation without collecting its drop.
  until(r,.38);
  assert.equal(r.purse.gold,s.purse.gold);
  assert.deepEqual([...r.purse.drops],[...s.purse.drops]);
  assert.equal(seen(r,'chainHit').length,0);
 }
 assert.ok(strides>0&&pulls>0);
 assert.equal(s.purse.gold,4);
});

test('an open door and a walkable floor switch require manual movement, the adjacent clear lane works',()=>{
 for(const [scene,x,y,dx,dy] of [['works',18,12,1,0],['entry',12,11,0,-1]]){
  const s=ready(),e=enemy(s);
  s.scene=s.lastMelee.scene=scene;s.foes=[e];
  // Shift the same two-tile approach one lane sideways as the control.
  for(const offset of [0,1]){
   const a=x-dy*offset,b=y-dx*offset;
   s.p=s.lastMelee.down.origin={x:a,y:b};
   e.p={x:a+2*dx,y:b+2*dy};
   assert.equal(blocked(s,{x:a+dx,y:b+dy}),false);
   if(offset)assert.equal(chainTarget(s)?.steps,1);
   else assert.equal(chainTarget(s),null);
  }
 }
});

test('a held repeat preserves the original deadline, never the permission to spend it',()=>{
 for(const tapAt of [.94,1.18,1.385,null]){
  const s=orchard();
  tap(s,0);
  until(s,.68,.01,true);
  const time=chainTarget(s).start;
  // A third regular swing starts automatically at .86.
  until(s,tapAt??1.40,.01,true);
  assert.equal(chainTarget(s).start,time);
  assert.equal(seen(s,'chainStep').length,0);
  if(!tapAt){
   until(s,1.43,.01,true);
   assert.equal(chainTarget(s),null);
   assert.deepEqual(s.p,{x:7,y:8});
   continue;
  }
  const m=s.melee;
  if(m)assert.ok(m.start>=.86-1e-8);
  assert.ok(pressAttack(s,true));
  if(m&&s.clock<m.start+STAFF.active){
   assert.ok(s.buffer.chain);assert.ok(!s.motion);
   close(s.buffer.readyAt,m.start+STAFF.active);
  }
  until(s,1.96);
  assert.deepEqual(s.p,{x:7,y:9});
  assert.equal(enemy(s).hp,0);
 }
});

test('no auto-run on hold, direction assist off, an early queued swing, or a save/load',()=>{
 for(const mode of ['hold','manual','early','reload']){
  let s=orchard();
  tap(s,0);tap(s,.43);
  if(mode==='early')tap(s,.59);
  until(s,.69);
  if(mode==='manual')pressAttack(s,false);
  if(mode==='reload')s=loadCampaign(progress(s));
  until(s,1.65,.02,mode==='hold');
  assert.equal(seen(s,'chainStep').length,0,mode);
  assert.deepEqual(s.p,{x:7,y:8});
  assert.equal(enemy(s).hp,2);
  assert.equal(chainTarget(s),null);
 }
});

test('turning, an incoming hit or a dodge cancels the committed follow-up without spending the drop',()=>{
 for(const action of ['turn','dodge','hurt','removed']){
  const s=ready();tap(s,.69);
  until(s,.72);
  if(action==='turn')pressDirection(s,'left');
  if(action==='dodge')assert.ok(dodge(s));
  if(action==='hurt')s.events.push({type:'hurt',t:s.clock});
  if(action==='removed')s.foes=s.foes.filter(e=>e.id!=='orchard-run');
  until(s,1.18);
  assert.equal(seen(s,'chainHit').length,0,action);
  assert.equal(s.purse.gold,0);
  assert.equal(s.buffer,null);
  if(action==='turn')assert.equal(s.face,'left');
  if(action!=='removed')assert.equal(enemy(s).hp,2);
 }
});

test('the mark respects cover, diagonal corners, shields, protected actors and the two-step limit',()=>{
 const s=ready(),e=enemy(s);
 s.foes=[e];
 const clear=()=>false,ground=()=>true;
 assert.equal(planChain(s,clear,()=>false),null);
 assert.equal(planChain(s,p=>p.y===10,ground),null);
 e.p={x:8,y:9};
 assert.equal(planChain(s,p=>p.x===8&&p.y===8,ground),null);
 e.p={x:7,y:11};
 assert.equal(planChain(s,clear,ground).steps,2);
 assert.equal(planChain(s,clear,(from,to)=>to.y!==10),null);
 e.p={x:7,y:12};assert.equal(planChain(s,clear,ground),null);
 e.p={x:7,y:10};
 for(const prop of ['guardian','sentry','warden','hook','shove','finishAt','finishReturn']){
  e[prop]=true;assert.equal(chainTarget(s),null,prop);delete e[prop];
 }
 e.hurtUntil=s.clock+1;assert.equal(chainTarget(s),null);
 delete e.hurtUntil;
 Object.assign(e,{kind:'guard',phase:'wind',face:'up'});
 assert.equal(chainTarget(s),null);
 e.face='down';assert.equal(chainTarget(s)?.id,e.id);
 for(const prop of ['glide','worn','dashLeft','tether','hook','leap','acorn','inFlight','gleam','gauntlet','watch','thread','focus','lootRope']){
  s[prop]=true;assert.equal(chainTarget(s),null,prop);s[prop]=false;
 }
 for(const prop of ['relicBoss','uros']){
  s[prop]={hp:5};assert.equal(chainTarget(s),null);s[prop]=null;
 }
});

test('an advertised strike can miss. No retarget, success effect, prize or toss after a dodge or block',()=>{
 for(const mode of ['moved','shield','invulnerable','hurt']){
  const s=ready(),e=enemy(s);
  tap(s,.75);until(s,.91);
  assert.equal(s.melee.chain.id,e.id);
  assert.equal(s.melee.hit,false);
  if(mode==='moved'){
   enemy(s,'fruit-pit').p={...e.p};
   e.p={x:7,y:12};
  }
  if(mode==='shield')Object.assign(e,{kind:'guard',phase:'wind',face:'up',until:2.7});
  if(mode==='invulnerable')e.hurtUntil=1.8;
  if(mode==='hurt')s.events.push({type:'hurt',t:s.clock});
  until(s,1.16);
  assert.equal(e.hp,2,mode);
  assert.equal(enemy(s,'fruit-pit').hp,3);
  assert.equal(seen(s,'chainHit').length,0);
  assert.equal(s.purse.gold,0);assert.ok(!s.acorn);
  assert.equal(chainTarget(s),null);
 }
});

test('three rehearsals count only physical hits. The surviving raider opens two manual acorn returns',()=>{
 for(const name of ['chain','chain-fast','chain-bat']){
  const l=linkTrial('link-'+name),lesson=chainLesson(l),s=linkRun(l);
  const inputs=l.bat?[0,.44,1.25,1.89]:[0,.43,.87,1.32];
  let step=0;
  for(const t of inputs){
   until(s,t,.02,false,lesson.update);
   const view=lesson.update(s);
   assert.equal(view.step,step,name);
   assert.equal(lesson.update(s).step,step);
   if(l.bat&&step>=2){
    assert.ok(canBat(s));
    assert.equal(chainTarget(s),null);
   }
   if(step>=1&&!l.bat)assert.equal(view.waiting,!!l.guided);
   lesson.start();
   tap(s,t);step++;
  }
  until(s,l.bat?2.24:1.6,.02,false,lesson.update);
  assert.ok(lesson.update(s).won,name);
  if(l.bat){
   assert.equal(enemy(s,'alder-axe').hp,0);
   assert.equal(seen(s,'acornHit').at(-1).beat,2);
  }
  until(s,2.83);
  assert.ok(lesson.update(s).settled);
  assert.equal(s.purse.gold,l.bat?3:4);
 }
});

test('same early campaign patrol at 8–120 Hz. Timed taps clear the pack, mashing cannot automate it',()=>{
 for(const dt of [.0083,.025,.04,.1,.12])for(const rhythm of ['tap','mash']){
  const s=loadCampaign({...first,p:{x:7,y:8},face:'up'});
  let hits=0;
  const count=new WeakSet();
  const times=rhythm==='tap'?[.21,.63,1.09,1.61]:Array.from({length:11},(_,i)=>.21+.16*i);
  for(const t of [...times,2.65]){
   until(s,t,dt,false,()=>{
    for(const e of seen(s,'chainHit'))if(!count.has(e)){count.add(e);hits++;}
   });
   if(t!==2.65)pressAttack(s,true);
  }
  if(rhythm==='tap'){
   assert.equal(hits,2,'step '+dt);
   assert.equal(s.hp,first.hp);
   assert.equal(s.purse.gold,4);
  }else assert.equal(hits,0);
 }
});
