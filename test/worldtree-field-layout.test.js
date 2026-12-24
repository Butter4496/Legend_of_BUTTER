import test from 'node:test';
import assert from 'node:assert/strict';
import {blockerKey} from '../worldtree-notice-space.js';
import {fitBubble} from '../worldtree-speech.js';

test('field text invalidates the cached layout on the frame a prompt appears, changes or leaves',()=>{
 const prompt={id:'inspect',textContent:'조사 지팡이 불빛 건네기',hidden:true};
 const hud={dataset:{layout:'staff'}},controls=[hud,prompt];
 const empty=blockerKey(controls);
 prompt.hidden=false;
 const first=blockerKey(controls);assert.notEqual(first,empty);
 prompt.textContent='조사 문 열기';assert.notEqual(blockerKey(controls),first);
 prompt.hidden=true;assert.equal(blockerKey(controls),empty);
 hud.dataset.layout='sword';assert.notEqual(blockerKey(controls),empty);
});

test('a companion earning and spending a shield leaves room for the simultaneous chest result',()=>{
 const spirit={id:'spiritNote',hidden:true,textContent:'방패'};
 const empty=blockerKey([spirit]);
 spirit.hidden=false;
 const ready=blockerKey([spirit]);
 assert.notEqual(ready,empty);
 spirit.textContent='막았다!';
 assert.notEqual(blockerKey([spirit]),ready);
 spirit.hidden=true;
 assert.equal(blockerKey([spirit]),empty);
});

test('the first speaker stays attached to the caption when a sign and the HUD occupy the nearby corners',()=>{
 const actor={x:252,top:55,bottom:125,half:27};
 const obstacles=[
  {x:4,y:4,w:210,h:102,fixed:true},{x:740,y:4,w:76,h:48,fixed:true},
  {x:4,y:220,w:144,h:144,fixed:true},{x:660,y:232,w:156,h:132,fixed:true},
  {x:381,y:153,w:56,h:70,weight:4},{x:282,y:91,w:94,h:116,weight:12}
 ];
 for(const w of [820,544]){
  const at=fitBubble(actor,{w:320,h:54},{w,h:w===820?366:296},obstacles.filter(o=>o.x<w),
   width=>({w:width,h:width>260?54:width>210?73:90}));
  assert.equal(at.blocked,0);assert.notEqual(at.side,'edge');
  if(at.side==='above'||at.side==='below')assert.ok(Math.abs(at.x+at.tail-actor.x)<=actor.half);
  else assert.ok(at.y+at.tail>=actor.top&&at.y+at.tail<=actor.bottom);
 }
});
