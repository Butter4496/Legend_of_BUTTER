import test from 'node:test';
import assert from 'node:assert/strict';
import {loadCampaign,progress,pressAttack,tick} from '../worldtree-journey.js';
import {dodge,dodgeContact} from '../worldtree-dodge.js';
import {BOSS_HP,bossLevel,bossFloor,bossOpen,remainingBossHealth,chipBoss,openBossDuel} from '../worldtree-boss-cycles.js';
import {sealState,bossHitPause,bossAudioCue} from '../worldtree-boss-feedback.js';
import {fieldCues} from '../worldtree-field-cues.js';

const ids=['bow','sword','rope','shroud','crown','uros'];
function duel(id='sword'){
 const s=loadCampaign({v:1,scene:id==='uros'?'heartwell':'relic-'+id+'-boss',owned:['staff',...ids.slice(0,5)],
  witch:{ties:['rootspan']},court:{inside:true,glass:true,procession:true},root:{altar:true,shown:true,cooled:true,crossed:true}});
 const b=s.relicBoss??s.uros;
 s.p={x:b.p.x,y:b.p.y+1};s.face='up';
 if(id==='uros')advance(s,1.12,1/60); // Let his real arrival protection finish.
 return {s,b};
}
function reply(s,b){
 assert.ok(dodge(s));
 assert.ok(dodgeContact(s,s.p,'boss',b.p));
 assert.ok(pressAttack(s));
 assert.ok(s.melee.sequence.counter);assert.ok(!s.dodge.answer);
}
function advance(s,t,dt){
 while(t>1e-8){
  const n=Math.min(t,dt);tick(s,n);t-=n;
 }
}
test('a real riposte takes one heart of guard even immediately after a chip, in all six fights',()=>{
 for(const id of ids)for(const dt of [1/120,1/60,1/30,.05,.12]){
  const {s,b}=duel(id);
  assert.ok(pressAttack(s));
  advance(s,.14,dt);
  assert.equal(remainingBossHealth(b),BOSS_HP[id]-.25,id);
  reply(s,b);advance(s,.195,dt);
  const hits=s.events.filter(e=>e.type==='guardHit');
  assert.equal(hits.length,2,id);
  assert.deepEqual(hits.map(e=>e.power),[.25,1]);
  assert.ok(hits[1].counter);assert.equal(hits[1].t,s.dodge.answer.t);
  assert.ok(Math.abs(hits[1].t-s.dodge.hit-.12)<1e-8);
  assert.equal(remainingBossHealth(b),BOSS_HP[id]-1.25);
  assert.equal(bossLevel(b),1);assert.ok(!bossOpen(b,s.clock));
  assert.equal(bossAudioCue(hits[1]),'reply');
  assert.ok(bossHitPause(hits[1])>bossHitPause(hits[0]));
  const sounds=[],emit=fieldCues({combat:()=>{},boss:k=>sounds.push(k)});
  emit(s,null,true);emit(s,null,true);
  assert.deepEqual(sounds,['chip','reply']);
  assert.ok(!chipBoss(s,b,s.p,b.p,'up'),'one strike, one contact');
  const copy=loadCampaign(progress(s));
  assert.equal(remainingBossHealth(copy.relicBoss??copy.uros),remainingBossHealth(b));
  assert.ok(!copy.dodge&&!copy.melee);
 }
});

test('a guard always keeps its last quarter for the treasure, at every legal health and seal',()=>{
 for(const id of ids)for(let hp=1;hp<=BOSS_HP[id];hp++)for(let quarter=0;quarter<4;quarter++){
  const {s,b}=duel(id);
  b.hp=hp;b.duel.quarters=quarter;b.duel.level=bossLevel(b);
  const floor=bossFloor(b),prior=remainingBossHealth(b);
  reply(s,b);advance(s,.19,.06);
  const expected=Math.max(floor+.25,prior-1);
  assert.equal(remainingBossHealth(b),expected,id+' '+prior);
  assert.equal(sealState(b,s.clock),expected===floor+.25?'sealed':'guard');
  assert.equal(b.duel.level,bossLevel(b));assert.ok(!bossOpen(b,s.clock));
  assert.equal(!!s.dodge.answer,prior>expected);
  assert.ok(!s.events.some(e=>['bossOpen','relicHit','urosHit','bossReform'].includes(e.type)));
  assert.ok(!s.dungeons.cleared.has(id)&&!s.root.defeated);
 }
});

test('no reward through active protection, a missed swing, a late input or a reform',()=>{
 for(const mode of ['protected','miss','expired','reform','leap','rise']){
  const {s,b}=duel();
  if(mode==='protected')b.hurtUntil=.6;
  else if(mode==='miss')s.face='down';
  else if(mode==='expired'){
   assert.ok(dodge(s));assert.ok(dodgeContact(s,s.p,'boss',b.p));advance(s,.48,.06);
   assert.ok(pressAttack(s));
  }else{b.phase=mode;b.until=1;}
  if(mode!=='expired')reply(s,b);
  // Keep unreachable synthetic phases out of the movement planner.
  if(mode==='leap'||mode==='rise')assert.ok(!chipBoss(s,b,s.p,b.p,'up'));
  else advance(s,.22,.05);
  assert.equal(remainingBossHealth(b),BOSS_HP.sword-(mode==='expired'?.25:0),mode);
  assert.ok(!s.dodge.answer);
 }
});
test('a successful reply in an already exposed window keeps the normal hit and grace period',()=>{
 for(const id of ids){
  const {s,b}=duel(id);
  openBossDuel(s,b);reply(s,b);advance(s,.22,.04);
  assert.ok(s.dodge.answer);
  assert.equal(b.hp,BOSS_HP[id]-1);assert.ok(b.hurtUntil>s.clock);
  assert.ok(!s.events.some(e=>e.type==='guardHit'));
 }
});
