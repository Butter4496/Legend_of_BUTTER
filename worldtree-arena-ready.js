// Entrance, retry and loading an unfinished fight each create a fresh actor.
// The waiting state belongs to that actor, never to a save or a menu visit.
export function arenaReady(){
 const begun=new WeakSet();
 function actor(s){
  const boss=s.relicBoss??s.uros;
  return boss?.hp>0&&!s.gauntlet&&!begun.has(boss)?boss:null;
 }
 function remaining(s){
  const b=actor(s);
  if(!b)return Infinity;
  // Leave the walk-in and the recovery fade intact, but stop before the
  // first cast. A restored weak spot must not spend even one frame here.
  if(b.duel.openUntil>0||b.duel.reformUntil>0||b.hurtUntil>s.clock||b.legacyReady)return 0;
  return Math.max(0,b.since+(b.id==='uros'?1:1.12)-s.clock);
 }
 return {
  start(s){
   const boss=actor(s);
   if(boss&&s.clock>=s.recoveryUntil)begun.add(boss);
  },
  waiting:s=>remaining(s)<1e-8,
  time:(s,dt)=>Math.min(dt,remaining(s))
 };
}
