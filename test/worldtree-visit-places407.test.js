import {test} from 'node:test';
import assert from 'node:assert/strict';
import {SCENES} from '../worldtree-journey-world.js';
import {trips} from '../worldtree-promises.js';
import {friendPainter} from '../worldtree-friend-art.js';
import {loadCampaign,walk,tick,position} from '../worldtree-journey.js';
import {claspAt,flightAt,stoneFall,stoneInterval,slideFor,plateAt,toastOpen,toastLand} from '../worldtree-visit-beats.js';
import {linger,placeMemory,placeAnchor,sharedCover} from '../worldtree-visit-places.js';

function ink(t){
 const path=globalThis.Path2D;
 globalThis.Path2D=class{constructor(d){this.shape=d;}};
 t.after(()=>{if(path)globalThis.Path2D=path;else delete globalThis.Path2D;});
 const strokes=[];
 const ctx=new Proxy({globalAlpha:1},{get(o,k){
  return o[k]??((...args)=>{
   for(const arg of args)if(typeof arg==='number')assert.ok(Number.isFinite(arg),k+' finite');
   strokes.push([k,...args]);
  });
 }});
 return [ctx,()=>strokes.splice(0)];
}
test('each finished visit leaves the same brushwork after loading or reducing motion',t=>{
 const [c,record]=ink(t);
 for(const [key,{id,room,prop}] of Object.entries(trips)){
  const o=SCENES[room].props.find(p=>p.kind===prop);
  const s={scene:room,events:[],clock:17,promises:{[id]:{plan:key}}};
  placeMemory(c,s,o,false);assert.deepEqual(record(),[]);
  s.promises[id]={kept:[key]};
  placeMemory(c,s,o,false);
  const final=record();
  if(key==='cake'){
   // The split slices are drawn by the bakery counter itself.
   assert.deepEqual(final,[]);continue;
  }
  assert.ok(final.some(a=>a[0]==='fill'),key);
  assert.deepEqual(final[1],['translate',o.x*32+16+placeAnchor(key)[0],o.y*32+27+placeAnchor(key)[1]]);
  s.events=[{type:'visit',what:'kept',key,scene:room,t:s.clock}];
  placeMemory(c,s,o,true);assert.deepEqual(record(),final,'reduced '+key);
  s.clock+=4;
  placeMemory(c,s,o,false);assert.deepEqual(record(),final,'settled '+key);
  placeMemory(c,{...s,scene:'hub'},o,true);assert.deepEqual(record(),[]);
 }
});
test('the whole tower and the second slice land before a matching pin can fly away',()=>{
 assert.ok(flightAt('pebble')>stoneFall+2*stoneInterval);
 assert.ok(flightAt('cake')>=plateAt+slideFor);
 for(const key of Object.keys(trips)){
  assert.ok(claspAt(key)>flightAt(key));
  assert.ok(claspAt(key)+.05<1.95);
 }
 const [x,y]=placeAnchor('pebble');
 // Butter looks up at the spring. Keep the top stone and the sprout
 // clear of the centre line of the 52px up-facing hair.
 assert.ok(Math.abs(x)>=18&&y<0);
});
test('the leaf and the blanket leave as soon as the player walks, hides or attacks',t=>{
 const [c,record]=ink(t);
 const p={x:5,y:7},a={x:3.5,y:7,solid:1,speed:0};
 for(const key of ['lily','ember']){
  const s={p,clock:12,walkEnded:6},v={key,what:'kept',at:{x:5,y:6},t:10};
  for(const quiet of [true,false]){
   for(const [x,y] of [[3.5,7],[6.4,6],[5,8.85],[5,5.15]]){
    sharedCover(c,s,v,p,{...a,x,y},quiet);assert.ok(record().length);
   }
   for(const patch of [{motion:{}},{melee:{}},{hook:{}},{worn:true},{walkEnded:11},{p:{x:4,y:8}}]){
    const run={...s,...patch};
    assert.equal(linger(run,v),false);
    sharedCover(c,run,v,p,a,quiet);assert.deepEqual(record(),[]);
   }
  }
 }
});
test('warm the guests before the bakery door opens, without loading them for unrelated rooms',async()=>{
 const {guestSheets}=await import('../worldtree-art-library.js');
 const party={spirit:'naia',promises:{erpin:{plan:'cake'}}};
 assert.deepEqual(guestSheets({},'bakery'),[]);
 assert.deepEqual(guestSheets({promises:party.promises},'hub'),[]);
 assert.deepEqual(guestSheets(party,'bakery'),['queenHome','npcs']);
 assert.deepEqual(guestSheets(party,'millRace'),['npcs']);
 assert.deepEqual(guestSheets({...party,worn:true},'millRace'),[]);
 assert.deepEqual(guestSheets(party,'relic-bow-entry'),[]);
});
test('the field actually paints each moving spirit, foot contact, retreat and return',t=>{
 const [c,read]=ink(t);
 for(const id of ['naia','gabia','ifrit'])for(const reduced of [false,true]){
  const art={npcs:{naturalWidth:512,naturalHeight:3840}};
  const s=loadCampaign({v:1,scene:'bakery',p:{x:12,y:11},face:'up',spirit:id,
   owned:['staff','bow','sword','rope'],water:{spring:true},earth:{met:true}});
  assert.equal(s.spirit,id);
  const draw=friendPainter();
  const frames=n=>{
   let rows=[];
   for(let i=0;i<n;i++){
    tick(s,.025);
    const list=[];
    draw(c,s,SCENES[s.scene],position(s),art,list,reduced,false);
    for(const layer of list)layer.paint();
    rows=read();
   }
   return rows;
  };
  const cells=rows=>rows.filter(([fn])=>fn==='drawImage').length;
  assert.equal(cells(frames(30)),1);
  const marks=new Set();
  for(const dir of ['left','left','up','up']){
   assert.ok(walk(s,dir));
   for(let i=0;i<9;i++){
    for(const [fn,...args] of frames(1)){
     if(fn==='ellipse'&&args[2]===11.5)marks.add('naia');
     if(fn==='bezierCurveTo')marks.add('gabia');
     if(fn==='quadraticCurveTo')marks.add('ifrit');
    }
   }
  }
  assert.ok(marks.has(id),id+' floor detail');
  s.aimFace='up';assert.equal(cells(frames(14)),0);
  delete s.aimFace;assert.equal(cells(frames(42)),1);
 }
});
test('chestnuts leave the hearth and land above the up-facing head before Ifrit receives the pin',t=>{
 const [c,record]=ink(t),oven=SCENES.bakery.props.find(o=>o.kind==='bakeOven');
 const v={type:'visit',what:'kept',scene:'bakery',key:'toast',t:0};
 const s={scene:'bakery',promises:{ifrit:{kept:['toast']}},events:[v]};
 const strokes=clock=>{placeMemory(c,{...s,clock},oven,false);return record();};
 assert.deepEqual(strokes(toastOpen-.01).map(p=>p[0]),['save','translate','restore']);
 const lastNut=clock=>strokes(clock).findLast(p=>p[0]==='translate')[2]+placeAnchor('toast')[1];
 assert.ok(lastNut(toastOpen+.02)>-26);
 assert.ok(lastNut(toastLand-.15)<lastNut(toastLand));
 assert.ok(lastNut(toastLand)<-32);
 assert.ok(Math.abs(lastNut(toastLand)-lastNut(3))<.001);
 assert.ok(toastLand<flightAt('toast'));
});
