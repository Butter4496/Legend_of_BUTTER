import test from 'node:test';
import assert from 'node:assert/strict';
import {loadCampaign,progress,exitLocked,blocked,tick,nearby,walk,use} from '../worldtree-journey.js';
import {SCENES} from '../worldtree-journey-world.js';

const tools=['staff','bow','sword','rope','shroud','crown'];
const room=(id,part,x,y,face,ready=true,seals=[])=>loadCampaign({
 v:1,expedition:{bloom:true},intro:3,scene:'relic-'+id+'-'+part,p:{x,y},face,
 owned:tools.slice(0,tools.indexOf(id)+Number(ready)),equipped:ready?id:'staff',
 dungeons:{keys:[id],earned:ready?[id]:[],seals:seals.map(key=>id+'-'+key)}
});
const tickFor=(s,n)=>{for(;n>1e-8;n-=.025)tick(s,Math.min(.025,n));};
const step=(s,face,n=1)=>{
 for(let i=0;i<n;i++){assert.ok(walk(s,face),s.scene+' '+s.p.x+','+s.p.y+' '+face);tickFor(s,.24);}
};
const again=s=>{
 const data=progress(s),loaded=loadCampaign(data);
 assert.deepEqual(progress(loaded),data);return loaded;
};
test('the lower tower is an approach, not a back door into the treasure or upper hall',()=>{
 let s=room('rope','hall',5,9,'left',false);
 step(s,'left');s=again(s);assert.equal(s.scene,'relic-rope-practice');
 assert.deepEqual(s.p,{x:8,y:12});
 step(s,'up',2);assert.ok(!walk(s,'right'));assert.ok(!nearby(s)?.kind?.includes('Rope'));
 const doors=SCENES[s.scene].exits;
 for(const d of doors)assert.equal(exitLocked(s,d),!!d.needs);
 step(s,'left',2);step(s,'down',3);assert.equal(s.scene,'relic-rope-west');
 step(s,'up');assert.equal(s.scene,'relic-rope-practice');
 const bad={x:11,y:10};
 s=loadCampaign({...progress(s),p:bad,checkpoint:bad});
 assert.ok(s.p.x<=8&&s.checkpoint.x<=8);
});
test('only tying the bell opens the lift and it stays reversible on both levels across reloads',()=>{
 let s=again(room('rope','practice',8,10,'right',true,['west']));
 assert.equal(nearby(s).kind,'relicRope');
 assert.ok(blocked(s,{x:9,y:10},s.clock,true));assert.ok(use(s));
 s=again(s);assert.ok(!blocked(s,{x:9,y:10}));
 step(s,'right',5);s=again(s);
 assert.deepEqual(s.p,{x:8,y:5});assert.equal(s.scene,'relic-rope-hall');
 assert.ok(!s.dungeons.seals.has('rope-passage'));
 step(s,'left');s=again(s);assert.deepEqual(s.p,{x:12,y:10});
 step(s,'left',4);step(s,'down',2);step(s,'right');
 assert.deepEqual(s.p,{x:5,y:9});assert.equal(s.scene,'relic-rope-hall');
});
test('the watch gallery cannot be entered from the middle, even in a cloak',()=>{
 for(const [owned,seals] of [[false,[]],[true,['west']],[true,['west','practice']]]){
  const s=room('shroud','hall',12,10,'up',owned,seals);
  if(owned)assert.ok(use(s));
  assert.ok(!walk(s,'up'));assert.ok(blocked(s,{x:12,y:9},s.clock,true));
  const bad={x:12,y:6},r=loadCampaign({...progress(s),p:bad,checkpoint:bad});
  assert.ok(r.p.y>=10&&r.checkpoint.y>=10);
  assert.ok(!r.dungeons.seals.has('shroud-passage'));
 }
});
test('the far latch opens only on a cloaked crossing and keeps the central shortcut after reload',()=>{
 let s=room('shroud','hall',10,9,'right',true,['west','practice']);
 assert.ok(!walk(s,'right'));assert.ok(use(s));step(s,'right',2);
 s=again(s);assert.ok(s.worn);assert.equal(s.p.x,12);
 assert.ok(!walk(s,'up'));
 assert.ok(use(s));assert.ok(!walk(s,'right'));
 step(s,'left',2);assert.ok(!s.dungeons.seals.has('shroud-passage'));
 assert.ok(use(s));step(s,'right',5);s=again(s);
 assert.ok(!s.dungeons.seals.has('shroud-passage'));
 step(s,'right');assert.ok(s.dungeons.seals.has('shroud-passage'));
 assert.equal(s.p.x,16);assert.ok(use(s));
 s=again(s);step(s,'left',4);step(s,'down',3);step(s,'up',6);
 assert.deepEqual(s.p,{x:12,y:6});assert.equal(s.worn,false);
 assert.ok(exitLocked(s,SCENES[s.scene].exits.find(e=>e.relicAntechamber)));
});
