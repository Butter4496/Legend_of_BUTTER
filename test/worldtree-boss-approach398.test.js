import {test} from 'node:test';
import assert from 'node:assert/strict';
import {game,progress,tick,dodgeTell} from '../worldtree-journey.js';
import {dodge,DODGE} from '../worldtree-dodge.js';
import {SCENES} from '../worldtree-journey-world.js';
import {bossApproach} from '../worldtree-boss-approach.js';
import {relicShot,SHOT_RADIUS,SHOT_STEP} from '../worldtree-relic-attack-plan.js';
import {WAVE_SPEED,urosArrow,ARROW_RADIUS} from '../worldtree-uros.js';

// Combat fixtures, not save unlocks. No player input is synthesized by
// the cue. The same playthrough with no response must still take damage.
const cases=[
 ['bow',12,10,'relic'],['sword',12,13,'relic'],['rope',14,9,'relic'],
 ['shroud',12,10,'relic'],['crown',12,13,'relic'],['uros',12,12,'arrow'],['book',9,8,'ink']
];
function room([id,x,y]){
 const scene=id==='uros'?'heartwell':id==='book'?'firstLeaf':'relic-'+id+'-boss';
 const s=game({v:1,scene,owned:['staff','bow','sword','rope','shroud','crown'],intro:3,p:{x,y},face:'up',
  water:{rubble:true},archive:{water:true,print:true,clasps:1},witch:{ties:['rootspan']},
  court:{inside:true,glass:true,procession:true},root:{altar:true,shown:true,cooled:true,crossed:true}},{campaign:true});
 assert.equal(s.scene,scene);return s;
}
function play(spec,dt,react=false,limit=1){
 const s=room(spec),hits=[],seen=new Set();
 let first,star,triggered=false;
 while(s.clock<9&&hits.length<limit){
  const cue=dodgeTell(s,undefined,dt);
  if(cue){
   if(first==null){
    const saved=structuredClone(progress(s)),actor=s.relicBoss??s.uros??s.compositor;
    const original=structuredClone(actor);
    assert.deepEqual(dodgeTell(s,undefined,dt),cue);
    assert.deepEqual(actor,original);assert.deepEqual(progress(s),saved);
    first=s.clock;
   }
   if(cue.now)star??=s.clock;
   if(react&&!triggered&&s.clock-first>=.2-1e-8){
    assert.equal(dodge(s),true);triggered=true;
    assert.equal(dodgeTell(s),undefined);
   }
  }
  tick(s,dt);
  for(const e of s.events)if((e.type==='hurt'||e.type==='dodgeSlip')&&!seen.has(e)){
   seen.add(e);hits.push({e,first,star});first=star=undefined;triggered=false;
  }
 }
 assert.equal(hits.length,limit,s.scene);return hits;
}

test('stationary G can read each arena and the archive, with the star inside the real window',()=>{
 for(const spec of cases)for(const dt of [1/60,.025,.05,1/12,.1]){
  const [{e,first,star}]=play(spec,dt);
  assert.equal(e.type,'hurt');assert.equal(e.kind,spec[3]);
  assert.ok(e.t-first>.23&&e.t-first<=.41,spec[0]);
  assert.ok(e.t-star>0&&e.t-star<=DODGE.window+1e-8,spec[0]);
  const [actual]=play(spec,dt,true);
  assert.equal(actual.e.type,'dodgeSlip',spec[0]);assert.equal(actual.e.kind,spec[3]);
 }
});

test('the second burn in the forge and the moving page are fresh contacts',()=>{
 for(const spec of [cases[1],cases[6]])for(const react of [false,true]){
  const [a,b]=play(spec,.025,react,2);
  assert.equal(b.e.type,react?'dodgeSlip':'hurt');assert.equal(b.e.kind,spec[3]);
  assert.ok(b.first>a.e.t);
  assert.ok(b.e.t-b.first>.25&&b.e.t-b.first<.38);
  if(spec[0]==='sword'&&!react)assert.ok(b.first<a.e.t+1.35);
 }
});

test('a protected shot cannot hide a later one aimed at the same spot, and returns never count',()=>{
 const s=room(cases[4]),b=s.relicBoss,map=SCENES[s.scene];
 const hit=b=>relicShot({x:s.p.x,y:s.p.y-b},s.p,{speed:5});
 const first=hit(.92),late=hit(1.8);
 b.shots=[first];s.immuneUntil=.15;
 assert.equal(dodgeTell(s),undefined);
 b.shots.push(late);
 assert.ok(bossApproach(s,map,s.p,.325)>s.immuneUntil);assert.ok(dodgeTell(s));
 late.turned=true;assert.equal(dodgeTell(s),undefined);
 late.turned=false;s.focus=true;assert.equal(dodgeTell(s),undefined);
 s.focus=false;b.duel.openUntil=1;assert.equal(dodgeTell(s),undefined);
});

