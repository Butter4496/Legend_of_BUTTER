// Optional side trip on the regular six-relic route. This run has never
// imported an ending. Arrive at the plaza with Ifrit and three treasures,
// keep two invitations together, then collect the second one in the refuge.
// Keep the normal inputs and every remaining campaign assertion.
const assert=require('node:assert/strict');

module.exports=function stopovers({tap,input,advance,save,resume,shot}){
 const expected={};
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
  else if(label==='town')await answer('gabia','pebble',false);
  if(['hub2','refuge','reed','town'].includes(label)){
   const prior=s;
   s=await save();
   assert.deepEqual([s.scene,s.p,s.hp,s.spirit,s.owned],[prior.scene,prior.p,prior.hp,prior.spirit,prior.owned]);
  }
  if(Object.keys(expected).length)assert.deepEqual(s.promises,expected,label+' changed promises');
  return s;
 };
};
