import {RELIC_DUNGEONS} from './worldtree-relic-dungeons.js?v=purpose316';
import {inTransit,delivered,flaskStatus} from './worldtree-relief.js?v=dungeons293';
import {NATIVE_BUTTER,NATIVE_NPC} from './worldtree-actor-density.js?v=focus187';
import {prepareSwingBody} from './worldtree-swing-weapon.js?v=quality314';
import {SCENES} from './worldtree-journey-world.js?v=purpose316';
import {remainingPatrol} from './worldtree-journey-combat.js?v=purpose316';
import {SEAMSTRESSES,seamstressHome} from './worldtree-shroud.js?v=hop244';
import {BOSS_WALK_SHEETS} from './worldtree-boss-walk.js?v=walk306';
import {FOREST_ATLAS,TERRAIN_ATLAS,ARCHITECTURE_ATLAS,PROPS_ATLAS,REGIONAL_ATLAS,HERITAGE_ATLAS} from './worldtree-environment-data.js?v=assets318';

const elias='worldtree-elias/';
const paths={
 heritage318:'worldtree-environment/heritage318.png?v=heritage318a',
 regional318:'worldtree-environment/regional318.png?v=regional318a',
 architecture318:'worldtree-environment/architecture318.png?v=architecture318a',
 props318:'worldtree-environment/props318.png?v=props318a',
 forest318:'worldtree-environment/forest318.png?v=forest318a',
 terrain318:'worldtree-environment/terrain318.png?v=terrain318b',
 ...Object.fromEntries(Object.entries({staff:'opal',bow:'neti',sword:'ifrit',rope:'belita',shroud:'shady',crown:'erpin',uros:'uros'}).map(([id,name])=>[BOSS_WALK_SHEETS[id],'worldtree-plush/boss-walk306/'+name+'.webp'])),
 ifritCombat:'worldtree-plush/ifrit305/atlas.webp',
 relicCast:'worldtree-plush/cast300/atlas.webp',
 relicNetiGear:elias+'neti-arena299.png',
 relicShadyGear:elias+'shady-arena299.png',
 combatFx:'worldtree-plush/overhead186/effects.png',
 npcs:'worldtree-plush/native187/npcs.webp',
 cloudpass:elias+'journey-cloudpass.webp?v=waystone45',companions:'worldtree-plush/cast203/journey-mountain-foes.webp',
 apothecary:elias+'journey-apothecary.webp?v=amberglass44',
 treasures:elias+'treasures.png?v=reliquary35',scenery:elias+'journey-scenery.png?v=canopies31',
 craft:elias+'journey-fieldcraft.png?v=satchel49',cast:elias+'journey-cast.webp?v=briar46',
 opening:elias+'journey-story-plates.webp?v=storybook34',spirits:elias+'journey-spirits.webp?v=springwater40',
 small:'worldtree-plush/cast203/small-foes.webp',patrols:'worldtree-plush/cast203/journey-patrols.webp',witches:elias+'journey-witches.webp?v=amberglass44',
 town:elias+'journey-witch-town.png?v=knots27',ghosts:elias+'journey-ghosts.webp?v=mistweave43',
 court:elias+'journey-court.png?v=roseglass47',queenHome:elias+'journey-erpin-home.webp?v=roseglass47',
 roots:elias+'journey-roots.png?v=roots30',village:elias+'journey-village.webp?v=canopies31',
 trail:elias+'journey-trails.webp?v=roadways32',foundry:elias+'journey-foundry.webp?v=foundry36',
 loomwork:elias+'journey-loomwork.webp?v=mistweave43',mire:elias+'journey-marshbanks.webp?v=mistweave43',yard:elias+'journey-switchyard.webp?v=switchyard42',lakeside:elias+'journey-spiritbanks.webp?v=springwater40',cavern:elias+'journey-cavern.webp?v=slate38',uros:elias+'journey-uros.webp?v=briar46',studies:elias+'treasure-studies.webp?v=reliquary35'
};
const regionSheets={belitien:['town'],witchpalace:['town'],palace:['court'],chapel:['court'],cellar:['roots'],root:['roots'],dig:['foundry']};
const characterSheets={mistletoe:'npcs',erpin:'queenHome',royalErpin:'queenHome',eshur:'npcs',gabia:'npcs',naia:'npcs',ifrit:'npcs',posher:'npcs',wardPosher:'npcs',belita:'npcs',maison:'npcs',sari:'npcs',veroo:'npcs'};
const siteSheets={secretBow:['foundry'],highpass:['cloudpass'],dispensary:['apothecary'],refuge:['apothecary'],ashmarket:['apothecary'],stackroom:['apothecary'],belfry:['apothecary'],loomhouse:['loomwork','mire','ghosts'],reedgate:['mire','town'],watchmere:['mire'],dyeYard:['mire'],hedgepath:['mire'],lake:['lakeside'],falls:['lakeside'],foot:['lakeside','cloudpass'],hub:['village','trail'],works:['trail','yard'],switchyard:['yard'],freightCut:['foundry'],hearth:['cavern'],basaltRun:['cavern','cloudpass'],gabiaHall:['cavern']};
const basics=['butter','treasures','scenery','craft'];
const optional=new Set(['forest318','terrain318','architecture318','props318','regional318','heritage318','uros','studies','relicCast','relicNetiGear','relicShadyGear','ifritCombat',...Object.values(BOSS_WALK_SHEETS)]);
const environmentKeys=(s,id=s.scene)=>[...(SCENES[id].relicDungeon||SCENES[id].secret?['terrain318','props318']:['forest318','terrain318','props318','regional318']),...(['hub','bakery','refuge'].includes(id)?['architecture318']:[]),...(id==='netiCave'?['heritage318']:[])];
export const treasureBounds=[[11,4,33,57],[3,11,58,42],[5,3,51,57],[3,6,60,44],[3,6,59,53],[2,15,60,25]];

