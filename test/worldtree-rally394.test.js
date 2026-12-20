import {test} from 'node:test';
import assert from 'node:assert/strict';
import {game,progress,tick,pressAttack,quickBow,use,previousTreasure} from '../worldtree-journey.js';
import {cup,rallies,linkRun,linkTrial} from '../worldtree-link-practice.js';
import {rallyCard,readCard,portableCard,RALLY_KEY,streak} from '../worldtree-rally-card.js';
import {battingRound} from '../worldtree-rally.js';
import {canBat,catchAt} from '../worldtree-acorn.js';

function memory(){
 const data=new Map();
 return {getItem:key=>data.get(key),setItem:(key,value)=>data.set(key,value),data};
}

test('each local home run best survives, including a clear with zero glints',()=>{
 const box=memory(),card=rallyCard(box);
 assert.equal(card.best(1),-1);
 assert.deepEqual(card.home(1,0),{improved:true,prize:0});
 assert.equal(rallyCard(box).best(1),0);
 assert.ok(card.home(0,2).improved);
 assert.equal(card.home(2,3).prize,1);assert.equal(card.look,1);
 assert.ok(!card.home(2,1).improved);
 assert.deepEqual([...box.data.keys()],[RALLY_KEY]);
 const loaded=rallyCard(box);
 assert.deepEqual([0,1,2].map(loaded.best),[2,0,3]);
 assert.equal(loaded.trail,'');
});
test('a shelf shares only improvements across tabs and supports the original look',()=>{
 const box=memory(),one=rallyCard(box),two=rallyCard(box);
 assert.equal(one.score('110110').prize,0);
 two.home(2,3);
 assert.equal(two.trail,'110110');
 assert.equal(one.score('000000000').prize,2);
 assert.equal(one.best(2),3);
 assert.ok(!one.score('11111111').improved);
 two.wear(0);assert.equal(two.look,0);
 assert.equal(one.score('111111111').prize,3);
 assert.equal(one.look,0,'do not turn effects back on after opting out');
 one.wear(1);assert.equal(rallyCard(box).look,1);
 two.wear(3);assert.equal(rallyCard(box).look,3);
 assert.equal(rallyCard(box).trail,'111111111');
});
test('corrupt or denied storage cannot award a look or prevent scoring in memory',()=>{
 for(const raw of ['@','null','{"best":"333","trail":111111111,"selected":3}',
  '{"best":[4,7,-2],"trail":"000020000"}','{"best":[true,null,0.2],"trail":"1111111111"}']){
  const card=readCard(raw);assert.deepEqual(card.best,[-1,-1,-1]);assert.equal(card.level,0);assert.equal(card.trail,'');
 }
 for(const failure of ['read','write']){
  const problem=()=>{throw Error('Blocked');};
  const c=rallyCard({getItem:failure==='read'?problem:()=>null,setItem:problem});
  c.score('111000111');assert.ok(!c.local);
  c.home(1,2);c.home(1,0);c.wear(0);
  assert.equal(c.best(1),2);assert.equal(c.trail,'111000111');assert.equal(c.look,0);
 }
});
test('a single run cannot skip lanes, count twice or resume after a miss',()=>{
 const r=streak();
 assert.ok(!r.enter(1)&&!r.enter(2));assert.ok(!r.settle([true,true,true]));
 assert.ok(r.enter(0));assert.ok(!r.enter(1));
 assert.ok(r.settle([true,true,false]));assert.ok(!r.settle([true,true,true]));
 assert.ok(!r.enter(2));assert.ok(r.enter(1));assert.ok(r.settle([true]));
 assert.equal(r.trace,'1101');assert.ok(!r.enter(2));
 assert.ok(r.enter(0));assert.equal(r.trace,'');
});

function bat(l,step,offset){
 const s=linkRun(l),round=battingRound(l);
 const pass=t=>{
  while(t>1e-8){
   const dt=Math.min(t,step);tick(s,dt);round.update(s);t-=dt;
  }
 };
 for(const k of l.keys){
  ({X:use,V:quickBow,C:previousTreasure,Z:s=>pressAttack(s,true)})[k](s);pass(.15);
 }
 for(let n=0;n<3;n++){
  while((!s.acorn||s.acorn.flight||s.acorn.press!=null)&&s.clock<6&&!round.ended)pass(step);
  assert.ok(s.acorn,l.id+' #'+n+' '+s.clock);
  const r=s.acorn;assert.equal(r.beat,n);
  if(l.pitch)assert.equal(r.pitch,l.pitch[n]);
  pass(catchAt(r)+offset-s.clock);assert.ok(canBat(s));
  assert.ok(pressAttack(s,true));
 }
 pass(.6);
 assert.ok(round.won,l.id+' '+offset+' '+step);
 assert.equal(round.clean,offset===0?3:0);
 assert.ok(!('cupPitches' in progress(s)));
 return round;
}
test('the nine real contacts use distinct lob and drive timings at short and long frame intervals',()=>{
 for(const dt of [1/120,1/60,1/30,.07,.12])for(const offset of [0,-.145,.15]){
  const run=streak();
  for(const l of cup){
   assert.equal(linkTrial('link-'+l.id),l);
   assert.ok(run.enter(l.lane));
   const round=bat(l,dt,offset);
   assert.ok(run.settle(round.hits));
  }
  assert.equal(run.trace,(offset===0?'1':'0').repeat(9));
 }
 for(const l of rallies){
  assert.equal(linkRun(l).cupPitches,undefined);
  assert.equal(game(progress(linkRun(cup[0])),{campaign:true}).cupPitches,undefined);
 }
});

test('a portable card retains one whole run, normalized bests and the receiving player’s choice',()=>{
 const poor=JSON.stringify({trail:'11111111',best:[2,1,3],selected:0});
 const record={trail:'101101111',best:[3,2,1],selected:2};
 const perfect=JSON.stringify({trail:'111111111',best:[3,3,3],selected:3});
 const data=JSON.stringify({...record,level:3,stage:3,power:99});
 assert.equal(portableCard('no'),null);
 assert.equal(portableCard('{"trail":"0000000001","level":3,"selected":3}'),null);
 assert.deepEqual(portableCard(data),record);
 assert.deepEqual(portableCard(data,poor),{best:[3,2,3],trail:record.trail,selected:0});
 assert.deepEqual(portableCard(poor,data),{best:[3,2,3],trail:record.trail,selected:2});
 assert.deepEqual(portableCard(data,perfect),JSON.parse(perfect));
 assert.deepEqual(portableCard(perfect,poor),{...JSON.parse(perfect),selected:0});
 assert.deepEqual(portableCard('{"best":[0,"3",4],"selected":3}'),{best:[0,-1,-1],trail:'',selected:null});
 const tied=portableCard('{"best":[0],"trail":"101001"}','{"trail":"001110"}');
 assert.equal(tied.trail,'001110','never splice a better score out of tied attempts');
});
