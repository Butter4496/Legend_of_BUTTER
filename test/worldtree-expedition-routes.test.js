import test from 'node:test';
import assert from 'node:assert/strict';
import {DIRECTIONS,same} from '../worldtree-world.js';
import {SCENES} from '../worldtree-journey-world.js';
import {blocked,bowCrossing,exitLocked,loadCampaign,progress,walk,tick,clue,hint} from '../worldtree-journey.js';
import {roadVergeAt} from '../worldtree-passages.js';
import {SECRET_PORTS,secretRoom} from '../worldtree-secret-fields.js';

// Walk from the plaza across real door landings, wide field entrances, gaps
// and back stairs. Assume enemies can be defeated. Nothing in this search
// operates a switch, picks up a relic, talks to an NPC or edits the save.
function reachable(src){
 const rooms=new Map(),queue=[],visited=new Set(),edges=new Set();
 function add(scene,p){
  const key=scene+'@'+p.x+','+p.y;
  if(visited.has(key))return;
  visited.add(key);queue.push({scene,p});
 }
 add(src.scene,src.p);
 for(const {scene,p} of queue){
  const map=SCENES[scene];
  if(!rooms.has(scene))rooms.set(scene,{...src,scene,foes:[],clock:100,events:[]});
  const s=rooms.get(scene);s.p=p;
  for(const [face,[dx,dy]] of Object.entries(DIRECTIONS)){
   const q={x:p.x+dx,y:p.y+dy};
   if(map.tiles[q.y]?.[q.x]!=='.')continue;
   if(blocked(s,q)){
    const leap=bowCrossing(s,p,face);
    if(leap)add(scene,leap.to);
    continue;
   }
   const door=map.exits.find(d=>same(q,d)),verge=roadVergeAt(map,q);
   const exit=door??(verge?.face===face?verge:null);
   if(exit&&(exit.groundEntry||exit.face===face)&&!exitLocked(s,exit)){
    edges.add(scene+'>'+exit.to);add(exit.to,exit.arrive);
   }else if(!door)add(scene,q);
  }
 }
 return {rooms,edges,visited};
}

const tools=['staff','bow','sword','rope','shroud','crown'];
const mill={latches:['main','practice'],returned:true,water:{spring:true}};
const drains={...mill,witch:{shelf:'right'},water:{spring:true,hearth:1,lake:3,rubble:true}};
const library={...drains,archive:{high:true,water:true,print:true,clasps:3,stair:true}};
const marsh={...library,witch:{shelf:'right',ties:['bell','reeds','east','west'],ring:true}};
const palace={...marsh,veil:{stitches:3,hemmed:true,reached:true,latch:true}};
const church={...palace,court:{glass:true,east:true,north:true,carriage:20}};
const well={...church,root:{altar:true,shown:true,valve:'north',cooled:true}};

test('all six side rooms describe visible details and allow an unclaimed return after reloading',()=>{
 const materials={staff:'등잔',bow:'깃 무늬',sword:'긁힌 자국',rope:'나무판',shroud:'그늘',crown:'겹유리'};
 for(const [id,port] of Object.entries(SECRET_PORTS)){
  const p={x:port.x,y:port.y+1};
  const s=loadCampaign({v:1,...palace,expedition:{bloom:true},scene:port.parent,p,
   owned:tools,equipped:id,secrets:{found:[id]}});
  function step(run,face){
   assert.ok(walk(run,face),id+' '+face);
   for(let i=0;i<14;i++)tick(run,1/60);
  }
  step(s,'up');assert.equal(s.scene,secretRoom(id));
  assert.ok(s.message.includes(materials[id]),id);
  assert.equal(s.message,hint(s,true));assert.equal(clue(s),null);
  assert.doesNotMatch(s.message,/먼저|다음|북쪽|남쪽|동쪽|서쪽|→/);
  const after=loadCampaign(progress(s));
  assert.equal(after.scene,s.scene);assert.equal(hint(after),s.message);
  step(after,'down');assert.equal(after.scene,port.parent);assert.deepEqual(after.p,p);
  assert.equal(after.upgrades.size,0);assert.deepEqual([...after.secrets.found],[id]);
 }
});

