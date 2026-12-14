import test from 'node:test';
import assert from 'node:assert/strict';
import {game,progress,quickBow,tick,blocked,walk} from '../worldtree-journey.js';
import {dashThrow,BUTTER_WEIGHT,MIN_PUSH_GAP} from '../worldtree-rebound.js';

const start=(x,y,face,scene='southwall')=>game({
 v:1,intro:3,scene,p:{x,y},face,hp:5,owned:['staff','bow','sword'],equipped:'sword',latches:['practice']
},{campaign:true});
const foe=(s,id)=>s.foes.find(e=>e.id===id);
const hits=s=>s.events.filter(e=>e.type==='foeDown'||e.type==='foeHit');
function advance(s,time,dt=1/60){
 for(let left=time;left>1e-8;left-=dt)tick(s,Math.min(dt,left));
}
function dash(s,dt){
 assert.ok(quickBow(s));advance(s,.65,dt);
}

test('dash mass threshold is inclusive and a counter cannot move a heavy or protected foe',()=>{
 const light=BUTTER_WEIGHT-MIN_PUSH_GAP;
 const runner={kind:'raccoon',hp:2,face:'left',until:1};
 for(const phase of ['rest','step','wind','resting','stun']){
  const e={...runner,phase};
  assert.ok(dashThrow(e,light,.85,'right')>0);
  assert.equal(dashThrow(e,light+1,.85,'right'),0);
  assert.equal(dashThrow(e,14,.85,'right'),0);
  for(const role of ['sentry','guardian','warden'])assert.equal(dashThrow({...e,[role]:true},4,.85,'right'),0);
 }
 assert.deepEqual([4,6,8,9,10].map(w=>dashThrow({...runner,phase:'rest'},w,0,'right')),[4,3,2,0,0]);
 assert.equal(dashThrow({...runner,phase:'wind'},8,.85,'right'),4);
});

test('a neutral light patrol slides clear of Butter and a bear absorbs the dash in place',()=>{
 const light=start(5,7,'right'),heavy=start(17,8,'right');
 const fork=foe(light,'fruit-fork'),bear=foe(heavy,'apple-bear');
 assert.ok(fork.spec.weight<bear.spec.weight);
 dash(light);dash(heavy);
 assert.deepEqual([fork.p,fork.hp,light.p],[{x:10,y:7},1,{x:9,y:7}]);
 assert.deepEqual([bear.p,bear.hp,heavy.p],[{x:19,y:8},2,{x:18,y:8}]);
 assert.ok(!bear.shove);
});

test('a mixed overlapping group is hit once per body regardless of patrol order',()=>{
 for(const reverse of [true,false]){
  const s=start(5,7,'right'),a=foe(s,'fruit-fork'),b=foe(s,'apple-bear');
  b.p={...a.p};if(reverse)s.foes.reverse();
  dash(s);
  assert.deepEqual([a.p,b.p,s.p],[{x:10,y:7},{x:7,y:7},{x:6,y:7}]);
  assert.deepEqual(hits(s).map(e=>e.power),[1,1]);
  assert.ok(!s.events.some(e=>e.type==='bodyImpact'));
 }
});

test('a wall adds one point exactly once, including after a separate body impact',()=>{
 for(const dt of [1/120,1/30,.12]){
  const s=start(10,9,'up','works');dash(s,dt);
  assert.deepEqual(hits(s).map(e=>[e.id,e.power,e.at]),[['yard',2,{x:10,y:5}]]);
  assert.deepEqual(s.events.filter(e=>e.wall).map(e=>e.wall),[{x:10,y:4}]);
  assert.deepEqual(s.p,{x:10,y:6});
  const g=start(16,8,'right','gallery');dash(g,dt);
  assert.deepEqual(hits(g).map(e=>[e.id,e.power]),[['ore-pebble',2],['ore-runner',3]]);
  assert.ok(!blocked(g,{x:21,y:8}));
 }
});

test('submersion clears the patrol, saves a reachable bank drop and pays only once',()=>{
 for(const dt of [1/120,1/30,.12]){
  const s=start(18,9,'left');dash(s,dt);
  const id='wall-track',bank={x:13,y:9};
  assert.deepEqual(hits(s).map(e=>[e.type,e.surface,e.at]),[['foeDown','water',{x:12,y:9}]]);
  assert.ok(foe(s,id).sunk&&s.cleared.has(id)&&s.patrolDown.has(id));
  assert.ok(blocked(s,hits(s)[0].at)&&!blocked(s,bank));
  assert.deepEqual(s.purse.drops.get(id),bank);
  const resumed=game(progress(s),{campaign:true});
  assert.ok(!foe(resumed,id));assert.deepEqual(resumed.purse.drops.get(id),bank);
  assert.ok(walk(resumed,'left'));advance(resumed,.25);
  assert.ok(resumed.purse.paid.has(id)&&!resumed.purse.drops.has(id));
  assert.equal(resumed.purse.gold,1);
  const reloaded=game(progress(resumed),{campaign:true});
  assert.equal(reloaded.purse.gold,1);assert.ok(!reloaded.purse.drops.has(id));
 }
});

test('a bridge carries a thrown foe over the same stream without a splash or wall hit',()=>{
 const s=start(8,8,'right'),e=foe(s,'wall-track');
 e.p={x:10,y:8};s.foes=[e];dash(s);
 assert.deepEqual([e.p,e.hp,s.p],[{x:13,y:8},1,{x:12,y:8}]);
 assert.ok(!s.events.some(a=>a.surface==='water'||a.wall));
});
