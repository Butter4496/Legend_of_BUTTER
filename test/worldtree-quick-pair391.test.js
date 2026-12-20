import test from 'node:test';
import assert from 'node:assert/strict';
import {game,loadCampaign,equip,previousTreasure,progress,pressDirection,pressAttack,quickBow,tick,use} from '../worldtree-journey.js';
import {linkRun,linkTrial} from '../worldtree-link-practice.js';
import {pairWith,swapTarget} from '../worldtree-quick-pair.js';

const run=()=>linkRun(linkTrial('link-silk'));
test('pinning one partner is independent of using a tool or changing the previous tool',()=>{
 const s=run();
 equip(s,'bow');equip(s,'shroud');
 assert.equal(s.previous,'bow');
 use(s);assert.ok(s.worn);
 const old=progress(s);
 assert.equal(pairWith(s,'rope'),true);
 assert.equal(swapTarget(s),'rope');
 assert.ok(s.worn);
 assert.deepEqual(progress(s),{...old,quickPair:['shroud','rope']});
 previousTreasure(s);assert.equal(s.equipped,'rope');assert.ok(s.lining);assert.ok(!s.hook);
 previousTreasure(s);assert.equal(s.equipped,'shroud');assert.ok(!s.worn);
});
test('a pinned pair is restored after a puzzle tool, reload and consecutive swaps; clearing restores normal history',()=>{
 const s=run();
 pairWith(s,'rope');previousTreasure(s);equip(s,'staff');equip(s,'bow');
 const saved=progress(s);
 assert.equal(saved.previous,'staff');assert.deepEqual(saved.quickPair,['rope','shroud']);
 const t=loadCampaign(saved);
 assert.equal(t.equipped,'bow');assert.equal(swapTarget(t),'rope');
 previousTreasure(t);assert.equal(t.equipped,'rope');
 assert.equal(swapTarget(t),'shroud');assert.equal(t.previous,'bow');
 assert.ok(pairWith(t,null));assert.ok(!('quickPair' in progress(t)));
 previousTreasure(t);assert.equal(t.equipped,'bow');
 assert.equal(swapTarget(t),'rope');assert.deepEqual(saved.quickPair,['rope','shroud']);
});
test('no unowned pair, duplicate, inherited key or malformed save can grant a shortcut',()=>{
 const raw=progress(run());
 for(const quickPair of [null,1,'xx',{},['shroud','crown'],['rope','rope'],['constructor','rope'],['bow'],['bow','rope','staff'],[null,'sword']]){
  const s=game({...raw,quickPair},{campaign:true});
  assert.equal(s.quickPair,null);assert.deepEqual(progress(s),raw);
  const rev=s.revision;
  assert.ok(!pairWith(s,'shroud')&&!pairWith(s,'crown'));
  assert.equal(s.revision,rev);
 }
});
test('swapping while moving neither releases the pad nor starts a surprise cast',()=>{
 const s=run();pairWith(s,'rope');pressDirection(s,'left');
 const step=s.motion;
 previousTreasure(s);assert.equal(s.motion,step);
 tick(s,.1,'left');tick(s,.1,'left');
 assert.ok(s.p.x<8);assert.ok(!s.hook&&!s.lining&&!s.melee);
 assert.equal(s.equipped,'rope');assert.equal(swapTarget(s),'shroud');
});

test('a shroud press that has not yet landed reaches the cord when swapping at walking speed',()=>{
 for(const dt of [1/120,.035,.1])for(const gap of [0,.02,.04,.06,.08,.10,.12,.14]){
  const s=run();s.p.x=9;pairWith(s,'rope');
  const events=new Set();
  function pass(time){
   while(time>1e-8){
    const n=Math.min(dt,time);tick(s,n,'left');time-=n;s.events.forEach(e=>events.add(e));
   }
  }
  pressDirection(s,'left');pass(.005);use(s);pass(gap);previousTreasure(s);
  assert.ok(!s.worn);
  pass(.05);use(s);pass(.1);pressAttack(s);pass(.99);
  assert.equal([...events].filter(e=>e.type==='throwRope').length,1);
  assert.equal([...events].filter(e=>e.combo==='silk').length,1,[dt,gap]);
  assert.ok(!s.worn&&!s.hook);assert.equal(s.equipped,'rope');
 }
});

test('arriving exactly on the walking frame keeps the next swap, attack or drive attached to the tool',()=>{
 for(const command of ['swap','attack','drive']){
  const s=run();s.p.x=9;pressDirection(s,'left');
  const dt=s.motion.duration;
  tick(s,.06,'left');use(s);
  if(command!=='swap'){previousTreasure(s);tick(s,.036,'left');use(s);}
  tick(s,dt-s.clock,'left');
  assert.ok(!s.motion&&s.buffer?.item,'landed before the waiting input fires');
  if(command==='swap'){previousTreasure(s);use(s);}
  if(command==='drive')quickBow(s);
  pressAttack(s);
  const events=new Set();
  for(let i=0;i<34;i++){tick(s,.04);s.events.forEach(e=>events.add(e));}
  const all=[...events];
  assert.equal(all.filter(e=>e.combo==='silk').length,1,command);
  assert.equal(all.filter(e=>e.type==='ropeDrive').length,Number(command==='drive'));
 }
});
