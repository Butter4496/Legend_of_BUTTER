import test from 'node:test';
import assert from 'node:assert/strict';
import {game,attack,tick,use,equip,progress} from '../worldtree-journey.js';
import {foePosition} from '../worldtree-journey-combat.js';
import {advanceHook,castHook,takeGathered} from '../worldtree-rope-combat.js';
import {DIRECTIONS} from '../worldtree-world.js';

const open=()=>false;
function yard(){
 const owned=['staff','bow','sword','rope','shroud'];
 const s=game({v:1,intro:3,scene:'works',p:{x:13,y:7},face:'right',owned,equipped:'rope',dungeons:{cleared:owned}},{campaign:true});
 const spots={yard:[11,7],'yard-drone':[16,7],'yard-guard':[13,9]};
 for(const e of s.foes){
  const [x,y]=spots[e.id];e.p={x,y};e.until=99;
 }
 return s;
}
function pack(points,face='right'){
 const s=yard();s.face=face;
 s.foes=points.map(([x,y],i)=>({...s.foes[0],id:String(i),p:{x:s.p.x+x,y:s.p.y+y}}));
 return s;
}
function land(s,solid=open){
 s.clock=s.hook.end;advanceHook(s,solid,foePosition);
}
function advance(s,t,dt=1/60){
 for(;t>1e-8;t-=dt)tick(s,Math.min(t,dt));
}

test('a circular cast includes rear and diagonal foes within four tiles, five after refinement',()=>{
 for(const upgraded of [false,true]){
  const s=pack([[-4,0],[2,2],[-2,-2],[0,4],[4,1],[3,3],[3,4],[5,1]]);
  if(upgraded)s.upgrades.add('rope');
  assert.ok(castHook(s,open,foePosition));
  assert.deepEqual(s.foes.map(e=>!!e.hook),[true,true,true,true,upgraded,upgraded,upgraded,false]);
 }
});

test('each facing gathers a pack into separate forward cells without crossing Butter',()=>{
 for(const [face,[dx,dy]] of Object.entries(DIRECTIONS)){
  const s=pack([[3,0],[-3,0],[0,3],[0,-3],[2,2],[-2,-2]],face);
  assert.ok(castHook(s,open,foePosition));
  for(const e of s.foes){
   assert.ok(e.hook);
   for(let i=0;i<=20;i++){
    const p=foePosition(e,s.hook.end*i/20);
    assert.ok(Math.hypot(p.x-s.p.x,p.y-s.p.y)>=.65);
   }
  }
  land(s);
  assert.equal(new Set(s.foes.map(e=>JSON.stringify(e.p))).size,s.foes.length);
  assert.ok(s.foes.every(e=>(e.p.x-s.p.x)*dx+(e.p.y-s.p.y)*dy>=1&&e.phase==='stun'&&!e.hook));
  assert.equal(s.events.filter(e=>e.type==='hookLand').length,1);
 }
});

test('a pair keeps the closer shoulder on both sides of the cast',()=>{
 for(const side of [-1,1]){
  const s=pack([[1,0],[0,side*3]]);
  castHook(s,open,foePosition);land(s);
  assert.deepEqual(s.foes[1].p,{x:14,y:7+side});
 }
});

test('closed corners, walls, protected foes and an inward shield are respected independently',()=>{
 const s=pack([[-2,0],[-1,-1],[3,0],[0,3],[0,-3],[1,0],[2,-2]]);
 s.foes[2].guardian=true;
 Object.assign(s.foes[3],{kind:'guard',phase:'wind',face:'up'});
 Object.assign(s.foes[4],{kind:'guard',phase:'wind',face:'up'});
 s.foes[5].sentry=true;s.foes[6].phase='strike';
 const wall=p=>p.x===12&&p.y===7;
 assert.ok(castHook(s,wall,foePosition));
 assert.deepEqual(s.hook.lines.map(l=>l.id),['4']);
 assert.notDeepEqual(s.hook.lines[0].to,s.foes[5].p);
});

test('a corridor fills from near to far, without pulling a rear foe through the player',()=>{
 const s=pack([[4,0],[3,0],[2,0],[-3,0]]);
 const corridor=p=>p.y!==7;
 castHook(s,corridor,foePosition);land(s,corridor);
 assert.deepEqual(s.foes.map(e=>e.p.x),[16,15,14,10]);
 assert.equal(s.gathered.targets.size,3);
});

test('one blocked path mid-pull does not interrupt other lines, even on a long frame',()=>{
 const s=pack([[4,0],[0,3],[0,-3]]);
 castHook(s,open,foePosition);
 land(s,p=>p.x===15&&p.y===7);
 assert.deepEqual(s.foes[0].p,{x:17,y:7});
 assert.deepEqual([...s.gathered.targets.keys()],['1','2']);
 assert.ok(!s.hook&&s.foes.every(e=>!e.hook));
});

test('one queued or just-landed melee swing hits each gathered foe once at every tick rate',()=>{
 for(const dt of [1/120,1/30,.12])for(const weapon of ['staff','sword','refined'])for(const wait of [0,.41]){
  const s=yard();
  if(weapon==='refined')s.upgrades.add('sword');
  const damage=weapon==='staff'?1:2;
  use(s);advance(s,wait,dt);
  assert.deepEqual(s.foes.map(e=>e.hp),[2,3,3]);
  assert.ok(attack(s,weapon==='staff'?'staff':'sword'));
  advance(s,.65-wait,dt);
  const hits=s.events.filter(e=>e.hooked);
  assert.equal(hits.length,3);
  assert.equal(new Set(hits.map(e=>e.id)).size,3);
  assert.deepEqual(s.foes.map(e=>e.hp),[2-damage,3-damage,3-damage]);
  assert.ok(!s.hook&&!s.buffer&&!s.gathered);
 }
});

test('a cancelled group leaves no queued attack or saved snare and a late swing gets no sweep',()=>{
 const s=yard();use(s);attack(s);advance(s,.23);
 const resumed=game(progress(s),{campaign:true});
 equip(s,'bow');advance(s,.6);
 for(const run of [s,resumed]){
  assert.ok(!run.buffer&&!run.hook&&!run.gathered&&run.foes.every(e=>!e.hook));
  assert.deepEqual(run.foes.map(e=>e.hp),[2,3,3]);
 }
 const stale=yard();use(stale);advance(stale,1);
 assert.equal(takeGathered(stale,stale.face),undefined);
});
