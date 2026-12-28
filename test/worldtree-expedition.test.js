import test from 'node:test';
import assert from 'node:assert/strict';
import {SCENES} from '../worldtree-journey-world.js';
import {loadCampaign,progress,walk,tick,nearby,interact,blocked,use,attack,equip,quickBow,exitLocked,nextIntro} from '../worldtree-journey.js';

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
   const wayToGift=id==='crown'?'9,6':'5,9';
   assert.ok(area.has(wayToGift)&&area.has(device.from.x+',9'),'both the approach to the treasure and the near bank are accessible');
   if(id==='crown'&&!data.owned.includes(id))assert.ok(!area.has('5,9'));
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
  else if(id==='shroud'){use(s);steps(s,'right',device.hazard.length+1);}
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

const road=(s,to)=>SCENES[s.scene].exits.find(d=>d.to===to);
const locked=(s,to)=>exitLocked(s,road(s,to));
const atMine=(scene,x,y,bow=true,extra={})=>loadCampaign({
 v:1,expedition:{bloom:true},scene,p:{x,y},face:scene==='gallery'?'right':'up',
 owned:items.slice(0,bow?2:1),equipped:bow?'bow':'staff',rig:{open:true},...extra
});
test('a visitor can see the gap, but cannot enter the buried house backwards or reload across it',()=>{
 const yard=atMine('cache',21,7,false);
 assert.ok(!locked(yard,'gallery'));
 steps(yard,'right');assert.equal(yard.scene,'gallery');
 for(const s of [resume(yard),atMine('gallery',18,8,false,{checkpoint:{x:14,y:8}})]){
  assert.equal(s.scene,'gallery');
  assert.ok(s.checkpoint.x<=9&&s.p.x<=9);
  assert.ok(locked(s,'netiStore'));
  assert.ok(!locked(s,'cache'));
  const area=walkable(s);
  assert.ok(area.has('9,8')&&!area.has('13,8'));
 }
 let s=atMine('gallery',9,8);
 assert.ok(!walk(s,'right'));assert.ok(locked(s,'entry'));
 assert.ok(use(s));wait(s,6);assert.ok(resume(s).p.x<=9);
 wait(s,30);assert.equal(s.p.x,13);assert.ok(locked(s,'entry'));
 steps(s,'right',2);interact(s);wait(s,60);
 s=resume(s);
 assert.ok(!locked(s,'entry')&&walkable(s).has('9,8'));
});
test('neither an idle bow nor a side return can take the place of dashing through the clock',()=>{
 for(const bow of [false,true]){
  const s=atMine('works',2,5,bow);
  assert.ok(locked(s,'millRace'));
  for(const y of [5,6])assert.ok(blocked(s,{x:1,y},s.clock,true));
  assert.ok(locked(resume(s),'millRace'));
  const plate=atMine('entry',12,10,bow);
  assert.ok(locked(plate,'gallery'));
  if(bow){use(plate);wait(plate,30);assert.equal(plate.p.y,7);}
  assert.ok(!plate.latches.has('main'));
 }
 for(const [route,lifted] of [[{latches:['practice']},true],[{trails:{oreChute:true}},false]]){
  let s=atMine('entry',12,10,true,route);
  assert.equal(!locked(s,'gallery'),lifted);
  steps(s,'up',3);assert.ok(!walk(s,'up'));
  assert.ok(!resume(s).latches.has('main'));
  s=atMine('entry',12,10,true,route);
  use(s);wait(s,7);assert.ok(!resume(s).latches.has('main'));wait(s,26);
  assert.ok(s.latches.has('main'));assert.equal(s.p.y,6);
  s=resume(s);assert.equal(s.latches.has('practice'),lifted);
  steps(s,'up',4);assert.equal(s.scene,'works');
  assert.ok(!locked(resume(s),'millRace'));
 }
});
test('only a pre-expedition save beyond the old wheel keeps the old approach open',()=>{
 const raw={v:1,scene:'works',seen:['lake'],owned:['staff','bow']};
 const old=resume(loadCampaign(raw));
 assert.ok(!locked(old,'millRace')&&!old.latches.has('main'));
 assert.ok(locked(resume(loadCampaign({...raw,expedition:{bloom:true}})),'millRace'));
});

