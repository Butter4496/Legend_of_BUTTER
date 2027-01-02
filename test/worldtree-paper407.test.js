import test from 'node:test';
import assert from 'node:assert/strict';
import {game,progress} from '../worldtree-journey.js';
import {SCENES,ATLAS,CONNECTIONS,roadKey} from '../worldtree-journey-world.js';
import {TRAILS} from '../worldtree-journey-trails.js';
import {paperRoads,paperHit,sheetWidth,sheetHeight} from '../worldtree-paper-roads.js';
import {trips} from '../worldtree-promises.js';

function start(){
 return game({v:1,scene:'hub',owned:['staff'],seen:['hub','witch'],p:{x:13,y:5},face:'up',roads:['hub~witch']});
}
test('the paper coast leaves the five underground regions, bell link and return passage undisclosed',()=>{
 const s=start(),before=progress(s);
 const map=paperRoads(s);
 assert.deepEqual(map.nodes.map(n=>n.id),['hub','witch','works','falls','lake','foot','marsh','palace','chapel']);
 assert.deepEqual(map.bells,[]);assert.ok(!map.roads.some(r=>r.below));
 assert.equal(map.here.id,'hub');
 assert.deepEqual(progress(s),before);
 s.seen=new Set(Object.keys(SCENES));
 assert.equal(paperRoads(s).nodes.length,ATLAS.length);
 assert.ok(!paperRoads(s).roads.some(r=>r.below==='return'));
 s.root.ending=true;s.roads.add(roadKey('witchpalace','marsh'));
 const all=paperRoads(s);assert.equal(all.roads.filter(r=>r.below==='return').length,1);
 assert.deepEqual(all.bells,['witchpalace','marsh']);
 assert.equal(all.roads.length,CONNECTIONS.length-1+TRAILS.reduce((n,t)=>n+t.stops.length-2,0));
 for(const {points} of all.roads)for(const v of points){
  assert.ok(v.x>0&&v.x<sheetWidth&&v.y>0&&v.y<sheetHeight);
 }
 assert.ok(all.roads.every(r=>!r.below||!r.bridges.length));
 assert.equal(all.roads.flatMap(r=>r.bridges).length,3);
});
test('the wicket never fills in a skipped freight stretch and legacy whole roads are still legible',()=>{
 const s=start(),on=(key)=>paperRoads(s).roads.find(r=>r.key===key)?.past;
 const [inlet,water,exit]=TRAILS[0].steps,shortcut=roadKey('southwall','works');
 s.seen.add('works');s.seen.add('southwall');s.roads.add(roadKey('hub','works'));
 assert.ok(on(water));assert.equal(on(shortcut),undefined);
 s.trails.steps.add(inlet);s.trails.steps.add(shortcut);
 assert.ok(on(inlet));assert.ok(on(shortcut));assert.equal(on(water),false);assert.equal(on(exit),false);
 s.trails.steps.add(exit);assert.ok(on(exit));assert.equal(on(water),false);
 s.trails.steps.add(water);assert.ok(on(water));
 s.scene='freightCut';s.seen.add(s.scene);assert.equal(paperRoads(s).here.id,s.scene);
});
test('each invitation stays off the map until that room has been entered, including both visits to Escheur',()=>{
 const s=start();
 for(const [key,t]of Object.entries(trips)){
  s.promises={[t.id]:{plan:key}};
  s.seen.delete(t.room);
  assert.equal(paperRoads(s).notes.length,0);
  s.seen.add(t.room);
  assert.equal(paperRoads(s).notes[0].room,t.room);
 }
 s.promises={erpin:{plan:'cake'},ifrit:{plan:'toast'}};
 const {notes}=paperRoads(s);assert.equal(notes.length,2);
 assert.ok(Math.abs(notes[0].x-notes[1].x)>20);
});
test('tapping a note or a stop wins over a nearby place and unknown spots do not choose a different room',()=>{
 const marks=[{x:100,y:40,rx:24,ry:24,room:'hub'},{x:114,y:50,rx:11,ry:11,room:'bakery'},
  {x:99,y:60,rx:9,ry:9,room:null}];
 assert.equal(paperHit(marks,100,40),'hub');assert.equal(paperHit(marks,113,51),'bakery');
 assert.equal(paperHit(marks,99,59),null);assert.equal(paperHit(marks,220,10),undefined);
});
