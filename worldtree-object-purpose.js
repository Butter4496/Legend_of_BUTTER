import {maxHealth} from './worldtree-health.js?v=dungeons293';
import {flaskStatus} from './worldtree-relief.js?v=dungeons293';
import {stoneCapacity} from './worldtree-journey-forage.js?v=gather341';

// These duplicated an existing sign, offered a non-existent transport/action,
// or repeated the notebook hint while blocking an otherwise useful route.
export const REDUNDANT_PROPS={
 hub:['marsh','foot'],works:['falls','hoist'],millRace:['trailCairn'],
 fenroad:['reedBoat','ferryRing'],gallery:['sentryNotice'],archiveHall:['archiveTable']
};
// Furniture and real cover retain their physical bodies and appearance.
// They do not advertise an action that only describes the thing being drawn.
const scenery=new Set(['hutStove','herbPress','teaStand','teaTable','courtyardTree','watchOak','dyeScreen','dyeVat','fullReeds']);
export function trimWorldInteractions(scenes){
 const naru=scenes.fenroad;
 for(let x=10;x<=14;x++){naru.tiles[9][x]='#';(naru.solidCells??=[]).push([x,9]);}
 for(const map of Object.values(scenes)){
  const removed=new Set(REDUNDANT_PROPS[map.id]??[]);
  map.props=map.props.filter(o=>!removed.has(o.kind)&&o.kind!=='relicSign');
  for(const o of map.props)if(scenery.has(o.kind)||map.id==='bakery'&&['breadDisplay','breadWrap'].includes(o.kind))delete o.label;
 }
}
// Keep the open/used object visible, but do not present it as unfinished work.
// Rest sites and the distiller are tested with wounds/empty flasks as well as
// a completed save: a no-op at full health is not an unused game mechanic.
export function inspectionAvailable(s,o,map,rest=null){
 if(rest?.ready&&s.hp>=maxHealth(s)&&o.kind!=='naia'&&!(o.kind==='medicine'&&!s.witch.medicine))return false;
 switch(o.kind){
 case 'coinChest':return !s.purse.caches.has(o.id);
 case 'still':return flaskStatus(s)==='empty';
 case 'freightBrake':return !s.trails.wicket;
 case 'bridgeWinch':return !s.latches.has('practice');
 case 'drum':return !s.rig.open;
 case 'rainBasin':case 'rainCork':return !s.archive.water;
 case 'linenRoll':return !s.archive.print;
 case 'rootSpring':return !s.root.shown;
 case 'rootWinch':return !s.witch.ties.has('rootspan');
 case 'retreatRing':return !s.root.retreat;
 case 'sluiceBolt':return !s.veil.latch;
 case 'lightSocket':case 'leafSocket':return !s.court.procession;
 case 'relicKeyChest':return !s.dungeons?.keys.has(map.relicDungeon?.id);
 case 'relicMasterChest':return !s.dungeons?.master.has(map.relicDungeon?.id);
 case 'relicSupplies':return !s.dungeons?.seals.has(map.relicDungeon?.id+'-supplies')&&(s.hp<maxHealth(s)||(s.purse.stones??0)<stoneCapacity(s));
 case 'secretReward':case 'secretReset':case 'secretLamp':return !s.upgrades.has(map.secret);
 default:return true;
 }
}
