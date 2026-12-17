import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {game,progress,tick,walk,pressAttack,pressSling,quickBow,attack} from '../worldtree-journey.js';
import {DODGE,dodgeState,dodge,dodgeContact,counterReady} from '../worldtree-dodge.js';
import {dodgePose} from '../worldtree-dodge-art.js';
import {contactPause} from '../worldtree-finisher.js';
import {DIRECTIONS,shift} from '../worldtree-world.js';
import {foePosition} from '../worldtree-journey-combat.js';
import {STAFF,SLING_RECOVERY} from '../worldtree-strikes.js';

const {ifrit,first}=JSON.parse(readFileSync(new URL('./fixtures/worldtree-g367-effects.json',import.meta.url)));
const frames=[1/120,1/60,1/30,.05,.1,.12];
const close=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,a+' != '+b);
function wait(s,time,step=1/60){
 for(let left=time;left>1e-8;left-=step)tick(s,Math.min(step,left));
}
function charge(face='right',kind='raccoon'){
 const s=game({v:1,scene:kind==='raider'?'highpass':'works',owned:['staff'],p:{x:12,y:8},face,hp:4});
 const e=s.foes.find(e=>e.kind===kind),[dx,dy]=DIRECTIONS[face];s.foes=[e];
 const p=shift(s.p,dx,dy),tip=shift(s.p,-dx,-dy,2);
 Object.assign(e,{p,phase:'strike',since:0,until:e.spec.attack,strikeAt:0,tip,targets:[s.p,tip],
  face:({left:'right',right:'left',up:'down',down:'up'})[face],connected:false});
 return {s,e};
}
const events=(s,type)=>s.events.filter(e=>e.type===type);

test('a real charge can be dodged then answered in all four directions at slow and fast frame rates',()=>{
 for(const dt of frames)for(const face of Object.keys(DIRECTIONS)){
  const {s,e}=charge(face),home={...s.p},hp=s.hp;
  assert.ok(dodge(s));assert.ok(pressAttack(s));wait(s,.34,dt);
  const hit=events(s,'dodgeSlip');assert.equal(hit.length,1);
  assert.equal(s.hp,hp);assert.deepEqual(s.p,home);assert.equal(s.immuneUntil,0);
  assert.equal(events(s,'hurt').length,0);assert.equal(events(s,'staffWind').length,1);
  close(events(s,'staffWind')[0].t,hit[0].t);
  close(events(s,'foeDown')[0].t,hit[0].t+STAFF.wind);
  assert.equal(e.hp,0);assert.equal(s.buffer,null);assert.ok(!counterReady(s));
  const paused=new WeakSet();assert.ok(contactPause(hit,paused)>0);assert.equal(contactPause(hit,paused),0);
 }
});

test('a successful hop deals no automatic damage and a slipping runner brakes on the real approach tile',()=>{
 for(const kind of ['raccoon','raider']){
  const {s,e}=charge('right',kind),before={...e.p},hp=e.hp;
  dodge(s);wait(s,.16);assert.ok(counterReady(s));
  const contact=events(s,'dodgeSlip')[0];assert.ok(contact);
  assert.deepEqual(foePosition(e,contact.t),contact.from);
  wait(s,.16);assert.deepEqual(foePosition(e,s.clock),before);assert.equal(e.phase,'resting');
  assert.equal(e.hp,hp);assert.equal(s.hp,4);
  wait(s,.38);assert.equal(events(s,'staffWind').length,0);assert.ok(!counterReady(s));
 }
});

test('a crowded approach is never a destination for a second body',()=>{
 const {s,e}=charge();s.foes.push({...e,id:'other',tip:null,phase:'rest',until:3});
 dodge(s);wait(s,.18);assert.equal(e.phase,'strike');assert.equal(e.brake,undefined);
 assert.equal(s.hp,4);assert.equal(events(s,'dodgeSlip').length,1);
});

