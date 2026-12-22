import test from 'node:test';
import assert from 'node:assert/strict';
import {game,use,tick,progress,loadCampaign,pressAttack} from '../worldtree-journey.js';
import {dodge} from '../worldtree-dodge.js';
import {bossOpen,remainingBossHealth} from '../worldtree-boss-cycles.js';
import {WAVE_DURATION} from '../worldtree-uros.js';
import {DIRECTIONS} from '../worldtree-world.js';

function duel(face='up',hp=2,quarters=0){
 const s=game({v:1,scene:'heartwell',intro:3,owned:['staff','bow','sword','rope','shroud','crown'],
  p:{x:12,y:9},face,equipped:'crown',witch:{ties:['rootspan']},court:{inside:true,glass:true,procession:true},
  root:{altar:true,shown:true,cooled:true,crossed:true,marks:1},battleHp:hp},{campaign:true});
 const b=s.uros,[x,y]=DIRECTIONS[face],p={x:s.p.x+x,y:s.p.y+y};
 Object.assign(b,{hp,p,phase:'rootWave',turn:2,until:WAVE_DURATION,since:0,wave:{origin:{...p},hit:false,radius:0,last:0}});
 Object.assign(b.duel,{saved:true,quarters,returns:1,bound:true,level:3});
 return s;
}
function advance(s,to,dt,hold=false){
 while(s.clock<to-1e-8)tick(s,Math.min(to-s.clock,dt),null,hold);
}
function reply(s,dt,kind='tap'){
 if(kind!=='miss')assert.ok(dodge(s));
 advance(s,.079,dt);
 if(kind==='late')advance(s,.81,dt);
 if(kind!=='skip')assert.ok(pressAttack(s));
 advance(s,.41,dt,kind==='hold');
}
test('returning the last root wave in reach draws a live second shot on the same perch',()=>{
 for(const face of Object.keys(DIRECTIONS))for(const dt of [1/120,1/30,.05,.1,.12])for(const kind of ['tap','hold']){
  const s=duel(face),b=s.uros,hp=s.hp,spot={...b.p};
  reply(s,dt,kind);
  assert.ok(s.dodge.answer);
  assert.ok(b.wave.answered);
  assert.equal(remainingBossHealth(b),1);
  assert.equal(b.duel.returns,1);
  assert.ok(!bossOpen(b,s.clock));
  advance(s,.88,dt);
  assert.equal(b.phase,'aim');
  assert.ok(Math.abs(b.until-b.since-.90)<1e-8);
  assert.deepEqual(b.p,spot);
  assert.equal(s.hp,hp);
  assert.ok(use(s));
  advance(s,2.24,dt);
  assert.equal(s.hp,hp);
  assert.equal(b.duel.returns,2);
  assert.ok(bossOpen(b,s.clock));assert.equal(b.hp,1);
  assert.ok(pressAttack(s));advance(s,2.44,dt);
  assert.ok(s.root.defeated);
 }
});

test('the final quarter still needs the actual reflection and finishing hit, including after reload',()=>{
 const s=duel('right',1,3),b=s.uros,hp=s.hp;
 reply(s,.025);
 assert.equal(remainingBossHealth(b),.25);
 assert.ok(b.wave.answered);
 const restored=loadCampaign(progress(s));
 assert.equal(restored.uros.duel.returns,1);assert.ok(restored.uros.duel.bound);
 assert.equal(remainingBossHealth(restored.uros),.25);
 assert.equal(restored.uros.wave,null);assert.ok(!restored.dodge);
 advance(s,2.14,.025);
 assert.equal(s.hp,hp-1);
 assert.equal(remainingBossHealth(b),.25);
 assert.ok(!bossOpen(b,s.clock));assert.ok(!s.root.defeated);
 advance(s,4.6,.025);
 assert.equal(b.turn,2);
 advance(s,5.75,.025);assert.equal(b.phase,'rain');assert.equal(b.turn,3);
});
test('waiting, an ordinary hit, an early stage, a distant reply or facing away cannot draw the shot',()=>{
 for(const mode of ['skip','late','miss','noReturn','unbound','early','far','away']){
  const s=duel(),b=s.uros;
  if(mode==='noReturn')b.duel.returns=0;
  if(mode==='unbound')b.duel.bound=false;
  if(mode==='early'){b.hp=4;b.duel.level=2;}
  if(mode==='far')s.p.y++;
  if(mode==='away')s.face='down';
  reply(s,.025,mode);
  assert.ok(!b.wave.answered);
  advance(s,1.44,.025);
  assert.equal(b.phase,'rootWave');
  assert.equal(b.until,WAVE_DURATION);
  assert.ok(!bossOpen(b,s.clock));
 }
});
