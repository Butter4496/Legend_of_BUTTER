// The west half of each east wing uses a familiar tool. The second half
// combines it with the treasure from this dungeon. One shared floor plan is
// used by collision, the camera, the hint book and the renderer.
const approaches={
 staff:[10,10,10,8],bow:[9,10,9,8],sword:[8,10,12,10],
 rope:[8,9,11,9],shroud:[9,9,11,9],crown:[9,9,12,9]
};
export const bars=[8,9,10].map(y=>({x:13,y}));
export function relayDevice(id,tool){
 const [x,y,tx,ty]=approaches[id],dx=Math.sign(tx-x),dy=Math.sign(ty-y);
 const hazard=Array.from({length:Math.abs(tx-x)+Math.abs(ty-y)-1},(_,i)=>({x:x+dx*(i+1),y:y+dy*(i+1)}));
 return {tool,from:{x,y},target:{x:tx,y:ty},hazard,relay:true};
}
export const relayOpen=(s,room)=>!room?.relay||!s.dungeons||s.dungeons.seals.has(room.id+'-relay')||s.dungeons.seals.has(room.id+'-east')||s.dungeons.cleared.has(room.id);
export const activeDevice=(s,room)=>relayOpen(s,room)?room?.device:room.relay;
export const crossing=dev=>[dev.from,...dev.hazard,dev.target];
export function resumeRelay(s,room){
 // A pre-relay save can be standing beyond the new bars, or in a new gap.
 if(relayOpen(s,room))return;
 const {tool,target,hazard}=room.relay,here=p=>s.p.x===p.x&&s.p.y===p.y;
 if(['staff','rope'].includes(tool)&&here(target))s.p={x:target.x,y:target.y+1};
 if(s.p.x>=13||tool==='bow'&&hazard.some(here)||tool==='sword'&&here(target))
  s.dungeons.seals.add(room.id+'-relay');
}
