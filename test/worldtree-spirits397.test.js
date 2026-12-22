import {test} from 'node:test';
import assert from 'node:assert/strict';
import {linkRun,linkTrial} from '../worldtree-link-practice.js';
import {dodge,dodgeContact} from '../worldtree-dodge.js';
import {visitSpirit} from '../worldtree-river.js';
import {rockConversation} from '../worldtree-cave.js';
import {loadCampaign,progress,pressAttack,tick,use,quickBow} from '../worldtree-journey.js';
import {hurtFoe,enterField} from '../worldtree-journey-combat.js';
import {metSpirit,chooseSpirit,wardUp,wardContact,stoneLife} from '../worldtree-spirits.js';
import {apostles} from '../worldtree-apostles.js';
import {maxHealth} from '../worldtree-health.js';

function start(id){
 const base=linkRun({...linkTrial('link-chain-bat'),delay:.8});
 base.earth.met=true;
 const s=loadCampaign(progress(base));
 s.hp-=2;
 if(id)assert.ok(chooseSpirit(s,id));
 return s;
}
const sequence=(s,stop,end,dt=.02)=>{
 const log=new Set();
 assert.ok(pressAttack(s,true));
 while(s.clock<end-1e-8){
  const edge=s.clock<stop-1e-8?Math.min(stop,end):end;
  tick(s,Math.min(dt,edge-s.clock),null,s.clock<stop-1e-8,true);
  for(const e of s.events)log.add(e);
 }
 return [...log];
};
const actions=events=>events.filter(e=>e.type==='spirit').map(e=>e.action);
const axe=s=>s.foes.find(e=>e.id==='alder-axe');
test('before the sword, both helpers work with the ordinary orchard patrol and the two owned tools',()=>{
 for(const dt of [.008,.025,.06,.1,.12]){
  for(const id of ['naia','gabia']){
   const s=linkRun(linkTrial('link-chain-orchard-'+id)),start=s.hp;
   assert.deepEqual(s.owned,['staff','bow']);
   assert.equal(s.equipped,'staff');
   assert.equal(s.scene,'southwall');assert.equal(s.spirit,id);
   const log=sequence(s,id==='gabia'?1.2:2,5.5,dt);
   assert.deepEqual(actions(log),id==='naia'?['heal','heal']:['guard','block']);
   assert.equal(s.hp,id==='naia'?start+2:start);
   assert.equal(s.purse.gold,id==='naia'?4:2);
  }
 }
});
test('three known elemental companions use the same unmodified marsh, patrol, payout and controls',()=>{
 for(const dt of [.008,.016,.04,.084,.12]){
  let usual;
  for(const id of [null,'naia','ifrit','gabia']){
   const s=start(id),hp=s.hp,log=sequence(s,2.3,2.7,dt),end=log.find(e=>e.type==='foeDown'&&e.id==='alder-axe');
   assert.ok(end,id+' at '+dt);
   if(id===null)usual=end.t;
   else assert.equal(apostles[id].race,'elemental');
   assert.equal(s.purse.gold,3);
   assert.deepEqual(actions(log),id?[{ifrit:'burn',naia:'heal',gabia:'guard'}[id]]:[]);
   assert.equal(s.hp,hp+(id==='naia'?1:0));
   assert.equal(log.filter(e=>e.type==='acornHit').length,id==='ifrit'?1:2);
   if(id==='ifrit')assert.ok(end.t<usual-.3);
   else assert.equal(end.t,usual);
   if(id==='naia')assert.equal(log.find(e=>e.action==='heal').t,end.t);
   const save=progress(s),resume=loadCampaign(save);
   assert.deepEqual(progress(resume),save);
   assert.equal(resume.spirit??null,id);
   assert.ok(!resume.stoneWard&&!resume.foes.some(e=>e.helped));
  }
 }
});
test('real charge hits the stone once, next strike hurts and two ordinary shieldless hits hurt',()=>{
 for(const dt of [.016,.04,.1])for(const id of [null,'gabia']){
  const s=start(id),hp=s.hp,log=sequence(s,.68,8,dt);
  assert.deepEqual(actions(log),id?['guard','block']:[]);
  assert.equal(log.filter(e=>e.type==='hurt').length,id?1:2);
  assert.equal(s.hp,hp-(id?1:2));assert.ok(!wardUp(s));
  assert.equal(s.purse.gold,1);
 }
});
test('the optional choice must have story evidence and switching it does not reset a paid target',()=>{
 const s=start(),save=progress(s);
 assert.ok(!('spirit' in save));assert.deepEqual(progress(loadCampaign(save)),save);
 const fresh=loadCampaign(null);
 for(const id of ['naia','gabia','ifrit','erpin','__proto__','toString',{},['naia'],true,undefined]){
  assert.ok(!metSpirit(fresh,id));assert.ok(!chooseSpirit(fresh,id));
  assert.ok(!('spirit' in progress(loadCampaign({v:1,spirit:id}))));
 }
 const before=loadCampaign({...save,owned:['staff','bow'],water:{spring:true},earth:{met:false},spirit:'ifrit'});
 assert.ok(!before.spirit);assert.ok(chooseSpirit(before,'naia'));
 assert.ok(!chooseSpirit(before,'gabia'));assert.ok(!chooseSpirit(before,'ifrit'));
 assert.equal(progress(before).spirit,'naia');
 assert.ok(chooseSpirit(before,null));assert.ok(!('spirit' in progress(before)));
 assert.ok(chooseSpirit(s,'gabia'));
 const e=axe(s);
 hurtFoe(s,e,1,'right','acorn');assert.ok(wardUp(s));
 assert.ok(!chooseSpirit(s,'gabia'));assert.ok(wardUp(s));
 assert.ok(chooseSpirit(s,'ifrit'));assert.ok(!wardUp(s));
 s.clock+=1;hurtFoe(s,e,1,'right','acorn');
 assert.equal(e.hp,2);assert.deepEqual(actions(s.events),['guard']);
});
test('an ordinary hit, blocks, elite armor, live boss and scored modes never call a helper',()=>{
 for(const kind of ['normal','guard','sentry','warden','guardian','gauntlet','watch','uros','relicBoss','hurt']){
  const s=start('ifrit'),e=axe(s);
  if(['gauntlet','watch','uros','relicBoss'].includes(kind))s[kind]={hp:3};
  if(['sentry','guardian','warden'].includes(kind))e[kind]=true;
  if(kind==='guard'){e.kind='guard';e.face='left';e.phase='wind';}
  if(kind==='hurt')e.hurtUntil=1;
  hurtFoe(s,e,1,'right',kind==='normal'?'sword':'acorn');
  assert.deepEqual(actions(s.events),[],kind);
  if(kind==='guard'||kind==='hurt')assert.equal(e.hp,4);
 }
 const full=start('naia');full.hp=maxHealth(full);assert.deepEqual(actions(sequence(full,2.3,2.7)),[]);
});
test('the stone covers exactly one attack, including both barrels, and expires at the room edge or timeout',()=>{
 for(const stop of ['clock','exit','contact']){
  const s=start('gabia'),e=axe(s);
  hurtFoe(s,e,1,'right','acorn');assert.ok(wardUp(s));
  assert.ok(!wardContact(s,{...e,sentry:true},s.p,e.p));
  if(stop==='clock')s.clock=stoneLife;
  if(stop==='exit')enterField(s);
  if(stop==='contact'){
   const volley={};assert.ok(wardContact(s,e,s.p,e.p,volley));
   assert.ok(wardContact(s,e,s.p,e.p,volley));assert.equal(s.immuneUntil,0);
   assert.deepEqual(actions(s.events),['guard','block']);
  }
  assert.ok(!wardUp(s));
  assert.ok(!wardContact(s,e,s.p,e.p,{}));
 }
});

