export const bars=[8,9,10].map(y=>({x:13,y}));
export const relayDevice=()=>({tool:'staff',from:{x:10,y:10},target:{x:10,y:8},hazard:[{x:10,y:9}],relay:true});
export const relayOpen=(s,room)=>!room?.relay||!s.dungeons||s.dungeons.seals.has(room.id+'-relay')||s.dungeons.seals.has(room.id+'-east')||s.dungeons.cleared.has(room.id);
export const activeDevice=(s,room)=>s.expedition&&room?.passage?room.passage:relayOpen(s,room)?room?.device:room.relay;
export function resumeRelay(s,room){
 if(!s.dungeons||!room||room.part!=='east'||s.dungeons.seals.has(room.id+'-east'))return;
 // Old saves may already be on a far bank. Never grant the north exit.
 if(room.trial){
  if(room.lanes.length&&s.p.x>=12)s.dungeons.seals.add(room.id+'-relay');
  // Previous east rooms had a walkable north landing. The new timed
  // second span cannot be crossed in reverse while its door is locked.
  if(room.id==='bow'&&s.p.y<room.lanes[1].from.y&&s.p.x>=15)s.p={...room.lanes[0].target};
  if(room.id==='rope'&&s.p.x>=10){
   const n=s.p.y<10?(s.p.x>=15?3:2):1;
   s.dungeons.trials.rope=Math.max(s.dungeons.trials.rope,Math.min(n,2));
   if(n===3)s.p={x:14,y:6};
  }
  return;
 }
 if(relayOpen(s,room))return;
 if(s.p.x===10&&s.p.y===8)s.p={x:10,y:9};
 if(s.p.x>=13)s.dungeons.seals.add(room.id+'-relay');
}
