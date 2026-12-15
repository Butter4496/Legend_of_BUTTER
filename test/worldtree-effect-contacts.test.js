import test from 'node:test';
import assert from 'node:assert/strict';
import {foeImpact,rushWake} from '../worldtree-impact-art.js';
import {incomingHit,slingFlight,slingImpact} from '../worldtree-sling-art.js';
import {loadCampaign,progress,attack,tick} from '../worldtree-journey.js';
import {fieldHitAlpha} from '../worldtree-foe-hurt.js';
import {STAFF} from '../worldtree-strikes.js';

function trace(paint){
 const calls=[],stack=[];
 const c=new Proxy({globalAlpha:1,save(){stack.push(this.globalAlpha);},restore(){this.globalAlpha=stack.pop();}},
  {get(o,k){if(k in o)return o[k];return (...a)=>{
   assert.ok(a.every(x=>!Number.isNaN(x)),String(k));
   if(k==='fill'||k==='stroke')calls.push([k,o.fillStyle,o.strokeStyle,o.globalAlpha]);
   else calls.push([k,...a]);
  };}});
 paint(c);
 assert.equal(stack.length,0);assert.equal(c.globalAlpha,1);
 return calls;
}
test('the first field hit draws only after contact, stays on the recorded victim and can be repainted without a second hit',()=>{
 const s=loadCampaign({v:1,owned:['staff'],equipped:'staff',scene:'southwall',p:{x:12,y:4},face:'down'});
 const draw=()=>trace(c=>{for(const e of s.events)foeImpact(c,e,s.clock-e.t,false,s.foes);});
 assert.ok(attack(s));
 for(let i=0;i<6;i++)tick(s,1/60);
 assert.equal(draw().length,0);
 tick(s,STAFF.wind-.1+1e-5);
 const e=s.events.find(a=>a.type==='foeHit');assert.ok(e);
 const original=progress(s),victim=s.foes.find(f=>f.id===e.id);
 const first=draw();assert.ok(first.length);assert.deepEqual(draw(),first);
 assert.deepEqual(progress(s),original);assert.equal(victim.hp,1);
 const alphas=Array.from({length:44},(_,i)=>fieldHitAlpha(victim,e.t+i*.01));
 assert.equal(alphas.at(-1),1);assert.ok(Math.min(...alphas)>=.82);
 assert.ok(alphas.slice(11).every((v,i)=>v>=alphas[i+10]));
});
test('the ordinary, heavy and incoming silhouettes are distinct even in reduced motion',()=>{
 for(const quiet of [false,true]){
  const e={type:'foeHit',at:{x:2,y:3},face:'right',cause:'staff',power:1};
  const draw=(a,t=.04)=>trace(c=>foeImpact(c,a,t,quiet));
  const normal=draw(e),heavy=draw({...e,cause:'sword',power:2});
  assert.ok(heavy.filter(a=>a[0]==='fill').length>normal.filter(a=>a[0]==='fill').length);
  assert.equal(draw(e,-.01).length+draw(e,.24).length+draw({...e,cause:'sling'}).length,0);
  const hurt=trace(c=>incomingHit(c,{...e,from:{x:3,y:3}},.03,quiet));
  assert.ok(hurt.some(a=>a[0]==='fill'&&a[1]==='#f37171'));
  assert.notDeepEqual(hurt,heavy);
  assert.equal(draw({...e,cause:'finisher',type:'foeDown'}).length,0);
  assert.ok(draw({...e,type:'finishImpact'}).length);
 }
});
test('the shot ends exactly on contact, and its blocked and damaging marks cannot be mistaken for one another',()=>{
 for(const face of ['up','down','left','right'])for(const quiet of [false,true]){
  const flight={from:{x:4,y:5},to:{x:4,y:3},face,flight:.08,surface:'foe'};
  assert.ok(trace(c=>slingFlight(c,flight,.07,quiet)).length);
  assert.deepEqual(trace(c=>slingFlight(c,flight,.08,quiet)),[]);
  const draw=surface=>trace(c=>slingImpact(c,{face,at:flight.to,surface},0,quiet));
  assert.notDeepEqual(draw('foe'),draw('shield'));
  const dash=trace(c=>rushWake(c,60,60,face,.4,quiet));
  assert.equal(dash.filter(a=>a[0]==='fill').length,4);
 }
});
