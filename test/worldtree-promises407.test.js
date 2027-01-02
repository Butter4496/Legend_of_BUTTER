import {test} from 'node:test';
import assert from 'node:assert/strict';
import {loadCampaign,progress,nearby,interact,blocked,snack} from '../worldtree-journey.js';
import {SCENES} from '../worldtree-journey-world.js';
import {chooseSpirit} from '../worldtree-spirits.js';
import {answer,invitation,trips,visitAt,openPage,keepsake} from '../worldtree-promises.js';
import {maxHealth} from '../worldtree-health.js';

const owned=['staff','bow','sword','rope','shroud','crown'];
const raw={v:1,owned,scene:'hub',seen:Object.keys(SCENES),water:{spring:true},earth:{met:true},court:{met:true},
 dungeons:{cleared:owned.slice(1)}};
const resume=s=>loadCampaign(JSON.parse(JSON.stringify(progress(s))));
function at(key){
 const {id,room,prop}=trips[key];
 const o=SCENES[room].props.find(o=>o.kind===prop);
 const first={lily:'ripple',hush:'pebble',ember:'toast'}[key];
 const promises=first?{[id]:{kept:[first]}}:undefined;
 const s=loadCampaign({...raw,scene:room,p:{x:o.x,y:o.y+1},face:'up',spirit:id,promises});
 assert.equal(s.scene,room);assert.equal(blocked(s,s.p),false);
 assert.deepEqual(s.p,{x:o.x,y:o.y+1});assert.equal(invitation(s,id),key);
 return s;
}
test('a new save, meeting and companion choice do not silently agree to a visit',()=>{
 const fresh=loadCampaign(null);
 for(const id of ['erpin','naia','gabia','ifrit','__proto__',null]){
  assert.equal(openPage(fresh,id),undefined);
  assert.equal(answer(fresh,id,'cake',true),false);
 }
 const s=loadCampaign(raw);
 assert.ok(chooseSpirit(s,'naia'));
 for(const save of [fresh,s]){
  assert.ok(!('promises' in progress(save)));assert.deepEqual(progress(resume(save)),progress(save));
 }
 assert.ok(!answer(s,'ifrit','toast',true));assert.ok(!answer(s,'naia','toast',false));
 assert.ok(!answer(s,'naia','ripple','yes'));assert.ok(!answer(s,'naia',null,true));
});
test('Erpin needs an actual conversation, then remembers how often Butter put her off',()=>{
 let s=loadCampaign({v:1,owned:['staff'],scene:'hub',p:{x:13,y:5},face:'up'});
 assert.ok(!answer(s,'erpin','cake',true));
 assert.equal(nearby(s).kind,'erpin');interact(s);
 assert.equal(invitation(s,'erpin'),'cake');
 for(let n=1;n<=3;n++){
  assert.ok(answer(s,'erpin','cake',false));s=resume(s);
  assert.deepEqual(s.promises.erpin,{later:n});
 }
 assert.ok(answer(s,'erpin','cake',true));s=resume(s);
 assert.deepEqual(s.promises.erpin,{later:3,plan:'cake'});
 assert.equal(s.seen.has('bakery'),false);
 assert.ok(!answer(s,'erpin','cake',true));assert.ok(!answer(s,'erpin','cake',false));
});
for(const [key,{id,prop,action,line}] of Object.entries(trips)){
 test(key+' uses the real landmark even at full health, once, with no changes to progression',()=>{
  let s=at(key);
  if(prop!=='pastryTable')assert.notEqual(nearby(s)?.kind,prop);
  assert.equal(s.hp,maxHealth(s));
  assert.ok(answer(s,id,key,true));s=resume(s);
  assert.equal(nearby(s).label,action);
  // A rejected input cannot commit the outing.
  s.recoveryUntil=2;interact(s);assert.ok(s.promises[id].plan);s.recoveryUntil=0;
  const before=progress(s);
  interact(s);
  assert.equal(keepsake(s,id),key);
  assert.ok(s.message.includes(line));assert.equal(visitAt(s,nearby(s)),undefined);
  assert.equal(s.events.filter(e=>e.what==='kept').length,1);
  const after=progress(s);assert.deepEqual(progress(resume(s)),after);
  assert.deepEqual({...before,promises:after.promises},after);
  interact(s);assert.equal(s.events.filter(e=>e.what==='kept').length,1);
  assert.equal(answer(s,id,key,true),false);
  if(prop==='pastryTable')return;
  const wounded=at(key);wounded.hp--;assert.ok(answer(wounded,id,key,true));interact(wounded);
  assert.equal(wounded.hp,maxHealth(wounded));assert.equal(keepsake(wounded,id),key);
  assert.ok(wounded.events.some(e=>e.type==='restHeal'&&e.gain===1));
 });
}
test('switching, challenge scores, and ordinary re-entry cannot steal a promise',()=>{
 let s=at('toast');answer(s,'ifrit','toast',true);
 assert.ok(chooseSpirit(s,'gabia'));interact(s);s=resume(s);
 assert.equal(s.promises.ifrit.plan,'toast');assert.ok(chooseSpirit(s,'ifrit'));
 for(const field of ['watch','gauntlet','uros','relicBoss']){
  s[field]={hp:1};assert.equal(visitAt(s,{kind:'bakeOven'}),undefined);
  assert.ok(!answer(s,'erpin','cake',false));s[field]=null;
 }
 interact(s);assert.equal(keepsake(s,'ifrit'),'toast');
 assert.equal(invitation(s,'ifrit'),'ember');
});
test('the shared snack remembers only food actually eaten and never consumes a second serving',()=>{
 const s=at('pebble');s.purse.bun=true;
 assert.equal(snack(s,'bun'),false);assert.ok(!s.promises);
 s.hp-=3;assert.ok(snack(s,'bun'));assert.equal(s.hp,maxHealth(s)-1);assert.equal(s.purse.bun,false);
 assert.equal(resume(s).promises.gabia.treat,'bun');
 s.orchard.count=1;assert.ok(snack(s,'apple'));assert.equal(s.orchard.count,0);
 assert.equal(resume(s).promises.gabia.treat,'apple');assert.equal(s.hp,maxHealth(s));
});
test('malformed memories cannot leak unvisited locations or grant a friend, item, resource or flag',()=>{
 const bad={erpin:{later:Number.MAX_SAFE_INTEGER,plan:'bad',kept:['cake'],treat:'apple'},
  naia:{kept:['lily','pebble','ripple','ripple'],later:2.5,plan:'lily',treat:'coin'},ifrit:{plan:'ember'},gabia:[]};
 const fresh=loadCampaign({v:1,promises:bad});assert.equal(fresh.promises,undefined);
 const base={...raw,seen:['hub','millRace']},s=loadCampaign({...base,promises:bad});
 assert.deepEqual(s.promises,{erpin:{later:99},naia:{kept:['ripple']}});
 assert.equal(openPage(s,'naia'),'ripple');
 const {...a}=progress(s);delete a.promises;assert.deepEqual(a,progress(loadCampaign(base)));
 const saved=progress(s);saved.promises.naia.kept.push('lily');
 assert.deepEqual(s.promises.naia.kept,['ripple']);
});
test('the mill still heals under attack, but the water echo waits until Naia is back',()=>{
 let s=at('ripple');s.hp--;
 assert.ok(answer(s,'naia','ripple',true));
 const e=s.foes.find(e=>e.id==='white-fork');
 e.p={x:4,y:9};e.phase='wind';
 assert.equal(nearby(s)?.kind,'millCup');
 assert.notEqual(nearby(s)?.label,trips.ripple.action);
 interact(s);
 assert.equal(s.hp,maxHealth(s));assert.ok(s.events.some(e=>e.type==='restHeal'));
 assert.deepEqual(s.promises.naia,{plan:'ripple'});
 assert.equal(nearby(s)?.kind,undefined);
 interact(s);
 assert.equal(s.events.filter(e=>e.what==='kept').length,0);
 s=resume(s);
 assert.deepEqual(s.promises.naia,{plan:'ripple'});
 s.foes=[];
 assert.equal(nearby(s)?.label,trips.ripple.action);
 interact(s);assert.deepEqual(s.promises.naia,{kept:['ripple']});
 assert.equal(s.events.filter(e=>e.what==='kept').length,1);
});
test('concealment protects a promised visit and the thank-you owed for a bun',()=>{
 const s=at('toast');s.hp-=3;s.purse.bun=true;
 assert.ok(snack(s,'bun'));assert.ok(answer(s,'ifrit','toast',true));
 s.worn=true;
 interact(s);assert.equal(s.hp,maxHealth(s));
 assert.deepEqual(s.promises.ifrit,{plan:'toast',watch:true,treat:'bun'});
 s.worn=false;
 interact(s);assert.deepEqual(s.promises.ifrit,{kept:['toast'],watch:true,treat:'bun'});
 s.hp--;interact(s);assert.deepEqual(s.promises.ifrit,{kept:['toast'],treat:'bun'});
});
test('the first return is personal, the next invitation remembers the actual number of delays',()=>{
 for(const [key,t]of Object.entries(trips)){
  const deferred=t.again(1);
  assert.notEqual(deferred,t.ask);assert.notEqual(deferred,t.again(2));
  assert.ok(t.rejoin&&t.rejoin!==t.yes);
  assert.match(t.again(2),/두 (번|개)/);
  for(const n of [1,2,4,10,17,20,21,44,99]){
   assert.ok(!/\d|undefined/.test(t.again(n)));
   assert.ok(t.again(n).length<=54,key+' '+t.again(n));
  }
 }
 assert.match(trips.cake.again(20),/스무 번/);
 assert.match(trips.hush.again(21),/스물한 번/);
 assert.match(trips.pebble.again(99),/아흔아홉 개/);
});
test('a third diner is the one who came, not the friend chosen afterwards',async()=>{
 const {tripStory,recollection}=await import('../worldtree-promises.js');
 for(const id of ['naia','gabia','ifrit']){
  let s=at('cake');
  chooseSpirit(s,id);assert.equal(s.spirit,id);
  assert.ok(answer(s,'erpin','cake',true));
  assert.equal(progress(s).promises.erpin.guest,undefined);
  const before=progress(s);interact(s);
  const story=tripStory(s,'cake');
  assert.ok(story.line!==trips.cake.line&&s.message.includes(story.line));
  assert.equal(recollection(s,'erpin'),story.later);
  const after=progress(s);
  assert.deepEqual(after.promises,{erpin:{kept:['cake'],guest:id}});
  assert.deepEqual({...before,promises:after.promises},after);
  chooseSpirit(s,id==='ifrit'?'gabia':'ifrit');s=resume(s);
  assert.equal(s.promises.erpin.guest,id);
  assert.equal(tripStory(s,'cake'),story);
  assert.equal(tripStory(s,'toast'),trips.toast);
  assert.deepEqual(progress(resume(s)),progress(s));
 }
});
test('a note or an unknown, unmet or later guest cannot fill the empty seat',()=>{
 for(const guest of [null,'erpin','length','__proto__',[],{id:'naia'},'ifrit','naia','gabia']){
  const saved={...raw,owned:['staff'],promises:{erpin:{guest,kept:['cake']}}};
  const s=loadCampaign(saved);assert.deepEqual(progress(s).promises,{erpin:{kept:['cake']}});
  const plan=loadCampaign({...raw,promises:{erpin:{guest,plan:'cake'}}});
  assert.deepEqual(progress(plan).promises,{erpin:{plan:'cake'}});
 }
 const s=at('cake');answer(s,'erpin','cake',true);interact(s);chooseSpirit(s,'naia');
 assert.deepEqual(progress(resume(s)).promises,{erpin:{kept:['cake']}});
});
