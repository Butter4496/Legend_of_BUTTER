import {test} from 'node:test';
import assert from 'node:assert/strict';
import {game,progress,tick,dodgeTell} from '../worldtree-journey.js';
import {dodge,DODGE} from '../worldtree-dodge.js';
import {dodgeBreath} from '../worldtree-field-cues.js';
import {fieldApproach} from '../worldtree-journey-combat.js';
import {releasePair} from '../worldtree-patrol.js';

const stops=[
 ['raccoon','southwall',7,8,'up'],['fork','southwall',5,7,'right'],
 ['stone','southwall',9,9,'down'],['bear','southwall',17,8,'right'],
 ['drone','freightCut',14,4,'down'],['guard','works',5,9,'down'],
 ['drop','millRace',13,8,'right'],['wizard','lake',9,12,'up'],
 ['raider','foot',16,11,'right'],['pumpkin','ashmarket',2,11,'right']
];
function field([,scene,x,y,face]){
 const s=game({v:1,scene,p:{x,y},face,owned:['staff','bow','sword'],intro:3,
  water:{spring:true,hearth:1,lake:3,rubble:true}});
 assert.equal(s.scene,scene);assert.deepEqual(s.p,{x,y});
 return s;
}

test('the foot cue previews real contacts on the current tile without advancing attacks or saves',()=>{
 for(const stop of stops)for(const fps of [10,24,40,60,120]){
  const s=field(stop),ctx=stop[0]+' at '+fps;
  let start,ready;
  while(s.clock<5&&!s.events.some(e=>e.type==='hurt')){
   const signal=dodgeTell(s);
   if(signal){
    if(start==null){
     const save=structuredClone(progress(s)),foes=structuredClone(s.foes),events=structuredClone(s.events);
     start=s.clock;
     assert.deepEqual(dodgeTell(s),signal);
     assert.deepEqual(progress(s),save);assert.deepEqual(s.foes,foes);assert.deepEqual(s.events,events);
    }
    assert.ok(signal.phase>=0&&signal.phase<=1);
    if(signal.now)ready??=s.clock;
   }else assert.equal(start,undefined,ctx);
   tick(s,1/fps);
  }
  const hit=s.events.find(e=>e.type==='hurt');
  assert.equal(hit?.kind,stop[0],ctx);
  assert.ok(hit.t-start>.25&&hit.t-start<=.41,ctx);
  assert.ok(hit.t-ready>0&&hit.t-ready<=DODGE.window+1e-8,ctx);
 }
});

test('reacting to the first sound at 200 ms still works between slow display frames',()=>{
 for(const stop of stops)for(const fps of [12,24,60]){
  const s=field(stop),dt=1/fps,cues=[],cue=dodgeBreath(()=>cues.push(s.clock));
  while(s.clock<5&&!s.events.some(e=>e.type==='dodgeSlip'||e.type==='hurt')){
   const signal=dodgeTell(s,undefined,dt);
   cue(s,signal,true);
   if(!s.dodge&&s.clock>=cues[0]+.2-1e-8)assert.ok(dodge(s));
   tick(s,dt);
  }
  assert.equal(cues.length,1);
  assert.equal(s.events.find(e=>e.type==='dodgeSlip')?.kind,stop[0],stop[0]+' at '+fps);
 }
});

test('reacting to the wind at the feet can evade every patrol type, while the strike is still required',()=>{
 for(const stop of stops){
  const s=field(stop),hp=s.hp;
  let first;
  while(s.clock<5&&!s.events.some(e=>e.type==='dodgeSlip'||e.type==='hurt')){
   const signal=dodgeTell(s);
   if(signal)first??=s.clock;
   if(!s.dodge&&s.clock>=first+.2-1e-8){
    assert.equal(signal?.now,true,stop[0]);
    assert.equal(dodge(s),true);
    assert.equal(dodgeTell(s),undefined);
    assert.ok(!s.events.some(e=>e.type==='dodgeSlip'));
   }
   tick(s,.025);
  }
  assert.equal(s.events.find(e=>e.type==='dodgeSlip')?.kind,stop[0],stop[0]);
  assert.equal(s.hp,hp);
 }
});

test('no invitation to dodge while walking, locked, protected, behind cover, or away from the mark',()=>{
 const s=field(stops[5]),drone=s.foes.find(e=>e.kind==='drone');
 const hero={x:12,y:8};s.p=hero;s.foes=[drone];
 Object.assign(drone,{p:{x:14,y:8},face:'left',phase:'strike',since:0,until:10,tip:{...hero},targets:[{...hero}]});
 releasePair(s,drone,0);
 const shot=s.pulses[0],landing=shot.start+shot.duration;
 shot.fired=true;s.clock=landing-.12;
 const clear=()=>false,wall=p=>p.x===13;
 assert.equal(fieldApproach(s,hero,.32,clear,clear).time,landing);
 assert.equal(fieldApproach(s,{x:13,y:8},.32,clear,clear).time,Infinity);
 s.clock=landing-.30;
 assert.equal(fieldApproach(s,hero,.32,clear,wall).time,Infinity);
 assert.ok(dodgeTell(s));
 for(const change of [{motion:{}},{turn:{}},{immuneUntil:1},{owned:[]},{hook:{}},{worn:true},{dodge:{start:0}}]){
  assert.equal(dodgeTell({...s,...change}),undefined);
 }
 shot.volley.evaded={...hero};
 assert.equal(dodgeTell(s),undefined);
 delete shot.volley.evaded;shot.returned=true;
 assert.equal(dodgeTell(s),undefined);
 shot.returned=false;shot.fired=false;drone.hp=0;
 assert.equal(dodgeTell(s),undefined);
});
