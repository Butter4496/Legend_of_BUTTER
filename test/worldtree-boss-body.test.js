import test from 'node:test';
import assert from 'node:assert/strict';
import {game,walk,tick,position,quickBow,progress} from '../worldtree-journey.js';
import {relicBossPosition} from '../worldtree-relic-bosses.js';
import {urosPosition} from '../worldtree-uros.js';
import {DIRECTIONS,shift} from '../worldtree-world.js';
import {bossBody} from '../worldtree-boss-contact.js';
import {bossOpen} from '../worldtree-boss-cycles.js';

const ids=['staff','bow','sword','rope','shroud','crown'];
const gap=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y);
// Explicit simultaneous-motion fixtures, separate from normal-input browser play.
function relic(id='bow',p={x:12,y:11}){
 const s=game({v:1,scene:'relic-'+id+'-boss',owned:ids,p,intro:3},{campaign:true});
 const b=s.relicBoss;b.phase='hunt';b.nextCast=b.walkAt=99;s.foes=[];
 return s;
}
function pass(s,seconds,dt=1/120,check=()=>{}){
 for(let left=seconds;left>1e-8;left-=dt){tick(s,Math.min(left,dt));check();}
}
function uros(p={x:12,y:10}){
 const s=game({v:1,scene:'heartwell',owned:ids,p,intro:3,
  witch:{ties:['rootspan']},court:{inside:true,glass:true,procession:true},
  root:{altar:true,shown:true,cooled:true,crossed:true}},{campaign:true});
 s.uros.phase='watch';s.uros.until=99;s.foes=[];return s;
}

