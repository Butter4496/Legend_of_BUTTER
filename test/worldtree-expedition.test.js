import test from 'node:test';
import assert from 'node:assert/strict';
import {SCENES} from '../worldtree-journey-world.js';
import {loadCampaign,progress,walk,tick,interact,blocked,use,attack,exitLocked,nextIntro} from '../worldtree-journey.js';

function wait(s,frames=12){for(let i=0;i<frames;i++)tick(s,1/60);}
function steps(s,face,n=1){
 for(let i=0;i<n;i++){assert.ok(walk(s,face),s.scene+' '+face+' '+JSON.stringify(s.p));wait(s);}
}
const resume=s=>loadCampaign(progress(s));

test('a fresh campaign sees the thicket, borrows the light and can try it without opening the path',()=>{
 let s=loadCampaign();
 nextIntro(s,true);steps(s,'right',2);assert.equal(walk(s,'right'),false);
 steps(s,'left',5);steps(s,'up');interact(s);
 assert.deepEqual(s.owned,['staff']);
 steps(s,'down');steps(s,'right');use(s);
 assert.ok(s.events.some(e=>e.type==='flowerTest'));
 steps(s,'right',4);s=resume(s);
 assert.equal(s.expedition.bloom,false);
 for(let y=0;y<17;y++)assert.ok(blocked(s,{x:17,y}),'thicket row '+y);
 const door=SCENES.witch.exits.find(d=>d.to==='hub');
 assert.ok(exitLocked(s,door));assert.equal(walk(s,'right'),false);
 for(const key of [use,attack]){
  let t=resume(s);assert.ok(key(t));wait(t,44);
  assert.ok(t.expedition.bloom);assert.ok(!exitLocked(t,door));
  assert.ok(t.events.some(e=>e.type==='fireflower'));t=resume(t);
  steps(t,'right',7);assert.equal(t.scene,'hub');
  assert.ok(resume(t).expedition.bloom);
 }
});
test('v1 travellers can turn around on the old road and do not lose a treasure on reload',()=>{
 const old={v:1,scene:'witch',p:{x:20,y:9},owned:['staff'],intro:99,seen:['witch','hub']};
 const road=loadCampaign(old);
 assert.deepEqual(road.p,old.p);assert.deepEqual(road.owned,old.owned);assert.ok(road.expedition.bloom);
 assert.deepEqual(progress(resume(road)),progress(road));
 const early=loadCampaign({...old,p:{x:11,y:8},seen:['witch']});
 assert.equal(early.expedition.bloom,false);
});

const items=['staff','bow','sword','rope','shroud','crown'];
// Flood the actual walkable cells, without using map hints. Both the east
// door and the one-way return stair must be isolated from the first landing.
function walkable(s){
 const seen=new Set(),queue=[s.p];
 for(const p of queue){
  const key=p.x+','+p.y;
  if(seen.has(key)||blocked(s,p))continue;
  seen.add(key);
  for(const [dx,dy] of [[0,1],[1,0],[-1,0],[0,-1]])queue.push({x:p.x+dx,y:p.y+dy});
 }
 return seen;
}
for(const id of items.slice(1)){
 const scene='relic-'+id+'-hall',map=SCENES[scene],device=map.relicDungeon.passage;
 const east=map.exits.find(e=>e.relicKey&&e.needs),shortcut=map.exits.find(e=>e.relicShortcut);
 const raw=(owned=true,practised=true)=>({
  v:1,scene,expedition:{bloom:true},owned:items.slice(0,items.indexOf(id)+Number(owned)),
  equipped:owned?id:'staff',p:{x:12,y:13},face:'right',
  dungeons:{keys:[id],earned:owned?[id]:[],seals:[id+'-west',...(practised?[id+'-practice']:[])]}
 });
 test(id+' hall protects the full width before pickup, after pickup, after practice and on a stale landing',()=>{
  for(const data of [raw(false,false),raw(true,false),raw(),{...raw(false,false),expedition:undefined}]){
   const s=loadCampaign({...data,p:{x:19,y:9},checkpoint:{x:17,y:12}});
   assert.ok(s.p.x<16&&s.checkpoint.x<16);
   assert.ok(exitLocked(s,east)&&exitLocked(s,shortcut));
   const area=walkable(s);
   assert.ok(area.has('5,9')&&area.has(device.from.x+',9'),'both the west puzzle and the near bank are accessible');
   assert.ok(!area.has('19,9')&&!area.has('17,12'));
   for(let y=0;y<17;y++)assert.ok(blocked(s,{x:16,y},s.clock,true),'a ground dash cannot slide around the device');
   assert.deepEqual(progress(resume(s)),progress(s));
  }
 });
 test(id+' hall reacts to its own contact, never to idle equipment, initial facing or a blind detour',()=>{
  let s=loadCampaign({...raw(),p:device.from,face:'left'});
  const open=()=>!exitLocked(s,east);
  wait(s,150);assert.equal(open(),false);
  if(id==='sword'){attack(s);wait(s,31);}
  if(id==='rope'){use(s);wait(s,36);}
  if(id==='crown'){use(s);wait(s,150);use(s);wait(s,26);}
  assert.equal(open(),false);
  s=resume(s);
  assert.equal(open(),false);
  // Use the real movement/turn input, then commit the active treasure.
  if(id==='crown'){use(s);assert.equal(walk(s,'right'),false);wait(s,135);}
  else if(id==='shroud'){use(s);steps(s,'right',2);}
  else{
   assert.equal(walk(s,'right'),false);
   if(id==='sword')attack(s);else use(s);
   if(id==='bow'){wait(s,7);assert.ok(!open());assert.ok(exitLocked(resume(s),east));}
   wait(s,30);
  }
  assert.ok(open());assert.ok(s.events.some(e=>e.type==='passageOpen')||id==='crown');
  assert.ok(s.dungeons.seals.has(id+'-passage'));assert.ok(exitLocked(s,shortcut));
  s=resume(s);assert.ok(open());assert.ok(walkable(s).has('19,9'));
 });
}

test('a legacy traveller already in an east room can return without receiving a new reward',()=>{
 for(const id of items.slice(1)){
  const scene='relic-'+id+'-east',raw={v:1,scene,owned:items.slice(0,items.indexOf(id)+1),dungeons:{keys:[id],seals:[id+'-west']}};
  const s=loadCampaign(raw);
  assert.equal(s.scene,scene);assert.deepEqual(s.owned,raw.owned);
  assert.deepEqual([...s.dungeons.seals],[id+'-west',id+'-passage']);
  assert.equal(s.dungeons.cleared.size,0);assert.equal(s.dungeons.master.size,0);
  assert.deepEqual(progress(resume(s)),progress(s));
 }
});
