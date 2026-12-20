import {test} from 'node:test';
import assert from 'node:assert/strict';
import {game,loadCampaign,progress,tick,pressAttack,quickBow,use,previousTreasure} from '../worldtree-journey.js';
import {enterField,foePosition,hurtFoe} from '../worldtree-journey-combat.js';
import {battingRound} from '../worldtree-rally.js';
import {rallies,linkRun,linkTrial} from '../worldtree-link-practice.js';
import {advanceAcorn,canBat,canWindBat,catchAt,offerAcorn,sweetSpot,prizeArc} from '../worldtree-acorn.js';
import {dodge} from '../worldtree-dodge.js';
import {pickGold} from '../worldtree-journey-forage.js';
import {SCENES} from '../worldtree-journey-world.js';

const frames=[1/120,1/60,1/30,.07,.12];
function play(id='wind',dt=1/60){
 const l=linkTrial('link-'+id),s=linkRun(l),all=new Set(),round=l.move?battingRound(l):null;
 function pass(seconds,hold=false){
  while(seconds>1e-8){
   const step=Math.min(dt,seconds);seconds-=step;
   tick(s,step,null,hold);round?.update(s);
   for(const e of s.events)all.add(e);
  }
 }
 function tap(k){return ({X:use,C:previousTreasure,Z:s=>pressAttack(s,true),V:quickBow})[k](s);}
 function open(keys=l.keys){
  pass(.15);
  for(const key of keys){tap(key);pass(.15);}
 }
 const events=type=>[...all].filter(e=>e.type===type);
 function until(check){
  const end=s.clock+2;
  while(s.clock<end&&!check())pass(dt);
  assert.ok(check(),id+' stalled at '+s.clock);
 }
 function bat(beat,offset=0){
  until(()=>canBat(s)&&s.acorn.beat===beat-1);
  pass(catchAt(s.acorn)+offset-s.clock);
  assert.ok(canBat(s));assert.ok(tap('Z'));
  until(()=>events('acornHit').some(e=>e.beat===beat));
 }
 return {s,pass,tap,events,open,bat,until,all,round};
}

test('fresh attacks volley on three real contacts, with a finite home run and no free damage',()=>{
 for(const dt of frames)for(const offset of [0,-.145,.22]){
  const f=play('wind',dt),{s,open,bat,events,pass}=f;
  open();
  for(let n=1;n<=3;n++)bat(n,offset);
  assert.equal(s.acorn,null);
  assert.deepEqual(events('acornReady').map(e=>e.beat),[1,2,3]);
  const hits=events('acornHit'),swings=events('acornBat');
  assert.deepEqual(hits.map(e=>e.crisp),Array(3).fill(offset===0));
  const spent=[...f.all].filter(e=>e.cause==='acorn');
  assert.deepEqual(spent.map(e=>e.power),[1,1,2]);
  assert.equal(swings.length,3);
  for(const [i,hit]of hits.entries()){
   assert.equal(swings[i].t,events('staffSwing')[i+1].t);
   assert.ok(hit.t>swings[i].t);assert.equal(spent[i].t,hit.t);
   assert.deepEqual(hit.at,spent[i].at);
  }
  pass(.5);assert.equal(events('acornHit').length,3);
 }
});

test('sweet spot rewards the input frame with a faster, flatter return and respects the same damage',()=>{
 function send(offset){
  const f=play();f.open();f.bat(1,offset);
  return f.events('acornHit')[0].t-f.events('acornBat')[0].t;
 }
 assert.ok(send(0)<send(.2)*.8);
 for(const beat of [0,1,2]){
  const r={beat,start:7},c=catchAt(r);
  assert.ok(sweetSpot(r,c-.135)&&sweetSpot(r,c+.135));
  assert.ok(!sweetSpot(r,c-.136)&&!sweetSpot(r,c+.136));
 }
});

