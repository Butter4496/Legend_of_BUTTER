import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {loadCampaign,progress,pressAttack,tick} from '../worldtree-journey.js';
import {staffStrike} from '../worldtree-journey-combat.js';
import {dodge} from '../worldtree-dodge.js';

const {first}=JSON.parse(readFileSync(new URL('./fixtures/worldtree-g367-effects.json',import.meta.url)));
const orchard=()=>loadCampaign({...first,p:{x:4,y:8},face:'right',cleared:['orchard-lookout'],patrolDown:['orchard-lookout'],
 purse:{...first.purse,paid:['orchard-lookout'],gold:1,stones:8}});
const foe=(s,id)=>s.foes.find(e=>e.id===id);
const wait=(s,n,dt=.025)=>{for(;n>1e-8;n-=dt)tick(s,Math.min(n,dt));};
function slipped(){
 const s=orchard();wait(s,2.525);assert.ok(dodge(s));assert.ok(pressAttack(s));
 wait(s,.15);assert.equal(s.dodge.attacker,'fruit-fork');return s;
}
test('one real orchard reply sends the jumper into the second rush, with independent receipts',()=>{
 for(const dt of [1/120,.025,.05,.1]){
  const s=slipped();wait(s,.05,dt);
  const fork=foe(s,'fruit-fork'),runner=foe(s,'orchard-run');
  assert.equal(fork.shove?.cause,'reply');assert.equal(runner.hp,2);
  assert.ok(s.dodge.answer);assert.equal(s.purse.gold,1);
  const mid=loadCampaign(progress(s));
  assert.equal(mid.cleared.has(fork.id),false);assert.equal(mid.purse.drops.size,0);
  wait(s,1.5,dt);
  assert.equal(fork.hp,0);assert.equal(runner.hp,0);
  assert.equal(s.hp,5);assert.equal(s.purse.gold,2);
  assert.ok(s.purse.paid.has(fork.id));assert.ok(s.purse.drops.has(runner.id));
  assert.deepEqual(progress(loadCampaign(progress(s))),progress(s));
 }
});
test('the throw cannot come from an unrelated hit or travel through hard cover',()=>{
 for(const why of ['cover','miss','shield','single']){
  const s=slipped(),fork=foe(s,'fruit-fork'),runner=foe(s,'orchard-run');
  s.foes=[fork,runner];runner.phase='wind';runner.p={x:7,y:8};runner.face='left';
  if(why==='miss')s.dodge.attacker=null;
  if(why==='shield')runner.kind='guard';
  if(why==='single')runner.p.y=9;
  staffStrike(s,s.p,'right',p=>why==='cover'&&p.x===6);
  assert.ok(!fork.shove);assert.equal(runner.hp,2);assert.equal(fork.hp,1);
 }
});
test('a patrol that steps off the launch line takes no remote damage',()=>{
 const s=slipped();wait(s,.05);
 assert.equal(foe(s,'fruit-fork').shove?.cause,'reply');
 const runner=foe(s,'orchard-run');runner.phase='rest';runner.p={x:7,y:10};runner.until=s.clock+1;
 wait(s,.5);assert.equal(runner.hp,2);assert.equal(foe(s,'fruit-fork').hp,1);
});
