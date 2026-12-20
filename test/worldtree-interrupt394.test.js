import {test} from 'node:test';
import assert from 'node:assert/strict';
import {progress,loadCampaign,tick,slingOpeningNow,pressSling,aimedShot,pressAttack} from '../worldtree-journey.js';
import {canBat,canWindBat,catchAt,offerInterrupt,sweetSpot} from '../worldtree-acorn.js';
import {parries,linkTrial,linkRun} from '../worldtree-link-practice.js';
import {parryLesson} from '../worldtree-parry.js';
import {dodge} from '../worldtree-dodge.js';

const frames=[1/120,1/60,1/30,.065,.12];
function yard(dt=1/60,guide=false,l=parries[guide?0:1]){
 const s=linkRun(l),lesson=parryLesson(l),all=new Set();
 let mark;
 const drone=s.foes.find(e=>e.id===l.interrupt);
 function pass(t,held=false){
  while(t>1e-8&&!lesson.waiting){
   const n=Math.min(t,dt);tick(s,n,null,held);t-=n;
   for(const e of s.events)all.add(e);
   mark=lesson.update(s,held);
  }
 }
 function until(check){
  const t=s.clock+2.5;
  while(!lesson.waiting&&s.clock<t&&!check())pass(dt);
  assert.ok(check(),'yard stalled at '+s.clock);
 }
 function tap(cmd){
  lesson.start(s,cmd);
  return cmd==='shoot'?pressSling(s):cmd==='dodge'?dodge(s):pressAttack(s,true);
 }
 return {s,drone,pass,until,tap,lesson,get mark(){return mark;},events:type=>[...all].filter(e=>e.type===type)};
}

test('staff only, one timed stone and two real strikes defeat the shooter without firing its pair',()=>{
 assert.equal(linkTrial('link-parry'),parries[0]);
 for(const dt of frames)for(const guided of [true,false]){
  const {s,drone,lesson,until,tap,pass,events}=yard(dt,guided);
  assert.deepEqual(s.owned,['staff']);
  const hp=s.hp,shots=s.purse.stones;
  until(()=>slingOpeningNow(s));
  assert.ok(drone.locked);assert.equal(lesson.waiting,guided);
  const saved=progress(s);
  for(let i=0;i<10;i++)assert.ok(slingOpeningNow(s));
  assert.deepEqual(progress(s),saved);assert.equal(s.shotAt,-5);
  assert.ok(tap('shoot'));assert.ok(!slingOpeningNow(s));
  until(()=>!!s.acorn);assert.equal(s.acorn.interrupt,s.shotAt);
  assert.equal(drone.hp,2);assert.equal(events('slingImpact').length,1);
  assert.equal(events('slingImpact')[0].counter,true);assert.deepEqual(events('slingImpact')[0].hull,drone.p);
  assert.equal(s.purse.stones,shots-1);
  for(let i=1;i<=2;i++){
   until(()=>guided?lesson.waiting:canBat(s)&&s.clock>=catchAt(s.acorn)-.04);
   assert.ok(sweetSpot(s.acorn,s.clock));
   const t=s.clock;if(guided){pass(5);assert.equal(s.clock,t);}
   assert.ok(tap('attack'));
   assert.equal(lesson.round.hits.length,i-1);
   until(()=>lesson.round.hits.length===i);
   assert.equal(drone.hp,2-i);assert.equal(s.purse.gold,0);
  }
  pass(1);
  assert.equal(lesson.round.won,true);assert.equal(lesson.round.clean,2);
  assert.equal(events('acornHit').length,2);assert.equal(events('dronePulse').length,0);
  assert.equal(s.hp,hp);assert.equal(s.purse.gold,2);assert.equal(s.purse.stones,shots+1);
  assert.equal(events('coin').length,1);
 }
});

