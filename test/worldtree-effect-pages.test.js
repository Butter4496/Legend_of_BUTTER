import test from 'node:test';
import assert from 'node:assert/strict';
import {pageStrips} from '../worldtree-archive-art.js';
import {archiveTime,fanX} from '../worldtree-archive.js';

function leftOrRight(clasps,phase='fan'){
 return {clock:.7,archive:{clasps},compositor:{
  phase,book:true,gap:clasps===1?9:7,swept:false,since:0,until:1.45,at:{x:12,y:6}
 }};
}
test('the page wind-up stays put, the warning travels with each front and ends with the single hit',()=>{
 for(const side of [1,2]){
  const s=leftOrRight(side,'ruffle'),first=pageStrips(s);
  s.clock=1.3;assert.deepEqual(pageStrips(s),first);
  s.compositor.phase='fan';s.clock=0;
  assert.deepEqual(pageStrips(s),first);
  s.clock=.6;const bands=pageStrips(s);assert.notDeepEqual(bands,first);
  const at={x:fanX(s)+(side===1?.83:-.83),y:s.compositor.gap+1};
  let contact;
  archiveTime(s,null,at,()=>{},(game,hero,reason,kind,from)=>{contact=from;});
  assert.deepEqual(contact,{x:fanX(s),y:at.y});assert.deepEqual(pageStrips(s),[]);
 }
});
test('the rendered strips cover the actual contact region at Butter’s feet, with no colour over the safe gap',()=>{
 for(const side of [1,2])for(const t of [.02,.63,1.42]){
  const s=leftOrRight(side);s.clock=t;
  const start=structuredClone(s),strips=pageStrips(s);
  assert.deepEqual(s,start);
  for(const dx of [-.90,-.88,0,.88,.90])for(const y of [4.59,4.61,5,6.32,6.34,7,7.65,7.68,8.32,8.34,9,9.66,9.68,11.49,11.5]){
   const x=fanX(s)+dx,ink=strips.some(b=>x+.5>b.left&&x+.5<b.right&&y+.88>=b.top&&y+.88<b.bottom);
   let damage=false;
   archiveTime(structuredClone(s),null,{x,y},()=>{},()=>{damage=true;});
   assert.equal(ink,damage);
  }
 }
});
