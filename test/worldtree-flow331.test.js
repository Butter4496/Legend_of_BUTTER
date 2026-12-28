import test from 'node:test';
import assert from 'node:assert/strict';
import {game,tick,walk,quickBow,use,interact,nearby,attack,shoot,progress,blocked,bowCrossing} from '../worldtree-journey.js';
import {SCENES} from '../worldtree-journey-world.js';
import {relicPatrols,relicHint,hallRoute} from '../worldtree-relic-dungeons.js';
import {nextPuzzle,puzzleNames} from '../worldtree-relic-trials.js';

const puzzles=Object.keys(puzzleNames),owned=['staff',...puzzles];
const wait=(s,frames=15)=>{for(let i=0;i<frames;i++)tick(s,1/60);};
function east(id){
 const s=game({v:1,intro:3,scene:'relic-'+id+'-east',p:{x:6,y:10},face:'right',owned,equipped:id},{campaign:true});
 s.foes=[];return s;
}
function path(s,seq){
 for(const c of seq){
  if(c==='v')assert.ok(quickBow(s));
  else if(c==='e')interact(s);
  else assert.ok(walk(s,({r:'right',u:'up',d:'down',l:'left'})[c]));
  wait(s);
 }
}
for(const [key,action] of [['V',quickBow],['E',interact],['X',use]]){
 test(key+' on the final approach commits to the north plate without an extra wall tap',()=>{
  const s=east('bow');path(s,'rrvdrrrr');
  walk(s,'right');wait(s,4);action(s);wait(s,34);
  assert.deepEqual(s.p,{x:17,y:7});assert.equal(s.face,'up');
  assert.ok(s.dungeons.seals.has('bow-east'));
  assert.deepEqual(progress(game(progress(s))),progress(s));
  path(s,'luu');assert.equal(s.scene,'relic-bow-hall');
 });
}
test('a precise running landing can chain a second dash, but an open retreat is never redirected',()=>{
 const s=east('bow');path(s,'rrvdrv');
 assert.equal(nearby(s)?.kind,'jumpBank');assert.ok(s.dashReady<=s.clock);
 assert.equal(bowCrossing(s,s.p,'right'),null);
 assert.deepEqual(bowCrossing(s,s.p,'up').to,{x:17,y:7});
 s.face='left';assert.notEqual(nearby(s)?.kind,'jumpBank');
 path(s,'v');assert.deepEqual(s.p,{x:13,y:11});assert.ok(!s.dungeons.seals.has('bow-east'));
});
test('rope pads accept the approach direction, including E during the last step',()=>{
 const s=east('rope');path(s,'rrrerrrr');
 walk(s,'right');wait(s,3);interact(s);wait(s);
 assert.equal(s.dungeons.trials.rope,2);assert.equal(s.face,'up');
 path(s,'uuuu');assert.equal(nearby(s)?.kind,'relicRope');assert.ok(use(s));
 assert.equal(s.face,'right');assert.equal(s.events.filter(e=>e.type==='relicRay').length,1);
 assert.ok(s.dungeons.seals.has('rope-east'));
});
test('all authored relic patrol endpoints have physical floor and a clear walk between ends',()=>{
 for(const [scene,pack] of Object.entries(relicPatrols)){
  const s=game({v:1,intro:3,scene,owned},{campaign:true});
  assert.equal(s.scene,scene);
  for(const [id,,ends] of pack){
   const [[x,y],[u,v]]=ends;
   assert.equal(Math.abs(x-u)+Math.abs(y-v),1,id);
   for(const [x,y] of ends){
    assert.ok(!blocked(s,{x,y}),id);
    assert.ok(!SCENES[scene].exits.some(d=>d.x===x&&d.y===y),id);
   }
  }
 }
});
test('hall glints always have a route to the indicated branch, avoiding unrelated doors',()=>{
 for(const id of owned)for(const step of [0,1,2,3]){
  const scene='relic-'+id+'-hall',m=SCENES[scene];
  const s=game({v:1,intro:3,scene,owned:owned.slice(0,owned.indexOf(id)+(step>=2||id==='staff'?1:0)),
   dungeons:{keys:step?[id]:[],seals:[id+'-west',id+'-east'].slice(0,Math.max(0,step-1))}},{campaign:true});
  const [,,,x,y]=relicHint(s,m);
  const path=hallRoute(s,m,x,y);
  assert.deepEqual(path.at(-1),{x,y},scene+' '+step);
  assert.ok(!path.slice(0,-1).some(p=>m.exits.some(d=>d.x===p.x&&d.y===p.y)));
  assert.ok(path.length>1,scene);assert.ok(path.every(p=>!blocked(s,p)),scene+' '+step);
 }
});
test('puzzle practice wraps after five rooms and excludes unrelated trials',()=>{
 assert.equal(nextPuzzle('patrol'),null);assert.equal(nextPuzzle(null),null);
 assert.deepEqual(puzzles.map(id=>nextPuzzle('puzzle-'+id)),[...puzzles.slice(1),puzzles[0]].map(id=>'puzzle-'+id));
});
function drone(){
 const s=game({v:1,intro:3,scene:'works',owned:['staff'],p:{x:17,y:8},face:'up'},{campaign:true});
 s.foes=s.foes.filter(e=>e.kind==='drone');return s;
}
test('a locked drone can be interrupted and punished with Z without reloading a stone or skipping immunity',()=>{
 const s=drone(),e=s.foes[0],stock=s.purse.stones;
 wait(s,90);assert.equal(e.phase,'wind');assert.ok(e.locked);
 assert.ok(shoot(s));wait(s,6);assert.equal(e.phase,'resting');assert.equal(e.hp,2);
 assert.ok(s.events.some(e=>e.type==='slingImpact'&&e.counter));
 assert.ok(e.hurtUntil>s.clock);assert.ok(!attack(s));
 wait(s,17);assert.ok(!shoot(s));assert.ok(attack(s));wait(s,25);
 assert.equal(e.hp,0);assert.equal(s.purse.stones,stock-1);
 assert.equal(s.pulses.length,0);assert.equal(s.hp,5);
});
test('early shots and invulnerable contacts cannot interrupt a release',()=>{
 for(const immune of [false,true]){
  const s=drone(),e=s.foes[0];wait(s,immune?90:55);
  if(immune)e.hurtUntil=s.clock+.5;
  assert.ok(shoot(s));wait(s,6);assert.equal(e.phase,'wind');
  assert.equal(e.hp,immune?3:2);assert.ok(!s.events.some(e=>e.counter));
  wait(s,immune?17:52);assert.equal(e.phase,'strike');
 }
});
