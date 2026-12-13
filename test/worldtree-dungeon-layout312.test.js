import test from 'node:test';
import assert from 'node:assert/strict';
import {SCENES,TREASURES} from '../worldtree-journey-world.js';
import {game,progress,blocked,exitLocked,interact,tick} from '../worldtree-journey.js';
import {maxHealth} from '../worldtree-health.js';
import {relicGuardIds} from '../worldtree-relic-dungeons.js';
const owned=TREASURES.map(t=>t.id),vectors={up:[0,-1],down:[0,1],left:[-1,0],right:[1,0]},opposite={up:'down',down:'up',left:'right',right:'left'};
const rooms=Object.values(SCENES).filter(m=>m.relicDungeon);
const allProgress={keys:owned,master:owned,cleared:owned,seals:owned.flatMap(id=>['west','east','practice'].map(side=>id+'-'+side))};
const local=(scene,extra={})=>game({v:1,scene,intro:3,owned,dungeons:allProgress,...extra},{campaign:true});

test('each authored dungeon floor is connected, distinct and has reciprocal cardinal landings',()=>{
 const masks=new Set();
 for(const map of rooms){
  const start=map.spawn,queue=[start],seen=new Set([start.x+','+start.y]);
  for(const p of queue)for(const [dx,dy]of Object.values(vectors)){
   const q={x:p.x+dx,y:p.y+dy},key=q.x+','+q.y;
   if(map.tiles[q.y]?.[q.x]!=='.'||seen.has(key))continue;seen.add(key);queue.push(q);
  }
  assert.equal(seen.size,map.tiles.flat().filter(t=>t==='.').length,map.id+' split floor');
  const mask=map.tiles.map(row=>row.join('')).join('\n');assert.ok(!masks.has(mask),map.id+' repeats another room');masks.add(mask);
  for(const door of map.exits){
   assert.equal(map.tiles[door.y]?.[door.x],'.',map.id+' exit in wall');
   const destination=SCENES[door.to];assert.equal(destination.tiles[door.arrive.y]?.[door.arrive.x],'.',map.id+' arrival in wall');
   if(door.transfer)continue;
   const back=destination.exits.find(e=>e.to===map.id&&e.face===opposite[door.face]&&door.arrive.x===e.x-vectors[e.face][0]&&door.arrive.y===e.y-vectors[e.face][1]);
   assert.ok(back,map.id+' → '+door.to+' lacks matching doorway');assert.equal(door.arriveFace,door.face);
  }
 }
});

test('new treasure bypasses are closed until the preceding challenge and actual first use',()=>{
 for(const id of owned.filter(id=>id!=='staff')){
  const base={keys:[id],master:[],cleared:[],seals:[]};
  const west=local('relic-'+id+'-west',{dungeons:base}),door=SCENES[west.scene].exits.find(e=>e.relicWing);
  assert.ok(exitLocked(west,door));west.dungeons.seals.add(id+'-west');assert.equal(exitLocked(west,door),false);
  const guard=local('relic-'+id+'-guard',{dungeons:base}),gift=SCENES[guard.scene].exits.find(e=>e.relicGuard);
  assert.ok(exitLocked(guard,gift));guard.cleared.add(relicGuardIds(id)[0]);assert.ok(exitLocked(guard,gift));guard.cleared.add(relicGuardIds(id)[1]);assert.equal(exitLocked(guard,gift),false);
  const practice=local('relic-'+id+'-practice',{dungeons:base}),returning=SCENES[practice.scene].exits.find(e=>e.relicPractice);
  assert.ok(exitLocked(practice,returning));practice.dungeons.seals.add(id+'-practice');assert.equal(exitLocked(practice,returning),false);
  const saved=progress(practice);assert.deepEqual(progress(game(saved)),saved);assert.equal(exitLocked(game(saved),returning),false);
 }
});

test('all pre-boss rooms offer one bounded supply pickup, and reload cannot duplicate it',()=>{
 for(const id of owned){
  let s=local('relic-'+id+'-ante',{p:{x:8,y:10},face:'up',hp:1,purse:{stones:0}});
  const max=maxHealth(s);interact(s);assert.equal(s.hp,max);assert.equal(s.purse.stones,6);assert.ok(s.dungeons.seals.has(id+'-supplies'));
  tick(s,.03);const saved=progress(s);s=game(saved);assert.deepEqual(progress(s),saved);
  s.hp=1;s.purse.stones=0;interact(s);assert.equal(s.hp,1);assert.equal(s.purse.stones,0);
 }
});

test('old earned progress stays intact without inventing new first-use or supply flags',()=>{
 for(const part of ['hall','west','east','boss'])for(const id of owned){
  const s=local('relic-'+id+'-'+part,{p:{x:12,y:10},dungeons:{keys:[id],master:[id],cleared:[id],earned:[id],seals:[id+'-west',id+'-east']}}),saved=progress(s),restored=game(saved);
  assert.deepEqual(progress(restored),saved);assert.equal(restored.dungeons.seals.has(id+'-practice'),false);assert.equal(restored.dungeons.seals.has(id+'-supplies'),false);
  assert.ok(restored.dungeons.cleared.has(id));assert.ok(restored.dungeons.master.has(id));assert.deepEqual(restored.owned,owned);assert.ok(!blocked(restored,restored.p),restored.scene);
 }
});

