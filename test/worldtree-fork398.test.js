import test from 'node:test';
import assert from 'node:assert/strict';
import {game,progress,loadCampaign,walk,tick,use,pressAttack,pressDirection,pressSling} from '../worldtree-journey.js';
import {dodge} from '../worldtree-dodge.js';
import {hookable} from '../worldtree-thorn.js';
import {forkActor} from '../worldtree-roots-art.js';
import {SCENES} from '../worldtree-journey-world.js';

function advance(s,until,dt){
 while(s.clock+1e-8<until)tick(s,Math.min(dt,until-s.clock));
}
function flight(dt,lead,face='left',n=1){
 const s=game({v:1,scene:'heartwell',owned:['staff','bow','sword','rope','shroud','crown'],equipped:'crown',
  intro:3,p:{x:12,y:10},face:'up',witch:{ties:['rootspan']},court:{inside:true,glass:true,procession:true},
  root:{altar:true,shown:true,cooled:true,crossed:true,marks:1},battleHp:2},{campaign:true});
 const b=s.uros;
 while(s.clock<2&&b.phase!=='forkWind')tick(s,dt);
 assert.equal(b.phase,'forkWind');assert.deepEqual(b.pin.at,s.p);
 if(n){
  const away=face==='left'?'right':'left';
  for(let i=0;i<=n;i++){assert.ok(walk(s,away));advance(s,s.clock+.16,dt);}
  assert.ok(walk(s,face));advance(s,s.clock+.16,dt);
 }
 while(s.clock<4&&b.phase!=='forkAir')tick(s,dt);
 assert.equal(b.phase,'forkAir');
 advance(s,b.until-lead,dt);
 return s;
}

test('the last cast on the descent closes once at ground contact, never in the air',()=>{
 for(const dt of [1/120,1/30,.05,.1,.12])for(const lead of [.15,.116,.066,.003])
  for(const face of ['right','left']){
   const s=flight(dt,lead,face),b=s.uros,hp=s.hp;
   assert.equal(hookable(s,SCENES.heartwell),false);
   assert.ok(use(s));assert.equal(s.buffer?.fork,b.pin);
   assert.equal(b.pin.hooked,false);assert.equal(use(s),false);
   const land=b.until;
   advance(s,land-.001,dt);assert.equal(b.pin.hooked,false);
   advance(s,land+.13,dt);
   assert.equal(b.pin.hooked,true);assert.equal(s.hp,hp);
   assert.ok(!s.buffer);assert.equal(b.duel.bound,false);
   const [impact,caught]=s.events.filter(e=>['forkLands','forkCatch'].includes(e.type));
   assert.ok(impact&&caught);assert.equal(impact.t,caught.t);
   assert.equal(b.until,caught.t+5.4);
   assert.ok(!s.events.some(e=>e.type==='throwRope'||e.type==='forkMiss'));
  }
});
test('a premature, distant or untargeted cast grants no hook or immunity',()=>{
 for(const kind of ['early','range','miss','stand','wrong','none']){
  const s=flight(.025,kind==='early'?.151:.117,'left',kind==='stand'?0:kind==='range'?4:1);
  const hp=s.hp,b=s.uros;
  if(kind==='wrong')s.face='right';
  if(kind==='miss')s.face='up';
  if(kind!=='none')use(s);
  assert.ok(!s.buffer?.fork);advance(s,b.until+.17,.025);
  assert.equal(b.pin.hooked,false);assert.ok(!b.duel.bound);
  assert.equal(s.hp,hp-(kind==='stand'?1:0));
 }
});
test('new inputs and a reload can abandon an early loop, without a stored catch or lost seal',()=>{
 for(const kind of ['move','sling','dodge','attack','save']){
  const s=flight(.025,.127);
  assert.ok(use(s));assert.ok(s.buffer.fork);
  if(kind==='move')pressDirection(s,'right');
  if(kind==='sling')pressSling(s);
  if(kind==='dodge')dodge(s);
  if(kind==='attack')pressAttack(s);
  if(kind==='save'){
   const back=loadCampaign(progress(s));assert.ok(!back.buffer);
   assert.equal(back.uros.hp,s.uros.hp);assert.equal(back.uros.pin,null);
   advance(back,3.4,.025);assert.equal(back.uros.pin.hooked,false);
   continue;
  }
  advance(s,s.uros.until+.18,.025);
  assert.equal(s.uros.pin.hooked,false);assert.ok(!s.buffer);
 }
});

test('landing, tying and retrieving keep both prongs behind an adjacent face',()=>{
 const s=flight(.025,.01);
 use(s);
 const pin=s.uros.pin;
 for(const phase of ['forkAir','forkGround','forkPull','forkBack']){
  s.uros.phase=phase;
  if(phase==='forkBack'){s.uros.since=s.clock;s.uros.until=s.clock+.52;}
  for(const [dx,dy] of [[0,0],[1,0],[0,1],[-1,0],[0,-1],[1,-1]]){
   const hero={x:pin.at.x+dx,y:pin.at.y+dy};
   assert.ok(forkActor(null,s,null,hero,false).y<hero.y);
  }
  assert.ok(forkActor(null,s,null,{x:pin.at.x,y:pin.at.y-2},false).y>pin.at.y-2);
  assert.deepEqual(pin.at,{x:12,y:10});
 }
});

test('a quick attack-to-rope stroke can still meet a descending thorn without also striking',()=>{
 for(const dt of [1/120,1/30,.05,.1])for(const gap of [.02,.076,.11])for(const lead of [.14,.008]){
  const s=flight(dt,lead+gap),b=s.uros,land=b.until;
  assert.ok(pressAttack(s));
  const ready=s.attackReady;
  advance(s,s.clock+gap,dt);
  assert.ok(use(s));
  assert.equal(s.buffer.fork,b.pin);
  assert.equal(s.attackReady,ready);
  assert.ok(!s.melee&&!b.pin.hooked);
  advance(s,land+.13,dt);
  assert.ok(b.pin.hooked);assert.ok(!b.duel.bound);
  assert.equal(s.events.filter(e=>e.type==='forkCatch').length,1);
  assert.ok(!s.events.some(e=>e.type==='staffSwing'));
 }
 for(const face of ['left','right']){
  const s=flight(.025,face==='right'?.14:.24);
  s.face=face;
  assert.ok(pressAttack(s));
  advance(s,s.clock+.05,.025);use(s);
  assert.ok(s.melee&&!s.buffer?.fork);
  advance(s,s.uros.until+.1,.025);
  assert.ok(!s.uros.pin.hooked);
  assert.ok(s.events.some(e=>e.type==='staffSwing'));
 }
});