function explore(last,flags={},extra={}){
 const owned=tools.slice(0,tools.indexOf(last)+1);
 // Give every available optional reward and shortcut a chance to interfere.
 const s=loadCampaign({v:1,scene:'hub',p:{x:2,y:8},owned,upgrades:owned,expedition:{bloom:true},
  rig:{open:true,docked:true,compass:true,freight:true},
  trails:{wicket:true,contacts:3,roller:true,breach:owned.includes('sword')},
  ...flags,...extra});
 const saved=progress(s),again=loadCampaign(JSON.parse(JSON.stringify(saved)));
 assert.deepEqual(progress(again),saved);
 return reachable(again);
}
function check({rooms},yes,no){
 for(const id of yes)assert.ok(rooms.has(id),'unreachable '+id);
 for(const id of no)assert.ok(!rooms.has(id),'bypassed lock to '+id);
}
test('neither the yard, freight lift, side passage nor secret returns can replace the clock or the drains',()=>{
 const first=explore('staff');
 check(first,['switchyard','netiStore','gallery','reedgate','foot','sunPorch','nave'],['millRace','lake','watchmere','rootCellar']);
 assert.ok(!first.visited.has('gallery@13,8'));
 for(const flags of [{},{latches:['practice']}])
  check(explore('bow',flags),['secretBow','gallery','serviceHall'],['millRace','falls','lake','hearth','refuge']);
 check(explore('bow',mill),['millRace','falls','lake','gabiaHall'],['refuge','ashmarket','watchmere']);
 const before=explore('sword',mill,{water:{spring:true,hearth:1,lake:3}});
 check(before,['foot','lake','highpass','secretSword'],['refuge','stackroom','witchCourt']);
 check(explore('sword',drains),['refuge','stackroom'],['witchCourt','belfry','watchmere']);
});
test('no side door substitutes for either bell, the marsh bolt or either palace pane',()=>{
 check(explore('sword',library),['witchCourt','belfry'],['watchmere','hedgepath','rootCellar']);
 for(const ties of [[],['bell'],['reeds'],['bell','reeds']]){
  const net=explore('rope',library,{witch:{shelf:'right',ties}});
  check(net,['belfry','reedgate'],['watchmere','hedgepath','rootCellar']);
 }
 check(explore('shroud',marsh),['dyeYard','loomhouse','secretRope'],['hedgepath','rootCellar']);
 for(const on of [{},{east:true},{north:true}]){
  const net=explore('crown',palace,{court:{glass:true,...on}});
  check(net,['hedgepath','sunPorch','palaceGarden','nave','secretCrown'],['rootCellar','heartwell']);
  assert.ok(!net.edges.has('nave>palaceGarden')&&!net.edges.has('palaceGarden>nave'));
 }
});
test('the chapel return cannot reach the far shore until a true crossing, even with every optional upgrade',()=>{
 check(explore('crown',church),['palaceGarden','nave'],['rootCellar','rootLift','heartwell']);
 check(explore('crown',church,{root:{altar:true,shown:true,cup:true,valve:'side'}}),['rootCellar'],['rootLift','emberway']);
 check(explore('crown',well),['rootLift'],['emberway','heartwell']);
 const tied={...well,witch:{...well.witch,ties:[...well.witch.ties,'rootspan']}};
 for(const ash of [false,true]){
  const net=explore('crown',tied,{expedition:{bloom:true,ash}});
  check(net,['emberway'],['heartwell']);
  assert.equal(net.visited.has('emberway@14,7'),ash);
  assert.ok(!net.edges.has('nave>emberway'));
 }
 const end=explore('crown',tied,{root:{...well.root,crossed:true,retreat:true}});
 check(end,['heartwell','rootLift','secretStaff','secretBow','secretSword','secretRope','secretShroud','secretCrown'],[]);
 assert.ok(end.edges.has('nave>emberway'));
});
