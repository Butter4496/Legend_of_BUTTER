import test from 'node:test';
import assert from 'node:assert/strict';
import {SCENES} from '../worldtree-journey-world.js';
import {game,walk,tick,progress,exitLocked} from '../worldtree-journey.js';
import {DIRECTIONS} from '../worldtree-world.js';

test('directional thresholds end at masonry or the room boundary',()=>{
 for(const m of Object.values(SCENES))for(const d of m.exits){
  if(d.road||d.groundEntry)continue;
  const [dx,dy]=DIRECTIONS[d.face];
  assert.notEqual(m.tiles[d.y+dy]?.[d.x+dx],'.',m.id+' '+d.label);
  if(d.relicDoor)assert.equal(m.tiles[d.y-dy]?.[d.x-dx],'.',m.id+' '+d.label);
 }
});

const owned=['staff','bow','sword','rope','shroud','crown'];
for(const id of owned.slice(1))test(id+' hall keeps the axis clear and both stair bays reversible',()=>{
 const scene='relic-'+id+'-hall',hall=SCENES[scene];
 for(let y=5;y<=13;y++){
  assert.equal(hall.tiles[y][12],'.');
  assert.ok(!hall.exits.some(d=>d.x===12&&d.y===y));
 }
 for(const [part,x] of [['practice',id==='crown'?9:7],['east',17]]){
  const d=hall.exits.find(e=>part==='east'?e.relicShortcut:e.relicPractice);
  const upper=id==='rope'&&part==='practice';
  assert.deepEqual([d.x,d.y,d.face],upper?[7,5,'left']:[x,13,'down']);
  if(!upper)for(const dx of [-1,1])assert.equal(hall.tiles[d.y][x+dx],'#');
  const [dx,dy]=DIRECTIONS[d.face];
  const raw={v:1,scene,owned,intro:99,p:{x:d.x-dx,y:d.y-dy},face:d.face};
  assert.ok(exitLocked(game(raw,{campaign:true}),d));
  const s=game({...raw,dungeons:{keys:[id],seals:[id+'-'+part]}},{campaign:true});
  const step=face=>{assert.ok(walk(s,face));for(let i=0;i<20;i++)tick(s,1/60);};
  step(d.face);assert.equal(s.scene,'relic-'+id+'-'+part);assert.deepEqual(s.p,d.arrive);
  step(upper?'right':'up');assert.equal(s.scene,scene);assert.deepEqual(s.p,raw.p);
  assert.deepEqual(game(progress(s)).p,raw.p);
 }
});
