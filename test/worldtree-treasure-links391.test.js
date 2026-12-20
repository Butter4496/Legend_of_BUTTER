import {test} from 'node:test';
import assert from 'node:assert/strict';
import {game,tick,progress,pressAttack,pressDirection,quickBow,use,equip,previousTreasure,blocked,veilLane,lightAim} from '../worldtree-journey.js';
import {foePosition} from '../worldtree-journey-combat.js';
import {links,linkRun,linkTrial} from '../worldtree-link-practice.js';
import {DIRECTIONS,same,shift} from '../worldtree-world.js';
import {releasePair} from '../worldtree-patrol.js';
import {canReel} from '../worldtree-rope-combat.js';
import {markFoeHurt} from '../worldtree-foe-hurt.js';

const speeds=[1/120,1/60,1/30,.07,.12];
function fixture(id,dt=1/60){
 const l=linkTrial('link-'+id),s=linkRun(l),events=[],seen=new Set();
 const collect=()=>{
  for(const e of s.events)if(!seen.has(e)){seen.add(e);events.push(e);}
 };
 function pass(time,held=null,repeat=false){
  while(time>1e-8){
   const step=Math.min(dt,time);time-=step;tick(s,step,held,repeat);collect();
  }
 }
 function tap(key,after=.11){
  const action={X:use,C:previousTreasure,V:quickBow,Z:pressAttack}[key];
  action(s);collect();pass(after);
 }
 const hits=()=>events.filter(e=>e.type==='foeDown'||e.type==='foeHit');
 return {s,l,events,pass,tap,hits};
}
function play(id,dt,spread=.11){
 const f=fixture(id,dt);
 for(const key of f.l.keys)f.tap(key,key==='X'&&id==='light'?2.95:spread);
 f.pass(.94);return f;
}
const eventsOf=(f,type)=>f.events.filter(e=>e.type===type);

