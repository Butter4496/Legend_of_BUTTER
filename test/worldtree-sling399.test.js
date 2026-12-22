import {test} from 'node:test';
import assert from 'node:assert/strict';
import {tick,pressSling,pressAttack,slingOpeningNow,progress,loadCampaign} from '../worldtree-journey.js';
import {slingReturn} from '../worldtree-acorn.js';
import {STAFF} from '../worldtree-strikes.js';
import {dodge} from '../worldtree-dodge.js';
import {linkRun,parries} from '../worldtree-link-practice.js';
import {parryLesson} from '../worldtree-parry.js';

const frames=[1/120,1/60,1/30,.065,.12];
function practice(dt=1/60,l=parries[1],assist=true){
 const s=linkRun(l),lesson=parryLesson(l),events=new Set();
 const drone=s.foes.find(e=>e.id===l.interrupt);
 let grip,mark;
 function run(t,stop=()=>false){
  while(t>1e-8&&!lesson.waiting&&!stop()){
   const step=Math.min(t,dt);t-=step;
   tick(s,step,null,false,false,grip);
   for(const e of s.events)events.add(e);
   mark=lesson.update(s,false,slingReturn(s,grip),assist);
  }
 }
 function shoot(){
  lesson.start(s,'shoot');
  grip=assist?{id:7,single:!!l.cross}:null;
  return pressSling(s,grip);
 }
 return {s,drone,lesson,shoot,run,events:type=>[...events].filter(e=>e.type===type),
  release(){grip=null;},get grip(){return grip;},get mark(){return mark;}};
}

test('one sustained gold sling input earns two real returns, one payment and no manual grades',()=>{
 for(const dt of frames)for(const lag of [0,.14,.40,.60,.82]){
  const {s,drone,lesson,shoot,run,events}=practice(dt);
  const {hp}=s,stones=s.purse.stones;
  run(2,()=>slingOpeningNow(s,true));
  assert.ok(!drone.locked&&!slingOpeningNow(s)&&slingOpeningNow(s,true));
  run(lag);assert.ok(slingOpeningNow(s,true));
  assert.ok(shoot());
  run(.20);assert.equal(drone.hp,2);assert.equal(s.purse.stones,stones-1);
  assert.equal(events('acornBat').length,0);
  run(4);
  assert.ok(lesson.round.won);assert.equal(lesson.round.clean,0);
  const bats=events('acornBat'),hits=events('acornHit');
  assert.equal(events('shot').length,1);
  assert.equal(events('slingImpact').length,1);assert.ok(events('slingImpact')[0].counter);
  assert.deepEqual(bats.map(e=>e.beat),[1,2]);
  assert.deepEqual(hits.map(e=>e.timing),['hit','hit']);
  assert.ok(bats[0].t<hits[0].t&&hits[0].t<bats[1].t&&bats[1].t<hits[1].t);
  assert.equal(events('dronePulse').length,0);assert.equal(events('coin').length,1);
  assert.equal(drone.hp,0);assert.equal(s.hp,hp);assert.equal(s.purse.gold,2);assert.equal(s.purse.stones,stones+1);
  assert.ok(Math.abs(s.lastMelee.start+STAFF.wind-bats[1].t)<1e-8);
 }
});

test('the assisted cue respects aim, screening, immunity and launch time, with the old window on manual',()=>{
 for(const how of ['before','late','manual','immunity','guard','screen','aim','stock','lethal']){
  const auto=how!=='manual',{s,drone,run,shoot,events}=practice(.01,parries[1],auto);
  run(how==='before'?.59:how==='late'?1.64:.74);
  if(how==='immunity')drone.hurtUntil=3;
  if(how==='guard')drone.warden=true;
  if(how==='screen')s.foes[0].p={x:17,y:9};
  if(how==='aim')s.face='right';
  if(how==='stock')s.purse.stones=0;
  if(how==='lethal')drone.hp=1;
  assert.equal(slingOpeningNow(s,auto),false,how);
  assert.equal(shoot(),how!=='stock');
  run(1.2);
  assert.ok(!s.acorn,how);assert.equal(events('acornBat').length,0,how);
  assert.equal(s.purse.gold,0);assert.equal(events('shot').length,how==='stock'?0:1);
 }
});

test('release, a different press with a recycled ID, and a reloaded save cannot play further catches',()=>{
 for(const delay of [.04,.22,.69,.84]){
  const a=practice(),{s,run,shoot,events}=a;
  run(.90);assert.ok(shoot());run(delay);
  if(s.acorn){
   assert.ok(slingReturn(s,a.grip));
   assert.ok(!slingReturn(s,{...a.grip}));
  }
  const save=JSON.parse(JSON.stringify(progress(s))),loaded=loadCampaign(save);
  assert.deepEqual(JSON.parse(JSON.stringify(progress(loaded))),save);
  assert.ok(!loaded.acorn&&!loaded.buffer&&!loaded.pellet&&!slingReturn(loaded,a.grip));
  a.release();run(2);
  assert.equal(events('acornBat').length,delay<.3?0:1);
  assert.equal(s.purse.gold,0);assert.equal(events('shot').length,1);
 }
});

test('the queued stone carries its own hold through reload, never a later press',()=>{
 for(const release of [true,false]){
  const a=practice(),{s,run,shoot,events,lesson}=a;
  run(.8);s.shotReady=s.clock+.06;
  assert.equal(shoot(),false);assert.equal(s.buffer.grip,a.grip);
  if(release)a.release();
  run(2.7);
  assert.equal(events('shot').length,1);
  assert.equal(events('acornHit').length,release?0:2);assert.equal(lesson.round.won,!release);
 }
});

test('only the guided opening waits in solo, and only a live dodge and a real counter win the flank',()=>{
 const guide=practice(.04,parries[0]);
 guide.run(3);assert.equal(guide.mark.cut,true);assert.ok(guide.lesson.waiting);
 assert.ok(guide.shoot());guide.run(3);assert.ok(guide.lesson.round.won&&!guide.lesson.waiting);
 for(const dt of frames)for(const delay of [0,.40,.76]){
  const a=practice(dt,parries[2]),{s,lesson,run,shoot,events}=a;
  run(3,()=>a.mark?.cut);run(delay);
  assert.ok(!lesson.waiting&&shoot());run(5);
  assert.ok(a.mark.evade&&lesson.waiting&&!a.mark.release);
  assert.ok(!slingReturn(s,a.grip));assert.equal(events('acornBat').length,1);
  const t=s.clock;run(4);assert.equal(s.clock,t);
  a.release();lesson.start(s,'dodge');assert.ok(dodge(s));run(1.5);
  assert.ok(a.mark.answer&&lesson.waiting);
  lesson.start(s,'attack');assert.ok(pressAttack(s,true));run(2);
  assert.ok(lesson.round.won);
  assert.equal(events('acornHit')[1].cross,true);assert.equal(s.purse.gold,3);
 }
});
