import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {tick,pressAttack,pressDirection,progress,loadCampaign,chainTarget} from '../worldtree-journey.js';
import {linkRun,linkTrial} from '../worldtree-link-practice.js';
import {chainLesson} from '../worldtree-chain-lesson.js';
import {CHAIN,seedRange,planChain} from '../worldtree-follow-through.js';
import {STAFF} from '../worldtree-strikes.js';

const begin=(which='chain')=>{
 const lesson=linkTrial('link-'+which),s=linkRun(lesson),drill=chainLesson(lesson);
 assert.ok(pressAttack(s,true));
 return {s,drill,events:new Set()};
};
function run(play,until,{dt=.02,pressed=true,hold=true,dir=null}={}){
 const {s,events,drill}=play;
 while(s.clock<until-1e-8){
  tick(s,Math.min(dt,until-s.clock),dir,pressed,hold);
  for(const e of s.events)events.add(e);
  play.check=drill.update(s,pressed&&hold);
 }
}
const events=(play,type)=>[...play.events].filter(e=>e.type===type);
const count=(play,type)=>events(play,type).length;
const where=s=>[s.scene,s.p.x,s.p.y];

test('G hold stays planted, finishes the real three encounters and collects every paid drop once',()=>{
 for(const dt of [.008,.016,.04,.084,.12])for(const name of ['chain','chain-fast','chain-bat']){
  const play=begin(name),{s}=play,at=where(s),stones=s.purse.stones,hp=s.hp;
  run(play,2.3,{dt});
  assert.equal(play.check.step,4,name+' at '+dt);
  assert.equal(play.check.won,true);assert.equal(play.check.waiting,false);
  assert.deepEqual(where(s),at);assert.equal(s.hp,hp);
  assert.ok(s.purse.stones>=stones);
  const swamp=name==='chain-bat';
  assert.equal(count(play,'seedShot'),swamp?1:CHAIN.limit);
  assert.equal(count(play,'chainHit'),swamp?1:CHAIN.limit);
  assert.ok(events(play,'chainHit').every(e=>e.ranged));
  assert.equal(count(play,'foeDown'),swamp?2:3);
  assert.equal(count(play,'shot'),0);
  assert.equal(s.purse.gold,swamp?3:4);
  assert.equal(count(play,'acornHit'),swamp?2:0);
  for(const e of events(play,'acornHit')){
   assert.equal(e.crisp,false);assert.equal(e.timing,'hit');
  }
  const saved=progress(s);
  run(play,3,{dt,pressed:false});
  assert.equal(s.purse.gold,saved.purse.gold);
  const restored=loadCampaign(saved);
  assert.ok(!restored.acorn);
  assert.equal(restored.purse.gold,s.purse.gold);
  assert.equal(restored.purse.drops.size,0);
 }
});