test('all six practices load their authored areas with the proper equipment and no saved actions',()=>{
 for(const l of links){
  const s=linkRun(l),raw=progress(s),resumed=game(raw,{campaign:true});
  assert.equal(s.scene,l.scene);assert.deepEqual(s.p,{x:l.x,y:l.y});
  assert.equal(s.equipped,l.tool);assert.ok(!blocked(s,s.p));
  assert.equal(s.owned.at(-1),l.tool);
  assert.deepEqual(progress(resumed),raw);
 }
});
test('a direct rope strike, a tied charge and an ordinary dash are distinct choices',()=>{
 for(const dt of speeds){
  const a=fixture('drive',dt);a.tap('X');a.tap('Z');a.pass(.8);
  assert.deepEqual(a.s.p,{x:8,y:11});
  assert.deepEqual(a.hits().map(e=>[e.cause,e.power,e.hooked]),[['sword',2,true],['sword',2,true]]);
  const b=fixture('drive',dt);b.tap('X');b.tap('V');b.pass(.8);
  assert.deepEqual(b.s.p,{x:6,y:11});
  assert.deepEqual(b.hits().map(e=>e.cause),['collision','collision']);
  const c=fixture('drive',dt);c.tap('V');c.pass(.8);
  assert.equal(eventsOf(c,'ropeDrive').length,0);assert.equal(c.hits().length,1);
 }
});
test('early, late, and fast three-key pulls do not split the pack or drop the follow-up',()=>{
 for(const dt of speeds)for(const spread of [.018,.115,.24,.35]){
  const f=play('drive',dt,spread),{s}=f;
  assert.deepEqual(s.p,{x:6,y:11});
  assert.deepEqual([eventsOf(f,'dash').length,eventsOf(f,'ropeDrive').length,eventsOf(f,'swordWind').length],[1,1,1]);
  const [a,b,c,d]=f.hits();
  assert.equal(f.hits().length,4);
  assert.equal(a.cause,'collision');assert.equal(b.cause,'collision');
  assert.equal(c.combo,'drive');assert.equal(d.combo,'drive');
  assert.equal(a.t,b.t);assert.ok(c.t>b.t);assert.equal(c.t,d.t);
  assert.equal(s.foes.find(e=>e.id==='alder-axe').hp,1);
  assert.equal(s.buffer,null);assert.equal(s.equipped,'rope');
 }
});
test('the push stays behind the flying row and the survivor can take the normal final Bow hit',()=>{
 const f=fixture('drive',1/120),{s}=f;
 f.tap('X');f.tap('V');f.tap('Z');
 let moving=0;
 while(s.clock<1.07){
  f.pass(1/120);
  const e=s.foes.find(o=>o.id==='alder-axe');
  if(e.phase==='tumble'){
   const p=s.motion?{x:s.motion.from.x-(s.clock-s.motion.start)/s.motion.duration}:s.p;
   assert.ok(p.x-foePosition(e,s.clock).x>.55);moving++;
  }
 }
 assert.ok(moving>20);
 f.tap('V');f.pass(.6);
 assert.deepEqual(f.hits().map(e=>e.cause),['collision','collision','sword','sword','finisher']);
 assert.equal(s.purse.drops.size+s.purse.paid.size,2);
});
test('changing treasure during the pull cancels the whole request, including the dash',()=>{
 const {s,tap,pass,events}=fixture('drive');
 tap('X',.02);tap('V',.02);tap('Z',.02);assert.ok(equip(s,'sword'));pass(1);
 assert.ok(!s.hook&&!s.buffer&&!s.melee);assert.ok(!s.foes.some(e=>e.hook||e.shove));
 assert.equal(events.filter(e=>['dash','swordWind','foeHit'].includes(e.type)).length,0);
});
test('wind follows only the exact Bow launch, once, in the same direction',()=>{
 for(const dt of speeds){
  const f=play('wind',dt);
  const [landing,hit]=f.hits();assert.equal(f.hits().length,2);
  assert.equal(landing.cause,'collision');assert.ok(hit.t>landing.t);
  assert.deepEqual([hit.id,hit.cause,hit.wind,hit.power,hit.linked],['fruit-fork','staff',true,1,true]);
  assert.equal(f.s.p.x,8);assert.equal(hit.at.x,10);
  const away=fixture('wind',dt);away.tap('V');away.tap('Z',0);
  pressDirection(away.s,'up');away.pass(.8);
  assert.equal(away.hits().length,1);assert.equal(away.hits()[0].cause,'collision');
  const late=fixture('wind',dt);late.tap('V',.82);late.tap('Z');late.pass(.8);
  assert.equal(late.hits().length,1);
 }
});
test('reversing the order reels a real moving body, gives up its pending impact and gathers other nearby patrols',()=>{
 for(const dt of speeds){
  const f=play('reel',dt);
  assert.equal(eventsOf(f,'throwRope').filter(e=>e.reel).length,1);
  assert.equal(eventsOf(f,'ropeDrive').length,0);
  assert.deepEqual(f.hits().map(h=>h.cause),['sword','sword','sword']);
  assert.equal(f.hits().filter(h=>h.combo==='reel').length,1);
  assert.equal(f.s.foes.filter(e=>!e.hp).length,2);
  assert.ok(f.s.foes.every(e=>!e.shove&&!e.hook));
 }
});
test('a late catch keeps a paid floor hit and waits until its protection has elapsed',()=>{
 for(const dt of speeds){
  const f=fixture('reel',dt);
  f.tap('V',.50);assert.ok(f.s.foes.some(canReel));f.tap('X');f.tap('Z');f.pass(.76);
  const [floor,follow]=f.hits().filter(e=>e.id==='fruit-fork');
  assert.equal(floor.cause,'collision');assert.equal(follow.combo,'reel');
  assert.ok(follow.t>=floor.t+.42-1e-8);
 }
});