function journeyAt(scene,x,y,face,tool,fields={}){
 return loadCampaign({v:1,scene,p:{x,y},face,expedition:{bloom:true},owned:items.slice(0,items.indexOf(tool)+1),
  equipped:tool,latches:['practice','main'],returned:true,...fields});
}
test('the fire and lake drains work independently, including partial and reversed pushes',()=>{
 let s=journeyAt('hearth',16,10,'right','sword');
 assert.ok(blocked(s,{x:17,y:11}));
 assert.ok(locked(journeyAt('lake',16,4,'up','sword'),'hearth'));
 assert.ok(!walkable(s).has('17,12'));
 assert.ok(attack(s));wait(s,40);s=resume(s);
 assert.equal(s.water.hearth,1);assert.ok(!blocked(s,{x:17,y:11}));
 steps(s,'right');steps(s,'down',3);assert.equal(s.scene,'lake');
 assert.ok(!locked(s,'hearth')&&locked(journeyAt('foot',21,5,'right','sword'),'lake'));
 s=journeyAt('lake',12,11,'left','sword',{water:s.water,cleared:['sluice-stone','sluice-bead']});
 assert.ok(!walkable(s).has('2,11'));
 for(const stage of [1,2]){
  attack(s);wait(s,35);s=resume(s);assert.equal(s.water.lake,stage);
  assert.ok(!walkable(s).has('2,11'));steps(s,'left');
 }
 const back=journeyAt('lake',8,11,'right','sword',{water:s.water});
 attack(back);wait(back,35);assert.equal(resume(back).water.lake,1);
 steps(s,'down');steps(s,'left');assert.ok(!walk(s,'up'));
 attack(s);wait(s,38);s=resume(s);
 assert.equal(s.water.lake,3);assert.ok(walkable(s).has('2,11'));
 assert.ok(!locked(journeyAt('foot',21,5,'right','sword',{water:s.water}),'lake'));
 assert.ok(!s.water.rubble);
});
test('neither a reload nor two seated weights remove the masonry without a separate blade contact',()=>{
 for(const [hearth,lake] of [[0,0],[0,3],[1,2],[1,3]]){
  let s=journeyAt('witch',11,4,'up','sword',{water:{hearth,lake}});
  assert.ok(locked(s,'refuge')&&locked(resume(s),'refuge'));
  assert.ok(!walk(s,'up'));attack(s);
  assert.ok(locked(resume(s),'refuge'));
  wait(s,32);
  const dry=hearth===1&&lake===3;
  assert.ok(s.events.some(e=>e.type===(dry?'clear':'backwash')));
  assert.equal(s.water.rubble,dry);s=resume(s);
  assert.equal(locked(s,'refuge'),!dry);
  if(dry){steps(s,'up');assert.equal(resume(s).scene,'refuge');}
 }
 // A traveller who entered before the drains were linked can still return.
 const old=loadCampaign({v:1,scene:'refuge',p:{x:12,y:12},owned:items.slice(0,3),water:{rubble:true}});
 steps(old,'down');assert.ok(!locked(resume(old),'refuge'));
});

const library={water:{hearth:1,lake:3,rubble:true},archive:{water:true,print:true,clasps:3},
 cleared:['alder-drop','alder-axe','leaning-wick']};
