import {test} from 'node:test';
import assert from 'node:assert/strict';
import {SCENES} from '../worldtree-journey-world.js';
import {loadCampaign,progress,interact,nearby,walk,position,tick,blocked,snack} from '../worldtree-journey.js';
import {travellingParty,visitingSpeaker} from '../worldtree-friend-scene.js';
import {answer,trips,friendName,friendAlert} from '../worldtree-promises.js';
import {maxHealth} from '../worldtree-health.js';
import {speechLine} from '../worldtree-speech.js';

const seed={v:1,scene:'bakery',p:{x:12,y:11},face:'up',seen:Object.keys(SCENES),
 owned:['staff','bow','sword','rope','shroud','crown'],water:{spring:true},earth:{met:true},court:{met:true}};
function stage(s){
 const draw=travellingParty();
 const frame=()=>draw(s,SCENES[s.scene],position(s));
 const pass=count=>{
  for(let i=0;i<count;i++){tick(s,1/60);frame();}
  return frame();
 };
 return {frame,pass};
}
for(const id of ['naia','gabia','ifrit'])test(id+' traces each real corner, steps aside and sleeps without changing a save',()=>{
 const s=loadCampaign({...seed,spirit:id}),{frame,pass}=stage(s);
 const visible=()=>frame()?.visitors[id];
 const history=new Set();
 pass(45);
 assert.equal(visible().solid,1);
 for(const way of 'lluurrrrddllllrru'){
  assert.ok(walk(s,({u:'up',l:'left',r:'right',d:'down'})[way]));
  for(let i=0;i<10;i++){
   tick(s,1/60);
   const before=progress(s),where=position(s),a=visible();
   assert.deepEqual(progress(s),before);
   if(a.solid>.7){
    assert.ok(Math.hypot(where.x-a.x,where.y-a.y)>.87);
    assert.ok(!blocked(s,{x:Math.round(a.x),y:Math.round(a.y)}));
    history.add(a.face);
   }
  }
 }
 assert.equal(history.size,4);pass(480);assert.ok(visible().nap);
 s.hp=1;pass(1);assert.ok(!visible().nap);
 s.worn=true;assert.equal(visible(),undefined);s.worn=false;
 assert.equal(drawHidden(s),undefined);
 function drawHidden(run){return travellingParty()(run,SCENES[run.scene],run.p,true);}
});
test('arrival, pin and speaking position come from the exact landmark, with room for the baker',()=>{
 const prior={};
 for(const [key,t]of Object.entries(trips)){
  const map=SCENES[t.room],spot=map.props.find(o=>o.kind===t.prop);
  const id=t.id,memories=prior[id]??=[];
  const raw={...seed,scene:t.room,p:{x:spot.x,y:spot.y+1},spirit:id,promises:{[id]:{kept:memories}}};
  const run=loadCampaign({...raw,cleared:loadCampaign(raw).foes.map(e=>e.id)});
  assert.ok(answer(run,id,key,true));
  const {pass}=stage(run);
  const actor=pass(52).visitors[id];
  assert.equal(actor.solid,1,key);
  for(const o of map.props.filter(p=>['eshur','sari','maison','veroo'].includes(p.kind))){
   assert.ok(Math.hypot(actor.x-o.x,actor.y-o.y)>1.16,'avoid sprite overlap '+key);
  }
  assert.equal(nearby(run)?.kind,t.prop);interact(run);pass(8);
  assert.equal(speechLine(run.message).name,friendName(id));
  const mouth=visitingSpeaker(run,speechLine(run.message));
  assert.ok(mouth&&!mouth.remote);assert.equal(mouth.x,actor.x+.5);
  memories.push(key);
  const after=progress(run);
  pass(330);
  assert.deepEqual(progress(run).promises,after.promises);
 }
});
test('a shared serving buys one watch on a real later rest, not another heal',()=>{
 const scene={...seed,scene:'refuge',p:{x:8,y:7},spirit:'ifrit',purse:{bun:true},hp:1};
 let s=loadCampaign(scene);
 assert.equal(nearby(s)?.kind,'cot');assert.ok(snack(s,'bun'));
 s=loadCampaign(progress(s));assert.equal(s.promises.ifrit.watch,true);
 const before=s.hp,{pass}=stage(s);
 pass(32);
 interact(s);assert.equal(s.hp,maxHealth(s));assert.match(s.message,/우유빵/);
 assert.ok(s.message.includes('+'+(s.hp-before)));
 assert.equal(progress(s).promises.ifrit.watch,undefined);
 assert.equal(s.events.filter(e=>e.what==='watch').length,1);
 assert.equal(pass(46).visitors.ifrit.face,'right','thank Butter first');
 const guard=pass(23).visitors.ifrit;
 assert.equal(guard.door.to,'witch','ignore both closer, locked staircases');
 assert.equal(guard.face,'down','stand watch over the open entrance');
 s.hp--;interact(s);assert.equal(s.events.filter(e=>e.what==='watch').length,1);
});
test('no double on a home visit, no permanent disappearance after an alert',()=>{
 const s=loadCampaign({...seed,spirit:'naia'}),{pass,frame}=stage(s);
 pass(18);assert.equal(frame().visitors.naia.solid,1);
 s.foes.push({hp:1,p:{x:9,y:11},phase:'wind'});
 assert.equal(friendAlert(s),true);
 for(let i=0;i<10;i++){s.clock+=.025;frame();}
 assert.equal(frame().visitors.naia.solid,0);s.foes=[];
 pass(20);assert.equal(frame().visitors.naia.solid,1);
 s.scene='lake';assert.equal(frame().visitors.naia,undefined);
});
