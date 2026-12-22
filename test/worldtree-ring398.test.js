import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {loadCampaign,progress,tick,use,interact,blocked,equip} from '../worldtree-journey.js';
import {DECKS,cleat,ringPoint,ropeTarget,ropePrompt,ringPress,deckOffset,RING_TRAVEL} from '../worldtree-witch.js';

const {first}=JSON.parse(readFileSync(new URL('fixtures/worldtree-g367-effects.json',import.meta.url)));
const owned=['staff','bow','sword','rope','shroud','crown'];
function setup(deck=DECKS.bell,end='high'){
 const face=deck.axis==='x'?(end==='low'?'right':'left'):(end==='low'?'down':'up');
 const s=loadCampaign({...first,scene:deck.scene,p:cleat(deck,end),face,equipped:'rope',owned,
  water:{rubble:true},court:{glass:true,procession:true},archive:{clasps:3,water:true,print:true},root:{altar:true,shown:true,cooled:true}});
 // Isolate both ends even where normal travel has already fixed one.
 s.witch.ties.clear();s.foes=[];s.p=cleat(deck,end);s.face=face;
 const mid=(1.5-deck.phase)*deck.period,half=Math.asin(.67/deck.travel)*deck.period/(2*Math.PI);
 const open=mid-half,close=mid+half;
 s.clock=close-.041;
 return {s,deck,end,open,close};
}
const wait=(s,total,step=.02)=>{for(let remain=total;remain>1e-8;remain-=step)tick(s,Math.min(step,remain));};
const lastThrow=s=>s.events.findLast(e=>e.type==='throwRope');
test('when a hoop slides out under the finger, the same short stationary tap still catches it on both banks',()=>{
 for(const deck of Object.values(DECKS))for(const end of ['low','high']){
  const {s}=setup(deck,end);
  assert.equal(ropeTarget(s)?.deck.id,deck.id);
  assert.ok(ropePrompt(s).aligned);
  const before=progress(s),press=ringPress(s);
  assert.ok(press);assert.equal(s.tether,null);assert.equal(lastThrow(s),undefined);
  assert.deepEqual(progress(s),before);
  wait(s,.175);
  assert.ok(!ropeTarget(s).aligned);
  assert.equal(use(s,press),true);
  assert.equal(lastThrow(s)?.hit,true);
  assert.equal(s.tether?.end,end);
  assert.equal(s.witch.ties.size,0);
  assert.ok(!loadCampaign(progress(s)).tether);
 }
});
test('a queued use, cancelled contact, new stance or expired press never aims at a past ring',()=>{
 for(const mode of ['absent','old','stance','tile','change','other','queue','reload']){
  let {s}=setup();
  const press=ringPress(s);
  if(mode==='change'){equip(s,'sword');equip(s,'rope');}
  if(mode==='queue'){s.castAt=s.clock;interact(s);assert.ok(s.buffer);}
  wait(s,mode==='old'?.26:mode==='queue'?.35:.14);
  if(mode==='stance')s.revision++;
  if(mode==='tile')s.p={...s.p};
  if(mode==='other')press.end='low';
  if(mode==='reload'){const t=s.clock;s=loadCampaign(progress(s));s.clock=t;}
  if(mode!=='queue')use(s,mode==='absent'?undefined:press);
  assert.equal(lastThrow(s)?.hit,false,mode);
  assert.ok(!s.tether);assert.equal(s.witch.ties.size,0);
 }
});
test('neither a tool change nor a held line nor an unlit press proposes an extra cast',()=>{
 const {s,close}=setup();
 s.clock=close+.1;assert.equal(ringPress(s),undefined);
 s.clock=close-.25;
 for(const overrides of [{motion:{}},{tether:{}},{turn:{}},{buffer:{}},{equipped:'sword'},
   {castAt:s.clock-.1},{melee:{hit:false}},{recoveryUntil:s.clock+.4}])
  assert.equal(ringPress({...s,...overrides}),undefined);
 assert.ok(use(s));assert.ok(s.tether);assert.equal(ringPress(s),undefined);
 wait(s,.55);assert.equal(s.witch.ties.size,0);assert.equal(blocked(s,{x:12,y:10}),true);
 interact(s);assert.ok(s.witch.ties.has('bell'));
 assert.equal(blocked(s,{x:12,y:10}),false);
 assert.ok(loadCampaign(progress(s)).witch.ties.has('bell'));
});
test('the south loop clears Butter’s head without changing cross-lane timing or the catch endpoint',()=>{
 for(const deck of [DECKS.bell,DECKS.secretNorth]){
  const {s,open,close}=setup(deck,'high');
  for(const [clock,expected] of [[open-.001,false],[open+.001,true],[close-.001,true],[close+.001,false]]){
   s.clock=clock;assert.equal(ropeTarget(s).aligned,expected);
  }
  s.clock=(open+close)/2;
  const p=ringPoint(s,deck,'high');assert.ok(s.p.y-p.y>=1.3);
  use(s);assert.deepEqual(lastThrow(s).to,p);
 }
});