function castAtRing(s,id){
 for(let i=0;i<260;i++){
  if(nearby(s)?.kind==='deckRing'&&nearby(s).label.startsWith('밧줄로'))break;
  wait(s,1);
 }
 use(s);wait(s,18);assert.equal(s.tether?.id,id);
 assert.ok(!resume(s).witch.ties.has(id),'loose ends are never saved as knots');
 interact(s);assert.ok(s.witch.ties.has(id));
}
test('the near pier can be inspected and exited before the Rope, without crossing or seeing the return',()=>{
 let s=journeyAt('witchCourt',20,8,'right','sword',library);
 assert.ok(!locked(s,'belfry'));steps(s,'right');s=resume(s);
 assert.equal(s.scene,'belfry');assert.ok(locked(s,'reedgate'));
 const area=walkable(s);assert.ok(area.has('12,11')&&!area.has('12,6'));
 steps(s,'left');assert.equal(s.scene,'witchCourt');
 const marsh=journeyAt('reedgate',9,11,'down','sword',library);
 assert.ok(locked(marsh,'belfry')&&locked(marsh,'watchmere'));
 assert.ok(!walkable(marsh).has('15,8'));
});
test('a real knot opens a two-way stair, a second knot and the small bell admit the marsh',()=>{
 let s=journeyAt('belfry',12,11,'up','rope',library);
 assert.ok(locked(s,'reedgate'));assert.ok(!walk(s,'up'));
 castAtRing(s,'bell');assert.ok(!locked(s,'reedgate'));
 s=resume(s);steps(s,'up',6);steps(s,'left',3);steps(s,'up');
 assert.equal(s.scene,'reedgate');assert.ok(!locked(s,'belfry'));
 assert.deepEqual(s.p,{x:9,y:11});assert.ok(!s.heard.has('marsh'));
 s=resume(s);steps(s,'up',3);assert.ok(!walk(s,'right'));
 castAtRing(s,'reeds');assert.ok(locked(s,'watchmere'));
 steps(s,'right',6);steps(s,'up');steps(s,'right',5);interact(s);
 assert.ok(s.witch.ring);assert.ok(!locked(resume(s),'watchmere'));
 assert.ok(!s.witch.medicine&&!s.witch.ties.has('west')&&!s.witch.ties.has('east'));
});
test('approaching from the fen first cannot bypass the bigger bell and the back stair stays usable',()=>{
 let s=journeyAt('reedgate',9,8,'right','rope',library);
 castAtRing(s,'reeds');steps(s,'right',12);steps(s,'up',3);
 assert.ok(!walk(s,'right'));assert.ok(locked(s,'watchmere'));
 s=resume(s);assert.ok(!s.witch.ring);steps(s,'down',3);steps(s,'left',12);steps(s,'down',4);
 assert.equal(s.scene,'belfry');assert.deepEqual(s.p,{x:9,y:5});
 steps(s,'right',3);steps(s,'down');
 castAtRing(s,'bell');steps(s,'up');steps(s,'left',3);steps(s,'up');
 assert.equal(s.scene,'reedgate');assert.ok(locked(s,'watchmere'));
 steps(s,'up',3);steps(s,'right',6);steps(s,'up');steps(s,'right',6);steps(s,'up',2);steps(s,'right');
 assert.equal(resume(s).scene,'watchmere');
});
test('an older save that already rang the only required bell may keep using the road',()=>{
 const old=loadCampaign({v:1,scene:'watchmere',p:{x:3,y:9},owned:items.slice(0,4),witch:{ties:['reeds'],ring:true}});
 assert.equal(resume(old).scene,'watchmere');steps(old,'left');
 assert.ok(!locked(resume(old),'watchmere'));
});

