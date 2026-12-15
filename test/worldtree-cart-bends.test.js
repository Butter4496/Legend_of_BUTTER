import test from 'node:test';
import assert from 'node:assert/strict';
import {blocked,game,interact,progress,walk,tick} from '../worldtree-journey.js';
import {journalEntry} from '../worldtree-itinerary.js';
import {leadingRoad} from '../worldtree-waymarks.js';

function visit(scene,x,y,extra={}){
 return game({v:1,scene,p:{x,y},face:'up',owned:['staff'],equipped:'staff',...extra},{campaign:true});
}
for(const [scene,post,turn,exit,clue] of [
 ['freightCut',[10,10],[12,12],'works',/철교.*(남쪽|아래)/],
 ['works',[12,5],[19,6],'entry',/오른쪽.*선로.*계단/]
]){
 test(scene+' cart arm, sign text, journal and painted bend agree with the walkable lane',()=>{
  const s=visit(scene,...post),saved=progress(s),arm=leadingRoad(s);
  assert.equal(arm.door.to,exit);
  assert.equal(arm.face,'right');
  interact(s);
  assert.match(s.message,/→ 동쪽.*발굴/);
  assert.match(journalEntry(s).task.title,clue);
  assert.deepEqual(progress(s),saved);
  const [tx,ty]=turn;
  assert.ok(arm.marks.some(([x,y,face])=>x===tx&&y===ty&&face==='down'));
  for(const [x,y,face] of arm.marks){
   assert.equal(blocked(s,{x,y}),false);
   assert.equal(face,x===tx?'down':'right');
  }
  // Approach the lane below the solid post, then follow the marked turn.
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
 assert.equal(leadingRoad(s)?.door.to,'millRace');
 assert.equal(leadingRoad(s)?.marks,undefined);
 const back=visit('freightCut',10,11,{owned:['staff','bow','sword'],returned:true,latches:['main']});
 assert.equal(leadingRoad(back)?.door.to,'southwall');
 assert.equal(leadingRoad(back).marks,undefined);
});