export function sceneSheets(s,scene=s.scene,opening=false){
 const map=SCENES[scene],need=new Set([...basics,...(regionSheets[map.region]??[]),...(siteSheets[scene]??[])]);
 if(map.relicDungeon?.part==='boss'){
  const {id}=map.relicDungeon,encounter=RELIC_DUNGEONS[id];
  if(!s.dungeons?.cleared.has(id))need.add(BOSS_WALK_SHEETS[id]);
  if(id==='bow')need.add('relicNetiGear');
  if(id==='sword'&&!s.dungeons?.cleared.has(id))need.add('ifritCombat');
  if(id==='shroud')need.add('relicShadyGear');
  if(!s.dungeons?.cleared.has(id)){
   if(encounter.sheet)need.add(encounter.sheet);
  }
 }
 if(s.owned.includes('staff'))need.add('combatFx');
 if(map.trail)need.add('trail');
 for(const p of map.props){
  if(SEAMSTRESSES.includes(p.kind)&&scene!==seamstressHome(s))continue;
  if(characterSheets[p.kind]&&(p.kind!=='wardPosher'||delivered(s)))need.add(characterSheets[p.kind]);
 }
 for(const sheet of ['small','patrols','companions'])if(remainingPatrol(scene,s.cleared,sheet,s))need.add(sheet);
 if(scene==='bakery')need.add('village');
 if((scene==='ashmarket'||scene==='dispensary')&&inTransit(s))need.add('npcs');
 if(flaskStatus(s))need.add('apothecary');
 if(s.owned.includes('shroud'))need.add('ghosts');
 if(scene==='heartwell'&&!s.root.defeated){need.add('uros');need.add(BOSS_WALK_SHEETS.uros);}
 if(opening)for(const key of ['opening','cast','npcs','uros'])need.add(key);
 return [...need];
}
const pause=ms=>new Promise(resolve=>setTimeout(resolve,ms));
async function imageAt(path,attempt,priority){
 const url=new URL(path,import.meta.url);
 if(attempt)url.searchParams.set('retry',String(attempt));
 const img=new Image();img.fetchPriority=priority;img.decoding='async';img.src=url.href;
 let timer;
 const connection=globalThis.navigator?.connection?.effectiveType;
 const patience=connection==='slow-2g'?45000:connection==='2g'?30000:12000;
 const timeout=new Promise((_,reject)=>{
  timer=setTimeout(()=>{img.removeAttribute('src');reject(Error('Game image timed out'));},patience);
 });
 try{
  await Promise.race([img.decode(),timeout]);
  if(!img.naturalWidth||!img.naturalHeight)throw Error('Incomplete game image');
  return img;
 }finally{clearTimeout(timer);}
}
export function createArtLibrary(){
 const pending=new Map(),attempts=new Map(),warmFailures=new Set(),environmentFailures=new Set();
 const art={uros:null,studies:null,butterLayout:NATIVE_BUTTER,npcLayout:NATIVE_NPC,staffGripX:20,prepare,prepareAll,warm,ensureStudies:()=>optionalImage('studies'),ensureUros:()=>optionalImage('uros')};
 async function fetchSheet(key,priority){
  for(let repeat=0;;repeat++){
   const attempt=attempts.get(key)??0;attempts.set(key,attempt+1);
   try{
    const read=path=>imageAt(path,attempt,priority);
    const sheet=key==='butter'?await read('./assets/worldtree-plush/native187/butter.png'):await read('./assets/'+paths[key]);
    if(key==='heritage318'&&(sheet.naturalWidth!==HERITAGE_ATLAS.width||sheet.naturalHeight!==HERITAGE_ATLAS.height))throw Error('Invalid heritage house');
    if(key==='regional318'&&(sheet.naturalWidth!==REGIONAL_ATLAS.width||sheet.naturalHeight!==REGIONAL_ATLAS.height))throw Error('Invalid regional atlas');
    if(key==='architecture318'&&(sheet.naturalWidth!==ARCHITECTURE_ATLAS.width||sheet.naturalHeight!==ARCHITECTURE_ATLAS.height))throw Error('Invalid architecture atlas');
    if(key==='props318'&&(sheet.naturalWidth!==PROPS_ATLAS.width||sheet.naturalHeight!==PROPS_ATLAS.height))throw Error('Invalid prop atlas');
    if(key==='forest318'&&(sheet.naturalWidth!==FOREST_ATLAS.width||sheet.naturalHeight!==FOREST_ATLAS.height))throw Error('Invalid forest atlas');
    if(key==='terrain318'&&(sheet.naturalWidth!==TERRAIN_ATLAS.width||sheet.naturalHeight!==TERRAIN_ATLAS.height))throw Error('Invalid material atlas');
    if(key==='butter'&&(sheet.naturalWidth!==1512||sheet.naturalHeight!==1024))throw Error('Invalid common Butter atlas');
    if(key==='npcs'&&(sheet.naturalWidth!==512||sheet.naturalHeight!==3840))throw Error('Invalid native NPC atlas');
    if(key==='relicCast'&&(sheet.naturalWidth!==512||sheet.naturalHeight!==768))throw Error('Invalid resident atlas');
    if(key==='ifritCombat'&&(sheet.naturalWidth!==512||sheet.naturalHeight!==512))throw Error('Invalid Ifrit combat atlas');
    if(Object.values(BOSS_WALK_SHEETS).includes(key)&&(sheet.naturalWidth!==640||sheet.naturalHeight!==640))throw Error('Invalid boss movement atlas');
    if(key==='combatFx'&&(sheet.naturalWidth!==384||sheet.naturalHeight!==256))throw Error('Invalid combat effects atlas');
    if((key==='relicNetiGear'||key==='relicShadyGear')&&(sheet.naturalWidth!==256||sheet.naturalHeight!==128))throw Error('Invalid treasure arena props');
    const foeRows={small:6,patrols:2,companions:2}[key];
    if(foeRows&&(sheet.naturalWidth!==896||sheet.naturalHeight!==foeRows*128))throw Error('Invalid monster atlas');
    if(key==='treasures'){
     const staff=document.createElement('canvas');staff.width=30;staff.height=54;
     const c=staff.getContext('2d');c.imageSmoothingEnabled=false;c.drawImage(sheet,...treasureBounds[0],0,0,30,54);art.staff=staff;
    }
    art[key]=sheet;if(key==='butter')prepareSwingBody(art);return;
   }catch(error){
    if(repeat>=2||priority==='low')throw error;
    await pause(repeat===0?180:520);
   }
  }
 }
 function request(key,priority='auto'){
  if(art[key])return Promise.resolve();
  const current=pending.get(key);
  if(current){
   // A speculative attempt is expendable. A real doorway still gets its full retry budget.
   if(priority!=='low'&&current.priority==='low')return current.promise.catch(()=>request(key,priority));
   return current.promise;
  }
  const promise=fetchSheet(key,priority).finally(()=>pending.delete(key));
  pending.set(key,{priority,promise});return promise;
 }
 function batch(keys){
  const missing=keys.filter(key=>!art[key]);
  return missing.length?Promise.all(missing.map(key=>request(key))):null;
 }
 function environment(keys){
  const missing=keys.filter(key=>!art[key]&&!environmentFailures.has(key));
  return missing.length?Promise.all(missing.map(key=>request(key).catch(()=>environmentFailures.add(key)))):null;
 }
 function together(main,extra){return main||extra?Promise.all([main,extra]):null;}
 function prepare(s,opening=false){return together(batch(sceneSheets(s,s.scene,opening)),environment(environmentKeys(s)));}
 function prepareAll(){return together(batch(['butter',...Object.keys(paths).filter(key=>!optional.has(key))]),environment(['forest318','terrain318','architecture318','props318','regional318','heritage318']));}
 function warm(s,scene){
  for(const key of [...sceneSheets(s,scene),...environmentKeys(s,scene)]){
   if(art[key]||pending.has(key)||warmFailures.has(key)||environmentFailures.has(key))continue;
   request(key,'low').catch(()=>warmFailures.add(key));
  }
 }
 function optionalImage(key){return request(key).then(()=>true,()=>false);}
 return art;
}