const marsh={...library,witch:{ties:['bell','reeds'],ring:true}};
const audience={...marsh,veil:{reached:true,latch:true}};
test('the whole eye curtain and the palace back path require a real passage',()=>{
 for(const tool of ['rope','shroud']){
  const source=journeyAt('watchmere',9,8,'right',tool,marsh);
  const s=resume(source);
  assert.equal(s.scene,'watchmere');assert.ok(locked(s,'hedgepath'));
  if(tool==='shroud')use(s);
  for(let y=0;y<17;y++)assert.ok(blocked(s,{x:10,y},s.clock,true),'no dash around row '+y);
  assert.ok(!walkable(s).has('19,8'));
  const stale=loadCampaign({...progress(s),p:{x:19,y:8},checkpoint:{x:20,y:8}});
  assert.ok(stale.p.x<10&&stale.checkpoint.x<10&&!stale.veil.guardianPassed);
  assert.ok(locked(journeyAt('hub',19,4,'up',tool,marsh),'hedgepath'));
 }
 let s=journeyAt('watchmere',9,8,'right','shroud',{...marsh,cleared:['mist-warden']});
 assert.ok(!walk(s,'right'));use(s);steps(s,'right',2);s=resume(s);
 assert.equal(s.p.x,11);assert.ok(s.worn&&!s.veil.latch);
 // A real old save at the far bank predates the warden and keeps its position.
 const old=loadCampaign({...progress(s),expedition:undefined,cleared:[]});
 assert.ok(old.veil.guardianPassed);assert.deepEqual(resume(old).p,s.p);
});
test('Erpin waits for the bolt and actual calm, the lit corridor is visible before borrowing the crown',()=>{
 for(const fields of [marsh,audience]){
  let s=journeyAt('throneHall',12,6,'up','shroud',fields);
  assert.ok(!locked(s,'sunPorch'));interact(s);
  assert.equal(s.scene,'throneHall');
  use(s);wait(s,80);interact(s);
  assert.equal(s.scene,fields===marsh?'throneHall':'relic-crown-entry');
  assert.equal(s.owned.at(-1),'shroud');
 }
 let s=journeyAt('throneHall',20,7,'right','staff');
 steps(s,'right');s=resume(s);assert.equal(s.scene,'sunPorch');
 wait(s,90);assert.ok(s.ray&&!s.court.glass);
 assert.ok(locked(s,'palaceGarden'));steps(s,'left');assert.equal(s.scene,'throneHall');
 s=journeyAt('sunPorch',13,8,'up','staff');
 wait(s,165);assert.ok(s.facetSeen);assert.ok(locked(resume(s),'palaceGarden'));
});
test('a turned ray and two different garden panes guard both church doors, including a partial save',()=>{
 let s=journeyAt('sunPorch',13,8,'down','crown',audience);
 wait(s,245);assert.ok(locked(s,'palaceGarden'));use(s);wait(s,250);
 assert.ok(locked(s,'palaceGarden'));assert.ok(!walk(s,'up'));wait(s,250);
 assert.ok(!locked(resume(s),'palaceGarden'));
 const porch={...audience,court:s.court};
 s=journeyAt('palaceGarden',17,10,'right','crown',porch);
 assert.ok(locked(s,'nave'));use(s);wait(s,274);s=resume(s);
 assert.ok(s.court.east&&!s.court.north);assert.ok(locked(s,'nave'));
 const side=journeyAt('nave',12,4,'up','crown',{...porch,court:s.court});
 interact(side);assert.ok(!side.root.altar&&locked(resume(side),'rootCellar'));
 assert.ok(locked(side,'palaceGarden'));
 steps(s,'right');attack(s);wait(s,55);assert.equal(s.court.carriage,20);
 assert.ok(locked(s,'nave'));steps(s,'left');use(s);walk(s,'right');wait(s,270);
 assert.ok(s.court.north&&s.court.east&&!locked(resume(s),'nave'));
 const altar=journeyAt('nave',12,4,'up','crown',{...porch,court:s.court});
 assert.ok(locked(altar,'rootCellar'));interact(altar);
 assert.ok(!locked(resume(altar),'rootCellar'));
});

