import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {loadCampaign,progress} from '../worldtree-journey.js';
import {SCENES} from '../worldtree-journey-world.js';
import {pickGold,stoneCapacity} from '../worldtree-journey-forage.js';
import {INSPECTOR} from '../worldtree-yard.js';
import {fieldNotices} from '../worldtree-field-notices.js';

const {first}=JSON.parse(readFileSync(new URL('fixtures/worldtree-g367-effects.json',import.meta.url)));
const [a,b,c]=['orchard-run','fruit-pit','fruit-fork'];
function show(s,body,duration=3.8){
 s.message=body;s.messageUntil=s.clock+duration;s.notice++;
}
function drop(s,id,sweet=false,pulled=false){
 s.purse.drops.set(id,{...s.p});
 s.cleared.add(id);s.patrolDown.add(id);
 if(sweet)s.purse.treats.add(id);
 pickGold(s,SCENES[s.scene],show,pulled?new Set([id]):null);
}
test('a return, direct pickup and sweep share real receipts while keeping each contact, cap and save separate',()=>{
 for(const room of [0,1,4,6])for(const hp of [4,5]){
  const s=loadCampaign({...first,hp});
  s.purse.stones=stoneCapacity(s)-room;
  drop(s,a,true,true);
  assert.equal(s.purse.gold,1);
  assert.equal(s.lastPickup.gold,1);
  s.clock=.93;
  const firstMark=s.events.find(e=>e.type==='coin');
  s.events.length=0; // pickup effect is already gone, the receipt is still up
  drop(s,b,false,false);
  assert.equal(s.lastPickup.gold,3);
  s.clock+=.21;drop(s,c,true,true);
  const marks=[firstMark,...s.events.filter(e=>e.type==='coin')];
  assert.deepEqual(marks.map(e=>e.gold),[1,2,1]);
  assert.deepEqual(marks.map(e=>e.health),[5-hp,0,0]);
  assert.equal(marks.reduce((n,m)=>n+m.ammo,0),room);
  assert.equal(s.message,'골드 +4'+(hp<5?' · 사탕으로 체력 +1':'')+(room?' · 짱돌 +'+room:''));
  const saved=progress(s),resume=loadCampaign(saved);
  assert.equal(resume.purse.gold,4);assert.equal(resume.hp,5);
  assert.equal(resume.purse.stones,stoneCapacity(s));
  assert.equal(saved.lastPickup,undefined);assert.equal(resume.lastPickup,undefined);
  assert.equal(resume.message,'');
  const notice=s.notice;pickGold(s,SCENES[s.scene],show);
  assert.equal(s.notice,notice);
  assert.equal(s.purse.paid.size,3);
 }
});

test('the sweep does not hijack a conversation, a treasure or a mechanism between payouts',()=>{
 for(const pulled of [true,false])for(const text of ['겨우살이　“버터!”','수의 획득','시간문이 멎었다.']){
  const s=loadCampaign(first);
  drop(s,a,false,true);
  s.clock+=.28;show(s,text);
  const turn=s.notice;
  s.clock+=.27;drop(s,b,false,pulled);
  assert.equal(s.purse.gold,3);
  assert.equal(s.message,text);assert.equal(s.notice,turn);
  s.clock=s.messageUntil+.01;drop(s,c,false,pulled);
  assert.equal(s.message,'골드 +1 · 짱돌 +2');
 }
 for(const text of ['에르핀　“버터!”','활을 얻었다.']){
  const s=loadCampaign(first);
  show(s,text);
  if(text.startsWith('활'))s.events.push({type:'acquire',id:'bow',t:s.clock});
  drop(s,a,true);
  assert.equal(s.message,text);
  assert.equal(s.purse.gold,1);assert.equal(s.lastPickup,undefined);
 }
});

test('a timed-out or other-room result never contributes to the new sum',()=>{
 for(const cause of ['time','scene','notice']){
  const s=loadCampaign(first);
  drop(s,a);
  if(cause==='time')s.clock=s.messageUntil;
  if(cause==='scene')s.lastPickup.scene='hub';
  if(cause==='notice'){show(s,'조사');s.clock=s.messageUntil;}
  drop(s,c);
  assert.equal(s.purse.gold,2);assert.equal(s.message,'골드 +1 · 짱돌 +2');
 }
});

test('a heart in the grass and a sweet share the real healing total; a battery keeps its written explanation',()=>{
 const s=loadCampaign({...first,hp:3});
 const leaf=SCENES[s.scene].props.find(b=>b.reward==='heart');
 s.p={x:leaf.x,y:leaf.y};s.purse.cut.add(leaf.id);
 pickGold(s,SCENES[s.scene],show);
 assert.equal(s.hp,4);assert.equal(s.message,'체력 +1');
 s.clock+=.1;drop(s,a,true,true);
 assert.equal(s.hp,5);assert.equal(s.message,'골드 +1 · 체력 +2 · 짱돌 +2');
 const yard=loadCampaign(first);yard.scene='switchyard';drop(yard,INSPECTOR);
 assert.match(yard.message,/골드 \+2.*축전지/);assert.equal(yard.lastPickup,undefined);
});

test('health growth still takes precedence over a matching pickup, including after a pause',()=>{
 const s=loadCampaign(first);drop(s,a);
 const title={},body={},part={};
 const element={dataset:{},querySelector:q=>q==='[data-notice-body]'?body:q==='[data-notice-title]'?title:part};
 const notice=fieldNotices(element,()=>assert.fail('unexpected icon'));
 s.events.push({type:'vigor',t:0});
 notice.show(s,s.message,false);
 assert.equal(title.textContent,'최대 체력 +1');assert.match(body.textContent,/골드 \+1/);
 notice.show(s,s.message,true);assert.equal(element.hidden,true);
 notice.show(s,s.message,false);assert.equal(element.hidden,false);
 assert.equal(title.textContent,'최대 체력 +1');
});
