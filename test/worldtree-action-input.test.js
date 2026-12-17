import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {game,progress,tick,shoot,pressSling,slingInput,pressAttack,quickBow,pressDirection,equip} from '../worldtree-journey.js';
import {SLING_RECOVERY,STAFF} from '../worldtree-strikes.js';
import {FOE_HURT_SECONDS} from '../worldtree-foe-hurt.js';

const {first,ifrit}=JSON.parse(readFileSync(new URL('./fixtures/worldtree-g367-effects.json',import.meta.url)));
const frames=[1/120,1/60,1/30,.04,.075,.1,.12];
const close=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,a+' != '+b);
function play(data,step){
 const s=game(structuredClone(data)),seen=new Set();
 const record=()=>s.events.forEach(e=>seen.add(e));
 function wait(time,hold=false){
  record();
  for(let t=time;t>1e-8;t-=step){tick(s,Math.min(t,step),null,hold);record();}
 }
 return {s,wait,events:type=>[...seen].filter(e=>e.type===type)};
}

test('short attack taps come out once after the sling pose, without shortening the next stone reload',()=>{
 for(const dt of frames)for(const delay of [.035,.28,.69]){
  const {s,wait,events}=play(first,dt),stock=s.purse.stones;
  wait(.3);assert.ok(pressSling(s));const start=s.clock;
  wait(delay);assert.ok(pressAttack(s));wait(.15+Math.max(0,STAFF.recovery-delay));
  const swings=events('staffWind');
  assert.equal(swings.length,1);close(swings[0].t,start+Math.max(delay,STAFF.recovery));
  assert.equal(events('foeDown').length,1);assert.equal(events('hurt').length,0);
  assert.equal(s.purse.stones,stock-1);close(s.shotReady,start+SLING_RECOVERY);
  assert.ok(!shoot(s));wait(.7);assert.equal(events('staffWind').length,1);
 }
});

test('a stone queued in melee recovery waits for the struck body and consumes ammo only on release',()=>{
 for(const dt of frames){
  const {s,wait,events}=play(first,dt),stock=s.purse.stones;
  wait(.3);pressAttack(s);wait(.15);
  assert.equal(slingInput(s).enabled,false);pressSling(s);assert.equal(s.buffer,null);
  // A 300 ms thumb interval with hit-stop and a display frame already spent.
  wait(.09);assert.ok(slingInput(s).enabled);pressSling(s);assert.ok(slingInput(s).queued);
  pressSling(s);assert.equal(s.purse.stones,stock);
  const copy=game(progress(s));assert.equal(copy.buffer,null);assert.equal(copy.purse.stones,stock);
  wait(.48);assert.equal(events('shot').length,1);
  close(events('shot')[0].t,events('foeHit')[0].t+FOE_HURT_SECONDS);
  assert.equal(events('foeDown').length,1);assert.equal(events('foeDown')[0].cause,'sling');
  assert.equal(s.purse.stones,stock-1);
 }
});

test('buffered handoffs preserve the aimed lane but launch from the real moving position',()=>{
 for(const dt of frames){
  const {s,wait,events}=play(first,dt);s.foes=[];s.face='left';
  pressAttack(s);wait(.32);pressSling(s);assert.ok(s.buffer);
  pressDirection(s,'up','pad');wait(.16);
  const shot=events('shot')[0];assert.equal(shot.face,'left');close(shot.t,STAFF.recovery);
  assert.equal(s.face,'up');assert.ok(shot.from.y>3&&shot.from.y<4);
  wait(.2);pressAttack(s);pressDirection(s,'left','pad');wait(.4);
  assert.equal(events('staffWind').at(-1).face,'up');
  assert.equal(s.face,'left');assert.equal(events('staffSwing').length,2);
 }
});

test('an immediate sling, dash and attack link survives the last joint with no extra hit or shot',()=>{
 for(const dt of frames){
  const {s,wait,events}=play(ifrit,dt);
  pressSling(s);wait(.035);quickBow(s);wait(.035);pressAttack(s);wait(.8);
  for(const type of ['shot','dash','staffWind','staffSwing'])assert.equal(events(type).length,1,type);
  assert.equal(events('staffWind')[0].face,'up');assert.ok(events('staffWind')[0].t>=STAFF.recovery-1e-8);
  assert.equal(s.equipped,'sword');assert.equal(s.buffer,null);
 }
});

test('held attack repeats on recovery beats even on a slow display and releasing does not add another',()=>{
 for(const dt of frames){
  const {s,wait,events}=play(first,dt);s.foes=[];
  pressAttack(s);wait(STAFF.recovery*4-.003,true);wait(.6);
  const swings=events('staffWind');assert.equal(swings.length,4);
  swings.forEach((e,i)=>close(e.t,i*STAFF.recovery));
 }
});

test('a later equipment change, empty pouch or scene exit cannot release a stale queued shot',()=>{
 for(const cancel of [s=>equip(s,'staff'),s=>{s.purse.stones=0;},s=>{s.motion={exit:true,start:s.clock,duration:.5,from:s.p,to:s.p};}]){
  const {s,wait,events}=play(ifrit,.025);
  pressAttack(s);wait(.33);pressSling(s);assert.ok(slingInput(s).queued);
  cancel(s);const stock=s.purse.stones;wait(.26);assert.equal(s.buffer,null);
  assert.equal(events('shot').length,0);assert.equal(s.purse.stones,stock);
 }
});

test('new holds during the stand-up animation resume together in the held direction, released ones expire',()=>{
 for(const dt of frames)for(const release of [false,true]){
  const s=game({...structuredClone(first),hp:1});
  for(let i=0;i<4/dt&&!s.recoveryUntil;i++)tick(s,dt);
  assert.ok(s.recoveryUntil>s.clock+.35);
  const origin={...s.p},ready=s.recoveryUntil;
  while(s.clock<ready-.15)tick(s,Math.min(dt,ready-.14-s.clock),'left',true);
  assert.equal(s.motion,null);assert.equal(s.melee,null);assert.deepEqual(s.p,origin);
  while(s.clock<ready+.2)tick(s,dt,release?null:'left',!release);
  const swing=s.events.find(e=>e.type==='staffWind');
  if(release){assert.equal(swing,undefined);assert.deepEqual(s.p,origin);}
  else{
   assert.equal(swing.face,'left');close(swing.t,ready);
   assert.equal(s.p.x,origin.x-1);assert.equal(s.p.y,origin.y);
  }
 }
});