function duel(face='right',tool='shroud',dt=1/60){
 const f=fixture('shade',dt),{s}=f;
 s.scene='southwall';s.face=face;s.p={x:7,y:7};equip(s,tool);
 const dir=DIRECTIONS[face],e=s.foes.find(e=>e.kind==='guard');
 const point=n=>shift(s.p,...dir,n);
 Object.assign(e,{p:point(2),phase:'rest',face:face==='right'?'left':'right',until:20});
 s.foes=[e];return {...f,e};
}
test('a shrouded ground crossing makes one real back attack on all axes without damage on the pass',()=>{
 for(const face of Object.keys(DIRECTIONS))for(const dt of speeds){
  const {s,e,tap,pass,hits}=duel(face,'shroud',dt),home=s.p,dir=DIRECTIONS[face];
  const rear=shift(home,...dir,3);
  tap('X');assert.ok(veilLane(s));tap('V',.25);
  assert.equal(hits().length,0);assert.deepEqual(s.p,rear);assert.deepEqual(shift(s.p,...DIRECTIONS[s.face]),e.p);
  tap('Z');pass(.6);assert.equal(hits().length,1);
  assert.equal(hits()[0].combo,'shade');assert.equal(hits()[0].power,4);assert.equal(s.worn,false);
 }
});
test('an occupied exit, a wall and special encounters never grant a rear crossing',()=>{
 for(const why of ['body','wall','sentry','warden','guardian','protected']){
  const {s,e,tap,pass,events}=duel();
  if(why==='body')s.foes.push({...e,id:'block',p:{x:10,y:7}});
  else if(why==='wall'){s.p={x:8,y:7};e.p={x:10,y:7};assert.ok(blocked(s,{x:11,y:7}));}
  else if(why==='protected')markFoeHurt(e,s.clock);
  else e[why]=true;
  tap('X');assert.equal(veilLane(s),false,why);tap('V');tap('Z');pass(.6);
  assert.ok(!events.some(e=>e.type==='veilPass'||e.combo==='shade'),why);
  assert.ok(!blocked(s,s.p));
 }
});
test('steering, expiration or stowing the shroud spends the rear opportunity',()=>{
 for(const why of ['steer','late','stow']){
  const {s,tap,pass,hits}=duel();
  tap('X');tap('V',.10);
  if(why==='steer')pressDirection(s,'down');
  pass(why==='late'?.58:.11);
  if(why==='stow'){equip(s,'rope');equip(s,'shroud');}
  tap('Z');pass(.6);assert.ok(!hits().some(e=>e.ambush),why);
 }
});
test('a tight wall stops the whole tied row and pays at most one wall hit per body',()=>{
 for(const dt of speeds)for(const y of [3,7]){
  const f=duel('right','rope',dt),{s,e,tap,pass}=f;
  const wall=y===3,x=wall?8:9;
  s.p={x,y};e.p={x:x+1,y};
  tap('X');tap('V');tap('Z');pass(.7);
  assert.deepEqual(s.p,{x,y});assert.deepEqual(e.p,{x:x+1,y});
  assert.deepEqual(f.hits().map(e=>e.power),[wall?2:1,2]);
  assert.equal(eventsOf(f,'bodyImpact').length,wall?1:0);assert.ok(!blocked(s,e.p));
 }
});
test('the Crown sends one aimed staff blow along a successful return, without changing the boss opening',()=>{
 for(const dt of speeds)for(const early of [true,false]){
  const f=fixture('light',dt),{s,pass,tap}=f,b=s.uros;
  tap('X',early?2.91:3.4);tap('Z');pass(.68);
  const [impact]=eventsOf(f,'lightStrike'),[hit]=eventsOf(f,'urosHit');
  assert.ok(impact&&hit,dt+' early='+early);assert.equal(impact.t,hit.t);
  assert.equal(b.hp,7);assert.equal(b.duel.returns,1);
  assert.ok(Math.abs(b.duel.openUntil-b.since-4.8)<1e-7);
  tap('Z');pass(.72);assert.equal(b.hp,7);assert.equal(eventsOf(f,'lightStrike').length,1);
 }
});
test('wrong direction, late presses, a stale opening and a wrong reflection confer no ranged boss damage',()=>{
 for(const why of ['turn','late','reload','miss']){
  const {s,tap,pass}=fixture('light');
  if(why==='miss')s.face='left';tap('X',3.33);
  if(why!=='miss')assert.ok(lightAim(s));
  if(why==='turn')s.face='right';
  if(why==='late')pass(1.75);
  const state=why==='reload'?game(progress(s),{campaign:true}):s;
  assert.ok(!lightAim(state));
  pressAttack(state);for(let i=0;i<8;i++)tick(state,.05);
  assert.equal(state.uros.hp,8,why);assert.ok(!state.events.some(e=>e.type==='lightStrike'));
 }
});
test('a normal reflected volley waits for arrival, keeps the second pulse guarded and takes one sword reply',()=>{
 for(const dt of speeds){
  const f=fixture('drive',dt),{s,tap,pass}=f;
  s.scene='works';s.p={x:12,y:8};s.face='right';s.owned.push('shroud','crown');s.upgrades.add('crown');equip(s,'crown');
  const e={...s.foes[0],kind:'drone',p:{x:15,y:8},face:'left',phase:'strike',since:0,until:10,tip:{...s.p},targets:[{...s.p}],hp:3};s.foes=[e];
  const hp=s.hp;releasePair(s,e,0);pass(.24);tap('X',.22);
  assert.equal(eventsOf(f,'returnLight').length,1);tap('Z');pass(.8);
  assert.deepEqual(f.hits().map(e=>e.cause),['crown','sword']);
  assert.equal(f.hits()[1].combo,'light');assert.equal(eventsOf(f,'crownGuard').length,1);
  assert.equal(s.hp,hp);assert.equal(e.hp,0);assert.ok(!s.focus);
 }
});
test('saves during any link preserve earned inventory and the lawful position, never pending damage',()=>{
 for(const l of links){
  const {s,pass,tap}=fixture(l.id);
  if(l.id==='light')tap('X',3.24);
  else{for(const key of l.keys.slice(0,-1))tap(key,.04);tap('Z',0);}
  for(let n=0;n<24;n++){
   const raw=progress(s),copy=game(JSON.parse(JSON.stringify(raw)),{campaign:true});
   assert.deepEqual(progress(copy),raw,l.id);
   assert.ok(!blocked(copy,copy.p));assert.ok(!copy.foes.some(e=>same(e.p,copy.p)),l.id);
   for(const key of ['hook','buffer','melee','gathered','lining','veilRush','gleam','dashTargets'])assert.ok(!copy[key],key);
   tick(copy,.12);assert.ok(!copy.events.some(e=>e.combo||e.type==='lightStrike'));
   pass(.035);
  }
 }
});

