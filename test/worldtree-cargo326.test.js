import test from 'node:test';
import assert from 'node:assert/strict';
import {game,progress,tick,walk,attack,quickBow,blocked,projectileBlocked,nearby,interact} from '../worldtree-journey.js';
import {stoneCapacity,gatherStones} from '../worldtree-journey-forage.js';
import {rails,west,east,boxAt,restoreCargo,paired,pouch} from '../worldtree-cargo.js';
import {DIRECTIONS,shift,same} from '../worldtree-world.js';
import {SCENES} from '../worldtree-journey-world.js';

const load=raw=>game(raw,{campaign:true});
function make(scene,x,y,face,extra={}){
 const s=load({v:1,intro:3,scene,p:{x,y},face,hp:4,owned:['staff','bow'],equipped:'staff',...extra});
 if(scene!=='serviceHall')s.foes=[];
 return s;
}
const pass=(s,time=.26,dt=1/60)=>{for(let t=0;t<time-1e-8;t+=dt)tick(s,Math.min(dt,time-t));};
function steps(s,seq,dt){
 for(const key of seq){
  const face=({r:'right',l:'left',u:'up',d:'down'})[key];
  assert.ok(walk(s,face),s.scene+' '+s.p.x+','+s.p.y+' '+face);
  pass(s,.26,dt);
  assert.ok(!blocked(s,s.p),'Butter ends on supported ground');
 }
}
const canal=(x,y,face,extra)=>make('freightCut',x,y,face,extra);

test('the freight switchback works before the bow and permanently cuts a walkable, shootable passage',()=>{
 for(const dt of [1/120,1/30,.12]){
  const s=canal(7,6,'down',{owned:['staff']});
  assert.ok(projectileBlocked(s,west.home)&&blocked(s,west.end));
  assert.equal(nearby(s).kind,'cargoPush');interact(s);pass(s,.3,dt);
  assert.ok(!blocked(s,west.home)&&blocked(s,{x:7,y:8}));
  steps(s,'dldrr',dt);
  assert.ok(!projectileBlocked(s,west.end));assert.equal(nearby(s).kind,'workTicket');
  interact(s);assert.match(s.message,/동쪽/);
  steps(s,'ru',dt);assert.deepEqual(s.p,{x:9,y:8});
  const after=load(progress(s));assert.ok(!blocked(after,west.end)&&!blocked(after,west.home));
  assert.equal(stoneCapacity(after),24);
 }
});

test('a charge runs to the bend, stops for a turn and an off-track reset never covers Butter',()=>{
 const s=canal(7,6,'down');assert.ok(quickBow(s));pass(s,.5);
 assert.deepEqual(boxAt(s.cargo,west),{x:7,y:9});
 steps(s,'dd');assert.equal(nearby(s).kind,'cargoReset');
 interact(s);assert.ok(blocked(s,west.home));assert.equal(nearby(s)?.kind,undefined);
 assert.deepEqual(s.p,{x:7,y:8});
 const stuck=canal(7,7,'right',{cargo:{west:1}});
 stuck.face='down';assert.equal(nearby(stuck).kind,'cargoPush');
 steps(stuck,'d');assert.equal(nearby(stuck).kind,'cargoReset');
 interact(stuck);assert.ok(!blocked(stuck,stuck.p));
});

test('the dock rejects a direct shove and saves the powered intermediate state and expanded bag',()=>{
 const early=canal(19,14,'up');steps(early,'uuuuluurrdlll');
 assert.equal(early.cargo.east,9);steps(early,'dl');
 assert.equal(walk(early,'up'),false);assert.match(early.message,/전원/);
 const s=canal(19,14,'up',{cargo:{west:4},purse:{stones:24}});
 assert.ok(quickBow(s));pass(s,.6);
 assert.deepEqual(boxAt(s.cargo,east),{x:19,y:9});
 steps(s,'uuuuluurrdlul');
 steps(s,'drdl');assert.equal(s.cargo.live,true);
 const resumed=load(progress(s));resumed.foes=[];
 steps(resumed,'ldluu');
 assert.ok(pouch(resumed.cargo));assert.equal(stoneCapacity(resumed),30);
 assert.equal(resumed.purse.stones,30);assert.equal(gatherStones(resumed,2),0);
 resumed.purse.stones-=3;
 const back=load(progress(resumed));assert.equal(back.purse.stones,27);
 assert.equal(gatherStones(back,6),3);assert.ok(!blocked(back,east.home)&&!blocked(back,east.end));
 assert.equal(restoreCargo({east:8,west:-1}).east,undefined);
 assert.equal(restoreCargo({west:99}).west,undefined);
});

test('both banks can be solved in either order; a held charge cannot pass through a body',()=>{
 const s=canal(7,6,'down',{cargo:{east:8,live:true}});
 const e=load(progress(s)).foes[0];e.p={x:7,y:9};e.until=10;s.foes=[e];
 assert.ok(quickBow(s));pass(s,.4);assert.deepEqual(boxAt(s.cargo,west),{x:7,y:8});
 s.foes=[];steps(s,'ddldrr');assert.equal(stoneCapacity(s),30);
 const old=progress(s);assert.equal(load(old).purse.stones,old.purse.stones);
});