test('all six moving bosses reserve the shared destination before a player can enter it',()=>{
 for(const id of ids)for(const [face,[dx,dy]] of Object.entries(DIRECTIONS)){
  const to={x:12,y:8},from=shift(to,dy,-dx),s=relic(id,shift(to,-dx,-dy)),b=s.relicBoss;
  b.p=from;b.move={from,to,start:0,duration:.44,checked:0};
  assert.equal(walk(s,face),false,id+' '+face+' simultaneous arrival');
  pass(s,.19);assert.ok(gap(position(s),relicBossPosition(s))>=.72-1e-6,id);
 }
});
test('boss navigation respects an already committed player step instead of choosing its landing',()=>{
 const s=relic('staff',{x:11,y:9}),b=s.relicBoss;
 b.p={x:12,y:8};b.walkAt=0;
 assert.ok(walk(s,'up'));tick(s,.001);
 assert.ok(!b.move||gap(b.move.to,s.motion.to)>=.72,'do not reserve the same landing');
 pass(s,.6,1/120,()=>assert.ok(gap(position(s),relicBossPosition(s))>=.72-1e-6));
});
test('a protected or exposed Neti stops a ground dash at contact without swallowing the player',()=>{
 for(const exposed of [false,true])for(const dt of [1/120,1/30,.12])for(const [face,dir] of Object.entries(DIRECTIONS)){
  const s=relic('bow',shift({x:12,y:8},...dir,-2)),b=s.relicBoss;
  b.p={x:12,y:8};b.phase='stun';b.until=99;b.broken=exposed?3:0;s.face=face;
  assert.ok(quickBow(s));pass(s,.45,dt,()=>assert.ok(gap(position(s),relicBossPosition(s))>=.72-1e-6,face+' '+dt));
  assert.equal(b.hp,5);assert.equal(bossOpen(b,s.clock),exposed);assert.equal(s.dashLeft,0);assert.equal(s.motion,null);
  const saved=progress(s);assert.deepEqual(progress(game(saved)),saved);
 }
});
test('Uros has a solid body during a float, including opposite-direction tile swaps',()=>{
 const s=uros({x:11,y:6}),b=s.uros;
 b.p={x:12,y:6};b.from={...b.p};b.to={x:11,y:6};b.phase='float';b.since=0;b.until=.18;
 assert.equal(walk(s,'right'),false);
 pass(s,.2,1/120,()=>assert.ok(gap(position(s),urosPosition(s))>=.72-1e-6));
});
test('an interrupted pursuit cannot absorb an already approved following step',()=>{
 for(const dt of [1/120,1/30,.12]){
  const s=relic('sword',{x:11,y:8}),b=s.relicBoss;
  b.p={x:12,y:8};b.move={from:{...b.p},to:{x:13,y:8},start:0,duration:.10,checked:0};
  assert.ok(walk(s,'right'));pass(s,.04);
  // Model the abrupt movement interruption caused by an existing hit/bind.
  b.p={...relicBossPosition(s)};b.move=null;b.phase='stun';b.until=99;
  const hp=s.hp;
  pass(s,.4,dt,()=>assert.ok(gap(position(s),relicBossPosition(s))>=.72-1e-6));
  assert.deepEqual(s.p,{x:11,y:8});assert.equal(s.motion,null);assert.equal(s.hp,hp);
 }
});
test('incoming charges stop on contact, deal once, and still allow a clear sideways escape',()=>{
 for(const dt of [1/120,1/30,.12])for(const [face,[dx,dy]] of Object.entries(DIRECTIONS))for(const dodge of [false,true]){
  const s=relic('staff',{x:12,y:8}),b=s.relicBoss,hp=s.hp;
  b.p=shift(s.p,-dx,-dy,2);b.phase='rush';b.attack='rush';b.attackAt={...s.p};
  b.move={from:{...b.p},to:shift(s.p,dx,dy,2),start:0,duration:.45,checked:0,rush:true};
  if(dodge){const side=Object.keys(DIRECTIONS).find(f=>DIRECTIONS[f][0]===dy&&DIRECTIONS[f][1]===-dx);assert.ok(walk(s,side));}
  pass(s,.62,dt,()=>assert.ok(gap(position(s),relicBossPosition(s))>=.72-1e-6,face+' '+dodge));
  assert.equal(s.hp,hp-(dodge?0:1));assert.equal(s.events.filter(e=>e.type==='hurt').length,dodge?0:1);
  assert.notEqual(b.phase,'rush');assert.ok(!b.move?.rush,'ordinary pursuit may resume after contact recovery');
 }
});
test('a late dodge is allowed but still receives the charge contact instead of becoming invulnerable',()=>{
 const s=relic('staff',{x:12,y:8}),b=s.relicBoss,hp=s.hp;
 b.p={x:10,y:8};b.phase='rush';b.attack='rush';b.attackAt={...s.p};
 b.move={from:{...b.p},to:{x:14,y:8},start:0,duration:.45,checked:0,rush:true};
 pass(s,.12);assert.ok(walk(s,'up'));
 pass(s,.5,1/120,()=>assert.ok(gap(position(s),relicBossPosition(s))>=.72-1e-6));
 assert.equal(s.hp,hp-1);assert.equal(s.events.filter(e=>e.type==='hurt').length,1);
 assert.equal(s.motion,null);assert.notDeepEqual(s.p,b.p);
});
test('Ifrit may pass overhead but a real landing separates the bodies and retains the original area hit',()=>{
 for(const dt of [1/120,1/30,.12]){
  const s=relic('sword',{x:12,y:9}),b=s.relicBoss,hp=s.hp;
  b.p={x:12,y:7};b.phase='leap';b.attack='campfire';b.since=0;b.until=.8;
  b.move={from:{...b.p},to:{...s.p},start:0,duration:.8,checked:0,leap:true};
  b.plan={hazards:[{at:{...s.p},wait:0,radius:1.5,duration:.32,kind:'campfire'}]};
  pass(s,1.1,dt,()=>{if(!bossBody(s).airborne)assert.ok(gap(position(s),relicBossPosition(s))>=.72-1e-6);});
  assert.deepEqual(b.p,{x:12,y:9});assert.equal(s.hp,hp-1);assert.equal(s.motion,null);
  const save=progress(s);assert.deepEqual(progress(game(save)),save);
 }
});
test('all directions of ground dash also stop at Uros without changing his shield or player immunity',()=>{
 for(const dt of [1/120,1/30,.12])for(const [face,dir] of Object.entries(DIRECTIONS)){
  const s=uros(shift({x:12,y:8},...dir,-2)),b=s.uros;
  b.p={x:12,y:8};s.face=face;const hp=b.hp,heroHp=s.hp;
  assert.ok(quickBow(s));pass(s,.4,dt,()=>assert.ok(gap(position(s),urosPosition(s))>=.72-1e-6));
  assert.equal(b.hp,hp);assert.equal(s.hp,heroHp);assert.equal(s.immuneUntil,0);assert.equal(s.motion,null);
 }
});
test('Uros chooses a clear alternate perch when the next landing is occupied',()=>{
 const s=uros({x:9,y:7}),b=s.uros;b.phase='open';b.until=0;
 tick(s,.01);assert.equal(b.phase,'float');assert.deepEqual(b.to,{x:15,y:7});
 pass(s,.8,1/120,()=>assert.ok(gap(position(s),urosPosition(s))>=.72-1e-6));
});
test('a body stops a root pull without cancelling the real bound state or inventing direct damage',()=>{
 const s=uros({x:12,y:8}),b=s.uros,hp=b.hp;s.root.bound=true;
 b.p={x:12,y:6};b.phase='forkPull';b.since=0;b.until=.66;
 b.pin={origin:{...b.p},pulled:{x:12,y:9},at:{x:12,y:9},hooked:false,posts:[]};
 pass(s,.8,1/120,()=>assert.ok(gap(position(s),urosPosition(s))>=.72-1e-6));
 assert.equal(b.hp,hp);assert.ok(b.duel.bound);assert.ok(s.root.bound);assert.equal(b.pin,null);
});
test('a legacy overlap can be escaped in every direction and a defeated body never reserves a tile',()=>{
 for(const id of [...ids,'uros'])for(const face of Object.keys(DIRECTIONS)){
  const s=id==='uros'?uros({x:12,y:8}):relic(id,{x:12,y:8}),b=s.relicBoss??s.uros;
  b.p={...s.p};b.phase=id==='uros'?'watch':'stun';b.until=99;
  assert.ok(walk(s,face),id+' escape '+face);pass(s,.3);
  assert.ok(gap(position(s),b.p)>=.99);assert.equal(s.motion,null);
  b.hp=0;assert.ok(walk(s,({up:'down',down:'up',left:'right',right:'left'})[face]));
 }
});
test('repeated real movement/dash commands stay separated throughout each live boss state machine',()=>{
 for(const id of [...ids,'uros'])for(const dt of [1/120,1/30,.12]){
  const s=id==='uros'?uros():relic(id),b=s.relicBoss??s.uros;
  if(id==='uros'){b.phase='rise';b.until=1.1;}
  else{b.nextCast=1.2;b.walkAt=.65;}
  for(let n=0;n<Math.ceil(14/dt);n++){
   const target=bossBody(s);if(!target)break;
   const hero=position(s),dx=target.at.x-hero.x,dy=target.at.y-hero.y;
   const toward=Math.abs(dx)>Math.abs(dy)?(dx>0?'right':'left'):(dy>0?'down':'up');
   if(!s.motion){walk(s,toward);if(n%9===0)quickBow(s);}
   tick(s,dt);
   const current=bossBody(s);
   if(current&&!current.airborne)assert.ok(gap(position(s),current.at)>=.72-1e-6,
    JSON.stringify({id,dt,clock:s.clock,hero:position(s),body:current.at,phase:current.phase}));
  }
 }
});
