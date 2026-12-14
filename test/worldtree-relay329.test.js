import test from 'node:test';
import assert from 'node:assert/strict';
import {SCENES} from '../worldtree-journey-world.js';
import {game,progress,nearby,tick,walk,blocked,quickBow,interact,attack,exitLocked} from '../worldtree-journey.js';
import {repeatableFoe} from '../worldtree-journey-combat.js';
import {relicHint} from '../worldtree-relic-dungeons.js';
import {sweepLoot} from '../worldtree-journey-forage.js';
import {createRoomCamera,unobstructedFrame} from '../worldtree-camera.js';

const owned=['staff','bow','sword','rope','shroud','crown'];
const begin=(scene,x,y,extras={})=>game({v:1,scene,p:{x,y},intro:3,owned,face:'right',...extras},{campaign:true});
const wait=(s,n=16)=>{for(let i=0;i<n;i++)tick(s,1/60);};
const step=(s,face)=>{assert.ok(walk(s,face));wait(s);};
const door=(s,face)=>SCENES[s.scene].exits.find(e=>e.face===face&&!e.relicShortcut);

test('first visit keeps the unarmed player at the pedestal and rescues earlier entry saves',()=>{
 const s=begin('relic-staff-hall',12,13,{owned:[]});
 assert.equal(walk(s,'down'),false);
 assert.ok(exitLocked(s,door(s,'right')));
 for(let i=0;i<4;i++)step(s,'up');
 interact(s);assert.deepEqual(s.owned,['staff']);
 assert.ok(!exitLocked(s,door(s,'down')));assert.ok(exitLocked(s,door(s,'right')));
 const old=begin('relic-staff-entry',12,5,{owned:[]});
 step(old,'up');assert.equal(old.scene,s.scene);
 const bow=begin('relic-bow-hall',12,13,{owned:['staff'],dungeons:{keys:['bow']}});
 assert.ok(!exitLocked(bow,door(bow,'left')));assert.ok(exitLocked(bow,door(bow,'right')));
});

test('keepers and their chest stay solved, patrols can return, shortcut leads to the actual north door',()=>{
 for(const id of owned){
  const name='relic-'+id;
  const cleared=[name+'-keeper-0',name+'-keeper-1'];
  const s=begin(name+'-entry',12,13,{cleared,patrolDown:[]});
  assert.equal(s.foes.length,0);assert.ok(!repeatableFoe(cleared[0]));
  if(id!=='staff')assert.ok(!repeatableFoe(name+'-inner-guard-0'));
  assert.ok(repeatableFoe(name+'-east-patrol'));
  const old=begin(name+'-east',16,6,{dungeons:{seals:[id+'-east']}});
  const map=SCENES[old.scene],exit=map.exits.find(e=>e.relicShortcut);
  assert.ok(!blocked(old,{x:13,y:9}));assert.ok(!exitLocked(old,exit));
  assert.deepEqual(relicHint(old,map).slice(-2),[exit.x,exit.y]);
  assert.ok(!old.dungeons.seals.has(id+'-relay'));
  const far=begin(name+'-east',16,6);
  assert.ok(far.dungeons.seals.has(id+'-relay'));assert.ok(!far.dungeons.seals.has(id+'-east'));
  assert.ok(!blocked(far,far.p));assert.ok(exitLocked(far,exit));
 }
});

test('wrong-way dashes never land in a pit, and saving mid-leap restores the safe starting bank',()=>{
 const s=begin('relic-sword-east',10,9,{face:'down'});
 s.foes=[];assert.equal(quickBow(s),false);assert.ok(!blocked(s,s.p));
 const q=begin(s.scene,8,10);q.foes=[];
 assert.equal(nearby(q).kind,'jumpBank');interact(q);wait(q,5);
 assert.ok(q.leap);assert.deepEqual(progress(q).p,{x:8,y:10});
 assert.ok(!game(progress(q)).dungeons.seals.has('sword-relay'));
 wait(q);assert.deepEqual(q.p,{x:12,y:10});assert.ok(q.dungeons.seals.has('sword-relay'));
 assert.ok(!q.leap);assert.equal(nearby(q)?.kind==='jumpBank',false);
});

