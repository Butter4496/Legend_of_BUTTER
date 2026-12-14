import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {combatCell,drawCombatPose} from '../worldtree-butter-combat-poses.js';
import {attack,game,progress,tick,use} from '../worldtree-journey.js';
import {STAFF} from '../worldtree-strikes.js';

test('all 80 full-body cells stay inside the shipped atlas with the same foot anchor',()=>{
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
  check({worn:true,events:[{type:'veil',on:true,t:0}]},'shroud',[0,.09,.17,.28]);
  for(const weapon of ['staff','sword'])check({melee:{face,weapon,start:0,fromShroud:true}},weapon,[0,.08,.12,.25]);
  check({melee:{face,weapon:'staff',start:0},p:{x:1,y:1},relicBoss:{id:'rope',hp:5,p:{x:2,y:1}},events:[{type:'guardHit',t:STAFF.wind}]},'guard',[0,.12,.2,.30]);
 }
 assert.equal(cells.size,80);
 assert.equal(drawCombatPose(ctx,null,{},60,100),false);
});

test('the sword pose survives consuming the ambush bonus and returns to normal on recovery',()=>{
 const owned=['staff','bow','sword','rope','shroud'];
 const s=game({v:1,intro:3,scene:'southwall',p:{x:18,y:8},face:'right',owned,equipped:'shroud',dungeons:{cleared:owned}},{campaign:true});
 s.foes=s.foes.filter(e=>e.id==='apple-bear');
 s.foes[0].until=6;
 use(s);tick(s,.1);
 assert.equal(combatCell(s).action,'shroud');
 attack(s);
 assert.equal(combatCell(s).action,'sword');
 tick(s,.12);
 assert.equal(s.foes[0].hp,0);
 assert.equal(combatCell(s).frame,2);
 const saved=progress(s);
 assert.equal(combatCell(game(saved,{campaign:true})),null);
 assert.deepEqual(progress(s),saved);
 for(let i=0;i<21;i++)tick(s,1/60);
 assert.equal(combatCell(s),null);
});
