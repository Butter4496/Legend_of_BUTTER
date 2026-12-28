import test from 'node:test';
import assert from 'node:assert/strict';
import {loadCampaign,progress,tick,pressDirection,blocked,shoot,slingSight} from '../worldtree-journey.js';
import {ORE_PIN,oreDepth} from '../worldtree-ore-lift.js';
import {SCENES} from '../worldtree-journey-world.js';

const yard=(x=7,stones=10)=>loadCampaign({v:1,intro:3,scene:'works',owned:['staff'],p:{x,y:7},face:'right',purse:{stones},hp:3});
const run=(s,n)=>{for(;n>1e-8;n-=.025)tick(s,Math.min(.025,n));};

test('an actual pellet releases the ore and a charging patrol stops at its leading edge',()=>{
 const idle=yard(),s=yard(),e=s.foes.find(f=>f.id==='yard'),hp=e.hp;
 run(idle,1.9);assert.equal(idle.hp,2);
 run(s,.85);assert.equal(e.phase,'wind');
 assert.equal(slingSight(s,'right').hit,'ore');
 assert.ok(shoot(s));run(s,.05);
 assert.equal(s.oreLift,null);assert.equal(s.purse.stones,9);
 run(s,.15);assert.ok(oreDepth(s)>0&&oreDepth(s)<1);assert.equal(blocked(s,ORE_PIN),false);
 run(s,.25);assert.equal(blocked(s,ORE_PIN),true);assert.equal(oreDepth(s),1);
 assert.equal(slingSight(s,'right').surface,'metal');assert.ok(slingSight(s,'right').to.x<ORE_PIN.x);
 run(s,.65);assert.equal(s.hp,3);assert.equal(e.hp,hp);assert.equal(e.phase,'stun');
 assert.deepEqual(e.p,{x:10,y:7});
 assert.equal(s.events.filter(v=>v.type==='bodyImpact'&&v.ore).length,1);
 const save=progress(s),resume=loadCampaign(save);
 assert.equal(resume.oreLift,null);assert.equal(blocked(resume,ORE_PIN),false);
 assert.deepEqual(progress(resume),save);
 run(s,2.6);assert.equal(s.oreLift,null);assert.equal(blocked(s,ORE_PIN),false);
});
test('an intercepted pellet cannot also release ore',()=>{
 const s=yard();s.foes[0].p={x:8,y:7};
 assert.equal(slingSight(s,'right').surface,'foe');assert.ok(shoot(s));
 run(s,.5);assert.ok(s.events.some(v=>v.type==='foeHit'));assert.equal(s.oreLift,null);
});
test('stepping beneath a falling load raises it without embedding the hero or the checkpoint',()=>{
 const s=yard(8);s.foes=[];assert.ok(shoot(s));run(s,.1);
 pressDirection(s,'right',1);run(s,.4);assert.deepEqual(s.p,ORE_PIN);
 assert.ok(s.oreLift.rise);assert.ok(!blocked(s,s.p));assert.equal(s.hp,3);
 assert.deepEqual(loadCampaign(progress(s)).p,ORE_PIN);
 pressDirection(s,'down',1);run(s,.6);assert.deepEqual(s.p,{x:9,y:8});
 assert.equal(s.oreLift,null);assert.ok(!s.events.some(e=>e.type==='oreFall'));
});
test('all yard approaches remain connected without stones and with the basket down',()=>{
 for(const stones of [0,10]){
  const s=yard(7,stones);s.foes=[];
  assert.equal(shoot(s),!!stones);run(s,.6);assert.equal(blocked(s,ORE_PIN),!!stones);
  const walk=[s.p],seen=new Set(),key=p=>p.x+','+p.y;
  for(const p of walk){
   seen.add(key(p));
   for(const [x,y] of [[0,1],[1,0],[0,-1],[-1,0]]){
    const q={x:p.x+x,y:p.y+y};
    if(seen.has(key(q))||blocked(s,q))continue;
    seen.add(key(q));walk.push(q);
   }
  }
  for(const door of SCENES.works.exits)
   assert.ok(walk.some(p=>Math.abs(p.x-door.x)+Math.abs(p.y-door.y)===1),door.to);
 }
});