test('holding attack, whiffing, a late tap and a cancelled wind-up do not launch a volley',()=>{
 for(const hold of [false,true]){
  const f=play();f.open();f.pass(1.8,hold);
  assert.ok(!f.s.acorn);f.tap('Z');f.pass(.45);
  assert.equal(f.events('acornBat').length,0);assert.equal(f.events('acornHit').length,0);
  assert.equal(f.events('acornReady').length,1);
 }
 const f=play();f.tap('Z');f.pass(.7);assert.ok(!f.s.acorn);
 const a=play();a.open();a.until(()=>canBat(a.s));a.pass(.22);
 assert.ok(a.tap('Z'));a.pass(.045);assert.ok(dodge(a.s));a.pass(.22);
 assert.ok(!a.s.acorn);assert.equal(a.events('acornBat').length,0);
});

test('a tap on the approach may wind up, but only the normal contact can send the acorn',()=>{
 for(const dt of frames)for(const {id} of rallies){
  const f=play(id,dt),{s,open,until,pass,tap,events}=f;
  open();until(()=>s.acorn);
  const {opens}=s.acorn;
  pass(opens-.09-s.clock);
  assert.ok(!canBat(s)&&canWindBat(s),id+' / '+dt);
  const pressed=s.clock;
  assert.ok(tap('Z'));assert.equal(s.acorn.press,pressed);
  assert.ok(!canWindBat(s),'one tap per return');
  until(()=>events('acornHit').length===1);
  assert.ok(events('acornBat')[0].t>=opens);
  assert.ok([...events('staffSwing'),...events('swing')].some(e=>e.t===events('acornBat')[0].t));
  assert.equal(events('acornHit')[0].crisp,false,'a buffered swing cannot earn a late glint');
  assert.deepEqual(progress(loadCampaign(progress(s))),progress(s));
 }
});

test('no preloading before the approach or carrying a cancelled follow into a hold',()=>{
 const a=play();a.open();a.until(()=>a.s.acorn);a.pass(.055);
 assert.ok(!canWindBat(a.s));a.tap('Z');a.pass(.62,true);
 assert.equal(a.events('acornBat').length,0);
 const b=play();b.open();b.until(()=>b.s.acorn);
 b.pass(b.s.acorn.opens-.095-b.s.clock);
 assert.ok(canWindBat(b.s));b.tap('Z');
 assert.ok(b.s.lastMelee.follow&&b.s.acorn.press!=null);
 assert.ok(dodge(b.s));b.pass(.03);
 assert.ok(b.s.acorn&&b.s.acorn.press==null);
 b.pass(1.5,true);assert.equal(b.events('acornBat').length,0);
});

test('a banked row pays a single existing loot bundle and reloads safely on either side of payment',()=>{
 const f=play('silk'),{s,pass,tap,events}=f;
 f.open('XCXVZ');f.until(()=>canBat(s));
 assert.equal(s.purse.drops.size,2);assert.equal(events('acornReady').length,1);
 pass(.35);tap('Z');pass(.25);
 assert.equal(events('acornBank').length,1);assert.equal(s.acornPull.size,2);
 const [id,at]=s.purse.drops.entries().next().value;
 assert.notDeepEqual(prizeArc(s,id,at,s.p,false),at);
 assert.equal(prizeArc(s,id,at,s.p,true).lift,0);assert.equal(s.purse.gold,0);
 const saved=progress(s),load=loadCampaign(saved);
 assert.ok(!load.acorn&&!load.acornPull);
 assert.deepEqual(saved,progress(load));assert.equal(load.purse.drops.size,2);
 pass(.65);assert.equal(s.purse.gold,3);assert.equal(s.purse.drops.size,0);
 assert.deepEqual(events('coin').map(e=>e.gold),[3]);
 assert.deepEqual(progress(loadCampaign(progress(s))),progress(s));
});

