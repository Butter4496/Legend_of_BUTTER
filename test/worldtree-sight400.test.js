import test from 'node:test';
import assert from 'node:assert/strict';
import {linkRun,parries} from '../worldtree-link-practice.js';
import {pressSling,slingOpeningNow,slingOpeningTarget,tick} from '../worldtree-journey.js';
import {acornAir} from '../worldtree-acorn-art.js';
import {slingBrackets} from '../worldtree-sling-art.js';
import {droneImpactPoint} from '../worldtree-patrol-geometry.js';

test('gold points to the interruptible body in front, never through a screen',()=>{
 const s=linkRun(parries[1]);
 const [near,drone]=s.foes;
 assert.equal(slingOpeningTarget(s,true),null);
 for(let i=0;i<41;i++)tick(s,1/60);
 assert.equal(slingOpeningTarget(s),null,'the unassisted drone has not locked yet');
 assert.equal(slingOpeningTarget(s,true),drone);
 near.p={x:17,y:9};
 assert.equal(slingOpeningTarget(s,true),null,'the nearer patrol blocks the barrel');
 Object.assign(near,{phase:'wind',since:s.clock-.1,until:s.clock+.33});
 const before=structuredClone(s);
 for(const assist of [false,true]){
  assert.equal(slingOpeningTarget(s,assist),near);
  assert.equal(slingOpeningNow(s,assist),true);
 }
 assert.deepEqual(s,before);
 near.until=s.clock+.01;
 assert.equal(slingOpeningTarget(s,true),null,'too late to reach the first patrol');
 near.hp=0;
 assert.equal(slingOpeningTarget(s,true),drone);
 s.purse.stones=0;
 assert.equal(slingOpeningTarget(s,true),null);
});

test('every lit frame of the stationary full-speed drill accepts a single sustained input',()=>{
 for(const dt of [1/120,1/60,1/30,.025,.065,.1,.12]){
  const yard=linkRun(parries[1]);
  let opportunities=0;
  while(yard.clock<1.87){
   const target=slingOpeningTarget(yard,true);
   if(target){
    opportunities++;
    const s=structuredClone(yard),grip={id:1,single:false,opening:true};
    assert.ok(pressSling(s,grip));
    for(let t=0;t<3.2;t+=dt)tick(s,dt,null,false,false,grip);
    assert.equal(s.foes.find(e=>e.id===target.id).hp,0,'false cue at '+yard.clock);
    assert.equal(s.hp,yard.hp);
    assert.equal(s.purse.gold,2);
   }
   tick(yard,dt);
  }
  assert.ok(opportunities>0);
 }
});

function paint(){
 const at=[],colors=[];
 const c=new Proxy({globalAlpha:1,translate(x,y){at.push([x,y]);},
  fill(){colors.push(this.fillStyle);}},
 {get:(obj,k)=>obj[k]??(()=>{})});
 return {c,at,colors};
}

test('two marks follow the hovering hull and leave the near shoulder open at point blank',()=>{
 const where={x:7,y:5},e={kind:'drone',face:'left'};
 for(const quiet of [false,true])for(const tile of [23,32,64]){
  const {c,at}=paint(),{x,y}=droneImpactPoint(where,1.23,quiet);
  slingBrackets(c,{where,e},{x:4,y:5},1.23,quiet,tile);
  assert.equal(at.length,2);
  assert.equal(at[0][1],y);assert.equal(at[1][1],y);
  assert.ok(at[0][0]<x-20&&at[1][0]>x+20);
  at.length=0;
  slingBrackets(c,{where,e},{x:6,y:5},1.23,quiet,tile);
  assert.equal(at.length,1);assert.ok(at[0][0]>x);
 }
});

test('both G returns show direction in reduced motion without moving a contact or changing the game',()=>{
 const s=linkRun(parries[1]),grip={id:4};
 const legs=new Set();
 for(let i=0;i<130;i++){
  tick(s,.025,null,false,false,grip);
  if(i===46)assert.ok(pressSling(s,grip));
  if(!s.acorn)continue;
  const before=structuredClone(s);
  for(const quiet of [false,true]){
   const {c,colors,at}=paint();
   acornAir(c,s,s.p,quiet,[],0,false,true,28);
   assert.ok(colors.includes('#fff9d8'),'shell edge remains visible at the hand');
   const inbound=colors.includes('#fa7656'),outbound=colors.includes('#51d2c4');
   if(!inbound&&!outbound)continue;
   assert.notEqual(inbound,outbound);
   assert.equal(outbound,!!s.acorn.flight);
   const plain=paint();
   acornAir(plain.c,s,s.p,quiet,[],0,false,true,64);
   assert.deepEqual(at,plain.at,'changing size cannot shift a trajectory');
   legs.add([quiet,s.acorn.beat,inbound?'in':'out'].join('/'));
  }
  assert.deepEqual(s,before);
 }
 assert.equal(legs.size,8,'incoming and outgoing on both beats in each motion setting');
 assert.equal(s.purse.gold,2);
});
