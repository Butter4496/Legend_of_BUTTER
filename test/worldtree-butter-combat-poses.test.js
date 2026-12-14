import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {combatCell,drawCombatPose} from '../worldtree-butter-combat-poses.js';
import {wearingHood,hoodRelease} from '../worldtree-hood.js';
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

function ambushRun(face='right'){
 const owned=['staff','bow','sword','rope','shroud'];
 const s=game({v:1,intro:3,scene:'works',p:{x:13,y:7},face,owned,equipped:'shroud',dungeons:{cleared:owned}},{campaign:true});
 s.foes=[];
 use(s);
 for(let i=0;i<20;i++)tick(s,1/60);
 return s;
}

test('the shroud rolls back once after contact, then flies free across the end of recovery',()=>{
 for(const face of ['left','right','up','down'])for(const weapon of ['sword','staff']){
  const s=ambushRun(face);
  attack(s,weapon);
  assert.ok(!s.worn&&wearingHood(s));
  let fold=0,flow=0,rolling=false,free=false;
  for(let i=0;i<40;i++){
   tick(s,1/60);
   const release=hoodRelease(s);
   if(i/60+1/60<STAFF.wind+STAFF.contactHold){
    assert.equal(release,null);
    continue;
   }
   if(!release)continue;
   assert.equal(release.face,face);
   assert.ok(release.fold>=fold&&release.fold<=1&&release.flow>flow);
   fold=release.fold;flow=release.flow;
   if(fold>0&&fold<1)rolling=true;
   if(!s.melee&&fold===1)free=true;
  }
  assert.ok(rolling&&free);
  assert.equal(s.events.filter(e=>e.type==='shedHood').length,1);
  assert.equal(hoodRelease(s),null);
 }
});

test('one ambush hit can link to the next weapon while its cloth finishes separately',()=>{
 const s=ambushRun(),fresh=ambushRun();
 const e=game({v:1,intro:3,scene:'works',p:s.p,owned:s.owned},{campaign:true}).foes[0];
 Object.assign(e,{hp:8,p:{x:14,y:7},until:9});s.foes.push(e);
 attack(s,'staff');attack(s,'sword');
 for(let i=0;i<16;i++)tick(s,1/60);
 assert.equal(s.melee.weapon,'sword');
 assert.ok(!wearingHood(s)&&hoodRelease(s));
 assert.equal(e.hp,6);
 const resumed=game(progress(s),{campaign:true});
 assert.ok(!wearingHood(resumed)&&!hoodRelease(resumed));
 for(let i=0;i<18;i++)tick(s,1/60);
 assert.equal(e.hp,4);
 assert.equal(s.events.filter(e=>e.type==='shedHood').length,1);
 use(fresh);
 assert.ok(!fresh.worn&&!hoodRelease(fresh));
 attack(fresh);
 for(let i=0;i<18;i++)tick(fresh,1/60);
 assert.equal(hoodRelease(fresh),null);
});

test('a new shroud cast or a scene change clears the previous release without replaying it',()=>{
 const s=ambushRun();
 attack(s);
 for(let i=0;i<16;i++)tick(s,1/60);
 assert.ok(hoodRelease(s));
 assert.equal(hoodRelease({...s,scene:'hub'}),null);
 use(s);
 assert.ok(s.worn&&!hoodRelease(s));
 for(let i=0;i<12;i++)tick(s,1/60);
 attack(s);
 assert.ok(wearingHood(s)&&!hoodRelease(s));
});