test('a gap in the page, a stump and the far side of a wave stay safe',()=>{
 const book=room(cases[6]),e=book.compositor;
 Object.assign(e,{phase:'fan',gap:book.p.y,swept:false,since:0,until:1.45});
 book.clock=.18;
 assert.equal(dodgeTell(book),undefined);e.gap-=2;assert.ok(dodgeTell(book));
 e.swept=true;assert.equal(dodgeTell(book),undefined);
 const s=room(cases[5]),b=s.uros,hero=s.p,origin={x:hero.x,y:hero.y-2};
 const map={...SCENES[s.scene],props:[{kind:'rootStump',x:hero.x,y:hero.y-1}]};
 Object.assign(b,{phase:'rootWave',since:0,until:1.78,wave:{origin,radius:0,hit:false}});
 const time=()=>bossApproach(s,map,hero,.325);
 assert.equal(time(),Infinity);map.props=[];assert.ok(time()<.325);
 s.clock=.45;b.wave.radius=s.clock*WAVE_SPEED;
 assert.equal(time(),Infinity);
 b.wave=null;b.shots=[urosArrow(origin,hero)];assert.ok(time()<s.clock+.325);
 map.props.push({kind:'rootStump',x:hero.x,y:hero.y-1});
 assert.equal(time(),Infinity);
 b.shots=[];b.phase='forkAir';b.pin={at:hero};b.until=s.clock+.2;assert.ok(dodgeTell(s));
 b.phase='forkGround';assert.equal(dodgeTell(s),undefined);
 b.marks=[{...hero,fire:s.clock+.3}];assert.ok(dodgeTell(s));b.marks[0].fell=true;assert.equal(dodgeTell(s),undefined);
});

test('a slow frame crossing the end of hurt protection samples each shot at entry',()=>{
 for(const index of [0,4,5])for(const dt of [.025,.05,.08,.1,.12])for(const later of [false,true]){
  const s=room(cases[index]),b=s.relicBoss||s.uros,hp=s.hp,arrow=index===5;
  const origin={x:s.p.x,y:s.p.y-2},r=arrow?ARROW_RADIUS:SHOT_RADIUS;
  const make=fraction=>{
   const shot=arrow?urosArrow(origin,s.p):relicShot(origin,s.p);
   shot.y=s.p.y-r-fraction*shot.vy*(arrow?dt:Math.min(dt,SHOT_STEP));
   return shot;
  };
  s.immuneUntil=dt*.50;
  b.shots=[make(.25)];
  if(later)b.shots.push(make(.75));
  assert.equal(!!dodgeTell(s,undefined,dt),later);
  tick(s,dt);
  assert.equal(b.shots.length,0);
  assert.equal(s.hp,hp-Number(later));
 }
});

test('a blocked pulse at the end of Neti’s rail cannot inflict a second invisible hit',()=>{
 const s=room(['bow',17,7]),seen=new Set();
 const times=[];
 for(let i=0;i<55;i++){
  const tell=dodgeTell(s,undefined,.1);
  tick(s,.1);
  for(const e of s.events)if(e.type==='hurt'&&!seen.has(e)){
   assert.ok(tell?.now);seen.add(e);times.push(Math.round(e.t*1000));
  }
 }
 assert.deepEqual(times,[2500,5300]);
});

test('one long frame during protection does not flash a false warning for a queued or moving shot',()=>{
 const s=room(cases[4]),b=s.relicBoss;
 const shot=(distance,speed)=>relicShot({x:s.p.x,y:s.p.y-distance},s.p,{speed});
 b.attack='fan';b.phase='wind';b.until=.077;
 b.plan={shots:[shot(1,3.3)],hazards:[]};
 s.immuneUntil=.246;
 for(const frame of [.033,.067,.03])assert.equal(dodgeTell(s,undefined,frame),undefined);
 s.immuneUntil=.21;
 assert.ok(dodgeTell(s,undefined,.067));
 b.phase='hunt';b.plan=null;b.shots=[shot(1.52,5)];
 s.immuneUntil=.23;
 for(const frame of [.042,.10,.042])assert.equal(dodgeTell(s,undefined,frame),undefined);
 s.immuneUntil=.17;
 assert.ok(dodgeTell(s,undefined,.10));
});
