import test from 'node:test';
import assert from 'node:assert/strict';
import {carryItem,drawCarry} from '../worldtree-carry.js';
import {model01,hands} from '../worldtree-butter-model.js';
import {butterFrame} from '../worldtree-sprites.js';
import {game,progress} from '../worldtree-journey.js';

const owned=['staff','bow','sword','rope','shroud','crown'];
test('the selected treasure remains visible after staff acquisition, with temporary task overrides',()=>{
 const s=game({v:1,owned,equipped:'sword'});
 const save=progress(s);
 for(const id of owned)assert.equal(carryItem(s,id),id);
 assert.equal(carryItem(game(),null),'sling');
 for(const [field,id] of Object.entries({thread:'thread',glide:'bow',leap:'bow',lootRope:'rope',tether:'rope',focus:'crown'})){
  assert.equal(carryItem({...s,[field]:{}},s.equipped),id);
 }
 assert.deepEqual(progress(s),save);
});
for(const design of [undefined,'G','K'])test((design??'01')+' binds carry sprites to the same frame as the palm through both steps and settling',()=>{
 const layout={...model01,design};
 const art={butterLayout:layout,butter:{},carry:{},treasures:{},steps:design?{}:null};
 const layers=[];
 const ctx=new Proxy({drawImage(sheet){layers.push(sheet)}},{get:(o,k)=>o[k]??(()=>{})});
 for(const face of ['up','left','right','down']){
  const poses=new Set();
  for(let n=0;n<22;n++){
   const opts={sourceLayout:layout,size:52,moving:true,quiet:true,walkPhase:(n%16)/4,stepSheet:art.steps,settle:n<16?0:(n-15)/6};
   const frame=butterFrame(45,95,.3,opts),p=hands(face,frame.pose,design,frame.sample);
   poses.add(frame.pose);
   for(const id of ['sling','rope','shroud','thread','bow','sword','crown']){
    layers.length=0;
    const palm=drawCarry(ctx,art,45,95,face,.3,opts,id);
    assert.deepEqual(palm,[frame.left+p.x*52/128,frame.top+p.y*52/128]);
    const body=frame.sample?art.steps:art.butter;
    assert.equal(layers[face==='up'&&id!=='crown'?1:0],body);
    assert.ok(layers.length>=2);
   }
  }
  assert.deepEqual([...poses],[2,3,4,5]);
 }
});
