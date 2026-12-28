import {SCENES} from '../../worldtree-journey-world.js';

// Old versions stored a foot position but no layout version. Only accept
// known, formerly walkable parts of the changed rooms when the campaign
// loader has relocated a traveller. No item or room is granted here.
export function changedFootprint(raw,save){
 const {x,y}=raw.p;
 if(!Number.isSafeInteger(x)||!Number.isSafeInteger(y)||raw.v!==1)return false;
 if(raw.scene==='relic-crown-west'){
  if(save.scene!=='relic-crown-hall'||save.owned.at(-1)!=='shroud')return false;
  const room=SCENES[raw.scene];
  return room.tiles[y]?.[x]==='.'&&!room.exits.some(e=>e.x===x&&e.y===y);
 }
 if(save.scene!==raw.scene)return false;
 const box=(a,b,c,d)=>x>=a&&x<=c&&y>=b&&y<=d;
 switch(raw.scene){
 case 'hub':return x===8&&y===7;
 case 'relic-rope-practice':
  return save.owned.includes('rope')&&save.dungeons.seals.includes('rope-practice')&&
   (box(9,9,9,11)||box(10,8,18,12)||box(15,5,17,7)&&!(x===16&&y===5));
 case 'relic-rope-hall':return box(6,11,8,12)||x===7&&y===5;
 case 'relic-shroud-hall':
  return box(8,6,13,11)||box(12,4,14,10)&&!(x===12&&y===4)||
   box(9,10,15,14)&&!(x===12&&y===14)||box(5,8,10,10)||box(13,8,15,10);
 case 'relic-shroud-west':return x===16&&y===13;
 case 'relic-crown-hall':
  return box(7,5,10,8)||box(6,7,9,12)||box(4,8,6,10)&&!(x===4&&y===9)||
   box(9,13,15,14)&&!(x===12&&y===14)||box(17,5,17,7)||x===18&&y===7;
 default:return false;
 }
}
