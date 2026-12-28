import test from 'node:test';
import assert from 'node:assert/strict';
import {loadCampaign,progress,exitLocked,blocked,tick,nearby,walk,use} from '../worldtree-journey.js';
import {SCENES} from '../worldtree-journey-world.js';
import {createRoomCamera,unobstructedFrame} from '../worldtree-camera.js';
import {actionNoticeZones} from '../worldtree-notice-space.js';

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
const shutters=s=>{
 const doors=SCENES[s.scene].exits.filter(e=>e.collector);
 assert.equal(doors.length,2);
 return Object.fromEntries(doors.map(e=>{
  const shut=exitLocked(s,e),x=e.collector==='west'?8:16;
  for(let y=0;y<17;y++){
   assert.equal(blocked(s,{x,y}),shut||y!==9);
   assert.equal(blocked(s,{x,y},s.clock,true),shut||y!==9);
  }
  return [e.collector,!shut];
 }));
};
test('both mirrors require a practiced crown and a real reflected pulse',()=>{
 for(const [has,seals] of [[false,[]],[true,[]],[true,['practice']]]){
  let s=room('crown','hall',12,9,'up',has,seals);
  tickFor(s,2.5);assert.deepEqual(shutters(s),{west:false,east:false});
  if(has){assert.ok(use(s));tickFor(s,2.5);}
  s=again(s);assert.deepEqual(shutters(s),{west:false,east:false});
  for(const x of [6,18]){
   const out={x,y:9},r=loadCampaign({...progress(s),p:out,checkpoint:out});
   assert.ok(r.p.x>8&&r.p.x<16&&r.checkpoint.x>8&&r.checkpoint.x<16);
  }
 }
});
for(const west of [true,false])test('the split mirror can start '+(west?'west':'east')+', recover mid-trip and redirect without clearing a wing',()=>{
 let s=room('crown','hall',12,9,west?'left':'right',true,['practice']);
 assert.ok(use(s));tickFor(s,1.11);
 assert.deepEqual(shutters(s),{west:false,east:false});
 tickFor(s,.04);
 assert.deepEqual(shutters(s),{west,east:!west});
 assert.ok(!walk(s,west?'right':'left'));tickFor(s,.15);
 assert.deepEqual(shutters(s),{west,east:!west},'one pulse cannot light both sides');
 s=again(s);
 const out=west?'left':'right',back=west?'right':'left';
 step(s,out,7);s=again(s);step(s,out);
 assert.equal(s.scene,'relic-crown-'+(west?'west':'east'));
 s=again(s);step(s,back);s=again(s);step(s,back,7);
 assert.deepEqual(s.p,{x:12,y:9});
 assert.ok(west?s.checkpoint.x<8:s.checkpoint.x>16);
 assert.ok(use(s));tickFor(s,2.15);
 assert.deepEqual(s.checkpoint,{x:12,y:9},'retargeting moves the checkpoint off the closed side');
 s=again(s);
 assert.deepEqual(shutters(s),{west:!west,east:west});
 assert.deepEqual([...s.dungeons.seals],['crown-practice','crown-passage']);
 assert.ok(exitLocked(s,SCENES[s.scene].exits.find(e=>e.relicAntechamber)));
});
test('legacy western approaches resume inside the gate and completed collectors stay latched',()=>{
 const old=room('crown','west',18,10,'left',false,['west']);
 assert.equal(old.scene,'relic-crown-hall');assert.equal(old.p.x,12);
 assert.deepEqual(shutters(again(old)),{east:false,west:false});
 const before=room('crown','hall',14,9,'right',true,['west','practice']);
 assert.deepEqual(shutters(before),{west:true,east:false});
 const after=room('crown','hall',19,9,'right',true,['west','practice','passage']);
 assert.equal(after.p.x,19);assert.deepEqual(shutters(again(after)),{west:true,east:true});
});
test('both glass receivers are inside the phone controls and protected from notices',()=>{
 const s=room('crown','hall',12,9,'right',true,['practice']);
 const m=SCENES[s.scene],dev=m.relicDungeon.passage;
 for(const [w,h] of [[480,274],[568,320],[844,390],[390,844]]){
  const area=unobstructedFrame(w,h,{
   pad:{width:144,right:160,top:h-158},thumb:{left:w-172},hud:{right:172,bottom:108},start:{left:w-91,bottom:64}
  });
  const view=createRoomCamera().read(m,s.p,w,h,area,0);
  for(const q of [dev.target,dev.west]){
   const x=(q.x+.5-view.left)*view.tile;
   assert.ok(x-view.tile*.46>=(w>h?160:0)&&x+view.tile*.46<=(w>h?w-172:w),[w,x]);
   assert.ok(actionNoticeZones(s).some(r=>q.x+.5>=r.x&&q.x+.5<=r.x+r.w&&q.y+.5>=r.y&&q.y+.5<=r.y+r.h));
  }
 }
});
