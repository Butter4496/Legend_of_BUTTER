import test from 'node:test';
import assert from 'node:assert/strict';
import {SCENES} from '../worldtree-journey-world.js';
import {SECRET_PORTS,SECRET_RETURNS,SECRET_CLUES,secretRoom,SWORD_SOCKETS} from '../worldtree-secret-fields.js';
import {game,progress,walk,tick,interact,nearby,blocked,exitLocked} from '../worldtree-journey.js';
import {secretLead} from '../worldtree-secrets.js';
import {mapExits,pencilRoute} from '../worldtree-atlas.js';
const owned=['staff','bow','sword','rope','shroud','crown'];
const wait=s=>{for(let i=0;i<30;i++)tick(s,.01);};
const prefix={v:1,intro:3,owned,equipped:'staff',water:{spring:true,rubble:true},archive:{high:true,water:true,print:true,clasps:3},witch:{ring:true,ties:['reeds','secretWest','secretNorth']},court:{inside:true},veil:{hemmed:true,reached:true,latch:true},rig:{open:true,exposed:true,docked:true,compass:true}};
function solved(id){
 const scene=secretRoom(id),reward=SCENES[scene].props.find(p=>p.kind==='secretReward');
 return game({...prefix,scene,p:{x:reward.x,y:reward.y+1},face:'up',seen:[SECRET_PORTS[id].parent,scene],latches:id==='bow'?['secretBow']:[],secrets:{found:[id],lamps:7,blocks:SWORD_SOCKETS,quiet:7,gems:7}},{campaign:true});
}
function leave(s,door){
 const passage=mapExits(s,s.scene).find(p=>p.door.x===door.x&&p.door.y===door.y&&p.door.to===door.to),path=pencilRoute(s,s.scene,passage);assert.ok(path,s.scene+' → return');
 for(const p of path.slice(1)){
  const dx=p.x-s.p.x,dy=p.y-s.p.y,face=dx>0?'right':dx<0?'left':dy>0?'down':'up';assert.ok(walk(s,face));wait(s);
 }
}
for(const id of Object.keys(SECRET_RETURNS))test(id+' return grate stays shut until the real one-time refinement claim, then leads to its own entrance',()=>{
 let s=solved(id),map=SCENES[s.scene],door=map.exits.find(e=>e.secretReturn),reward=map.props.find(p=>p.kind==='secretReward');
 assert.ok(exitLocked(s,door));assert.ok(blocked(s,door));assert.equal(nearby(s)?.kind,'secretReward');
 interact(s);assert.ok(s.upgrades.has(id));assert.equal(exitLocked(s,door),false);assert.deepEqual(secretLead(s).slice(3),[door.x,door.y]);
 const once=progress(s);interact(s);assert.deepEqual(progress(s),once,'repeat inspection grants nothing');s=game(once);assert.deepEqual(progress(s),once);
 leave(s,door);const port=SECRET_PORTS[id];assert.equal(s.scene,port.parent);assert.deepEqual(s.p,{x:port.x,y:port.y+1});assert.equal(s.face,'down');assert.ok(!blocked(s,s.p));assert.ok(s.upgrades.has(id));
 assert.equal(s.events.filter(e=>e.type==='treasureUpgrade').length,0,'travelling does not replay the reward');assert.deepEqual(progress(game(progress(s))),progress(s));
});

test('the new alcoves cannot bypass any unsolved reward lock or reveal a hidden entrance on the atlas',()=>{
 for(const id of owned){
  const scene=secretRoom(id),s=game({...prefix,scene,secrets:{found:[id]}},{campaign:true}),before=progress(s);
  for(const door of SCENES[scene].exits.filter(e=>e.secretReturn))assert.ok(exitLocked(s,door));
  const port=SECRET_PORTS[id],unfound=game({...prefix,scene:port.parent,seen:[port.parent]},{campaign:true});
  assert.ok(!mapExits(unfound,port.parent).some(p=>p.door.secret===id));assert.deepEqual(progress(s),before);
  assert.ok(!/보물|왕관|지팡이|밧줄|수의|칼날|고무줄/.test(SECRET_CLUES[id].observation),'the material clue is not a matching item silhouette');
 }
});

test('partial secret progress and unopened original return stairs remain usable without claiming an upgrade',()=>{
 for(const id of owned){
  const scene=secretRoom(id),s=game({...prefix,scene,p:{x:12,y:13},face:'down',secrets:{found:[id],lamps:1,quiet:1,gems:1}},{campaign:true}),save=progress(s);
  assert.deepEqual(progress(game(save)),save);assert.equal(s.upgrades.has(id),false);const old=SCENES[scene].exits.find(e=>!e.secretReturn);assert.equal(exitLocked(s,old),false);
  leave(s,old);assert.equal(s.scene,SECRET_PORTS[id].parent);assert.equal(s.upgrades.has(id),false);
 }
});

test('ground clues stay walkable and preserve a real unclaimed monster drop through normal reload',()=>{
 const p={x:18,y:5},s=game({...prefix,scene:'southwall',p:{x:18,y:6},face:'up',cleared:['apple-bear'],patrolDown:['apple-bear'],purse:{stones:6,drops:[['apple-bear',p]]}},{campaign:true});
 assert.equal(blocked(s,p),false);assert.notEqual(nearby(s)?.kind,'secretTrace');assert.deepEqual(s.purse.drops.get('apple-bear'),p);
 const saved=progress(s),restored=game(saved);assert.deepEqual(progress(restored),saved);assert.deepEqual(restored.purse.drops.get('apple-bear'),p);
});

test('the refinement receipt reserves the newly opened stair and its first landing without changing earned state',async()=>{
 const {noticeZones}=await import('../worldtree-notice-space.js');
 for(const id of Object.keys(SECRET_RETURNS)){
  const s=solved(id);interact(s);const before=progress(s),door=SCENES[s.scene].exits.find(e=>e.secretReturn),zones=noticeZones(s);
  for(const p of [{x:door.x+.05,y:door.y+.35},{x:door.x+.95,y:door.y+.9},{x:door.x+.5,y:door.y-.5}])assert.ok(zones.some(r=>!r.ring&&p.x>=r.x&&p.x<=r.x+r.w&&p.y>=r.y&&p.y<=r.y+r.h),id);
  assert.deepEqual(progress(s),before);
 }
});
