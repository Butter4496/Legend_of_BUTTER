import test from 'node:test';
import assert from 'node:assert/strict';
import {game,progress,tick,pressAttack} from '../worldtree-journey.js';
import {dodge,counterReady,DODGE} from '../worldtree-dodge.js';
import {releasePair} from '../worldtree-patrol.js';

function fixture(){
 const s=game({v:1,scene:'works',p:{x:12,y:8},face:'right',owned:['staff','bow'],intro:3});
 const drone=s.foes.find(e=>e.kind==='drone');
 s.foes=[drone];
 Object.assign(drone,{p:{x:14,y:8},face:'left',phase:'strike',since:0,until:10,tip:{...s.p},targets:[{...s.p}],hp:3});
 releasePair(s,drone,0);
 const [a,b]=s.pulses;
 assert.equal(a.volley,b.volley);
 return {s,drone,first:a.start+a.duration,second:b.start+b.duration};
}
function play(s,dt=1/60){
 const events=new Set();
 const until=t=>{
  while(t-s.clock>1e-8){
   tick(s,Math.min(dt,t-s.clock));for(const e of s.events)events.add(e);
  }
 };
 const count=type=>[...events].filter(e=>e.type===type).length;
 return {until,count};
}
test('one confirmed dodge clears the two barrels aimed at that exact spot with no extra counter or immunity',()=>{
 for(const dt of [1/120,1/60,1/30,.1]){
  const {s,first,second}=fixture(),{until,count}=play(s,dt),hp=s.hp;
  until(first-.13);assert.ok(dodge(s));assert.ok(pressAttack(s));
  until(first+.001);
  assert.equal(count('dodgeSlip'),1);assert.ok(s.dodge.spent);
  const confirmed=s.dodge.hit,ready=s.attackReady;
  assert.ok(s.dodge.start+DODGE.window<second);
  until(second+.02);
  assert.equal(s.dodge.hit,confirmed);assert.equal(s.attackReady,ready);
  assert.equal(counterReady(s),false);assert.equal(s.immuneUntil,0);
  assert.equal(count('pulseLand'),2);assert.equal(count('dodgeSlip'),1);
  assert.equal(count('hurt'),0);assert.equal(s.hp,hp);assert.equal(s.pulses.length,0);
  assert.ok(!Object.hasOwn(progress(s),'pulses'));
 }
});
test('an early dodge, late dodge or volley that never touched the evading player gives no protection',()=>{
 for(const mode of ['early','late','miss']){
  const {s,first,second}=fixture(),{until,count}=play(s),hp=s.hp;
  if(mode==='miss')s.pulses[0].to={x:12,y:9};
  until(first+(mode==='early'?-.24:mode==='late'?.001:-.13));
  dodge(s);
  until(second+.10);
  assert.equal(count('dodgeSlip'),0);assert.equal(count('hurt'),1);
  assert.equal(s.hp,hp-1);
 }
});
test('a different target, another attacker, or the same owner firing again can still hit in recovery',()=>{
 for(const mode of ['lane','attacker','repeat','sameTime']){
  const {s,drone,first,second}=fixture(),{until,count}=play(s),hp=s.hp;
  if(mode==='lane'){
   // Only the volley identity AND the same landing can match.
   s.pulses[1].to={x:12,y:9};
  }else{
   const source=mode==='attacker'?{...drone,id:'second'}:drone;
   if(source!==drone)s.foes.push(source);
   releasePair(s,source,mode==='sameTime'?0:.15);
   // The first round of a simultaneous, independent discharge hits cover.
   if(mode==='sameTime')s.pulses[2].to={x:12,y:9};
  }
  until(first-.13);assert.ok(dodge(s));until(first+.001);
  if(mode==='lane')s.p={x:12,y:9};
  until(second+.22);
  assert.equal(count('dodgeSlip'),1);
  assert.equal(count('hurt'),1,mode);assert.equal(s.hp,hp-1,mode);
 }
});