test('the shroud lining follows the strongest catch once through either a stationary strike or a real drive',()=>{
 for(const dt of speeds)for(const spread of [.025,.11,.21])for(const push of [false,true]){
  const {s,tap,hits,pass}=fixture('silk',dt);
  const biggest=s.foes.reduce((a,b)=>a.hp>b.hp?a:b);
  tap('X',spread);assert.ok(s.worn);
  tap('C',spread);assert.equal(s.equipped,'rope');assert.ok(s.lining);assert.equal(s.worn,false);
  tap('X',spread);
  if(push)tap('V',spread);
  tap('Z',spread);pass(1.3);
  const ambush=hits().filter(e=>e.ambush);
  assert.equal(ambush.length,1,JSON.stringify([dt,spread,push,hits()]));
  assert.equal(ambush[0].combo,'silk');
  assert.equal(ambush[0].power,4);assert.equal(ambush[0].id,biggest.id);
  assert.equal(hits().filter(e=>e.power===2).length,1);
  assert.equal(hits().filter(e=>e.cause==='collision').length,push?2:0);
  assert.equal(s.p.x,push?6:8);assert.ok(!s.lining);
 }
});

test('only one actual frontal guard can be turned and unprotected by the lining',()=>{
 for(const lined of [false,true]){
  const {s,e,tap}=duel();
  e.phase='wind';e.face='left';e.targets=[];e.until=20;
  s.foes.push({...e,id:'second',p:{x:10,y:7}},{...e,id:'big',kind:'bear',p:{x:6,y:7},hp:8});
  if(lined)tap('X',.32);
  equip(s,'rope');tap('X',0);
  assert.ok(s.hook);assert.equal(s.hook.shade,lined?e.id:undefined);
  assert.deepEqual(s.hook.lines.map(l=>l.id).sort(),(lined?['big',e.id]:['big']).sort());
  assert.equal(s.foes[1].face,'left');
  assert.equal(e.face,lined?'right':'left');
 }
});

test('the borrowed lining expires and cannot follow an interrupted attack or a second equipment change',()=>{
 for(const how of ['wait','swap','attack','hit','cancel','door']){
  const {s,pass,tap,hits}=fixture('silk');
  tap('X',.07);tap('C',.02);
  if(how==='wait')pass(1.7);
  if(how==='swap'){equip(s,'staff');equip(s,'rope');}
  if(how==='attack'){tap('Z',.68);}
  if(how==='hit'){s.hp--;pass(.24);}
  if(how==='cancel'){tap('X',.01);equip(s,'bow');equip(s,'rope');}
  if(how==='door'){const room=s.scene;s.scene='southwall';pass(.02);s.scene=room;}
  pass(.4);tap('X');tap('Z',1);
  assert.ok(!hits().some(h=>h.ambush||h.combo==='silk'),how);
  assert.ok(!s.lining);
 }
});