test('rope, bow rush and sword spend the same hit on both targets, each helper responds at the right contact',()=>{
 for(const id of [null,'naia','gabia','ifrit'])for(const dt of [.016,.084]){
  const s=linkRun(linkTrial('link-drive'));s.earth.met=true;s.hp=3;
  if(id)assert.ok(chooseSpirit(s,id));
  const log=new Set();
  function pass(t){
   while(t>1e-8){const d=Math.min(dt,t);tick(s,d);t-=d;s.events.forEach(e=>log.add(e));}
  }
  use(s);pass(.11);quickBow(s);pass(.11);pressAttack(s);pass(1);
  const hits=[...log].filter(e=>e.combo==='drive');
  assert.equal(hits.length,2);assert.equal(hits[0].t,hits[1].t);
  assert.deepEqual(hits.map(e=>e.power),[2,id==='ifrit'?3:2]);
  assert.equal(axe(s).hp,id==='ifrit'?0:1);
  assert.equal(s.hp,id==='naia'?4:3);
  assert.equal(!!wardUp(s),id==='gabia');
  const echoes=[...log].filter(e=>e.type==='spirit');
  assert.equal(echoes.length,id?1:0);
  if(id)assert.equal(echoes[0].t,hits[0].t);
 }
});
test('only hitting on the counter qualifies, not the dodge itself or a swing in the wrong direction',()=>{
 for(const mode of ['dodge','wrong','counter']){
  const s=start('gabia'),e=s.foes.find(e=>e.id==='alder-drop');
  assert.ok(dodge(s));tick(s,.06);
  assert.ok(dodgeContact(s,s.p,e.kind,e.p,e.id));
  if(mode==='wrong'){s.dodge.steered=true;s.face='left';}
  if(mode!=='dodge')pressAttack(s);
  tick(s,.12);tick(s,.1);
  assert.equal(!!wardUp(s),mode==='counter');
 }
});
test('returning to a chosen companion changes their line but preserves the spring and the borrowed sword',()=>{
 for(const id of ['naia','gabia','ifrit']){
  const s=start(id),items=[...s.owned];let line;
  const notify=(_,text)=>line=text;
  if(id==='gabia')rockConversation(s,{kind:id},notify);
  else visitSpirit(s,id,assert.fail,notify);
  assert.match(line,{naia:/물방울/,gabia:/돌멩이/,ifrit:/도토리/}[id]);
  assert.deepEqual(s.owned,items);
  if(id==='naia')assert.equal(s.hp,maxHealth(s));
 }
});
