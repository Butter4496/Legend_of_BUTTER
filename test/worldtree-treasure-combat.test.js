import test from 'node:test';
import assert from 'node:assert/strict';
import {game,attack,tick,use,equip,progress,pressDirection} from '../worldtree-journey.js';
import {foePosition} from '../worldtree-journey-combat.js';
import {castHook} from '../worldtree-rope-combat.js';
import {remainingBossHealth,bossFloor,bossLevel,openBossDuel} from '../worldtree-boss-cycles.js';
import {relicBossAction} from '../worldtree-relic-bosses.js';
import {urosPosition,strikeUros} from '../worldtree-uros.js';
import {SCENES} from '../worldtree-journey-world.js';

const all=['staff','bow','sword','rope','shroud','crown'];
function field(equipped='rope',x=13){
  const s=game({v:1,intro:3,scene:'works',p:{x,y:7},face:'right',owned:all,equipped,dungeons:{cleared:all}},{campaign:true});
  const drone=s.foes.find(e=>e.id==='yard-drone');
  s.foes=[drone];
  drone.until=99;
  return [s,drone];
}
function advance(s,n,dt=1/60){
  for(let left=n;left>1e-8;left-=dt)tick(s,Math.min(dt,left));
}

test('a hook pulls the target into the queued strike once at different frame rates',()=>{
  for(const dt of [1/120,1/30,.12]){
    const [s,e]=field();
    use(s);
    attack(s);
    advance(s,.19,dt);
    const p=foePosition(e,s.clock);
    assert.ok(p.x>14&&p.x<17);
    assert.equal(e.hp,3);
    advance(s,.43,dt);
    assert.deepEqual(e.p,{x:14,y:7});
    assert.equal(e.hp,1);
    assert.ok(!s.hook&&!s.buffer);
  }
});

test('a blocked lane or protected target prevents grappling',()=>{
  const [s,e]=field();
  assert.ok(!castHook(s,p=>p.x===15,foePosition));
  e.guardian=true;
  use(s);
  assert.ok(!s.hook);
});

test('switching tools cancels a hook and its pending swing, including across a save',()=>{
  const [s,e]=field();
  use(s);
  attack(s);
  assert.ok(s.hook);
  const resumed=game(progress(s),{campaign:true});
  assert.ok(!resumed.hook&&!resumed.buffer);
  equip(s,'bow');
  advance(s,.6);
  assert.ok(!s.hook&&!s.buffer&&!e.hook);
  assert.equal(e.hp,3);
});

test('ordinary enemies lose awareness at melee range and the first sword hit doubles',()=>{
  const [s,e]=field('shroud',16);
  e.hp=8;
  e.until=1;
  use(s);
  advance(s,.35);
  assert.ok(s.worn);
  assert.ok(!e.awareness);
  attack(s);
  advance(s,.25);
  assert.equal(e.hp,4);
  assert.ok(!s.worn);
});

function duel(id){
  const s=game({v:1,scene:id==='uros'?'heartwell':'relic-'+id+'-boss',owned:all,p:{x:12,y:11},intro:3,witch:{ties:['rootspan']},court:{inside:true,glass:true,procession:true},root:{altar:true,shown:true,cooled:true,crossed:true}},{campaign:true});
  const b=s.relicBoss??s.uros;
  b.phase='hunt';
  b.face='down';
  s.p={x:b.p.x,y:b.p.y+1};
  s.face='up';
  const contact=()=>s.uros?strikeUros(s,1,urosPosition(s),()=>{}):relicBossAction(s,SCENES[s.scene],'staff',s.face,()=>{},s.p);
  return {s,b,contact};
}
test('guard damage respects impact immunity and persists in quarter units',()=>{
  const {s,b,contact}=duel('rope');
  const hp=remainingBossHealth(b);
  contact();
  contact();
  assert.equal(remainingBossHealth(b),hp-.25);
  const resumed=game(progress(s),{campaign:true});
  assert.equal(remainingBossHealth(resumed.relicBoss),hp-.25);
});
test('flanking helps in every duel, but a sealed phase always needs its gimmick',()=>{
  for(const id of [...all,'uros']){
    const {s,b,contact}=duel(id);
    const hp=remainingBossHealth(b),floor=bossFloor(b);
    s.p={x:b.p.x-1,y:b.p.y};
    s.face='right';
    contact();
    assert.equal(remainingBossHealth(b),hp-.5,id);
    for(let i=0;i<15;i++){s.clock+=.43;contact();}
    assert.equal(remainingBossHealth(b),floor+.25,id);
    assert.equal(bossLevel(b),1);
    s.clock+=.43;
    openBossDuel(s,b);
    contact();
    assert.equal(remainingBossHealth(b),floor,id);
    assert.equal(bossLevel(b),2);
  }
});


test('a tool and follow-up queued mid-step both fire at the new cell',()=>{
  const [s,e]=field('rope',12);
  assert.ok(pressDirection(s,'right','key'));
  use(s);attack(s);
  advance(s,.82);
  assert.deepEqual(s.p,{x:13,y:7});
  assert.deepEqual(e.p,{x:14,y:7});
  assert.equal(e.hp,1);
  assert.ok(!s.buffer);
});
