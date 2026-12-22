import {test} from 'node:test';
import assert from 'node:assert/strict';
import {loadCampaign,progress,tick,use,pressAttack,pressDirection,quickBow,equip,previousTreasure} from '../worldtree-journey.js';

const bank={v:1,scene:'reedgate',p:{x:8,y:11},face:'left',intro:3,owned:['staff','bow','sword','rope'],equipped:'rope'};
const lift={...bank,scene:'rootLift',p:{x:15,y:8},face:'right',owned:[...bank.owned,'shroud','crown'],
 witch:{ties:['bell','reeds','rootspan']},court:{glass:true,east:true,north:true},root:{altar:true,shown:true,cooled:true}};

function cast(raw=bank,dt=.025,assist=true){
 const s=loadCampaign(raw),events=new Set();
 function to(t,face=null,attack=false){
  while(s.clock<t-1e-8){
   tick(s,Math.min(dt,t-s.clock),face,attack,assist);
   for(const e of s.events)events.add(e);
  }
 }
 to(.325);assert.ok(use(s)&&s.hook);to(.4);
 return {s,to,events:type=>[...events].filter(e=>e.type===type)};
}

test('the most recent tap during the pull walks one legal step only after the catch',()=>{
 for(const dt of [.12,.05,.025,1/60,1/120]){
  const {s,to}=cast(bank,dt),end=s.hook.end;
  pressDirection(s,'right');to(.45);pressDirection(s,'up');
  to(end-.001);assert.equal(s.motion,null);assert.deepEqual(s.p,bank.p);
  to(.91);assert.deepEqual(s.p,{x:8,y:10});
  assert.ok(!s.hook&&!s.turn&&!s.motion);
  const blocked=cast(bank,dt);
  pressDirection(blocked.s,'left');blocked.to(.88);assert.deepEqual(blocked.s.p,bank.p);
 }
});

test('tap out during the sweep, then finish the same survivor on hold without spending a stone',()=>{
 for(const mode of ['hold','release','walk','manual','new heading']){
  const {s,to,events}=cast(bank,.025,mode!=='manual'),stones=s.purse.stones;
  assert.ok(pressAttack(s));to(.455,null,true);
  assert.ok(pressDirection(s,'up'));
  to(.515,'up',true);to(.9,mode==='walk'?'up':null,true);
  if(mode==='new heading')pressDirection(s,'right');
  to(1.85,null,mode!=='release');
  assert.deepEqual(s.p,{x:mode==='new heading'?9:8,y:10});
  assert.equal(events('hookLand')[0].count,2);
  assert.equal(events('foeHit')[0].id,'alder-axe');
  assert.equal(events('foeDown')[0].id,'alder-drop');
  assert.equal(events('seedShot').length,mode==='hold'?1:0);
  if(mode==='hold')assert.equal(events('foeDown')[1].id,'alder-axe');
  assert.equal(s.purse.stones,stones+events('coin').reduce((n,e)=>n+e.ammo,0));
 }
});

test('the same throw works on a single tagged survivor, with the old diagonal wall still blocking it',()=>{
 for(const [dir,expected] of [['down',1],['left',1],['up',0]]){
  const {s,to,events}=cast(lift);
  pressAttack(s);to(.455,null,true);pressDirection(s,dir);
  to(.515,dir,true);to(1.65,null,true);
  assert.equal(events('hookLand')[0].count,1);
  assert.equal(events('foeHit')[0].id,'root-scout');
  assert.equal(events('seedShot').length,expected);
  assert.equal(events('foeDown').length,expected);
  assert.ok(s.foes.some(e=>e.id==='root-runner'&&e.hp===2));
 }
});

test('stowing the line, choosing a drive and reloading all discard a pending walk',()=>{
 for(const mode of ['swap','drive','reload']){
  const {s,to,events}=cast();
  pressDirection(s,'up');assert.ok(s.turn?.hook);
  if(mode==='reload'){
   const next=loadCampaign(progress(s));assert.ok(!next.turn&&!next.hook);
   for(let i=0;i<10;i++)tick(next,.06);
   assert.deepEqual(next.p,bank.p);continue;
  }
  if(mode==='swap')equip(s,'sword');else quickBow(s);
  assert.ok(!s.turn);
  to(1.5);assert.equal(s.p.y,11);
  assert.equal(events('ropeDrive').length,mode==='drive'?1:0);
 }
});

test('a direct cut hauls back just its own bound knockout even if attack is released',()=>{
 for(const dt of [.12,.05,1/30,1/60,1/120]){
  const {s,to,events}=cast(bank,dt);
  assert.ok(pressAttack(s,true));to(.95);
  assert.equal(events('hookLand')[0].count,2);
  assert.equal(events('foeHit')[0].id,'alder-axe');
  assert.deepEqual([...s.acornPull.keys()],['alder-drop']);
  assert.equal(s.purse.gold,0);
  to(2);assert.equal(s.purse.gold,1);assert.equal(events('coin').length,1);
  assert.equal(events('swordWind').length,1);
  assert.ok(s.foes.find(e=>e.id==='alder-axe').hp>0);
 }
});

test('one short silk cut pays after the return trip, with a real drop on a mid-air reload',()=>{
 const id='relic-crown-keeper-0';
 for(const dt of [.12,.05,1/30,1/60,1/120]){
  const s=loadCampaign({...bank,scene:'relic-crown-entry',p:{x:10,y:8},owned:[...bank.owned,'shroud'],
   previous:'shroud',cleared:['relic-crown-keeper-1']});
  function to(t){while(t-s.clock>1e-8)tick(s,Math.min(t-s.clock,dt));}
  to(.15);previousTreasure(s);to(.225);use(s);to(.29);previousTreasure(s);
  to(.36);use(s);to(.445);assert.ok(pressAttack(s,true));to(1.07);
  const hit=s.events.find(v=>v.type==='foeDown');
  assert.ok(hit.hooked&&hit.combo==='silk'&&hit.id===id);
  assert.equal(s.acornPull.get(id).start,hit.t);assert.ok(!s.acorn);
  const mid=loadCampaign(progress(s));assert.equal(mid.purse.gold,0);
  assert.ok(mid.purse.drops.has(id)&&!mid.acornPull);
  to(1.5);assert.equal(s.purse.gold,2);
  assert.equal(s.events.filter(v=>v.type==='coin').length,1);
  const paid=loadCampaign(progress(s));assert.equal(paid.purse.gold,2);
  assert.ok(!paid.purse.drops.has(id)&&paid.purse.paid.has(id));
 }
});
