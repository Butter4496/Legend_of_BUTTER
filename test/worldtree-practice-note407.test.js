import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {interact,loadCampaign,progress,snack} from '../worldtree-journey.js';
import {answer,trips,tripStory} from '../worldtree-promises.js';
import {chooseSpirit} from '../worldtree-spirits.js';
import {practiceNote} from '../worldtree-practice-note.js';
import {linkTrial} from '../worldtree-link-practice.js';
import returns from '../tools/worldtree-offline/returns.cjs';
import meetings from '../tools/worldtree-offline/meetings.cjs';

const json=file=>JSON.parse(readFileSync(new URL(file,import.meta.url),'utf8'));
const {first,ifrit}=json('./fixtures/worldtree-g367-effects.json');
const starts=returns(first);
function read(s,id,lesson){
 const before=progress(s);
 const card=practiceNote(s,id,lesson);
 assert.ok(card?.title&&card?.body,id+' needs its own note');
 assert.deepEqual(progress(s),before,id+' changed progress while opening Notes');
 return card;
}
for(const [key,t] of Object.entries(trips)){
 test('the '+key+' rehearsal follows its own letter and record',()=>{
  const id=key+'407',s=loadCampaign(starts[id]);
  if(key!=='cake'){
   assert.equal(read(s,id).body,t.ask);
   assert.equal(answer(s,t.id,key,false),true);
   assert.equal(read(s,id).body,t.again(1));
   assert.equal(read(s,id).later,1);
   assert.equal(answer(s,t.id,key,true),true);
  }
  const plan=read(s,id);
  assert.equal(plan.body,t.remind);assert.ok(!plan.kept);
  interact(s);
  const kept=read(s,id);
  assert.ok(kept.kept);assert.equal(kept.body,t.note);
  assert.equal(kept.later,0);assert.ok(!kept.choose);
  assert.deepEqual(read(loadCampaign(starts[id]),id).body,key==='cake'?t.remind:t.ask);
 });
}
for(const guest of ['naia','gabia','ifrit']){
 test('a new helper cannot replace '+guest+' on the rehearsal photograph',()=>{
  const s=loadCampaign(starts.cake407);
  assert.equal(read(s,'cake407').choose,true);
  chooseSpirit(s,guest);interact(s);
  const note=read(s,'cake407');
  assert.equal(note.guest,guest);
  assert.equal(note.body,tripStory(s,'cake').note);
  chooseSpirit(s,guest==='ifrit'?'naia':'ifrit');
  assert.deepEqual(read(s,'cake407'),note);
 });
}
test('sharing a bun and resting change the page in two distinct steps',()=>{
 const s=loadCampaign(starts.share407);
 const page=()=>read(s,'share407');
 assert.equal(page().title,'따끈한 우유빵');
 snack(s);assert.equal(page().title,'반쪽씩 나눈 빵');
 chooseSpirit(s,'gabia');assert.equal(page().choose,true);
 chooseSpirit(s,'ifrit');interact(s);assert.equal(page().title,'이프리트의 답례');
});
test('the lure page only reports hearing the pebble once a patrol actually heard it',()=>{
 const s=loadCampaign(starts.lure407),first=read(s,'lure407');
 s.purse.stones--;assert.deepEqual(read(s,'lure407'),first);
 s.foes[0].heardUntil=5;
 assert.equal(read(s,'lure407').title,'돌이 떨어진 곳');
});
test('rehearsals read their own props, speakers and lessons without borrowing the campaign goal',async()=>{
 const {staff:bud}=json('./fixtures/worldtree-g369-swing.json');
 const {meetings:visits}=meetings;
 const entries={
  ...json('../tools/worldtree-offline/scenes.json'),bud,first,ifrit,...starts,...await visits(),
  run:json('./fixtures/worldtree-home390.json'),watch:first,bag:first
 };
 assert.equal(Object.keys(entries).length,49);
 for(const [id,seed] of Object.entries(entries)){
  const s=loadCampaign(seed);
  read(s,id);
  if(id.startsWith('talk-')){
   interact(s);const after=read(s,id);
   if(id==='talk-erpin')assert.equal(after.key,'cake');
   else assert.ok(s.message.includes(after.body),id+' ought to show the actual exchange');
  }
 }
 for(const [id,chapter] of Object.entries({combo:'silk',reply:'reply',spirit:'chain-help-ifrit',
  chain:'chain',parry:'parry',rally:'rally',cup:'rally-cup'})){
  const lesson=linkTrial('link-'+chapter);
  assert.equal(read(loadCampaign(first),id,lesson).body,lesson.hint);
 }
 assert.equal(practiceNote(loadCampaign(first),'story'),undefined);
});
