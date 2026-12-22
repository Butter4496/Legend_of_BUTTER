import test from 'node:test';
import assert from 'node:assert/strict';
import {bossPainter} from '../worldtree-journey-art.js';
import {ifritElevation} from '../worldtree-ifrit-art.js';
import {bossScale} from '../worldtree-boss-feedback.js';
import {groundPixel} from '../worldtree-patrol.js';

// Browser play covers the poses. This isolates canvas allocation, composition
// and the fallback on browsers that fail to allocate a second drawing surface.
function surface(scale=2){
 const calls=[],stack=[];
 const ctx={canvas:{width:1,height:1},calls,globalAlpha:1,globalCompositeOperation:'source-over',
  getTransform(){return {a:scale,e:-101.2,f:-80.4};},
  save(){stack.push([this.globalAlpha,this.globalCompositeOperation]);},
  restore(){assert.ok(stack.length);[this.globalAlpha,this.globalCompositeOperation]=stack.pop();},
  createRadialGradient(){return {addColorStop(){}};},
  fillRect(){calls.push(['fill',this.globalCompositeOperation,this.globalAlpha]);}
 };
 for(const op of ['translate','scale','clearRect','drawImage','setTransform'])
  ctx[op]=(...args)=>calls.push([op,...args]);
 return ctx;
}
function canvasFactory(t,allocate){
 const before=globalThis.document;
 globalThis.document={createElement(tag){
  assert.equal(tag,'canvas');
  return {getContext:allocate};
 }};
 t.after(()=>{if(before===undefined)delete globalThis.document;else globalThis.document=before;});
}
const boss=Object.freeze({x:8,y:8}),hero=Object.freeze({x:8,y:7});
test('only a foreground body near the hero uses a separate layer',t=>{
 let count=0;
 canvasFactory(t,()=>{count++;return surface();});
 const draw=bossPainter(),c=surface();
 for(const p of [null,boss,{x:8,y:9},{x:10,y:7},{x:8,y:5}]){
  let calls=0;draw(c,boss,p,ctx=>{calls++;assert.equal(ctx,c);});
  assert.equal(calls,1);
 }
 assert.equal(count,0);assert.deepEqual(c.calls,[]);
});
test('reuse a bounded boss layer, preserving the exact camera and actor order',t=>{
 const layers=[];
 canvasFactory(t,()=>{const ctx=surface();layers.push(ctx);return ctx;});
 const draw=bossPainter(),c=surface(),painted=[],paint=ctx=>painted.push(ctx);
 draw(c,boss,hero,paint);
 assert.equal(layers.length,1);
 const layer=layers[0];
 assert.equal(painted[0],layer);assert.equal(painted.length,1);
 const [op,canvas,left,top]=c.calls.at(-1);
 assert.equal(op,'drawImage');assert.equal(canvas,layer.canvas);
 assert.ok(Number.isInteger(left)&&Number.isInteger(top));
 const [set,a,b,x,d,e,f]=layer.calls[0];
 assert.deepEqual([set,a,b,x,d],['setTransform',2,0,0,2]);
 assert.ok(Math.abs(left+e+101.2)<1e-8&&Math.abs(top+f+80.4)<1e-8);
 const fade=layer.calls.find(call=>call[1]==='destination-out')[2];
 assert.ok(fade>.75&&fade<1);
 assert.equal(layer.globalCompositeOperation,'source-over');assert.equal(layer.globalAlpha,1);
 draw(c,boss,{x:6.46,y:7},paint);
 assert.equal(layers.length,1);assert.equal(painted.length,2);assert.equal(painted[1],layer);
 assert.ok(layer.calls.some(call=>call[0]==='clearRect'));
 const edge=layer.calls.findLast(call=>call[1]==='destination-out')[2];
 assert.ok(edge>0&&edge<fade);
 draw(surface(3),boss,hero,paint);
 assert.equal(layers.length,1);assert.ok(layer.canvas.width>0&&layer.canvas.width<=1024);
 draw(surface(10),boss,hero,paint);
 assert.equal(painted.length,4);assert.notEqual(painted[3],layer);
});
test('the whole Ifrit leap and its ground shadow fit without reallocating at the apex',t=>{
 const layer=surface(),draw=bossPainter(),foot=groundPixel(boss);
 canvasFactory(t,()=>layer);
 const b={move:{start:0,duration:.8,leap:true}};
 for(const scale of [.47,1,1.31,2.5,4]){
  const c=surface(scale);
  for(const clock of [0,.2,.4,.6,.8]){
   const height=(ifritElevation({clock},b)+55*118/128+1)*bossScale('sword');
   draw(c,boss,hero,ctx=>{
    const [,a,,,d,e,f]=ctx.calls.findLast(call=>call[0]==='setTransform');
    assert.ok((foot.y-height)*d+f>=0);
    assert.ok((foot.y+9)*d+f<ctx.canvas.height);
    assert.ok((foot.x-48)*a+e>=0&&(foot.x+48)*a+e<ctx.canvas.width);
   },'sword');
  }
 }
 assert.equal(layer.calls.filter(call=>call[0]==='clearRect').length,20);
});
test('allocation failure or a lost layer never hides the enemy or breaks later draws',t=>{
 const c=surface(),layer=surface(),next=surface(),draw=bossPainter(),painted=[];
 let allocations=0;
 canvasFactory(t,()=>{
  if(++allocations===1)throw Error('no available context');
  if(allocations===2)return null;
  return allocations===3?layer:next;
 });
 for(let i=0;i<4;i++)draw(c,boss,hero,ctx=>{
  painted.push(ctx);if(ctx===layer)ctx.isContextLost=()=>true;
 });
 assert.equal(allocations,4);
 assert.deepEqual(painted,[c,c,layer,c,next]);
 assert.equal(c.calls.filter(cmd=>cmd[0]==='drawImage').length,1);
});
