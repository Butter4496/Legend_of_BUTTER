import test from 'node:test';
import assert from 'node:assert/strict';
import {attackTell} from '../worldtree-impact-art.js';
import {DIRECTIONS} from '../worldtree-world.js';

function strokes(kind,face,quiet,load){
 const at={x:3.25,y:6.5},points=[],centre=[(at.x+.5)*32,(at.y+.5)*32-(kind==='stone'?1:5)];
 const sample=(x,y)=>points.push([x-centre[0],y-centre[1]]);
 const c=new Proxy({globalAlpha:1,moveTo:sample,lineTo:sample,quadraticCurveTo(a,b,x,y){sample(x,y);}},
  {get:(o,k)=>o[k]??(()=>{})});
 const actor={kind,face,get targets(){throw Error('must not draw future tiles');}};
 attackTell(c,actor,at,load,quiet);
 assert.ok(points.length);
 assert.ok(points.every(([x,y])=>Math.hypot(x,y)<32));
 return points;
}

test('the two windup strokes close towards the attacking direction in all four facings',()=>{
 for(const kind of ['raccoon','raider','fork','bear','pumpkin'])for(const [face,[dx,dy]] of Object.entries(DIRECTIONS)){
  function front(quiet,u){
   const points=strokes(kind,face,quiet,u);
   const side=points.map(([x,y])=>dx*y-dy*x);
   assert.ok(side.some(v=>v>0)&&side.some(v=>v<0));
   assert.ok(Math.abs(side.reduce((s,n)=>s+n,0))<1e-6);
   return Math.max(...points.map(([x,y])=>x*dx+y*dy));
  }
  assert.ok(front(false,1)>front(false,0));
  assert.ok(front(true,0)>0);
  assert.equal(front(true,0),front(true,1));
 }
});
test('a ground slam stays centred instead of implying a facing',()=>{
 for(const quiet of [true,false])for(const face of Object.keys(DIRECTIONS)){
  assert.deepEqual(strokes('stone',face,quiet,.7),strokes('stone','right',quiet,.7));
 }
});