test('early and late inputs do not forgive damage and a miss cannot skip an attack recovery',()=>{
 for(const dt of frames){
  const {s}=charge();s.foes[0].since=.25;s.foes[0].until=.57;
  dodge(s);wait(s,.51,dt);assert.equal(s.hp,3);assert.ok(!counterReady(s));
  const b=charge().s;wait(b,.16,dt);assert.equal(b.hp,3);dodge(b);wait(b,.18,dt);
  assert.equal(b.hp,3);assert.equal(events(b,'dodgeSlip').length,0);
  const a=game(first);a.foes=[];pressAttack(a);wait(a,.04,dt);dodge(a);pressAttack(a);
  wait(a,.34,dt);assert.equal(events(a,'staffSwing').length,0);
  wait(a,.19,dt);close(events(a,'staffSwing')[0].t,STAFF.recovery+STAFF.wind);
 }
});

test('the dodge clock has one contact reward, does not reload the sling and expires on the same game beat',()=>{
 const s=game(first);s.foes=[];pressSling(s);assert.ok(dodge(s));assert.ok(!dodge(s));
 wait(s,.09);assert.ok(dodgeContact(s,s.p,'drone'));assert.equal(s.attackReady,s.clock);
 assert.ok(attack(s));const ready=s.attackReady;
 wait(s,.06);assert.ok(dodgeContact(s,s.p,'drone'));assert.equal(s.attackReady,ready);
 assert.equal(events(s,'dodgeSlip').length,1);assert.equal(s.shotReady,SLING_RECOVERY);
 wait(s,.051);assert.ok(!dodgeContact(s,s.p,'drone'));
 wait(s,DODGE.cooldown-s.clock-.001);assert.ok(!dodgeState(s).enabled);
 wait(s,.002);assert.ok(dodgeState(s).enabled);
});

test('an Ifrit hazard resolves once and later attacks remain dangerous, including a long last frame',()=>{
 for(const dt of frames){
  const s=game(ifrit),b=s.relicBoss,hp=s.hp;
  const mark=start=>({start,end:start+.32,at:{...s.p},radius:1});
  const one=mark(.18),two=mark(.48);b.hazards=[one,two];
  dodge(s);wait(s,.42,dt);assert.equal(s.hp,hp);assert.ok(one.hit);
  assert.equal(events(s,'dodgeSlip').length,1);
  wait(s,.23,dt);assert.equal(s.hp,hp-1);assert.ok(two.hit);
  assert.equal(b.hp,8);assert.deepEqual(s.p,ifrit.p);
 }
});

test('dodge stays on the walking path, cannot override a crossing, and is not stored in a save',()=>{
 const s=game(first);s.foes=[];assert.ok(walk(s,'up'));const step=s.motion;
 assert.ok(dodge(s));assert.equal(s.motion,step);pressAttack(s);
 const saved=progress(s),copy=game(saved);
 assert.ok(!('dodge' in saved));assert.equal(copy.dodge,null);assert.equal(copy.buffer,null);
 assert.deepEqual(copy.p,first.p);wait(s,.4);assert.deepEqual(s.p,{x:12,y:3});
 const b=game(ifrit);assert.ok(quickBow(b));const m=b.motion;
 assert.ok(!dodge(b));assert.equal(b.motion,m);
 for(const lock of [{worn:true},{focus:true},{thread:{}},{tether:{}},{finisher:{}},{hook:{}},{secretCaughtUntil:.8},{recoveryUntil:.65},{owned:[]}]){
  const blocked=Object.assign(game(first),lock);assert.equal(dodge(blocked),false);
 }
});

test('counter and dodge share one body anchor and reduced motion still shows the evade and clean contact',()=>{
 for(const quiet of [false,true]){
  const s=game(first);s.foes=[];dodge(s);wait(s,.09);const apex=dodgePose(s,quiet);
  assert.ok(apex.lift>0&&apex.lift<7);if(quiet)assert.equal(apex.angle,0);
  dodgeContact(s,s.p,'raccoon');pressAttack(s);wait(s,STAFF.wind);
  const contact=dodgePose(s,quiet);close(contact.lift,0);close(contact.x,0);close(contact.angle,0);
  wait(s,.4);assert.equal(dodgePose(s,quiet),null);
 }
});
