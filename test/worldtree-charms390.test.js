import test from 'node:test';
import assert from 'node:assert/strict';
import {game,loadCampaign,progress,pressAttack,shoot,tick,blocked} from '../worldtree-journey.js';
import {CHARMS,wearCharm} from '../worldtree-charms.js';
import {hurtFoe,loosePrize} from '../worldtree-journey-combat.js';
import {pickGold} from '../worldtree-journey-forage.js';
import {advanceBell,bellPosition} from '../worldtree-bell.js';
import {dodge,dodgeContact,dodgeState} from '../worldtree-dodge.js';
import {openBossDuel} from '../worldtree-boss-cycles.js';
import {INSPECTOR} from '../worldtree-yard.js';

const field=(gold=19)=>loadCampaign({v:1,scene:'southwall',owned:['staff'],p:{x:6,y:7},face:'right',purse:{huntGold:gold}});
const run=(s,dt)=>{while(dt>1e-9){tick(s,Math.min(.02,dt));dt-=.02;}};
const reload=s=>loadCampaign(JSON.parse(JSON.stringify(progress(s))));
const noop=()=>{},map={id:'southwall',props:[]};
const fork='fruit-fork';

test('an untouched campaign has the original v1 shape, one quoted purchase, no free or duplicate spending',()=>{
 const s=field(1);
 assert.equal('charms' in progress(s),false);
 for(const [id,price] of [['frost',8],['knot',1],['knot',4],['bell',0],['bell',4],['bell',-1]]){
  assert.equal(wearCharm(s,id,price),false);
 }
 assert.ok(wearCharm(s,'bell',1));assert.equal(s.purse.gold,0);
 assert.equal(wearCharm(s,'bell',1),false);
 const restored=reload(s);
 assert.deepEqual(progress(restored).charms,{owned:['bell'],worn:'bell'});
 assert.ok(wearCharm(restored,null));
 assert.equal(wearCharm(restored,'bell',1),false);
 assert.ok(wearCharm(restored,'bell'));
 assert.equal(restored.purse.gold,0);
 const raw=progress(s);
 raw.charms={owned:['bell','bell','invalid','knot','feather','candy'],worn:'feather',sweets:7};
 assert.deepEqual(progress(loadCampaign(raw)).charms,{owned:['bell'],worn:null});
 const old=game({v:1,owned:['staff'],purse:{huntGold:5}});
 assert.equal(wearCharm(old,'bell',1),false);
 assert.equal('charms' in progress(old),false);
 assert.equal(wearCharm(loadCampaign(null),'bell',1),false);
});
test('all styles can be owned and one freely swapped after a save, never spending more than earned',()=>{
 let s=field();
 for(const c of CHARMS){assert.ok(wearCharm(s,c.id,c.price));s=reload(s);assert.equal(s.charms.worn,c.id);}
 assert.equal(s.purse.gold,0);assert.equal(s.charms.owned.size,4);
 for(const c of CHARMS){assert.ok(wearCharm(s,c.id));assert.equal(reload(s).charms.worn,c.id);}
 const bad=progress(s);bad.purse.gold=19;bad.charms.worn='bell';
 assert.equal('charms' in progress(loadCampaign(bad)),false);
});
test('a bell animates an actual drop, resumes from its real tile and pays once through the existing ledger',()=>{
 const s=field(1);wearCharm(s,'bell',1);
 hurtFoe(s,s.foes[0],2,'right','staff');
 run(s,.27);assert.ok(s.purse.drops.has(fork));assert.ok(!s.bellPull);
 run(s,.16);
 const at=s.purse.drops.get(fork),mid=bellPosition(s,fork,at,s.p,false);
 assert.ok(mid.x>6&&mid.x<7&&mid.lift>0);
 assert.equal(bellPosition(s,fork,at,s.p,true).lift,0);
 const loaded=reload(s);
 assert.deepEqual(loaded.purse.drops.get(fork),at);
 for(const start of [s,loaded]){
  run(start,.9);
  assert.equal(start.purse.gold,1);assert.equal(start.purse.stones,8);
  assert.ok(!start.purse.drops.has(fork));assert.ok(!start.bellPull);
  const end=reload(start);run(end,.6);assert.equal(end.purse.gold,1);assert.equal(end.charms.worn,'bell');
 }
});
test('no pulling around closed corners, distant doors, other rooms, batteries, a rope or a faster hand',()=>{
 const s=field(1);wearCharm(s,'bell',1);
 assert.equal(loosePrize(INSPECTOR,'yard'),false);
 assert.equal(loosePrize('root-runner','southwall'),false);
 const at={x:7,y:8};s.purse.drops.set(fork,at);
 const pull=(solid=()=>false)=>advanceBell(s,map,s.p,solid,noop);
 pull(p=>p.x===7&&p.y===7);assert.ok(!s.bellPull);
 s.p.x=3;pull();assert.ok(!s.bellPull);
 s.p.x=6;s.lootRope={id:fork};pull();assert.ok(!s.bellPull);s.lootRope=null;
 pull();assert.equal(s.bellPull.id,fork);
 s.clock=.35;pull(p=>p.x===6&&p.y===8);
 assert.ok(!s.bellPull);assert.equal(s.purse.gold,0);
 pull();assert.ok(s.bellPull);
 pickGold(s,map,noop,fork);s.clock=1;pull();assert.equal(s.purse.gold,1);
 assert.ok(!s.bellPull);
});
test('a sling knot rewards a real shot followed by a separate real melee hit',()=>{
 for(const use of [false,true]){
  const s=field();if(use)wearCharm(s,'knot',4);
  const bear=s.foes.find(e=>e.kind==='bear');s.foes=[bear];bear.p={x:7,y:7};bear.until=5;
  assert.ok(shoot(s));run(s,.1);
  assert.equal(bear.hp,2);assert.equal(!!bear.knotUntil,use);
  assert.ok(!reload(s).foes.find(e=>e.kind==='bear').knotUntil);
  hurtFoe(s,bear,1,'right','staff');assert.equal(bear.hp,2);
  run(s,.34);assert.ok(pressAttack(s));run(s,.15);
  assert.equal(bear.hp,use?0:1);assert.ok(!bear.knotUntil);
  assert.equal(!!s.events.find(e=>e.knot&&e.type==='foeDown'),use);
 }
});
test('a shield, an elite, a missed window and mid-flight swapping cannot cash a knot',()=>{
 for(const why of ['early','late','guard','changed','elite']){
  const s=field(),e=s.foes[0];s.foes=[e];e.hp=4;
  if(why!=='early')wearCharm(s,'knot',4);
  assert.ok(shoot(s));
  if(why==='early')wearCharm(s,'knot',4);
  if(why==='guard'){e.kind='guard';e.face='left';e.phase='wind';e.tip={...s.p};}
  if(why==='elite')e.sentry=true;
  run(s,.1);
  if(why==='changed')wearCharm(s,null);
  if(why==='late')s.clock=3;
  else assert.ok(!e.knotUntil,why);
  s.clock+=.8;e.sentry=false;e.kind='fork';
  const before=e.hp;hurtFoe(s,e,1,'right','staff');assert.equal(e.hp,before-1,why);
 }
});
test('a real dodge-counter shortens only the next recovery, without a free evade or a new hit',()=>{
 for(const mode of ['normal','whiff','swap','success']){
  const s=field();if(mode!=='swap')wearCharm(s,'feather',6);
  assert.ok(dodge(s));
  if(mode==='swap')wearCharm(s,'feather',6);
  run(s,.06);
  if(mode!=='normal')assert.ok(dodgeContact(s,s.p,'foe',s.foes[0].p,s.foes[0].id));
  if(mode==='whiff'){s.face='left';s.dodge.steered=true;}
  pressAttack(s);run(s,.23);
  assert.equal(dodgeState(s).enabled,false);
  run(s,.15);assert.equal(dodge(s),mode==='success',mode);
  if(mode==='success'){assert.equal(s.dodge.hit,null);assert.equal(dodge(s),false);}
 }
});
test('an exposed boss can refund a feather, a shield cannot',()=>{
 for(const open of [false,true]){
  const s=loadCampaign({v:1,scene:'relic-bow-boss',owned:['staff','bow'],purse:{huntGold:6}});
  const b=s.relicBoss;s.p={x:b.p.x,y:b.p.y+1};s.face='up';
  assert.ok(!blocked(s,s.p));
  if(open)openBossDuel(s,b);
  assert.ok(wearCharm(s,'feather',6));dodge(s);dodgeContact(s,s.p,'boss',b.p);pressAttack(s);
  run(s,.55);assert.equal(dodgeState(s).enabled,open);
 }
});
test('candy counts ordinary defeats, survives reload and grants life only on pickup',()=>{
 let s=field();wearCharm(s,'candy',8);s.hp=3;
 for(const id of [fork,'wall-track']){
  hurtFoe(s,s.foes.find(e=>e.id===id),5);
  s=reload(s);
 }
 assert.equal(s.charms.sweets,2);assert.equal(s.purse.treats.size,0);
 const third='fruit-pit';hurtFoe(s,s.foes.find(e=>e.id===third),5);s=reload(s);
 assert.ok(s.purse.treats.has(third));assert.equal(s.charms.sweets,0);assert.equal(s.hp,3);
 pickGold(s,map,noop,third);pickGold(s,map,noop,third);assert.equal(s.hp,4);
 assert.equal(reload(s).hp,4);
});
