// Optional side trip on the regular six-relic route. This run has never
// imported an ending. Arrive at the plaza with Ifrit and three treasures,
// keep two invitations together, then collect the second one in the refuge.
// Keep the normal inputs and every remaining campaign assertion.
const assert=require('node:assert/strict');

module.exports=function stopovers({tap,input,advance,save,resume,shot,reeds,route}){
 const expected={};
 const postponeAt=reeds?'ward2':'town';
 if(reeds){
  // The 350 ms after answering by the entrance puts the player in the
  // light. Keep the original attempt. Check where it ended, then try
  // again with short pauses in cover. Use the SAME latch assertion.
  const at=route.findIndex(row=>row.includes(' @sluice '));
  assert.ok(at>0);
  const [attempt,goal]=route[at].split('@');
  const retry='375 x:50 350 r:50 180 r:50 180 r:655 420 d:50 120 r:500 450 r:200 180 u:350 140 r:50 150 u:50 160 e:50 250 x:50 350';
  route.splice(at,1,attempt+'@spotted watchmere 9 8 10 5 22 4',retry+' @'+goal);
 }
 const walk=async (steps,scene,x,y)=>{
  for(const ch of steps){await input(ch+':50');await advance(175);}
  if(scene){
   await advance(1300);
   const s=await save();
   assert.deepEqual([s.scene,s.p.x,s.p.y],[scene,x,y]);
  }
 };
 async function answer(id,k,yes=true){
  if(id==='erpin')await tap('#promiseInvite[data-key=cake]');
  else{
   await tap('#journal');await tap('[aria-controls=cast]');
   await tap('button[data-actor='+id+']');await tap('#promiseOpen');
  }
  await tap(yes?'#promiseYes':'#promiseLater');await resume();await advance(350);
  const r=expected[id]??={};
  if(yes)r.plan=k;else r.later=1;
  assert.deepEqual((await save()).promises,expected);
 }
 async function visit(id,k){
  await input('e:50');await advance(1975);
  const r=expected[id];
  delete r.plan;
  (r.kept??=[]).push(k);
  if(k==='cake')r.guest='ifrit';
  assert.deepEqual((await save()).promises,expected);await shot(k);
  console.log('visit',k);
 }
 return async (label,s)=>{
  if(label==='hub2'){
   assert.equal(s.spirit,'ifrit');
   assert.deepEqual(s.owned,['staff','bow','sword']);
   assert.equal(s.court.met,false);
   await answer('ifrit','toast');
   await walk('rrrdddrrrrrrrruuu','hub',13,5);
   await walk('u');await input('e:50');await advance(600);
   await answer('erpin','cake');
   await walk('dddllllluuu','bakery',12,12);await walk('lluuu');
   await visit('erpin','cake');await walk('lluuu');await visit('ifrit','toast');
   await walk('dddddrrdrrd','hub',8,6);await walk('lllulll','hub',2,5);
  }else if(label==='refuge'){
   await answer('ifrit','ember');await walk('uuuuullll');await visit('ifrit','ember');
   await walk('rrrrddddd','refuge',12,12);
  }else if(label==='reed')await answer('naia','ripple');
  else if(label===postponeAt)await answer('gabia','pebble',false);
  else if(label==='spotted'){
   assert.ok(!s.veil.latch&&!s.worn);
   await shot(label);
   console.log('Swept back, door still shut');
  }else if(reeds&&label==='hedge'){
   assert.ok(s.veil.latch);
   await input('reload');await advance(400);
   assert.deepEqual(await save(),s,'reload after returning from the reeds');
   await shot(label);
   console.log('Crossed, opened the latch and reloaded on the far bank');
  }
  if(['hub2','refuge','reed',postponeAt].includes(label)){
   const prior=s;
   s=await save();
   assert.deepEqual([s.scene,s.p,s.hp,s.spirit,s.owned],[prior.scene,prior.p,prior.hp,prior.spirit,prior.owned]);
  }
  if(Object.keys(expected).length)assert.deepEqual(s.promises,expected,label+' changed promises');
  return s;
 };
};
