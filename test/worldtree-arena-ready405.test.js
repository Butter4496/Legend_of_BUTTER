import test from 'node:test';
import assert from 'node:assert/strict';
import {loadCampaign,tick,progress,pressDirection} from '../worldtree-journey.js';
import {arenaReady} from '../worldtree-arena-ready.js';
import {OPEN_SECONDS,REFORM_SECONDS,bossOpen,packBossDuel,restoreBossDuel} from '../worldtree-boss-cycles.js';
import fixture from './fixtures/worldtree-g367-effects.json' with {type:'json'};

test('the last Uros opening closes on the same frame after either touch replay is restored',()=>{
 const save={v:1,scene:'heartwell',p:{x:12,y:10},intro:3,owned:['staff','bow','sword','rope','shroud','crown'],
  root:{altar:true,shown:true,cooled:true,crossed:true,marks:1,bound:true},witch:{ties:['rootspan']},
  court:{inside:true,glass:true,procession:true},battleHp:2};
 for(const openLeft of [4.799999999999983,4.800000000000011])for(const hz of [30,60,90,120]){
  const s=loadCampaign({...save,urosState:{v:1,hp:2,duel:{v:1,level:3,openLeft,returns:2,bound:true}}});
  const gate=arenaReady(),dt=1/hz;
  assert.equal(gate.time(s,dt),0);
  assert.equal(progress(s).urosState.duel.openLeft,OPEN_SECONDS);
  gate.start(s);
  for(let i=1;i<Math.round(OPEN_SECONDS*hz);i++)tick(s,gate.time(s,dt));
  assert.ok(bossOpen(s.uros,s.clock));
  tick(s,gate.time(s,dt));
  assert.equal(s.uros.phase,'reform');
  assert.equal(progress(s).urosState.duel.reformLeft,REFORM_SECONDS);
 }
});
test('packing at different clock offsets keeps the full phase length and preserves partial time',()=>{
 for(const clock of [0,64,128,256,1024]){
  const b={id:'sword',hp:8};
  restoreBossDuel(b,{v:1,level:1,openLeft:OPEN_SECONDS},clock);
  assert.equal(packBossDuel(b,clock).openLeft,OPEN_SECONDS);
  restoreBossDuel(b,{v:1,level:1,reformLeft:REFORM_SECONDS},clock);
  assert.equal(packBossDuel(b,clock).reformLeft,REFORM_SECONDS);
  assert.ok(Math.abs(packBossDuel(b,clock+.375).reformLeft-(REFORM_SECONDS-.375))<1e-11);
 }
});

test('waiting for the first command protects the greeting, retry and saved opening, without swallowing the command',()=>{
 for(const dt of [1/120,.025,.1]){
  const s=loadCampaign(fixture.ifrit),gate=arenaReady();
  const advance=t=>{for(let elapsed=0;elapsed<t&&!gate.waiting(s);elapsed+=dt)tick(s,gate.time(s,dt))};
  advance(30);
  assert.ok(gate.waiting(s)&&s.hp===fixture.ifrit.hp);
  const boss=s.relicBoss;
  assert.equal(boss.phase,'hunt');
  gate.start(s);
  advance(50);
  assert.notEqual(s.relicBoss,boss);
  assert.ok(gate.waiting(s)&&s.clock>s.recoveryUntil&&s.hp===fixture.ifrit.hp);
  const before=progress(s);
  advance(20);
  assert.deepEqual(progress(s),before);
  gate.start(s);pressDirection(s,'up');advance(.22);
  assert.ok(!gate.waiting(s)&&s.p.y<before.p.y);
  const loaded=loadCampaign({...before,relicBossState:{...before.relicBossState,duel:{v:1,level:1,openLeft:1.4}}});
  assert.equal(loaded.relicBoss.phase,'stun');
  assert.equal(gate.time(loaded,dt),0);
  gate.start(loaded);assert.equal(gate.time(loaded,dt),dt);
 }
});
