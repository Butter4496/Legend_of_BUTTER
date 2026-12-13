import test from 'node:test';
import assert from 'node:assert/strict';
import {game,progress,interact,tick} from '../worldtree-journey.js';
import {SCENES} from '../worldtree-journey-world.js';
import {journalEntry} from '../worldtree-itinerary.js';
import {mapExits,mapState} from '../worldtree-atlas.js';
const ids=['staff','bow','sword','rope','shroud','crown'];
const prerequisites={water:{spring:true,rubble:true},archive:{water:true,print:true,clasps:3},witch:{ring:true,ties:['reeds','rootspan']},veil:{hemmed:true,reached:true,latch:true},court:{inside:true},rig:{open:true,exposed:true,docked:true,compass:true}};

test('campaign field hints evaluate every future dungeon lock in its own scene and never freeze Bow discovery',()=>{
 const s=game({v:1,intro:3,...prerequisites,scene:'southwall',p:{x:18,y:4},face:'up',owned:ids,equipped:'staff',seen:['southwall'],dungeons:{cleared:ids,keys:ids,master:ids,earned:ids,seals:ids.flatMap(id=>[id+'-west',id+'-east'])}},{campaign:true});
 const before=progress(s);assert.doesNotThrow(()=>journalEntry(s));assert.deepEqual(progress(s),before);
 interact(s);for(let i=0;i<80;i++)tick(s,.01);assert.ok(s.secrets.found.has('bow'));assert.doesNotThrow(()=>journalEntry(s));
});

test('every field can ask for its current chapter direction without revealing or altering campaign progress',()=>{
 for(let count=1;count<=6;count++)for(const map of Object.values(SCENES).filter(m=>!m.relicDungeon&&!m.secret)){
  const owned=ids.slice(0,count),s=game({v:1,...prerequisites,intro:3,scene:map.id,owned,dungeons:{cleared:owned,keys:owned,master:owned,seals:owned.flatMap(id=>[id+'-west',id+'-east'])}},{campaign:true}),before=progress(s);
  const entry=journalEntry(s);assert.ok(entry.task,s.scene+' chapter'+count);assert.deepEqual(progress(s),before,'direction lookup grants no visit, seal, tool, reward or movement');
 }
});

test('reading another room clears only its transient local battle while the current battle lock stays intact',()=>{
 const s=game({v:1,intro:3,scene:'relic-bow-boss',owned:ids,dungeons:{cleared:['rope'],keys:ids,master:ids,seals:ids.flatMap(id=>[id+'-west',id+'-east'])},seen:['relic-bow-boss','relic-rope-boss']},{campaign:true});
 s.relicBoss.round=2;const before=progress(s);
 assert.equal(mapState(s,s.scene),s);assert.ok(mapExits(s,s.scene).find(e=>!e.door.relicVictory).locked);
 const other=mapState(s,'relic-rope-boss');assert.equal(other.relicBoss,null);assert.equal(other.uros,null);assert.equal(other.scene,'relic-rope-boss');
 assert.equal(mapExits(s,'relic-rope-boss').find(e=>!e.door.relicVictory).locked,false);assert.deepEqual(progress(s),before);
});