test('rope, a prior pickup and a new room may cancel an in-flight payout without losing or duplicating it',()=>{
 const f=play('silk'),{s,pass,tap}=f;
 f.open('XCXVZ');f.until(()=>canBat(s));pass(.28);tap('Z');pass(.18);
 const [one,two]=[...s.acornPull.keys()];
 pickGold(s,SCENES[s.scene],()=>{},one);
 s.lootRope={id:two};
 advanceAcorn(s,s.p,()=>false,foePosition,hurtFoe,()=>assert.fail('double collection'));
 assert.ok(!s.acornPull);assert.ok(s.purse.drops.has(two));assert.ok(s.purse.paid.has(one));
 delete s.lootRope;pickGold(s,SCENES[s.scene],()=>{},two);pass(.5);assert.equal(s.purse.gold,3);
 const a=play();a.open();a.until(()=>canBat(a.s));a.tap('Z');a.pass(.20);
 assert.ok(a.s.acorn.flight);enterField(a.s);
 assert.ok(!a.s.acorn&&!a.s.acornPull);
});

test('armour, corners, new cover and an interrupted return cannot be bypassed by homing',()=>{
 for(const reason of ['wall','corner','guard','immune','hurt','out','guardian','sentry','warden']){
  const f=play(),{s,pass,tap}=f;f.open();f.until(()=>canBat(s));pass(.24);tap('Z');pass(.14);
  const flight=s.acorn.flight,target=s.foes.find(e=>e.id===flight.id),before=target.hp;
  const a=flight.origin;
  let solid=()=>false;
  if(reason==='wall')solid=p=>p.y===a.y+1;
  else if(reason==='corner'){
   target.p={x:a.x+2,y:a.y+2};
   solid=p=>p.x===a.x+1&&p.y===a.y;
  }else if(reason==='guard'){target.kind='guard';target.phase='wind';target.face='up';}
  else if(reason==='immune')target.hurtUntil=flight.end+.1;
  else if(reason==='hurt')s.events.push({type:'hurt',t:s.clock});
  else if(reason==='out')target.p={x:18,y:9};
  else target[reason]=true;
  s.clock=flight.end;
  advanceAcorn(s,s.p,solid,foePosition,hurtFoe,()=>{});
  assert.ok(!s.acorn,reason);assert.equal(target.hp,before,reason);
  assert.ok(!s.events.some(e=>e.type==='acornHit'),reason);
 }
});

test('ordinary melee, protected actors, challenge runs, bosses and legacy games do not give out acorns',()=>{
 const s=linkRun(linkTrial('link-wind')),e=s.foes[0];
 offerAcorn(s,e,e.p,{});assert.ok(!s.acorn);
 for(const flag of ['sentry','guardian','warden']){
  offerAcorn(s,{...e,[flag]:true},e.p,{combo:'wind'});assert.ok(!s.acorn);
 }
 for(const fake of [{watch:{}},{gauntlet:{}},{relicBoss:{hp:3}},{uros:{hp:2}},{hp:0},{motion:{exit:true}},{dungeons:null}]){
  const other={...s,...fake};offerAcorn(other,e,e.p,{combo:'wind'});assert.ok(!other.acorn);
 }
 for(const source of [{knot:true},{combo:'silk'},{combo:'reel'},{combo:'drive'},{combo:'light'},{combo:'shade'}]){
  const copy={...s};offerAcorn(copy,e,e.p,source);assert.ok(copy.acorn);
 }
 const legacy=game();assert.ok(!canBat(legacy));
});

test('every rally scores only confirmed hits, then leaves room for the last impact',()=>{
 for(const {id} of rallies)for(const dt of frames)for(const offset of [0,.19]){
  const {s,round,open,bat,pass}=play(id,dt);
  assert.ok(!round.started&&!round.ended);
  open();
  for(let i=1;i<=3;i++){
   bat(i,offset);
   assert.equal(round.hits.length,i);
   assert.equal(round.won,i===3);
   assert.equal(round.clean,offset===0?i:0);
   const snap=progress(s);
   round.update(s);round.update(s);
   assert.equal(round.hits.length,i);
   assert.deepEqual(progress(s),snap);
  }
  assert.ok(round.ended&&!round.settled(s));
  pass(.65);assert.ok(round.settled(s));
 }
});