test('the two shadow trails require an unbroken walk, including when using the action prompt',()=>{
 for(const id of ['shroud','crown']){
  const s=begin('relic-'+id+'-east',id==='shroud'?17:9,id==='shroud'?7:9,{equipped:'staff',dungeons:{seals:id==='shroud'?['shroud-relay']:[]}});
  s.foes=[];const face=id==='shroud'?'down':'right',flag=id==='shroud'?'shroud-east':'crown-relay';
  assert.equal(nearby(s).kind,'relicVeil');interact(s);assert.ok(s.worn);
  step(s,face);step(s,id==='shroud'?'left':'up');step(s,id==='shroud'?'right':'down');
  step(s,face);step(s,face);assert.ok(!s.dungeons.seals.has(flag));
  for(let i=0;i<3;i++)step(s,id==='shroud'?'up':'left');
  for(let i=0;i<3;i++)step(s,face);
  assert.ok(s.dungeons.seals.has(flag));
 }
});

test('a second swing gathers loose loot only within reach, with no duplicate or wasted healing',()=>{
 const s=begin('hub',13,10,{hp:2});s.foes=[];
 const heart='hub/14,10';assert.ok(attack(s));wait(s,30);
 assert.ok(s.purse.cut.has(heart));assert.equal(s.hp,2);
 sweepLoot(s,SCENES.hub,()=>{},{...s.p},'right',()=>true,1);
 assert.equal(s.hp,2);assert.ok(!s.purse.gathered.has(heart));
 assert.ok(attack(s));wait(s,30);assert.equal(s.hp,3);assert.ok(s.purse.gathered.has(heart));
 assert.ok(attack(s));wait(s,30);assert.equal(s.hp,3);
 const full=begin('hub',13,10);full.foes=[];
 for(let i=0;i<2;i++){assert.ok(attack(full));wait(full,30);}
 assert.ok(full.purse.cut.has(heart));assert.ok(!full.purse.gathered.has(heart));
});

test('portrait view keeps both dash plates inside the same fixed-scale frame',()=>{
 for(const id of ['relic-sword-east','relic-bow-east','relic-bow-practice','relic-sword-west']){
  const map=SCENES[id],room=map.relicDungeon,lane=room.relay?.tool==='bow'?room.relay:room.device;
  for(const w of [360,390]){
   const space=unobstructedFrame(w,844,{hud:{bottom:118},start:{bottom:64},pad:{width:144,right:153,top:686},thumb:{left:224}});
   const cam=createRoomCamera(),v=cam.read(map,lane.from,w,844,space,0);
   for(const p of [lane.from,lane.target]){
    assert.ok((p.x-v.left)*v.tile>=space.left-1,id);
    assert.ok((p.x+1-v.left)*v.tile<=space.right+1,id);
   }
   assert.equal(cam.read(map,lane.target,w,844,space,.1).tile,v.tile);
  }
 }
});

test('lantern catches all six return clues in sight without discovering the room',async()=>{
 const {glintVisible}=await import('../worldtree-secret-art.js');
 let n=0;
 for(const map of Object.values(SCENES)){
  const seal=map.props.find(p=>p.kind==='secretSeal');if(!seal)continue;
  const s=begin(map.id,seal.x,seal.y+2,{face:'up',lanternOn:true});
  const before=progress(s);
  assert.ok(glintVisible(s,map,seal),map.id);assert.deepEqual(progress(s),before);
  assert.ok(!glintVisible({...s,face:'down'},map,seal));
  assert.ok(!glintVisible({...s,lanternOn:false},map,seal));
  assert.ok(!glintVisible({...s,owned:owned.filter(id=>id!==seal.secret)},map,seal));
  const wall={...map,tiles:map.tiles.map(row=>[...row])};wall.tiles[seal.y+1][seal.x]='#';
  assert.ok(!glintVisible(s,wall,seal));
  s.secrets.found.add(seal.secret);assert.ok(!glintVisible(s,map,seal));n++;
 }
 assert.equal(n,6);
});
