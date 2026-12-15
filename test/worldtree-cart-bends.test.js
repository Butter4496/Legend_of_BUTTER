import test from 'node:test';
import assert from 'node:assert/strict';
import {blocked,game,interact,progress,walk,tick} from '../worldtree-journey.js';
import {journalEntry} from '../worldtree-itinerary.js';
import {leadingRoad,roadMarks,staffBearing} from '../worldtree-waymarks.js';

function visit(scene,x,y,extra={}){
 return game({v:1,scene,p:{x,y},face:'up',owned:['staff'],equipped:'staff',...extra},{campaign:true});
}
for(const [scene,post,turn,exit] of [
 ['freightCut',[10,10],[12,12],'works'],
 ['works',[12,5],[19,6],'entry']
]){
 test(scene+' uses a local landmark without painting the right turn or naming it in the journal',()=>{
  const s=visit(scene,...post),saved=progress(s),arm=roadMarks[scene].find(a=>a.door.to===exit);
  assert.equal(arm.door.to,exit);
  assert.equal(arm.face,'right');
  interact(s);
  assert.match(s.message,/→ 동쪽.*발굴/);
  assert.equal(leadingRoad(s),null);
  assert.equal(staffBearing(s),null);
  const page=journalEntry(s);assert.ok(page.field);assert.equal(page.side,null);
  assert.doesNotMatch(page.task.title,/황금색|오른쪽|남쪽|계단|내려가/);
  assert.equal(page.task.x,undefined);
  assert.deepEqual(progress(s),saved);
  const [tx,ty]=turn;
  assert.equal(arm.marks,undefined);
  assert.equal(blocked(s,{x:tx,y:ty}),false);
  // The physical turn still works even with no wayfinding overlay.
  for(const [face,steps] of [['down',ty-s.p.y],['right',tx-s.p.x],['down',arm.door.y-ty]]){
   for(let i=0;i<steps;i++){
    assert.ok(walk(s,face),scene+' '+face+' '+JSON.stringify(s.p));
    for(let j=0;j<10;j++)tick(s,1/60);
   }
  }
  assert.equal(s.scene,exit);
 });
}
test('the return journey does not direct the player back down the excavation shaft',()=>{
 const s=visit('works',12,5,{owned:['staff','bow'],returned:true,latches:['main']});
 assert.equal(leadingRoad(s),null);
 assert.ok(roadMarks.works.find(a=>a.door.to==='millRace'));
 const back=visit('freightCut',10,11,{owned:['staff','bow','sword'],returned:true,latches:['main']});
 assert.equal(leadingRoad(back),null);
 assert.ok(roadMarks.freightCut.every(a=>!a.marks));
});
