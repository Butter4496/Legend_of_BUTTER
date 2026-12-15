import test from 'node:test';
import assert from 'node:assert/strict';
import {patrolEffects} from '../worldtree-patrol-art.js';
import {facetPoint} from '../worldtree-crown-fx.js';
import {droneImpactPoint} from '../worldtree-patrol-geometry.js';
import {advancePulses,releasePair} from '../worldtree-patrol.js';
import {reflectFieldPulse,guardFieldPulse} from '../worldtree-crown-return.js';
import {packEffects} from '../worldtree-highpass-art.js';

function capture(paint){
 const calls=[],stack=[];
 const c=new Proxy({globalAlpha:1,save(){stack.push(this.globalAlpha);},restore(){this.globalAlpha=stack.pop();}},
  {get(o,k){if(k in o)return o[k];return (...a)=>{
   assert.ok(a.every(v=>!Number.isNaN(v)),String(k));
   calls.push([k,...a]);
  };}});
 paint(c);assert.equal(stack.length,0);assert.equal(c.globalAlpha,1);return calls;
}
const fire=(s,quiet=false)=>capture(c=>patrolEffects(c,s,quiet));
const dust=(event,quiet=false)=>capture(c=>packEffects(c,{clock:.1,foes:[],events:[{t:0,at:{x:4,y:5},...event}]},quiet));
test('only the actual reflected and guarded round lose their floor explosion, even with a simultaneous miss',()=>{
 const hero={x:10,y:4};
 const s={scene:'works',clock:0,events:[],pulses:[],face:'right',equipped:'crown',focus:true,upgrades:new Set(['crown'])};
 const drone={id:'d',p:{x:13,y:4},hp:3,face:'left',phase:'strike',targets:[hero],tip:hero};
 s.foes=[drone];releasePair(s,drone,0);
 s.clock=s.pulses[1].start+s.pulses[1].duration+.001;
 s.events.push({type:'facet',t:s.clock-.24});
 advancePulses(s,0,hero,hero,()=>false,()=>assert.fail('guarded'),{reflect:reflectFieldPulse,guard:guardFieldPulse});
 const hits=s.events.filter(e=>e.type==='pulseLand');
 assert.equal(hits.length,2);assert.ok(hits.every(e=>e.deflected));
 assert.equal(s.pulses.length,1);assert.ok(s.pulses[0].returned);
 assert.deepEqual(fire({...s,pulses:[]}),[]);
 assert.ok(fire({...s,pulses:[],events:[...s.events,{type:'pulseLand',at:drone.p,t:s.clock}]}).length);
});
test('a reflected pulse starts at the raised facet and finishes at the original firing cell without a second impact',()=>{
 const from={x:5,y:6},to={x:8,y:6};
 const shot={fired:true,returned:true,start:1,duration:.5,from,to,face:'right'};
 for(const quiet of [false,true]){
  const head=clock=>fire({clock,pulses:[shot],events:[]},quiet).find(([op])=>op==='ellipse').slice(1,3);
  assert.deepEqual(head(1),facetPoint(from,shot.face));
  const hull=droneImpactPoint(to,1.5,quiet);
  assert.deepEqual(head(1.5),[hull.x,hull.y]);
  const land={type:'pulseLand',returned:true,t:1.5,at:to};
  assert.deepEqual(fire({clock:1.6,events:[land,{type:'foeHit',cause:'crown',t:1.5}]},quiet),[]);
  assert.ok(fire({clock:1.6,events:[{...land,cover:true}]},quiet).length);
 }
});
test('a healing bead only confirms an actual heal and quiet mode still shows broken charms and rock impacts',()=>{
 for(const quiet of [false,true]){
  for(const event of [{type:'bindBead'},{type:'stealBead',healed:true}]){
   const acts=dust(event,quiet);assert.ok(acts.some(([op])=>op==='lineTo'));assert.ok(!acts.some(([op])=>op==='arc'));
  }
  for(const event of [{type:'cutBead'},{type:'stealBead',healed:false}]){
   const acts=dust(event,quiet);assert.equal(acts.filter(([op])=>op==='arc').length,2);assert.ok(!acts.some(([op])=>op==='lineTo'));
  }
  assert.ok(dust({type:'axeWall',face:'up'},quiet).length);
  assert.ok(!dust({type:'bindBead',t:.11},quiet).length);
 }
});
