import test from 'node:test';
import assert from 'node:assert/strict';
import {game,progress,loadCampaign,tick,pressAttack,pressSling,aimedShot,canAim} from '../worldtree-journey.js';
import {dodge} from '../worldtree-dodge.js';
import {wearCharm} from '../worldtree-charms.js';
import {startWatch,advanceWatch,watchCue,watchTempo,turnWatch,watchRecord,finishWatch} from '../worldtree-bread-watch.js';

const story=()=>loadCampaign({v:1,scene:'witch',p:{x:11,y:8},face:'left',owned:['staff'],hp:3,purse:{stones:1}});
const play=(s,interact=()=>{},dt=.025,limit=38)=>{
 for(let n=0;n<limit/dt&&!s.watch.result;n++){
  interact(s);tick(s,dt*watchTempo(s));advanceWatch(s);
 }
 return s.watch.result;
};
const guard=(s,byCue=false)=>{
 const e=s.foes[0],d=Math.abs(s.p.x-e.p.x)+Math.abs(s.p.y-e.p.y);
 const at=e.phase==='strike'?e.since:e.until;
 const near=(e.phase==='wind'||e.phase==='strike')&&at-s.clock<(d===3?-.105:.02);
 if(byCue?watchCue(s)==='dodge':near)dodge(s);
 if(s.dodge?.hit!=null&&!s.dodge.spent)pressAttack(s);
};

test('one shot, one true evasion, three directions, then a separate nine-wave personal best',()=>{
 let c=story();
 const original=progress(c);
 assert.equal('breadWatch' in original,false);
 for(let i=0;i<=3;i++){
  for(let pass=0;pass<2;pass++){
   const s=startWatch(game,i);
   if(i===0){
    assert.equal(play(s,()=>{},.1,12),null);
    assert.equal(s.hp,5);assert.equal(s.foes[0].hp,2);
    assert.ok(canAim(s));assert.ok(aimedShot(s,'down'));
   }
   assert.equal(play(s,s=>guard(s,i===1)),'win');
   assert.equal(s.hp,5);
   assert.deepEqual(s.p,{x:7,y:6});
   assert.equal(finishWatch(c,s),+(pass===0&&i<3));
   assert.equal(finishWatch(c,s),0);
   c=loadCampaign(progress(c));
   assert.equal(c.watchRecord.completed,Math.min(3,i+1));
   assert.equal(c.purse.gold,Math.min(3,i+1));
   const now=progress(c);
   delete now.breadWatch;
   now.purse.gold=original.purse.gold;now.purse.huntGold=original.purse.huntGold;
   assert.deepEqual(now,original);
  }
 }
 assert.equal(c.watchRecord.best,9);assert.equal(c.watchRecord.perfect,true);
 assert.ok(wearCharm(c,'bell',1));const saved=loadCampaign(progress(c));
 assert.equal(saved.charms.worn,'bell');assert.equal(saved.purse.gold,2);
});
test('a missed gesture gets a timing-specific retry, not credit for any other hit',()=>{
 const c=story(),old=progress(c);
 for(const [expected,act] of [
  ['empty',s=>pressSling(s)],
  ['swing',s=>pressAttack(s)],
  ['late',()=>{}],
  ['early',s=>{if(!s.dodge&&s.clock>1.15)dodge(s);}],
  ['miss',s=>{if(watchCue(s)==='dodge')dodge(s);}],
  ['lost',()=>{}]
 ]){
  const s=startWatch(game,expected==='empty'?0:expected==='lost'?2:1);
  assert.equal(play(s,act),expected);
  assert.equal(finishWatch(c,s),0);
  assert.deepEqual(progress(c),old);
 }
});
test('the slower guided cue works from 120 Hz through a long mobile frame, the real post stays full speed',()=>{
 for(const retries of [0,2])for(const dt of [1/120,1/60,.025,.05,.08,.1]){
  const s=startWatch(game,1,retries);
  assert.equal(play(s,t=>guard(t,true),dt),'win','frame '+dt);
  const full=startWatch(game,2);
  assert.equal(watchTempo(full),1);
  turnWatch(full,'left');assert.equal(full.face,'left');assert.deepEqual(full.p,s.p);
 }
});
test('bad or out-of-order records cannot mint a reward or advance a lesson',()=>{
 assert.deepEqual(watchRecord({completed:'3',best:9,perfect:true}),{completed:0,best:0,perfect:false});
 assert.deepEqual(watchRecord({completed:3,best:-1,perfect:true}),{completed:3,best:0,perfect:false});
 const c=story(),old=progress(c),later=startWatch(game,2);
 assert.equal(finishWatch(c,later),0);
 assert.equal(play(later,s=>guard(s)),'win');
 assert.equal(finishWatch(c,later),0);
 assert.deepEqual(progress(c),old);
});