test('two deliberate taps secure the real cleat without waiting for a second cast cooldown',()=>{
 for(const deck of Object.values(DECKS))for(const end of ['low','high']){
  for(const second of [use,interact])for(const delay of [.08,.16,.225,.295,.4]){
   const {s,open,close}=setup(deck,end);
   s.clock=(open+close)/2;
   const start=s.clock;
   assert.equal(use(s),true);assert.ok(s.tether);
   assert.equal(s.witch.ties.size,0);
   wait(s,delay);
   assert.equal(s.witch.ties.size,0);
   second(s);
   if(delay<.13){
    assert.ok(s.tether?.tieFace);assert.equal(s.witch.ties.size,0);
    const restored=loadCampaign(progress(s));
    assert.ok(!restored.tether);assert.ok(!restored.witch.ties.has(deck.id));
   }
   wait(s,.19);
   assert.ok(s.witch.ties.has(deck.id),[deck.id,end,second.name,delay].join('/'));
   assert.equal(s.events.filter(e=>e.type==='throwRope').length,1);
   const knots=s.events.filter(e=>e.type==='knot');
   assert.equal(knots.length,1);assert.ok(knots[0].t>=start+.13-1e-8);
   assert.deepEqual(knots[0].at,cleat(deck,end));
   assert.equal(s.events.filter(e=>e.type==='chime').length,['bell','reeds'].includes(deck.id)?1:0);
   assert.ok(!s.tether);
  }
 }
});
test('the second input cannot be the same cast, escape the bank or survive an interruption',()=>{
 for(const mode of ['same','press','move','swap','turn','hurt','post']){
  const {s}=setup();
  const finger=ringPress(s);
  assert.ok(use(s));
  if(mode==='same')assert.equal(use(s),false);
  else{
   wait(s,.073);
   if(mode==='press')assert.equal(use(s,finger),false);
   else{
    if(mode==='post')s.p={x:13,y:11};
    use(s);
    if(mode==='move')s.turn={face:'right',source:1};
    if(mode==='swap')equip(s,'sword');
    if(mode==='turn')s.face='left';
    if(mode==='hurt')s.recoveryUntil=s.clock+.3;
   }
  }
  wait(s,.2);
  assert.equal(s.witch.ties.size,0,mode);
  assert.equal(s.events.filter(e=>e.type==='knot').length,0);
  assert.equal(s.tether?.tieFace,undefined);
 }
});

test('a moving loop can enter the thrown lasso in flight, only within the actual travel time',()=>{
 for(const deck of Object.values(DECKS))for(const end of ['low','high']){
  for(const seconds of [.005,.074,.129,.131,.20,.42]){
   const {s,open}=setup(deck,end);
   s.clock=open-seconds;
   assert.equal(ropePrompt(s).aligned,false);
   const p=ringPoint(s,deck,end),start=s.clock;
   use(s);
   const hit=seconds<RING_TRAVEL;
   assert.equal(lastThrow(s).hit,hit);
   assert.equal(!!s.tether,hit);
   if(!hit)continue;
   const target=lastThrow(s).to;
   assert.ok(s.tether.lead);
   assert.deepEqual(p,ringPoint(s,deck,end));
   for(const t of [.019,.052,.097,.13]){
    wait(s,start+t-s.clock);
    const moving=deckOffset({...s,tether:null},deck);
    assert.ok(Math.abs(deckOffset(s,deck)-moving)<1e-8);
   }
   const at=ringPoint(s,deck,end);
   assert.ok(Math.hypot(at.x-target.x,at.y-target.y)<1e-8);
   assert.ok(!s.witch.ties.has(deck.id));
   assert.ok(!loadCampaign(progress(s)).tether);
   wait(s,.29);
   assert.ok(Math.abs(deckOffset(s,deck))<1e-8);
   assert.equal(s.witch.ties.size,0);
   use(s);assert.ok(s.witch.ties.has(deck.id));
  }
 }
});

test('the same offset moving out of reach stays a miss without an actual lit touch',()=>{
 const {s,close}=setup();
 s.clock=close+.04;
 use(s);
 assert.equal(lastThrow(s).hit,false);
 wait(s,.75);
 assert.equal(s.tether,null);
 assert.equal(s.witch.ties.size,0);
});
