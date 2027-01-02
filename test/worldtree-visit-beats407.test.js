import {test} from 'node:test';
import assert from 'node:assert/strict';
import {visitBeats} from '../worldtree-visit-beats.js';
import {trips} from '../worldtree-promises.js';

function play(key,what='kept',hz=60,quiet=false,change=()=>{}){
 const p={x:12,y:11},scene='bakery',t=21.9;
 const e={type:'visit',what,key,scene,t,at:{x:12,y:10}};
 const s={scene,p,promises:{},events:[e],clock:t,hp:3,foes:[],expedition:true};
 const sounds=[];
 for(let i=1;i<=hz*2;i++){
  const from=s.clock;
  s.clock=t+i/hz;
  change(s,e);
  const hear=(part,n)=>sounds.push([part,n,+(s.clock-t).toFixed(3)]);
  visitBeats(s,from,quiet,hear);
  visitBeats(s,s.clock,quiet,hear);
 }
 return sounds;
}
test('piece by piece, each prop plays at contact, even after missing a frame',()=>{
 const parts={cake:'slice plate',ripple:'water drop pin',lily:'leaf drop pin',toast:'tear bread pin',
  hush:'bell pin',ember:'coal crackle pin',pebble:'stone stone stone pin'};
 for(const k of Object.keys(trips)){
  for(const rate of [15,30,60,120]){
   const sounds=play(k,'kept',rate);
   assert.equal(sounds.map(a=>a[0]).join(' '),parts[k]);
   const short=play(k,'kept',rate,true);
   assert.equal(short.length,1);
   assert.equal(short[0][0],parts[k].replace(' pin','').split(' ').at(-1));
  }
 }
 assert.deepEqual(play('cake','kept',100).map(a=>a[2]),[.18,1.22]);
 const stack=play('pebble','kept',60);
 for(const [i,t] of [.44,.76,1.08].entries()){
  assert.equal(stack[i][1],i);
  assert.ok(Math.abs(t-stack[i][2])<=1/60+.001);
 }
});
test('the morsel, a later turn at the door, and interruptions cannot replay a visit',()=>{
 assert.deepEqual(play('bun','share',100),[['bread',0,.97]]);
 assert.equal(play('apple','share')[0][0],'bite');
 assert.deepEqual(play('bun','watch'),[['cloth',0,1]]);
 assert.deepEqual(play('apple','watch',60,false,s=>s.p.y=14),[]);
 assert.deepEqual(play('cake','yes'),[]);
 for(const patch of [{worn:true},{scene:'hub'},{melee:{}},{hp:0},{relicBoss:{hp:4}},
    {foes:[{hp:1,p:{x:13,y:11}}]},{watch:{}},{gauntlet:{}},{promises:undefined}])
  assert.deepEqual(play('cake','kept',60,false,s=>Object.assign(s,patch)),[]);
 assert.deepEqual(play('cake','kept',60,false,(s,e)=>{
  if(s.clock-e.t>.5)s.events.push({...e,what:'wait'});
 }).map(a=>a[0]),['slice']);
});
test('only a third person still at the table adds her own soft lift and bite',()=>{
 for(const [id,material]of [['naia','drop'],['gabia','stone'],['ifrit','crackle']]){
  const init=(s,e)=>{s.promises.erpin={kept:['cake'],guest:id};s.spirit=id;s.walkEnded=e.t-.2;};
  const old=['slice','plate'];
  for(const hz of [15,30,60,120]){
   const cues=play('cake','kept',hz,false,init);
   assert.deepEqual(cues.map(([part])=>part),['slice',material,'plate','bread']);
   assert.ok(Math.abs(cues.at(-1)[2]-1.98)<.023);
  }
  for(const action of [(s,e)=>s.walkEnded=e.t+.14,s=>s.spirit=null,s=>s.p.y+=2]){
   const cues=play('cake','kept',60,false,(s,e)=>{init(s,e);action(s,e);});
   assert.deepEqual(cues.map(([part])=>part),old);
  }
  assert.deepEqual(play('cake','kept',60,true,init).map(([part])=>part),['plate']);
 }
});