test('the first-use view includes actual takeoff/landing and incoming light without exposing another room',async()=>{
 const {relicLessonComposition,fitComposition,unobstructedFrame}=await import('../worldtree-framing.js');
 const {relicCrownPulse}=await import('../worldtree-relic-layout.js');
 for(const id of owned.filter(id=>id!=='staff')){
  const scene='relic-'+id+'-practice',p={x:5,y:10},s=local(scene,{p,dungeons:{keys:[id]}}),before=progress(s),shot=relicLessonComposition(s,p);
  assert.equal(shot.id,'relic-lesson');const device=SCENES[scene].relicDungeon.device;
  assert.ok(shot.landmarks.some(m=>m.id==='device'&&m.left<=device.target.x&&m.right>device.target.x));
  if(id==='crown')assert.ok(shot.landmarks.some(m=>m.id==='light-font'));
  for(const [width,height]of [[360,640],[568,320]]){
   const controls=width<height?{hud:{left:9,right:219,top:16,bottom:118,width:210},start:{left:275,right:351,top:16,bottom:64,width:76},pad:{left:9,right:153,top:483,bottom:627,width:144},thumb:{left:193,right:351,top:487,bottom:631,width:158}}:{hud:{left:9,right:219,top:12,bottom:114,width:210},start:{left:483,right:559,top:12,bottom:60,width:76},pad:{left:9,right:153,top:163,bottom:307,width:144},thumb:{left:401,right:559,top:167,bottom:311,width:158}};
   const space=unobstructedFrame(width,height,controls),tile=Math.min(width/7.7,height/7.9),base={tile,left:p.x+.5-width/tile/2,top:p.y-.35-height/tile/2},view=fitComposition(base,space,shot);
   for(const m of shot.landmarks){
    const r={left:(m.left-view.left)*view.tile,right:(m.right-view.left)*view.tile,top:(m.top-view.top)*view.tile,bottom:(m.bottom-view.top)*view.tile};
    assert.ok(r.left>=11.99&&r.right<=width-11.99&&r.top>=11.99&&r.bottom<=height-11.99,JSON.stringify({id,width,r}));
    for(const control of Object.values(controls))assert.ok(!(r.left<control.right+7.99&&r.right>control.left-7.99&&r.top<control.bottom+7.99&&r.bottom>control.top-7.99),JSON.stringify({id,width,r,control}));
   }
  }
  assert.deepEqual(progress(s),before);s.dungeons.seals.add(id+'-practice');assert.equal(relicLessonComposition(s,p),null);
 }
 for(const clock of [.1,.24,.8,1.119,1.12,1.25,1.32,1.9]){
  const pulse=relicCrownPulse(clock,SCENES['relic-crown-practice'].relicDungeon.device);
  assert.equal(pulse.arrived,clock>=1.12&&clock<1.32);assert.equal(pulse.traveling,clock>=.24&&clock<1.12);
 }
});

test('device-to-door conduits remain on this room floor and end at the actual locked door',async()=>{
 const {relicConduit}=await import('../worldtree-relic-layout.js');
 for(const map of rooms.filter(m=>m.relicDungeon.part==='practice'||m.relicDungeon.part==='west'&&m.relicDungeon.id!=='staff')){
  const wire=relicConduit(map),door=map.exits.find(e=>e.relicWing||e.relicPractice);
  assert.ok(wire.length,map.id);assert.deepEqual(wire[0],map.relicDungeon.device.target);assert.deepEqual(wire.at(-1),{x:door.x,y:door.y});
  for(const [i,p]of wire.entries()){
   assert.equal(map.tiles[p.y]?.[p.x],'.');if(i)assert.equal(Math.abs(p.x-wire[i-1].x)+Math.abs(p.y-wire[i-1].y),1);
  }
  assert.equal(relicConduit(map),wire,'static geometry is cached rather than searched every frame');
 }
});

test('a cleared wing keeps its physical tool stand visible, while live patrols keep normal combat framing',async()=>{
 const {relicLessonComposition}=await import('../worldtree-framing.js');
 for(const id of owned)for(const part of ['west','east']){
  const scene='relic-'+id+'-'+part,s=local(scene,{dungeons:{keys:[id]},p:SCENES[scene].relicDungeon.device.from}),before=progress(s);
  assert.equal(relicLessonComposition(s,s.p),null,'do not replace a live patrol view');
  s.foes=[];const frozen=progress(s),shot=relicLessonComposition(s,s.p);assert.equal(shot.id,'relic-lesson');assert.deepEqual(progress(s),frozen);
  s.dungeons.seals.add(id+'-'+part);assert.equal(relicLessonComposition(s,s.p),null);
 }
});
