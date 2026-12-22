import test from 'node:test';
import assert from 'node:assert/strict';
import {batAcorn} from '../worldtree-acorn.js';
import {acornAir} from '../worldtree-acorn-art.js';
import {actionStroke} from '../worldtree-action-motion.js';
import {DIRECTIONS} from '../worldtree-world.js';
import {STAFF} from '../worldtree-strikes.js';
import {BUTTER_WORLD_SIZE,NATIVE_BUTTER} from '../worldtree-actor-density.js';
import {HERO_PLANT} from '../worldtree-hero-ground.js';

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
