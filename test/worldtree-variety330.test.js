import test from 'node:test';
import assert from 'node:assert/strict';
import {SCENES} from '../worldtree-journey-world.js';
import {attack,blocked,game,interact,nearby,progress,quickBow,tick,walk} from '../worldtree-journey.js';
import {cutGrass,grassReward,pickGold,regrowGrass,GRASS_DROP_CHANCE} from '../worldtree-journey-forage.js';
import {BOW_TIME,energy,mirrorAngles,rayPath,receiver,wisps} from '../worldtree-relic-trials.js';
import {relicUnder} from '../worldtree-relic-dungeon-art.js';

const owned=['staff','bow','sword','rope','shroud','crown'];
function play(scene,x,y,extra={}){
 const s=game({v:1,intro:3,scene,p:{x,y},face:'right',owned,...extra},{campaign:true});
 s.foes=[];return s;
}
const wait=(s,t=.52)=>{for(let i=0;i<60*t;i++)tick(s,1/60);};
const noop=()=>{};
test('35 of 100 stratified rolls pay out, with no ghost pickup, reload reroll, or gold carried for misses',t=>{
 assert.equal(GRASS_DROP_CHANCE,.35);
 const map=SCENES.hub,blade=map.props.find(o=>o.kind==='grass'&&o.reward==='coin');
 const s=play('hub',blade.x,blade.y);
 let calls=0;
 t.mock.method(Math,'random',()=>((calls++*37)%100+.5)/100);
 for(let i=0;i<100;i++){
  const before=s.purse.gold;
  assert.ok(cutGrass(s,map,noop,blade));
  assert.equal(cutGrass(s,map,noop,blade),false);
  const empty=grassReward(s,blade)===null,save=progress(s),back=game(save);
  assert.deepEqual(progress(back),save);
  assert.equal(grassReward(back,blade)===null,empty);
  pickGold(back,map,noop);assert.equal(back.purse.gold,before+(empty?0:1));
  regrowGrass(s,map);assert.ok(!s.purse.cut.has(blade.id));assert.equal(calls,i+1);
 }
 assert.equal(s.purse.huntGold,35);assert.equal(s.purse.gold,35);
});
test('earlier saves keep uncollected rewards, even when new cuts come up empty',t=>{
 const map=SCENES.hub,grass=map.props.filter(p=>p.kind==='grass'),old=grass[0],fresh=grass[1];
 const s=play('hub',12,10,{purse:{cut:[old.id]}});
 t.mock.method(Math,'random',()=>.99);
 const messages=[];cutGrass(s,map,(_,msg)=>messages.push(msg),fresh);
 assert.equal(grassReward(s,fresh),null);assert.deepEqual(messages,[]);
 regrowGrass(s,map);assert.ok(s.purse.cut.has(old.id));assert.equal(grassReward(s,old),old.reward);
 assert.ok(!s.purse.cut.has(fresh.id));
});
test('a late second bow launch stays on the safe bank, the first landing recharges without replaying the first jump',()=>{
 const s=play('relic-bow-east',8,10);assert.ok(quickBow(s));wait(s);
 assert.ok(energy(s)>0);assert.ok(s.dungeons.seals.has('bow-relay'));
 for(const dir of ['down','right','right','right','right','right']){assert.ok(walk(s,dir));wait(s,.2);}
 wait(s,BOW_TIME);assert.equal(energy(s),0);s.face='up';assert.ok(!quickBow(s));
 assert.deepEqual(s.p,{x:17,y:11});assert.ok(!s.dungeons.seals.has('bow-east'));
 for(const dir of ['left','left','left','left','left','up']){assert.ok(walk(s,dir));wait(s,.2);}
 assert.ok(Math.abs(energy(s)-1)<1e-9);
});
test('forge moves only on its rail, reverses and resumes from the last stop',()=>{
 const s=play('relic-sword-east',16,9,{face:'down'});attack(s);wait(s);
 assert.equal(s.dungeons.trials.sword,0);
 s.p={x:15,y:10};s.face='right';attack(s);wait(s);
 assert.ok(blocked(s,{x:18,y:10}));assert.ok(!blocked(s,{x:16,y:10}));
 const saved=progress(s),back=game(saved);assert.deepEqual(progress(back),saved);
 back.p={x:19,y:10};back.face='left';attack(back);wait(back);assert.equal(back.dungeons.trials.sword,0);
 assert.ok(!back.dungeons.seals.has('sword-east'));
});
test('only connected bridges support travel and the rope requires the right mooring and facing',()=>{
 const s=play('relic-rope-east',9,10,{face:'down'});
 assert.ok(blocked(s,{x:10,y:10}));assert.notEqual(nearby(s)?.kind,'relicRope');
 s.face='right';interact(s);assert.ok(!blocked(s,{x:10,y:10}));assert.ok(blocked(s,{x:14,y:9}));
 const save=progress(s);assert.deepEqual(progress(game(save)),save);
});
test('a watch light sheds the shroud without removing previously gathered wisps',()=>{
 const s=play('relic-shroud-east',10,7,{equipped:'shroud',worn:true,dungeons:{trials:{shroud:4}}});
 wait(s,.03);assert.equal(s.worn,false);assert.equal(s.dungeons.trials.shroud,4);assert.ok(!s.dungeons.seals.has('shroud-east'));
 const save=progress(s);assert.equal(game(save).dungeons.trials.shroud,4);
});
test('only one optical path reaches the receiver and all three mirrors can be turned out of order',()=>{
 const s=play('relic-crown-east',16,7),map=SCENES[s.scene];
 const solutions=Array.from({length:8},(_,i)=>i).filter(i=>{
  const end=rayPath(map,mirrorAngles(i)).at(-1);
  return end.x===receiver.x&&end.y===receiver.y;
 });
 assert.deepEqual(solutions,[7]);
 for(const [x,y]of [[16,7],[10,10],[10,7]]){
  s.p={x,y};assert.equal(nearby(s)?.kind,'relicMirror');interact(s);wait(s);
  const save=progress(s);assert.deepEqual(progress(game(save)),save);
 }
 assert.ok(s.dungeons.seals.has('crown-east'));
});
test('a missed wisp still shines in its own tile after reloading on top of it',t=>{
 const prior=globalThis.Path2D;
 globalThis.Path2D=class{};
 t.after(()=>{if(prior)globalThis.Path2D=prior;else delete globalThis.Path2D;});
 const points=[],c=new Proxy({globalAlpha:1,translate:(x,y)=>points.push([x,y]),
  createRadialGradient:()=>({addColorStop:noop})},{get:(o,k)=>o[k]??noop});
 for(const [i,p] of wisps.entries())for(const quiet of [true,false]){
  const s=game(progress(play('relic-shroud-east',p.x,p.y,{equipped:'shroud',dungeons:{trials:{shroud:7^(1<<i)}}})),{campaign:true});
  const map=SCENES[s.scene],before=progress(s);
  const over=relicUnder(c,s,map,quiet,{},s.p);
  points.length=0;over();
  const [x,y]=points[0];
  assert.equal(Math.floor(x/32),p.x);assert.equal(Math.floor(y/32),p.y);
  assert.ok(x>(p.x+.75)*32,'clear of the centre of the dress');
  assert.deepEqual(progress(s),before);
  assert.equal(relicUnder(c,s,map,quiet,{}, {x:p.x+1,y:p.y}),undefined);
  s.dungeons.trials.shroud=1<<i;
  assert.equal(relicUnder(c,s,map,quiet,{},s.p),undefined);
 }
});

test('a pre-change save north of the timed jump can recharge, cross, and leave',()=>{
 const s=play('relic-bow-east',16,6,{dungeons:{seals:['bow-relay']}});
 assert.deepEqual(s.p,{x:12,y:10});
 for(const dir of ['down','right','right','right','right','right']){assert.ok(walk(s,dir));wait(s,.2);}
 s.face='up';assert.ok(quickBow(s));wait(s);
 assert.ok(s.dungeons.seals.has('bow-east'));
 const saved=progress(s);assert.deepEqual(progress(game(saved)),saved);
});