test('walk after the first shot to return both nuts without losing direction, gold or a hit',()=>{
 for(const dir of ['up','left','down'])for(const dt of [.008,.016,.04,.084,.12]){
  const play=begin('chain-bat'),{s}=play,at=where(s),hp=s.hp;
  run(play,.8,{dt});
  assert.equal(play.check.step,2);
  pressDirection(s,dir);
  run(play,2.75,{dt,dir});
  assert.notDeepEqual(where(s),at);
  assert.equal(s.face,dir);assert.equal(s.hp,hp);
  assert.equal(count(play,'seedShot'),1);
  assert.equal(count(play,'acornHit'),2,dir+' at '+dt);
  assert.ok(events(play,'acornHit').every(e=>!e.crisp&&e.timing==='hit'));
  assert.equal(play.check.won,true);assert.equal(s.purse.gold,3);
 }
});
test('steering before launch prevents a new shot, release mid-step cancels a pending automatic return',()=>{
 const early=begin('chain-bat');
 run(early,.25);
 pressDirection(early.s,'up');
 run(early,2,{dir:'up'});
 assert.equal(count(early,'seedShot'),0);
 for(const mode of ['release','manual']){
  const play=begin('chain-bat'),{s}=play;
  run(play,.8);pressDirection(s,'up');
  run(play,.89,{dir:'up'});
  assert.ok(s.motion&&s.acorn.opens<s.clock);
  assert.ok(s.acorn.press==null&&!s.buffer);
  run(play,2.7,{dir:'up',pressed:mode!=='release',hold:mode!=='manual'});
  if(mode==='release')assert.equal(count(play,'acornHit'),0);
  assert.equal(count(play,'seedShot'),1);
  assert.equal(play.check.won,false);
 }
});
test('knockout, recovery, physical release and first impact are distinct beats even in a long frame',()=>{
 const play=begin(),{s}=play;
 run(play,.68);assert.equal(count(play,'seedShot'),0);
 assert.equal(chainTarget(s,true)?.id,'orchard-run');
 run(play,.93,{dt:.12});
 assert.equal(s.acorn.flight.sling,'down');
 const {end,start,id}=s.acorn.flight;
 assert.ok(Math.abs(start-2*STAFF.recovery)<1e-8);
 run(play,end-.001,{pressed:false});
 assert.equal(count(play,'chainHit'),0);
 run(play,end+.22,{pressed:false});
 assert.equal(count(play,'chainHit'),1);
 assert.equal(events(play,'chainHit')[0].id,id);
 assert.ok(Math.abs(events(play,'chainHit')[0].t-end)<1e-7);
 run(play,2.3,{pressed:false});
 assert.equal(count(play,'seedShot'),1);
 assert.ok(s.foes.find(e=>e.id==='fruit-pit').hp>0);
});
test('release before the next shot, walking, and the optional manual setting all keep control',()=>{
 for(const mode of ['release','walk','manual','hurt']){
  const play=begin(),{s}=play;run(play,.69);
  if(mode==='walk')pressDirection(s,'left');
  if(mode==='hurt')s.events.push({type:'hurt',at:{...s.p},t:s.clock,life:.45});
  run(play,1.1,{pressed:mode!=='release',hold:mode!=='manual'});
  assert.equal(count(play,'seedShot'),0,mode);
 }
 const tap=begin();run(tap,.68);
 assert.ok(pressAttack(tap.s,true));assert.equal(tap.s.motion.chain,1);
 run(tap,1.17,{pressed:false});
 assert.equal(count(tap,'seedShot'),0);
 assert.equal(count(tap,'chainHit'),1);
 assert.deepEqual(tap.s.p,{x:7,y:9});
});
test('a fresh body, cover and a disappearing target cannot transfer a preselected hit to someone else',()=>{
 const play=begin(),{s}=play;run(play,.68);
 const mark=s.foes.find(e=>e.id==='orchard-run');
 const spare=s.foes.find(e=>e.id==='fruit-pit');
 spare.hp=0;
 assert.equal(planChain(s,p=>p.y===9,()=>true,true),null);
 assert.ok(seedRange>=3&&seedRange<4);
 for(const key of ['guardian','sentry','warden']){
  mark[key]=true;assert.equal(chainTarget(s,true),null,key);delete mark[key];
 }
 run(play,.94);
 const predicted=s.acorn.flight.id;
 assert.equal(predicted,mark.id);
 spare.p={x:7,y:9};spare.hp=1;spare.motion=null;
 run(play,1.09,{pressed:false});
 assert.equal(count(play,'chainHit'),0);
 assert.equal(spare.hp,1);assert.ok(mark.hp>0);
 const lost=begin();run(lost,.95);
 lost.s.foes.find(e=>e.id===lost.s.acorn.flight.id).hp=0;
 run(lost,1.15,{pressed:false});assert.equal(count(lost,'chainHit'),0);
});
test('the acorn and followup are transient, including a save taken just before the first hit',()=>{
 const play=begin();run(play,1.01);const saved=progress(play.s);
 assert.ok(play.s.acorn.flight);
 for(const k of ['acorn','lastMelee','chain','seed','holdLinks'])assert.ok(!(k in saved));
 const resumed=loadCampaign(saved);
 assert.deepEqual(progress(resumed),saved);assert.ok(!resumed.acorn);
 assert.equal(chainTarget(resumed,true),null);
 assert.deepEqual(saved.patrolDown,['fruit-fork']);
});
test('an empty room cannot prime a shot or consume stones by holding',()=>{
 const play=begin(),{s}=play;const stones=s.purse.stones;s.foes=[];
 run(play,3.1);
 assert.equal(count(play,'seedShot'),0);
 assert.equal(s.purse.stones,stones);assert.equal(s.purse.gold,0);
});

