import test from 'node:test';
import assert from 'node:assert/strict';
import {loadCampaign,tick,progress,pressDirection} from '../worldtree-journey.js';
import {arenaReady} from '../worldtree-arena-ready.js';
import fixture from './fixtures/worldtree-g367-effects.json' with {type:'json'};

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