test('the guide checks the first target, facing, cover, armour, remaining ammo and the real flight time',()=>{
 const {s,drone:d,until}=yard();
 until(()=>slingOpeningNow(s));
 for(const [field,value] of Object.entries({face:'down',aimFace:'right',turn:{face:'left'},watch:{},
  gauntlet:{},uros:{hp:1},relicBoss:{hp:1},hook:{},finisher:{},owned:[],attackReady:3,
  shotReady:2,secretCaughtUntil:3,recoveryUntil:3,motion:{exit:true}})){
  const old=s[field];s[field]=value;
  assert.equal(slingOpeningNow(s),false,field);s[field]=old;
 }
 for(const override of [{hp:1},{sentry:true},{guardian:true},{warden:true},{kind:'guard',face:'down'},
  {hurtUntil:3},{locked:false},{until:s.clock+.093},{phase:'strike'}]){
  const keep={...d};Object.assign(d,override);
  assert.equal(slingOpeningNow(s),false,JSON.stringify(override));
  Object.assign(d,keep);for(const k of Object.keys(override))if(!(k in keep))delete d[k];
 }
 const n=s.purse.stones;s.purse.stones=0;assert.equal(slingOpeningNow(s),false);s.purse.stones=n;
 const near=s.foes[0],at=near.p;near.p={x:17,y:9};
 assert.equal(slingOpeningNow(s),false,'a body screens the drone');near.p=at;
 d.p={x:17,y:4};assert.equal(slingOpeningNow(s),false,'past the end of the shot');
 d.p={x:17,y:7};s.face='left';s.aimFace='up';
 assert.ok(slingOpeningNow(s));
 delete s.aimFace;assert.ok(aimedShot(s,'up'));until(()=>!!s.acorn);
 assert.equal(s.acorn.side,'up');
});

test('an early shot, a late shot, a miss, a rejected hit and a lethal shot earn no volley',()=>{
 for(const how of ['early','late','miss','immune','lethal']){
  const {s,drone,pass,tap,events,lesson}=yard();
  pass(how==='early'?.73:how==='late'?1.64:1.2);
  if(how==='miss')s.face='right';
  if(how==='immune')drone.hurtUntil=3;
  if(how==='lethal')drone.hp=1;
  assert.equal(slingOpeningNow(s),false);
  assert.ok(tap('shoot'));pass(.36);
  assert.ok(!s.acorn);assert.equal(events('slingImpact')[0].counter,false);
  assert.equal(lesson.round.won,false);assert.equal(lesson.round.hits.length,0);
  assert.equal(s.purse.gold,0);
 }
});

test('one early fresh press can be queued, while dodging cancels it and auto-repeat never plays a return',()=>{
 for(const how of ['early','cancel','held','wait','too-soon']){
  const {s,drone,pass,tap,events,lesson}=yard();
  pass(1.2);assert.ok(tap('shoot'));pass(how==='too-soon'?.17:.32);
  assert.equal(canWindBat(s),how!=='too-soon');
  if(!['held','wait'].includes(how)){
   assert.ok(tap('attack'));
   assert.equal(!!s.buffer?.bat,how!=='too-soon');
   if(how==='cancel')assert.ok(dodge(s));
  }
  pass(1.6,how==='held');
  assert.equal(events('acornBat').length,how==='early'?1:0,how);
  assert.equal(drone.hp,how==='early'?1:2);
  assert.equal(s.purse.gold,0);
  if(how==='held')assert.equal(lesson.round.reason,'hold');
  if(how==='early')assert.deepEqual(lesson.round.timing,['early']);
 }
});

test('an existing return owns its clock, and knot damage still belongs to a hand weapon',()=>{
 const {s,drone,pass,tap,until,events}=yard();
 s.charms.worn='knot';pass(1.2);tap('shoot');pass(.20);
 const r=s.acorn;assert.ok(drone.knotUntil>s.clock);
 offerInterrupt(s,s.foes[0],s.p,{from:s.p,t:s.clock});assert.equal(s.acorn,r);
 until(()=>canBat(s));tap('attack');pass(.5);
 assert.equal(drone.hp,1);assert.ok(drone.knotUntil>s.clock);
 assert.ok(!events('foeHit').some(e=>e.knot));
 assert.equal(events('acornHit').length,1);
});

test('an old campaign can resume throughout an interruption without extra loot, a pending hit or a lesson',()=>{
 const {s,until,pass,tap}=yard();
 for(const advance of [()=>pass(1.2),()=>{tap('shoot');pass(.04);},()=>pass(.31),
  ()=>{tap('attack');pass(.22);},()=>until(()=>canBat(s)),
  ()=>{tap('attack');until(()=>!!s.acornPull);},()=>pass(.5)]){
  advance();
  const record=JSON.parse(JSON.stringify(progress(s))),again=loadCampaign(record);
  assert.deepEqual(JSON.parse(JSON.stringify(progress(again))),record);
  assert.ok(!again.acorn&&!again.acornPull&&!again.pellet&&!again.buffer);
  assert.equal(again.purse.gold,s.purse.gold);
  assert.equal(again.purse.stones,s.purse.stones);
 }
});

