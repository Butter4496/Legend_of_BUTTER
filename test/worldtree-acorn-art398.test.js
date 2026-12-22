import test from 'node:test';
import assert from 'node:assert/strict';
import {batAcorn} from '../worldtree-acorn.js';
import {acornAir} from '../worldtree-acorn-art.js';
import {actionStroke} from '../worldtree-action-motion.js';
import {DIRECTIONS} from '../worldtree-world.js';
import {STAFF} from '../worldtree-strikes.js';
import {BUTTER_WORLD_SIZE,NATIVE_BUTTER} from '../worldtree-actor-density.js';
import {HERO_PLANT} from '../worldtree-hero-ground.js';
import {jumpHeight,jumpContact,contactLift,markFoeHurt} from '../worldtree-foe-hurt.js';
import {foeImpact} from '../worldtree-impact-art.js';
import {slingImpact} from '../worldtree-sling-art.js';

function points(s,p,quiet=false,keyed=true){
 const xy=[];
 const c=new Proxy({globalAlpha:1,translate(x,y){xy.push([x,y]);}},
  {get:(o,k)=>o[k]??(()=>{})});
 acornAir(c,s,p,quiet,[],0,false,keyed);
 return xy;
}

test('G volley and final bank leave at the registered weapon tip without moving the collision ray',()=>{
 const {unit,center,foot}=NATIVE_BUTTER,k=BUTTER_WORLD_SIZE/unit;
 for(const weapon of ['sword','staff'])for(const [face,[x,y]] of Object.entries(DIRECTIONS)){
  for(const beat of [0,1,2])for(const bank of [false,true]){
   const p={x:8.25,y:10},to={x:p.x+x*3,y:p.y+y*3};
   const melee={face,weapon,start:0,bat:1,sequence:{beat}};
   const s={clock:STAFF.wind,face,melee,equipped:weapon,scene:'works',hp:3,dungeons:{},recoveryUntil:0,
    foes:bank?[]:[{id:'target',hp:3,p:to}],events:[],acorn:{scene:'works',beat:0,wind:0,receipts:new Set()}};
   const {tip}=actionStroke(melee,s.clock,weapon);
   const expected=[(p.x+.5)*32+(tip.x-center)*k,(p.y+.88)*32+HERO_PLANT+(tip.y-foot)*k];
   batAcorn(s,p,()=>false,e=>e.p);
   const [ev]=s.events;
   assert.equal(ev.type,bank?'acornBank':'acornBat');
   assert.deepEqual(ev.at,{x:p.x+x*.58,y:p.y+y*.58});
   if(!bank)assert.deepEqual(s.acorn.flight.from,ev.at);
   // A later input cannot steer the release point already in the air.
   s.melee.sequence.beat=(beat+1)%3;s.equipped='bow';s.face='left';s.melee=null;
   for(const quiet of [false,true]){
    assert.deepEqual(points(s,p,quiet)[0],expected);
    assert.deepEqual(points({...s,acorn:null},p,quiet)[0],expected);
    assert.deepEqual(points(s,p,quiet,false)[0],[(ev.at.x+.5)*32,(ev.at.y+.88)*32-16]);
   }
  }
 }
});

test('a downhill sling follow-up stays below the chin even when crossing the body',()=>{
 const p={x:7,y:8},to={x:8,y:9.3},start=1,end=1.19;
 const flight={sling:'down',from:p,origin:p,start,end,to,id:'pit'};
 const s={scene:'orchard',acorn:{scene:'orchard',flight,beat:2},events:[]};
 for(let i=0;i<30;i++){
  s.clock=start+(end-start)*i/30;
  const [,y]=points(s,p,true)[0];
  // The band pulls 12 px back from the mouth, 2 px above the feet.
  assert.ok(y>=(p.y+.88)*32-14);
 }
});

test('a jump, its last airborne frame and both impacts share the same height above the floor',()=>{
 const hero={x:6,y:10},at={x:6,y:9.75};
 for(const [kind,t,peak] of [['fork',.365,20],['pumpkin',.25,14],['pumpkin',.75,14]]){
  const foe={id:'fruit',kind,phase:'strike',since:0,until:1};
  assert.equal(jumpHeight(foe,t),peak);
  assert.equal(jumpContact(foe,t,at,{x:5,y:10}),peak);
  const height=jumpContact(foe,t,at,hero);
  assert.ok(height>=peak&&height<=peak+17);
  const flight={sling:'up',from:hero,origin:hero,start:t-.18,end:t,to:at,id:foe.id};
  const s={scene:'orchard',acorn:{scene:'orchard',flight,beat:1},events:[],clock:t,foes:[foe]};
  const [x,y]=points(s,hero,true)[0];
  assert.ok(Math.abs(y-((at.y+.88)*32-16-height))<1e-6);
  assert.equal(x,(at.x+.5)*32);
  markFoeHurt(foe,t,at,hero);foe.phase='gone';
  assert.equal(jumpHeight(foe,t),height);
  assert.equal(jumpHeight(foe,t+.2),0);
  assert.equal(contactLift([foe],foe.id,t),height);
  assert.equal(contactLift([foe],foe.id,t-.001),0);
  const tips=[];
  const c=new Proxy({globalAlpha:1,moveTo(x,y){tips.push([x,y]);}},
   {get:(o,k)=>o[k]??(()=>{})});
  const hit={id:foe.id,type:'foeHit',at,t,face:'up',cause:'acorn',power:1};
  foeImpact(c,hit,0,true,[foe]);
  assert.ok(Math.abs(tips[0][1]-(y-6))<1e-6);
  tips.length=0;
  slingImpact(c,{...hit,air:{at,lift:height},surface:'foe'},0,true);
  assert.ok(Math.abs(tips[0][1]-(y+3-6))<1e-6);
 }
 assert.equal(jumpHeight({kind:'fork',phase:'gone'},1),0);
 assert.equal(jumpContact({kind:'fork',phase:'strike',since:0,until:1},.73,at,hero),0);
});
