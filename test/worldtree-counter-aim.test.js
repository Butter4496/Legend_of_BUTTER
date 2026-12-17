import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {game,tick,pressAttack,pressDirection,progress,blocked} from '../worldtree-journey.js';
import {dodge,dodgeContact,counterReady} from '../worldtree-dodge.js';
import {STAFF} from '../worldtree-strikes.js';

const fixture=file=>JSON.parse(readFileSync(new URL('./fixtures/'+file+'.json',import.meta.url)));
const {first}=fixture('worldtree-g367-effects'),{sword}=fixture('worldtree-g369-swing');
const setup=(face='left',blade=false)=>game({...first,face,...(blade?{owned:sword.owned,equipped:'sword'}:{})});
const runner=s=>s.foes.find(e=>e.id==='orchard-lookout');
function wait(s,seconds,step=.01){
 for(let t=0;t<seconds-1e-8;t+=step)tick(s,Math.min(seconds-t,step));
}

test('a planted reply pivots to the real charging raccoon from both sides and behind',()=>{
 for(const dt of [1/120,1/60,1/30,.05,.1,.12])for(const face of ['up','left','right','down'])for(const blade of [false,true]){
  const s=setup(face,blade),home={...s.p};
  // Anchor to the actual tell even on a 100 ms frame that starts it late.
  while(runner(s).phase!=='wind'&&s.clock<1.3)tick(s,dt);
  assert.equal(runner(s).phase,'wind');
  wait(s,runner(s).until-.06-s.clock,dt);
  assert.ok(dodge(s));assert.ok(pressAttack(s));wait(s,.47,dt);
  assert.equal(s.face,'down');assert.deepEqual(s.p,home);assert.equal(s.hp,first.hp);
  assert.equal(runner(s).hp,0);
  const strike=s.events.filter(e=>e.type==='foeDown');
  assert.equal(strike.length,1);
  assert.ok(Math.abs(strike[0].t-s.dodge.hit-STAFF.wind)<1e-7);
  assert.ok(Math.abs(s.attackReady-s.dodge.hit-STAFF.recovery)<1e-7);
  assert.equal(s.melee.sequence.counter,true);
  const reloaded=game(progress(s));assert.equal(reloaded.face,'down');assert.ok(!reloaded.dodge);
 }
});

test('waiting for the opening never turns or attacks on its own, and a late press keeps its direction',()=>{
 for(const delay of [.24,.68]){
  const s=setup();wait(s,1.5);dodge(s);wait(s,delay);
  assert.equal(s.face,'left');assert.ok(!s.melee);assert.equal(runner(s).hp,2);
  assert.equal(counterReady(s),delay<.46);
  pressAttack(s);assert.equal(s.melee.face,delay<.46?'down':'left');
  assert.equal(s.melee.sequence.counter,delay<.46);
 }
});

test('explicit steering wins before and after a successful dodge',()=>{
 const s=setup();wait(s,1.5);dodge(s,true);pressAttack(s);wait(s,.36);
 assert.equal(s.face,'left');assert.equal(s.melee.face,'left');assert.equal(runner(s).hp,2);
 const aimed=setup('right');wait(aimed,1.5);dodge(aimed);wait(aimed,.19);
 pressDirection(aimed,'left','touch');pressAttack(aimed);
 assert.equal(aimed.melee.face,'left');
});

test('a counter never changes to another enemy, follows a projectile or snaps to distant or hidden targets',()=>{
 for(const mode of ['projectile','gone','far','blocked','second']){
  const s=setup('up'),e=runner(s);dodge(s);
  if(mode==='projectile')dodgeContact(s,s.p,'drone',e.p);
  else if(mode==='second'){
   dodgeContact(s,s.p,'fork',s.foes[0].p,s.foes[0].id);
   dodgeContact(s,s.p,e.kind,e.p,e.id);
  }else dodgeContact(s,s.p,e.kind,e.p,e.id);
  if(mode==='gone')e.hp=0;
  if(mode==='far')e.p={x:12,y:7};
  if(mode==='blocked'){
   s.p={x:13,y:4};e.p={x:14,y:4};assert.ok(blocked(s,e.p));
  }
  pressAttack(s);assert.equal(s.melee.face,'up',mode);
 }
});
