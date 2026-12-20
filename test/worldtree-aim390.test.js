import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {game,progress,canAim,aimedShot,slingSight,shoot,tick,pressDirection,pressAttack} from '../worldtree-journey.js';
import {openBossDuel} from '../worldtree-boss-cycles.js';
import {aimHit,aimDirection,bindAim} from '../worldtree-aim.js';

const {first}=JSON.parse(readFileSync(new URL('./fixtures/worldtree-g367-effects.json',import.meta.url)));
const seed={...first,p:{x:12,y:2},face:'right'};
const field=()=>game(seed,{campaign:true});
function advance(s,t,dt=.025){
 for(let rest=t;rest>1e-8;rest-=dt)tick(s,Math.min(dt,rest));
}
test('aim previews are ephemeral, stationary and charge the normal price on release',()=>{
 for(const face of ['up','right','down','left']){
  const s=field(),old=progress(s),control=field();
  s.aimFace=face;
  const lane=slingSight(s,face);
  assert.deepEqual(progress(s),old);
  assert.equal(s.events.length,0);
  assert.deepEqual(lane.from,seed.p);
  assert.equal(s.face,'right');
  assert.equal(aimedShot(s,face),true);
  delete s.aimFace;
  assert.equal(aimedShot(s,face),false);
  control.face=face;shoot(control);
  assert.deepEqual(s.inFlight,control.inFlight);
  assert.deepEqual(s.p,seed.p);
  assert.equal(s.purse.stones,seed.purse.stones-1);
  assert.equal(s.attackReady,control.attackReady);
  assert.equal(s.shotReady,control.shotReady);
  advance(s,.32);advance(control,.32);
  assert.deepEqual(progress(s),progress(control));
  if(face==='down'){
   assert.deepEqual(lane.to,{x:12,y:5});
   assert.equal(lane.surface,'foe');
   assert.equal(s.foes.find(e=>e.id==='orchard-lookout').hp,1);
  }else assert.deepEqual(s.events.find(e=>e.type==='slingImpact').at,lane.to);
 }
});
test('the winch stays closed on aim and opens after the actual metal contact',()=>{
 const s=game({v:1,scene:'entry',p:{x:18,y:11},face:'right',rig:{exposed:true},owned:['staff']},{campaign:true});
 const aim=slingSight(s,'up');
 assert.equal(aim.hit,'pin');assert.deepEqual(aim.to,{x:18,y:9});
 assert.equal(s.rig.open,false);
 assert.ok(aimedShot(s,'up'));advance(s,.06);
 assert.equal(s.pinAt,null);assert.equal(s.rig.open,false);
 advance(s,.05);
 assert.equal(s.events.find(e=>e.type==='slingImpact').surface,'metal');
 advance(s,1.5);assert.ok(s.rig.open);
 assert.deepEqual(s.p,{x:18,y:11});
});
test('walking, swinging, running dry and interrupted casts cannot enqueue a second shot',()=>{
 for(const lock of [s=>pressDirection(s,'down'),s=>pressAttack(s),s=>{s.purse.stones=0;},
  s=>{s.focus=true;},s=>{s.recoveryUntil=1;},s=>{s.turn={face:'right'};},s=>{s.castAt=s.clock;}]){
  const s=field();lock(s);
  const old=progress(s);
  assert.equal(canAim(s),false,String(lock));
  assert.equal(aimedShot(s,'down'),false);
  assert.deepEqual(progress(s),old);
  assert.equal(s.inFlight,null);
 }
 const s=field();
 pressAttack(s);advance(s,.7);assert.ok(canAim(s));
 assert.equal(aimedShot(s,'diagonal'),false);
});
const relics=['bow','sword','rope','shroud','crown'];
function guardian(id){
 const s=game({v:1,scene:id==='uros'?'heartwell':'relic-'+id+'-boss',owned:['staff',...relics],
  witch:{ties:['rootspan']},court:{inside:true,glass:true,procession:true},root:{altar:true,shown:true,cooled:true,crossed:true}},{campaign:true});
 const b=s.relicBoss??s.uros;
 s.p={x:b.p.x,y:b.p.y+3};s.face='left';openBossDuel(s,b);
 return {s,b};
}
test('five stationary guardians intercept one stone at the near edge, Uros keeps his own response',()=>{
 for(const id of [...relics,'uros'])for(const dt of [.008,.05,.12]){
  const {s,b}=guardian(id),hp=b.hp;
  const lane=slingSight(s,'up');
  assert.ok(aimedShot(s,'up'));
  advance(s,.2,dt);
  assert.equal(b.hp,hp);
  const contact=s.events.filter(e=>e.type==='relicDeflect'||e.type==='urosShield');
  assert.equal(contact.length,1,id);
  const impact=s.events.find(e=>e.type==='slingImpact');
  assert.equal(impact.surface,'shield');
  assert.equal(impact.boss,true);
  if(id==='uros'){assert.equal(contact[0].type,'urosShield');continue;}
  assert.equal(contact[0].t,impact.t);
  assert.deepEqual(impact.at,lane.to);
  assert.ok(Math.abs(impact.at.y-b.p.y-.46)<1e-7);
 }
});
test('Ifrit in midair is not a wall and a moving guard only blocks on contact',()=>{
 for(const leap of [true,false]){
  const {s,b}=guardian('sword');
  b.move={from:{...b.p},to:{x:b.p.x+1,y:b.p.y},start:0,duration:.6,leap};
  b.phase=leap?'leap':'walk';
  assert.equal(slingSight(s,'up').surface==='shield',!leap);
  assert.ok(aimedShot(s,'up'));advance(s,.23);
  assert.equal(s.events.some(e=>e.type==='relicDeflect'),!leap);
 }
});
test('the touch target follows Butter, with diagonal hysteresis and no tap, drift or cancelled shot',()=>{
 const view={tile:30,offsetX:0,offsetY:0},p={x:2,y:2};
 assert.ok(aimHit(view,p,75,57));assert.ok(!aimHit(view,p,45,57));
 assert.equal(aimDirection(21,20,'down'),'down');
 assert.equal(aimDirection(30,20,'down'),'right');
 assert.equal(aimDirection(0,0,'down'),null);
 const el=new EventTarget(),shots=[];
 const captured=new Set();
 el.setPointerCapture=id=>captured.add(id);
 el.hasPointerCapture=id=>captured.has(id);
 el.releasePointerCapture=id=>captured.delete(id);
 el.getBoundingClientRect=()=>({left:0,top:0});
 let s={p,scene:'first',immuneUntil:0};
 const aim=bindAim(el,{state:()=>s,view:()=>view,enabled:()=>true,fire:f=>shots.push(f)});
 const touch=(type,y=57,id=1)=>el.dispatchEvent(Object.assign(new Event('pointer'+type),{button:0,pointerId:id,clientX:75,clientY:y}));
 touch('down');touch('up');touch('down');touch('move',130);touch('up',62);
 touch('down');touch('move',130);touch('cancel');touch('up',130);
 touch('down');touch('move',130);
 assert.equal(s.aimFace,'down');s.immuneUntil=2;aim.update();touch('up',130);
 touch('down');touch('move',130);s={...s,aimFace:null,scene:'second'};touch('up',130);
 assert.deepEqual(shots,[]);assert.equal(captured.size,0);
 touch('down');touch('move',95);touch('up',80,2);touch('up',95);
 assert.deepEqual(shots,['down']);assert.equal(captured.size,0);
});
test('right stick needs a neutral start and suppresses shots on dodge or unplug',()=>{
 const s={},shots=[];
 const aim=bindAim(new EventTarget(),{state:()=>s,enabled:()=>true,fire:f=>shots.push(f)});
 aim.stick(1,0);aim.stick(0,0);
 aim.stick(.9,0);aim.stick(.8,0,true);aim.stick(.8,0);aim.stick(0,0);
 aim.stick(.9,0);aim.disconnect();aim.stick(0,0);
 assert.deepEqual(shots,[]);
 aim.stick(.1,-.8);aim.stick(.06,-.28);
 assert.equal(s.aimFace,'up');aim.stick(.03,-.04);
 assert.deepEqual(shots,['up']);
});