test('the mill basket respects the shared apple cap, timer and reload',()=>{
 const s=make('millRace',18,9,'right',{orchard:{count:2},owned:['staff','bow','sword']});
 steps(s,'rdrurull');
 assert.equal(walk(s,'left'),false);assert.match(s.message,/이프리트/);
 steps(s,'dlldu');
 assert.equal(nearby(s).useTool,'sword');
 assert.ok(attack(s,'staff'));pass(s,.7);assert.ok(!s.cargo.cut);
 interact(s);pass(s,.7);assert.ok(s.cargo.cut);
 assert.ok(load(progress(s)).cargo.cut);
 steps(s,'rruldlluurdd');
 assert.equal(s.orchard.count,3);assert.equal(nearby(s)?.kind,undefined);
 s.orchard.count--;const back=load(progress(s));
 assert.equal(nearby(back).kind,'cargoApple');interact(back);assert.equal(back.orchard.count,2);
 back.cargo.ready=Date.now()-1;interact(back);assert.equal(back.orchard.count,3);
 assert.equal(load(progress(back)).orchard.count,3);
});

test('both service contacts interrupt a sentry, open its armour and leave the kill gate intact',()=>{
 const s=make('serviceHall',8,9,'up');
 steps(s,'ulurdruurul');
 assert.equal(walk(s,'left'),false);assert.match(s.message,/용수철/);
 assert.equal(nearby(s).kind,'cargoDash');interact(s);pass(s,.5);
 assert.equal(s.cargo.left,6);assert.ok(!paired(s.cargo));
 const other=make('serviceHall',16,9,'up',{cargo:progress(s).cargo});
 const drone=other.foes[0],hp=drone.hp;
 steps(other,'uruldluulur');
 assert.equal(walk(other,'right'),false);
 assert.ok(quickBow(other));pass(other,.36);assert.ok(paired(other.cargo));
 assert.equal(drone.hp,hp-2);assert.equal(drone.phase,'resting');
 assert.ok(drone.until>other.clock+3);assert.ok(!other.cleared.has(drone.id));
 assert.equal(other.hp,5);assert.ok(other.events.some(e=>e.type==='cargoShort'));
});

test('every possible saved cart position stays on unoccupied floor without stranding an old save',()=>{
 for(const scene of ['freightCut','millRace','serviceHall']){
  const m=SCENES[scene];
  for(const rail of rails(scene))for(const [i,p]of rail.path.entries()){
   assert.equal(m.tiles[p.y][p.x],'.');
   assert.ok(![...m.props,...m.exits].some(o=>p.x===o.x&&p.y===o.y));
   const s=make(scene,p.x,p.y,'down',{cargo:{version:2,[rail.id]:i,live:true}});
   assert.ok(!blocked(s,s.p));
   const next=load(progress(s));assert.ok(!blocked(next,next.p));
  }
 }
});

test('all cargo layouts keep the main walking route open without requiring a solve',()=>{
 for(const [scene,x,y,end] of [['freightCut',1,12,'12,13'],['millRace',21,10,'3,6'],['serviceHall',4,12,'20,6']]){
  const s=make(scene,x,y,'up'),[one,two]=rails(scene);
  for(let i=0;i<=one.last;i++)for(let j=0;j<=(two?.last??0);j++){
   s.cargo={[one.id]:i,...(two?{[two.id]:j}:{})};
   const queue=[{x,y}],visited=new Set();
   for(const p of queue){
    const key=p.x+','+p.y;
    if(visited.has(key)||blocked(s,p)||SCENES[scene].exits.some(d=>same(d,p)))continue;
    visited.add(key);
    for(const direction of Object.values(DIRECTIONS))queue.push(shift(p,...direction));
   }
   assert.ok(visited.has(end),scene+' '+JSON.stringify(s.cargo));
  }
 }
});

test('the former loading bay, fruit timer, service contacts and all partial stops migrate once',()=>{
 const now=Date.now();
 const previous={east:[[18,10],[17,10],[16,10],[16,9],[17,9],[17,8],[18,8]],mill:[[19,8],[18,8],[17,8],[17,9]],left:[[8,7]],right:[[16,7]]};
 for(const r of ['freightCut','millRace','serviceHall'].flatMap(rails)){
  for(const [i,[x,y]]of (previous[r.id]??[]).entries()){
   const migrated=restoreCargo({[r.id]:i+1,live:true},now);
   assert.deepEqual(boxAt(migrated,r),{x,y});
   const saved=progress(canal(3,11,'right',{cargo:{[r.id]:i+1,live:true}}));
   assert.equal(saved.cargo.version,2);
   assert.deepEqual(load(saved).cargo,migrated);
  }
 }
 const old={west:4,east:8,live:true,mill:5,ready:now+1234,left:2,right:2};
 const cargo=restoreCargo(old,now);
 assert.ok(pouch(cargo)&&paired(cargo)&&cargo.cut);assert.equal(cargo.ready,old.ready);
 assert.equal(stoneCapacity(canal(3,11,'right',{cargo:old,purse:{stones:30}})),30);
});

test('a dash stops at the uncut briar, even before picking up the sword',()=>{
 const s=make('millRace',21,8,'left',{cargo:{version:2,mill:2}});
 assert.ok(quickBow(s));pass(s,.6);
 assert.deepEqual(boxAt(s.cargo,rails(s.scene)[0]),{x:18,y:8});
 assert.match(s.message,/이프리트/);
 const back=load(progress(s));back.foes=[];
 steps(back,'ll');assert.equal(walk(back,'left'),false);
 assert.ok(!back.cargo.cut);
});
