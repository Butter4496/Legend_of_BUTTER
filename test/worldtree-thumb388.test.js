import {test} from 'node:test';
import assert from 'node:assert/strict';
import {thumbLayout,thumbTarget,slideTarget} from '../worldtree-thumb.js';

function controls(){
 const rect=(left,top,width,height=width)=>({left,top,width,height,right:left+width,bottom:top+height});
 const button=(command,...box)=>({dataset:{command},getBoundingClientRect:()=>rect(...box)});
 const dash=button('dash',0,68,64),use=button('use',104,0,52),shoot=button('shoot',0,4,48);
 const dodge=button('dodge',52,4,48),attack=button('attack',84,60,72);
 const layout=thumbLayout({getBoundingClientRect:()=>rect(0,0,156,132)},[dash,use,shoot,dodge,attack]);
 return {dash,use,shoot,dodge,attack,layout};
}

test('the outside rim and inside gaps pick the closest painted button only',()=>{
 const {layout,dodge,attack,shoot,use,dash}=controls();
 for(const [x,y,target] of [[76,54,dodge],[81,98,attack],[120,56,attack],[80,86,attack],
  [78,0,dodge],[-4,28,shoot],[142,128,attack],[130,55,use],[70,100,dash],
  [-4,0,null],[70,120,null],[160,64,null]]){
  assert.equal(thumbTarget(layout,x,y),target,x+','+y);
 }
 assert.equal(thumbTarget(layout,-4,28,0),null);
});

test('a cooling button reserves its space and hidden controls cannot fire',()=>{
 const {layout,dodge,use}=controls();
 dodge.disabled=true;
 assert.equal(thumbTarget(layout,99,28),null);
 assert.equal(thumbTarget(layout,106,28),use);
 dodge.hidden=true;
 assert.equal(thumbTarget(layout,99,28),use);
 assert.equal(thumbTarget(layout,76,28),null);
});

test('small movements across the boundary do not switch tools, full slides do',()=>{
 const {layout,dodge,use,shoot,attack}=controls();
 const edge={layout,button:dodge,x:98,y:28};
 dodge.disabled=true; // already dodging
 assert.equal(slideTarget(edge,108,28),dodge);
 assert.equal(slideTarget(edge,123,28),use);
 assert.equal(slideTarget(edge,24,28),shoot);
 assert.equal(slideTarget(edge,120,96),attack);
 assert.equal(slideTarget(edge,204,105),null);
 assert.equal(slideTarget({layout,button:attack,x:120,y:96},76,28),null);
});

test('only a committed flick from dodge towards attack bridges the gap',()=>{
 const {layout,dodge,attack,shoot}=controls();
 const hold={layout,button:dodge,x:76,y:28};
 for(const [dx,dy] of [[0,29],[8,35],[21,25],[36,32]])assert.equal(slideTarget(hold,76+dx,28+dy),attack);
 for(const [dx,dy] of [[8,20],[0,26],[-11,32],[28,19],[0,-18]])assert.equal(slideTarget(hold,76+dx,28+dy),dodge);
 assert.equal(slideTarget({layout,button:shoot,x:24,y:28},32,63),shoot);
 attack.disabled=true;
 assert.equal(slideTarget(hold,84,63),dodge);
});