const basement={...audience,court:{glass:true,procession:true},root:{altar:true}};
const cool={...basement,root:{altar:true,shown:true,valve:'north',cooled:true}};
const cliff={...cool,witch:{ties:['reeds','bell','rootspan'],ring:true}};
test('the dry flower responds to staff light, and water must reach the arch, not just the optional cup',()=>{
 let s=journeyAt('rootCellar',6,8,'up','crown',basement);
 interact(s);wait(s);assert.ok(!s.root.shown);
 assert.ok(!walk(s,'left'));attack(s);wait(s,45);
 assert.ok(!s.root.shown&&locked(s,'rootLift'));
 equip(s,'staff');use(s);assert.ok(s.root.shown);
 s=resume(s);steps(s,'right',5);assert.ok(!walk(s,'right'));
 attack(s);wait(s,250);s=resume(s);
 assert.ok(s.root.cup&&!s.root.cooled&&locked(s,'rootLift'));
 steps(s,'down');steps(s,'right');assert.ok(!walk(s,'up'));attack(s);wait(s,30);
 assert.equal(s.root.valve,'north');assert.ok(locked(s,'rootLift'));
 s=resume(s);assert.ok(locked(s,'rootLift'));wait(s,210);
 assert.ok(!locked(s,'rootLift')&&s.root.cooled);
 // The front-facing touch action really selects and uses the staff.
 const tap=journeyAt('rootCellar',6,8,'left','crown',basement);interact(tap);
 assert.ok(tap.root.shown&&tap.equipped==='staff');
});
test('the root bridge cannot be reached from a late checkpoint or from the chapel retreat',()=>{
 let s=journeyAt('rootLift',18,6,'right','crown',{...cool,checkpoint:{x:17,y:6}});
 assert.ok(s.p.x<=10&&s.checkpoint.x<=10&&!walkable(s).has('15,8'));
 assert.ok(locked(s,'emberway'));
 s=journeyAt('rootLift',10,8,'right','crown',cool);
 equip(s,'rope');castAtRing(s,'rootspan');
 assert.ok(!locked(resume(s),'emberway'));
 const chapel=journeyAt('nave',21,6,'right','crown',cliff);
 assert.ok(locked(chapel,'emberway')&&!walk(chapel,'right'));
 const unearned=journeyAt('emberway',15,5,'right','crown',{...cliff,checkpoint:{x:15,y:5}});
 assert.ok(unearned.p.x<=10&&unearned.checkpoint.x<=10);
 assert.ok(locked(unearned,'heartwell')&&locked(unearned,'nave'));
});
test('the ash eye reads a stationary shroud, remains cool after changing tools and opens only on a real landing',()=>{
 let s=journeyAt('emberway',10,7,'right','crown',cliff);
 const hp=s.hp;wait(s,315);assert.equal(s.hp,hp);
 assert.ok(!s.expedition.ash&&!quickBow(s));assert.equal(s.p.x,10);
 equip(s,'shroud');use(s);wait(s,10);assert.ok(!s.expedition.ash);
 s=resume(s);assert.ok(!s.expedition.ash&&s.worn);wait(s,33);
 assert.ok(s.expedition.ash&&!s.root.crossed);assert.ok(locked(s,'heartwell'));
 equip(s,'staff');s=resume(s);assert.ok(s.expedition.ash&&!s.worn);
 assert.ok(!walk(s,'right'));assert.ok(quickBow(s));wait(s,7);
 const failed=resume(s);
 assert.ok(locked(failed,'heartwell')&&failed.p.x===10&&failed.expedition.ash);
 wait(s,30);s=resume(s);assert.equal(s.p.x,14);
 assert.ok(s.root.crossed&&!locked(s,'heartwell')&&locked(s,'nave'));
 steps(s,'right',6);assert.ok(!walk(s,'up'));interact(s);wait(s,50);
 assert.ok(s.root.retreat&&!locked(resume(s),'nave'));
});
test('the old far bank remains accessible in both directions without learning the new approach retroactively',()=>{
 const s=loadCampaign({v:1,scene:'emberway',p:{x:14,y:7},face:'left',owned:items,...cliff,root:{...cool.root,crossed:true}});
 assert.ok(!locked(s,'heartwell'));assert.ok(quickBow(s));wait(s,30);
 const bank=resume(s);assert.equal(bank.p.x,10);assert.ok(bank.root.crossed);
 assert.ok(!walk(bank,'right')&&quickBow(bank));wait(bank,30);
 assert.equal(bank.p.x,14);
});
