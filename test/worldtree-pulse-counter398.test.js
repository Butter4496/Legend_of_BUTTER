import test from 'node:test';
import assert from 'node:assert/strict';
import {game,progress,loadCampaign,tick,pressAttack} from '../worldtree-journey.js';
import {dodge,DODGE} from '../worldtree-dodge.js';
import {releasePair} from '../worldtree-patrol.js';
import {STAFF} from '../worldtree-strikes.js';

function practice({face='up',blade=false,dt=.025,campaign=true}={}){
 const owned=blade?['staff','bow','sword']:['staff'];
 const s=game({v:1,scene:'works',p:{x:17,y:10},face,owned,intro:3,
  equipped:owned.at(-1),dungeons:campaign?{earned:owned.slice(1)}:undefined},{campaign});
 const drone=s.foes.find(f=>f.kind==='drone'),other=s.foes.find(f=>f.id==='yard');
 s.foes=[drone];
 Object.assign(drone,{face:'down',phase:'strike',since:0,until:12,tip:{...s.p},targets:[{...s.p}]});
 releasePair(s,drone,0);
 const shot=s.pulses[0],hit=shot.start+shot.duration;
 const all=new Set(),events=id=>[...all].filter(e=>e.type===id);
 function to(t,hold=false){
  while(t-s.clock>1e-8){
   tick(s,Math.min(t-s.clock,dt),null,hold,hold);
   for(const e of s.events)all.add(e);
  }
 }
 function evade(){
  to(hit-.135);assert.ok(dodge(s));assert.ok(pressAttack(s,true));
  to(hit+1e-6);assert.equal(events('dodgeSlip').length,1);
  assert.equal(s.dodge.attacker,undefined);
 }
 return {s,drone,other,hit,to,evade,events};
}

test('one aimed counter answers the original drone after the actual wind and flight, without giving free perfect timing',()=>{
 for(const blade of [false,true])for(const dt of [1/120,1/60,1/25,.1]){
  const {s,drone,hit,to,events,evade}=practice({dt,blade});
  const hp=s.hp,stones=s.purse.stones;
  s.charms.owned.add('feather');s.charms.worn='feather';
  evade();
  const start=s.melee.start;
  assert.equal(s.melee.weapon,blade?'sword':'staff');
  to(start+STAFF.wind-.002);
  assert.ok(!s.acorn&&!s.dodge.answer);
  to(start+STAFF.wind+.001);
  const f=s.acorn.flight;
  assert.ok(f.end>hit+.25);
  assert.equal(f.id,drone.id);
  assert.equal(f.start,start+STAFF.wind);
  assert.equal(f.reply,s.dodge.start);
  assert.equal(events('acornBat').length,1);
  assert.equal(events('acornBat')[0].crisp,false);
  to(f.end-.001);
  assert.equal(drone.hp,3);assert.ok(!s.dodge.answer);
  assert.equal(s.dodge.returnedAt,undefined);
  to(f.end+.001);
  assert.equal(drone.hp,2);assert.equal(s.dodge.answer.t,f.end);
  assert.equal(s.dodge.returnedAt,f.end);
  assert.equal(events('foeHit')[0].t,f.end);
  assert.equal(events('acornHit')[0].t,f.end);
  assert.equal(events('pulseLand').length,2);
  to(hit+2);
  assert.equal(s.hp,hp);assert.equal(s.purse.stones,stones);
  assert.equal(s.purse.gold,0);
  assert.equal(drone.hp,2);assert.ok(!s.acorn);
  assert.equal(events('dodgeSlip').length,1);
  assert.equal(events('acornBat').length,1);
 }
});

test('turning away, a miss, no press, a late press, another body or a protected shooter cannot earn a free return',()=>{
 for(const reason of ['early','late','no-attack','facing','body','dead','guardian','sentry','warden','protected','far','classic']){
  const {s,drone,other,hit,to,events,evade}=practice({face:reason==='facing'?'down':'up',campaign:reason!=='classic'});
  if(reason==='early'){to(hit-.30);dodge(s);pressAttack(s);}
  else if(reason==='no-attack'||reason==='late'){
   to(hit-.12);dodge(s);to(hit+DODGE.counter+.05);
   if(reason==='late')pressAttack(s);
  }else evade();
  if(reason==='body'){
   Object.assign(other,{p:{x:17,y:8},phase:'rest',until:15});s.foes.unshift(other);
  }
  if(reason==='dead')drone.hp=0;
  if(reason==='far')drone.p={x:17,y:4};
  if(reason==='protected')drone.hurtUntil=s.clock+2;
  if(['guardian','sentry','warden'].includes(reason))drone[reason]=true;
  to(hit+1);
  assert.equal(events('acornBat').length,0,reason);
  assert.equal(events('acornHit').length,0,reason);
  assert.ok(!s.dodge?.answer,reason);
  assert.equal(s.face,reason==='facing'?'down':'up',reason);
 }
});

test('a physically held reply finishes the rally once, and reloading restores neither a free projectile nor extra pay',()=>{
 for(const dt of [1/90,1/40,.1]){
  const {s,drone,hit,to,events,evade}=practice({dt});
  const hp=s.hp;evade();to(hit+.185,true);
  const mid=loadCampaign(JSON.parse(JSON.stringify(progress(s))));
  assert.ok(!mid.acorn&&!mid.dodge&&!mid.melee&&!mid.pulses.length);
  assert.equal(mid.purse.gold,0);
  to(hit+2.2,true);
  assert.equal(events('acornHit').length,3);assert.equal(events('foeDown').length,1);
  assert.equal(events('dodgeSlip').length,1);
  assert.equal(drone.hp,0);assert.equal(s.hp,hp);
  assert.equal(s.purse.gold,2);assert.equal(s.purse.stones,8);
  const record=JSON.parse(JSON.stringify(progress(s))),again=loadCampaign(record);
  assert.equal(again.purse.gold,s.purse.gold);
  for(let i=0;i<16;i++)tick(again,.1);
  assert.equal(again.purse.gold,s.purse.gold);
  assert.equal(again.purse.drops.size,0);
 }
});