function flank(dt,sword=false){
 const a=yard(dt,false,parries[2]);
 const {s,until,tap,drone}=a;
 if(sword)s.owned=['staff','bow','sword'];
 until(()=>a.mark?.cut);assert.ok(tap('shoot'));
 until(()=>canBat(s)&&s.clock>=catchAt(s.acorn)-.084);
 assert.equal(s.acorn.target,drone.id);
 assert.ok(tap('attack'));
 until(()=>a.mark?.evade);
 assert.equal(drone.hp,1);
 assert.equal(a.lesson.round.hits.length,1);
 return a;
}

test('counter the near rush and send the return back to the drone, with separate contact frames and prizes',()=>{
 assert.equal(linkTrial('link-parry-cross'),parries[2]);
 for(const dt of frames)for(const sword of [true,false])for(const pause of [dt,.08,.20]){
  const {s,drone,tap,lesson,pass,until,events}=flank(dt,sword);
  const hp=s.hp,stones=s.purse.stones;
  assert.ok(tap('dodge'));pass(pause);
  assert.ok(tap('attack'));
  until(()=>s.acorn?.flight?.cross);
  const reply=s.acorn.flight;
  const [first,last]=events('acornBat');
  assert.equal(first.cross,undefined);assert.equal(last.cross,true);
  assert.equal(last.beat,2);
  assert.equal(last.t,events('foeDown').find(e=>e.id===parries[2].cross).t);
  assert.equal(reply.id,drone.id);assert.equal(reply.cross,'right');
  assert.equal(drone.hp,1);assert.equal(lesson.round.won,false);
  until(()=>lesson.round.ended);
  assert.ok(lesson.round.won);assert.equal(drone.hp,0);
  const hit=events('acornHit')[1];assert.equal(hit.t,reply.end);
  assert.equal(hit.cross,true);assert.ok(hit.t>last.t);
  pass(1);
  assert.equal(events('coin').length,2);
  assert.equal(events('foeDown').length,2);
  assert.equal(events('acornBat').length,2);
  assert.equal(s.hp,hp);assert.equal(s.purse.gold,3);assert.equal(s.purse.stones,stones+4);
 }
});

test('a hold, a missed dodge, a spent return and an uncatchable shooter cannot win the flank',()=>{
 for(const mode of ['held','miss','expired','guarded','absent']){
  const {s,drone,tap,lesson,pass,events}=flank(1/60);
  if(mode==='miss')pass(.29);
  else assert.ok(tap('dodge'));
  pass(.15);
  if(mode==='guarded')drone.warden=true;
  if(mode==='absent')drone.hp=0;
  if(mode==='expired')s.acorn.until=s.clock;
  if(mode!=='held')tap('attack');
  pass(1.5,mode==='held');
  assert.equal(lesson.round.won,false,mode);
  assert.ok(!events('acornBat').some(e=>e.cross),mode);
  assert.ok(!events('acornHit').some(e=>e.cross),mode);
  assert.ok(s.purse.gold<=1,mode);
 }
});

test('reloading during a cross never resumes a counter or duplicates a prize',()=>{
 const {s,tap,pass,until}=flank(1/60);
 tap('dodge');pass(.09);tap('attack');
 for(const advance of [()=>pass(.02),()=>until(()=>s.acorn?.flight?.cross),
   ()=>until(()=>s.foes.find(e=>e.id===parries[2].interrupt).hp===0),()=>pass(.4)]){
  advance();
  const record=JSON.parse(JSON.stringify(progress(s))),again=loadCampaign(record);
  assert.deepEqual(JSON.parse(JSON.stringify(progress(again))),record);
  assert.ok(!again.acorn&&!again.acornPull&&!again.dodge&&!again.buffer);
  const gold=again.purse.gold;
  tick(again,.5);assert.equal(again.purse.gold,gold);
 }
});
