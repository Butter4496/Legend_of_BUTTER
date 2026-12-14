import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {combatCell,drawCombatPose} from '../worldtree-butter-combat-poses.js';
import {wearingHood} from '../worldtree-hood.js';
import {attack,game,progress,tick,use,pressDirection} from '../worldtree-journey.js';
import {STAFF} from '../worldtree-strikes.js';

test('rope and guard cells stay inside the shipped atlas with the same foot anchor',()=>{
 const png=readFileSync(new URL('../assets/worldtree-plush/treasure339.png',import.meta.url));
 const atlas={naturalWidth:png.readUInt32BE(16),naturalHeight:png.readUInt32BE(20)};
 const cells=new Set();
 const ctx={drawImage(img,x,y,w,h,left,top,width,height){
  assert.equal(img,atlas);
  assert.ok(x>=0&&x+w<=img.naturalWidth&&y>=0&&y+h<=img.naturalHeight);
  assert.equal(left+width/2,60);
  assert.equal(top+height*76/96,100);
  cells.add(x+','+y);
 }};
 for(const face of ['left','right','down','up']){
  function check(state,action,times){
   times.forEach((clock,frame)=>{
    const s={face,clock,events:[],...state};
    if(s.melee)s.melee.hit=clock>=STAFF.wind;
    assert.equal(combatCell(s)?.action,action);
    assert.equal(combatCell(s)?.frame,frame);
    assert.equal(drawCombatPose(ctx,atlas,s,60,100),true);
   });
  }
  check({hook:{face,start:0,castTime:.09,end:.36}},'hook',[0,.05,.15,.32]);
  check({melee:{face,weapon:'staff',start:0},p:{x:1,y:1},relicBoss:{id:'rope',hp:5,p:{x:2,y:1}},events:[{type:'guardHit',t:STAFF.wind}]},'guard',[0,.12,.2,.30]);
 }
 assert.equal(cells.size,32);
 assert.equal(drawCombatPose(ctx,null,{},60,100),false);
});

test('the sword pose survives consuming the ambush bonus and returns to normal on recovery',()=>{
 const owned=['staff','bow','sword','rope','shroud'];
 const s=game({v:1,intro:3,scene:'southwall',p:{x:18,y:8},face:'right',owned,equipped:'shroud',dungeons:{cleared:owned}},{campaign:true});
 s.foes=s.foes.filter(e=>e.id==='apple-bear');
 s.foes[0].until=6;
 use(s);tick(s,.1);
 assert.ok(wearingHood(s));
 assert.equal(combatCell(s),null);
 attack(s);
 assert.equal(s.melee.weapon,'sword');
 assert.ok(!s.worn&&wearingHood(s));
 tick(s,.12);
 assert.equal(s.foes[0].hp,0);
 assert.ok(wearingHood(s));
 assert.equal(combatCell(s),null);
 const saved=progress(s);
 assert.ok(!wearingHood(game(saved,{campaign:true})));
 assert.deepEqual(progress(s),saved);
 for(let i=0;i<21;i++)tick(s,1/60);
 assert.equal(combatCell(s),null);
 assert.ok(!wearingHood(s));
});

test('one hood follows the real walking cycle, queued strike and recovery on both weapons',()=>{
 for(const weapon of ['staff','sword']){
  const owned=['staff','bow','sword','rope','shroud'];
  const s=game({v:1,intro:3,scene:'works',p:{x:13,y:7},face:'left',owned,equipped:'shroud',dungeons:{cleared:owned}},{campaign:true});
  s.foes=[];
  use(s);
  for(let i=0;i<30;i++)tick(s,1/60);
  const save=progress(s);
  assert.ok(wearingHood(game(save,{campaign:true})));
  assert.ok(pressDirection(s,'left','key'));
  for(let i=0;i<5;i++)tick(s,1/60);
  assert.ok(s.motion&&wearingHood(s));
  assert.equal(combatCell(s),null);
  assert.ok(attack(s,weapon));
  let raised=false,hit=false;
  for(let i=0;i<60;i++){
   tick(s,1/60);
   if(s.melee){
    assert.equal(s.melee.weapon,weapon);
    assert.ok(!s.worn&&wearingHood(s));
    assert.equal(combatCell(s),null);
    if(s.melee.hit)hit=true;else raised=true;
   }
  }
  assert.ok(raised&&hit&&!wearingHood(s));
 }
});
