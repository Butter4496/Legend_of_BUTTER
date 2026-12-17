import test from 'node:test';
import assert from 'node:assert/strict';
import {game,nearby} from '../worldtree-journey.js';
import {fieldHitTarget,bindFieldPress} from '../worldtree-field-press.js';

const view={tile:40,offsetX:-355,offsetY:-107};
const point=(p,dy=.3)=>[view.offsetX+(p.x+.5)*view.tile,view.offsetY+(p.y+dy)*view.tile];

test('a field tap uses the projected silhouette of the visible prompt, never another neighbour',()=>{
 const s=game({v:1,scene:'witch',p:{x:11,y:8},face:'up',owned:['staff'],equipped:'staff',intro:99});
 const o=nearby(s);
 assert.equal(o.kind,'mistletoe');
 const hit=(p,dy)=>fieldHitTarget(s,o,view,...point(p,dy));
 assert.ok(hit(o,-.33));assert.ok(hit(o,.81));
 assert.equal(hit(s.p),null);
 assert.equal(hit({...o,x:o.x+1}),null);
 assert.equal(fieldHitTarget(s,null,view,...point(o)),null);
 assert.equal(fieldHitTarget(s,o,null,...point(o)),null);
 assert.equal(fieldHitTarget({...s,motion:{}},o,view,...point(o)),null);
 const under={...s.p,kind:'flowerTest'};
 assert.equal(fieldHitTarget(s,under,view,...point(s.p,-.18)),null);
 assert.ok(fieldHitTarget(s,under,view,...point(s.p,.85)));
});

test('only a release over the same action can activate it and a cancelled drag stays cancelled',()=>{
 const listeners={},canvas={style:{},addEventListener:(k,f)=>{listeners[k]=f;},
  getBoundingClientRect:()=>({left:8,top:12}),setPointerCapture:()=>{}};
 const prompt={dataset:{},hidden:false};
 let identity='first',presses=0;
 const clear=bindFieldPress(canvas,prompt,(x,y)=>x===12&&y===8?identity:null,()=>presses++);
 const emit=(type,patch={})=>listeners[type]({button:0,clientX:20,clientY:20,pointerId:1,preventDefault(){},...patch});
 const tap=()=>{emit('pointerdown');emit('pointerup');};
 tap();assert.equal(presses,1);
 emit('pointerdown');emit('pointermove',{clientX:62});emit('pointerup');
 emit('pointerdown');emit('pointercancel');emit('pointerup');
 emit('pointerdown');emit('lostpointercapture');emit('pointerup');
 emit('pointerdown');clear();emit('pointerup');
 emit('pointerdown',{button:2});emit('pointerup');
 emit('pointerdown');identity='second';emit('pointerup');
 emit('pointerdown');prompt.hidden=true;emit('pointerup');tap();
 assert.equal(presses,1);
 prompt.hidden=false;emit('pointerdown');emit('pointerup',{pointerId:2});
 assert.equal(presses,1);
 emit('pointerup');assert.equal(presses,2);assert.ok(!prompt.dataset.direct);
});