const {first}=JSON.parse(readFileSync(new URL('./fixtures/worldtree-g367-effects.json',import.meta.url)));
function wall(start,dt){
 const s=loadCampaign({...first,p:{x:7,y:8},face:'up'});
 const play={s,events:new Set(),drill:{update(){}}};
 run(play,start,{dt,pressed:false});
 assert.ok(pressAttack(s,true));
 return play;
}
test('the orchard patrol stepping back on the recovery frame does not demand another tap',()=>{
 for(const dt of [.008,.016,.025,.04,.084,.12])for(const start of [.2,.25,.32,.343,.36,.37,.40,.48,.57]){
  const play=wall(start,dt),{s}=play,stones=s.purse.stones,hp=s.hp;
  run(play,start+2.2,{dt});run(play,start+3,{pressed:false,dt});
  const sample='at '+start+' for '+dt;
  assert.deepEqual(events(play,'foeDown').map(e=>e.id),['fruit-fork','orchard-run','fruit-pit'],sample);
  assert.equal(count(play,'chainHit'),2,sample);
  assert.equal(s.purse.gold,first.purse.gold+4,sample);
  assert.deepEqual(s.p,{x:7,y:8},sample);
  assert.equal(s.hp,hp,sample);assert.ok(s.purse.stones>=stones);
 }
});
test('a retreat shot only replaces a held repeat at the same opponent, never a fresh input',()=>{
 for(const mode of ['turn','hurt','stop','other','manual','move','retreat']){
  const play=wall(.48,.02),{s}=play;
  run(play,.86);
  const target=s.foes.find(e=>e.id==='fruit-fork');
  assert.equal(target.hp,1);
  if(mode==='move')pressDirection(s,'right');
  if(mode==='turn')s.face='down';
  if(mode==='other')target.hurtAt+=.01;
  if(mode==='hurt')s.events.push({type:'hurt',t:s.clock,life:.45});
  run(play,1.19,{pressed:mode!=='stop',hold:mode!=='manual'});
  assert.equal(count(play,'seedShot'),mode==='retreat'?1:0,mode);
  assert.equal(count(play,'chainHit'),0,mode);
  if(mode==='retreat')assert.equal(target.hp,0);
 }
});

test('the visible acorn receipt adds the real payouts, without doubling the ledger or replacing a new message',()=>{
 for(const interrupt of [false,true]){
  const play=wall(.46,.025),{s}=play;
  while(!count(play,'coin')&&s.clock<2)run(play,s.clock+.02);
  assert.match(s.message,/^골드 \+1/);
  if(interrupt){s.message='겨우살이　“버터!”';s.notice++;s.messageUntil=s.clock+3;}
  run(play,2.95);
  const coins=events(play,'coin');
  assert.equal(s.purse.gold,first.purse.gold+4);
  assert.deepEqual(coins.map(e=>e.gold),[1,1,2]);
  const ammo=coins.reduce((sum,c)=>sum+c.ammo,0);
  assert.equal(s.message,interrupt?'겨우살이　“버터!”':'골드 +4 · 짱돌 +'+ammo);
 }
});
