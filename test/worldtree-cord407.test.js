import test from 'node:test';
import assert from 'node:assert/strict';
import {castProfile,braid} from '../worldtree-tether-art.js';
import {loadCampaign,progress,use,tick} from '../worldtree-journey.js';
import {fieldNotice} from '../worldtree-field-notices.js';
import {RING_TRAVEL} from '../worldtree-witch.js';
const still={x:0,y:0,sag:0,sway:0,bias:0,turn:0};
test('the loop lifts as it pays out, anchors on contact and releases tension back toward the hand',()=>{
 for(const [dx,dy,side]of [[85,6,1],[-85,6,-1],[5,-88,1],[-5,88,-1]]){
  const shape=(pay,t,quiet)=>castProfile(dx,dy,pay,t,side,quiet);
  const half=shape(.5,-.065);
  assert.ok(half.y<0);
  assert.ok(Math.hypot(half.x,half.y)<10);
  if(Math.abs(dy)>50)assert.ok(half.x*side>4);
  assert.ok(half.bias>0);
  for(let i=0;i<=24;i++){
   const p=shape(1,i/100);
   assert.equal(Math.abs(p.x)+Math.abs(p.y),0);
   assert.deepEqual(shape(i/24,-.05,true),still);
   assert.deepEqual(shape(1,i/100,true),still);
  }
  assert.ok(shape(1,0).sag>shape(1,.04).sag);
  assert.deepEqual(shape(1,.24),still);
 }
});
test('paying out an extra twist leaves the previous ones attached at the tip',()=>{
 function marks(width){
  const points=[];
  let u,v;
  const c=new Proxy({moveTo(x,y){u=x;v=y;},lineTo(x,y){points.push([(u+x)/2,(v+y)/2]);}},{get:(o,k)=>o[k]||(()=>{})});
  braid(c,100-width,50,100,50);
  return points;
 }
 const a=marks(62),b=marks(69);
 assert.equal(b.length,a.length+1);
 for(const [i,p]of a.entries())assert.ok(Math.hypot(p[0]-b[i][0],p[1]-b[i][1])<1e-6);
});
test('a catch or miss is announced when the line reaches the ring, with no extra delay on other notices',()=>{
 for(const [at,hit]of [[1.29,true],[.11,false]]){
  const raw={v:1,scene:'ashmarket',p:{x:12,y:10},face:'right',equipped:'rope',
   owned:['staff','bow','sword','rope'],water:{spring:true,rubble:true},cleared:['ash-wick','ash-eaves']};
  const s=loadCampaign(raw);
  s.clock=at;assert.ok(use(s));
  const cast=s.events.findLast(e=>e.type==='throwRope');
  assert.equal(cast.hit,hit);
  assert.equal(cast.contact,RING_TRAVEL);
  const text=s.message;
  assert.equal(fieldNotice(text,s),null);
  assert.equal(fieldNotice('별도 알림',{...s,notice:s.notice+1}).body,'별도 알림');
  const before=progress(s);
  for(let i=0;i<5;i++)tick(s,.025);
  assert.equal(fieldNotice(text,s),null);
  tick(s,.005);
  assert.match(fieldNotice(text,s).body,hit?/둑의 고리/:/놓쳤다/);
  assert.deepEqual(progress(s),before);
 }
});