test('a missed return, wrong opener or room exit ends only the current attempt',()=>{
 const f=play('rally');f.open();f.bat(1);f.pass(2,true);
 assert.ok(f.round.ended&&!f.round.won&&f.round.settled(f.s));
 assert.deepEqual(f.round.hits,[true]);
 const retry=play('rally');retry.open('Z');retry.pass(4.5);
 assert.ok(!retry.round.started&&retry.round.ended&&!retry.round.won);
 for(const l of rallies){
  const round=battingRound(l);
  const s={scene:l.scene,clock:1,events:[{type:'acornReady',combo:'other',t:1}],acorn:{beat:0,start:1}};
  round.update(s);assert.ok(!round.started);
  s.scene='witch';round.update(s);
  assert.ok(round.ended&&!round.won);
 }
});

test('the rally distinguishes holding, missing a return, a premature tap and the wrong opener',()=>{
 for(const reason of ['late','hold','early','setup']){
  const f=play('rally'),{round,s,pass,tap}=f;
  if(reason==='setup'){
   round.input(s,'attack',0);tap('Z');pass(1.2);
  }else{
   f.open();f.until(()=>s.acorn);
   if(reason==='early'){round.input(s,'attack',0);tap('Z');}
   while(!round.ended&&s.clock<3.5){
    tick(s,.03,null,reason==='hold');round.update(s,reason==='hold');
   }
  }
  assert.equal(round.reason,reason);
  const size=round.hits.length;
  round.update(s,true);assert.equal(round.reason,reason);assert.equal(round.hits.length,size);
 }
 const f=play('rally');f.open();
 for(const [i,offset] of [-.15,.04,.20].entries())f.bat(i+1,offset);
 assert.deepEqual(f.round.timing,['early','clean','late']);assert.equal(f.round.clean,1);
});

test('only a lethal third impact tosses a body and a nearby wall shortens the exit arc',()=>{
 for(const mode of ['open','wall','alive']){
  const f=play('rally'),{s,tap,pass,events}=f;
  f.open();f.bat(1);f.bat(2);
  assert.ok(events('acornHit').every(e=>!e.launch));
  f.until(()=>canBat(s));pass(catchAt(s.acorn)-s.clock);
  tap('Z');f.until(()=>s.acorn?.flight);
  const flight=s.acorn.flight,target=s.foes.find(e=>e.id===flight.id);
  if(mode==='alive')target.hp=3;
  s.clock=flight.end;
  const end=foePosition(target,s.clock),wall=p=>mode==='wall'&&p.x>Math.round(end.x);
  advanceAcorn(s,s.p,wall,foePosition,hurtFoe,()=>{});
  const hit=s.events.find(e=>e.type==='acornHit'&&e.beat===3);
  assert.ok(hit);assert.deepEqual(hit.at,end);
  if(mode==='alive'){
   assert.ok(!hit.launch);assert.equal(target.hp,1);assert.equal(target.phase,'stun');
  }else{
   assert.equal(hit.launch.id,target.id);
   const {dx,dy}=hit.launch;
   assert.ok(dx>0&&Math.abs(Math.hypot(dx,dy)-(mode==='wall'?.18:1))<1e-6);
   assert.deepEqual(target.p,end);
   const arc=prizeArc(s,target.id,s.purse.drops.get(target.id),s.p,false);
   assert.equal(arc.tuck,0);
   s.clock+=.3;
   const near=prizeArc(s,target.id,s.purse.drops.get(target.id),s.p,false);
   assert.ok(near.tuck>.75&&near.lift<7);
  }
 }
});
