import {actionCount,actionColumns,actionSteps} from './worldtree-action-cels.js?v=foot386';
import {markNative,nativeCast,offersSword} from './worldtree-native-cast.js?v=cast382';
import {RELIC_DUNGEONS} from './worldtree-relic-dungeons.js?v=weave339';
import {inTransit,delivered,flaskStatus} from './worldtree-relief.js?v=dungeons293';
import {NATIVE_NPC} from './worldtree-actor-density.js?v=focus187';
import {model01,extraCount,passCount,stepFrames,swingSteps} from './worldtree-butter-model.js?v=bounce356';
import {SCENES} from './worldtree-journey-world.js?v=gather341';
import {remainingPatrol} from './worldtree-journey-combat.js?v=gather341';
import {SEAMSTRESSES,seamstressHome} from './worldtree-shroud.js?v=hop244';
import {BOSS_WALK_SHEETS} from './worldtree-boss-walk.js?v=walk306';
import {ELIAS_SIZE} from './worldtree-elias-cells.js?v=soft332';

const elias='worldtree-elias/';
const creatures='worldtree-plush/cast378/';
const portraits=Object.fromEntries(Object.entries(nativeCast).map(([key,[file]])=>[key,file]));
// The same decoded sheet serves home, duel and notebook poses.
const sharedSheets={duelNpcs:'npcs',duelQueen:'queenHome',walkPosher:'npcs',walkErpin:'queenHome',walkBelita:'npcs'};
const paths={
 carry:'worldtree-plush/carry358.svg',
 butter:'worldtree-plush/draw350/butter.png',
 eliasAtlas:'worldtree-environment/elias333.png',
 ...portraits,
 ...Object.fromEntries(Object.entries({staff:'opal',bow:'neti',shroud:'shady',uros:'uros'}).map(([id,name])=>[BOSS_WALK_SHEETS[id],'worldtree-plush/boss-walk306/'+name+'.webp'])),
 relicNetiGear:elias+'neti-arena299.png',
 relicShadyGear:elias+'shady-arena299.png',
 combatFx:'worldtree-plush/overhead186/effects.png',
 cloudpass:elias+'journey-cloudpass.webp?v=waystone45',companions:creatures+'pass.webp',
 apothecary:elias+'journey-apothecary.webp?v=amberglass44',
 treasures:elias+'treasures.png?v=reliquary35',scenery:elias+'journey-scenery.png?v=canopies31',
 craft:elias+'journey-fieldcraft.png?v=satchel49',
 opening:elias+'journey-story-plates.webp?v=storybook34',spirits:elias+'journey-spirits.webp?v=springwater40',
 small:creatures+'field.webp',patrols:creatures+'patrol.webp',witches:elias+'journey-witches.webp?v=amberglass44',
 town:elias+'journey-witch-town.png?v=knots27',ghosts:elias+'journey-ghosts.webp?v=mistweave43',
 court:elias+'journey-court.png?v=roseglass47',
 roots:elias+'journey-roots.png?v=roots30',village:elias+'journey-village.webp?v=canopies31',
 trail:elias+'journey-trails.webp?v=roadways32',foundry:elias+'journey-foundry.webp?v=foundry36',
 loomwork:elias+'journey-loomwork.webp?v=mistweave43',mire:elias+'journey-marshbanks.webp?v=mistweave43',yard:elias+'journey-switchyard.webp?v=switchyard42',lakeside:elias+'journey-spiritbanks.webp?v=springwater40',cavern:elias+'journey-cavern.webp?v=slate38',studies:elias+'treasure-studies.webp?v=reliquary35'
};
const regionSheets={belitien:['town'],witchpalace:['town'],palace:['court'],chapel:['court'],cellar:['roots'],root:['roots'],dig:['foundry']};
const characterSheets={mistletoe:'npcs',erpin:'queenHome',royalErpin:'queenHome',eshur:'npcs',gabia:'npcs',naia:'npcs',ifrit:'npcs',posher:'npcs',wardPosher:'npcs',belita:'npcs',maison:'npcs',sari:'npcs',veroo:'npcs'};
const siteSheets={secretBow:['foundry'],highpass:['cloudpass'],dispensary:['apothecary'],refuge:['apothecary'],ashmarket:['apothecary'],stackroom:['apothecary'],belfry:['apothecary'],loomhouse:['loomwork','mire','ghosts'],reedgate:['mire','town'],watchmere:['mire'],dyeYard:['mire'],hedgepath:['mire'],lake:['lakeside'],falls:['lakeside'],foot:['lakeside','cloudpass'],hub:['village','trail'],works:['trail','yard'],switchyard:['yard'],freightCut:['foundry'],hearth:['cavern'],basaltRun:['cavern','cloudpass'],gabiaHall:['cavern']};
const basics=['carry','butter','treasures','scenery','craft'];
const optional=new Set(['winterVoice','eliasAtlas','uros','studies','relicCast','relicNetiGear','relicShadyGear','ifritCombat',...Object.values(BOSS_WALK_SHEETS)]);
export const treasureBounds=[[11,4,33,57],[3,11,58,42],[5,3,51,57],[3,6,60,44],[3,6,59,53],[2,15,60,25]];

// Warm the guest with the rest of the room. A travelling sheet stays
// optional even if the first attempt fails during a cold offline load.
export function guestSheets(s,scene=s.scene){
 const sheets=[];
 if(scene==='bakery'&&s.promises?.erpin?.plan==='cake')sheets.push('queenHome');
 if(s.spirit&&!s.worn&&!s.gauntlet&&!s.watch&&!SCENES[scene].relicDungeon&&!scene.startsWith('secret'))sheets.push('npcs');
 return sheets;
}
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
 if(offersSword(s,scene))need.add('ifritOffer');
 if(map.trail)need.add('trail');
 for(const p of map.props){
  if(SEAMSTRESSES.includes(p.kind)&&scene!==seamstressHome(s))continue;
  if(characterSheets[p.kind]&&(p.kind!=='wardPosher'||delivered(s)))need.add(characterSheets[p.kind]);
 }
 for(const sheet of ['small','patrols','companions'])if(remainingPatrol(scene,s.cleared,sheet,s))need.add(sheet);
 if(scene==='bakery')need.add('village');
 if((scene==='ashmarket'||scene==='dispensary')&&inTransit(s))need.add('npcs');
 if(scene==='ashmarket'&&!delivered(s))need.add('walkPosher');
 if(flaskStatus(s))need.add('apothecary');
 if(s.owned.includes('shroud'))need.add('ghosts');
 if(scene==='heartwell'&&!s.root.defeated){need.add('uros');need.add(BOSS_WALK_SHEETS.uros);}
 if(opening)for(const key of ['opening','npcs','uros','walkPosher','walkBelita'])need.add(key);
 return [...need];
}
const pause=ms=>new Promise(resolve=>setTimeout(resolve,ms));
async function imageAt(path,attempt,priority){
 const url=new URL(path,import.meta.url);
 // Embedded images have immutable URLs. A query suffix invalidates the
 // object URL, so give the next Image the same bytes after a decode error.
 if(attempt&&url.protocol!=='blob:'&&url.protocol!=='data:')url.searchParams.set('retry',String(attempt));
 const img=new Image();img.fetchPriority=priority;img.decoding='async';img.src=url.href;
 let timer;
 const connection=globalThis.navigator?.connection?.effectiveType;
 // Local WebView requests share the decoder queue with the full opening
 // atlas. A network timeout there can cancel good images before decode.
 const packaged=url.origin==='https://appassets.androidplatform.net';
 const patience=packaged?60000:connection==='slow-2g'?45000:connection==='2g'?30000:12000;
 const timeout=new Promise((_,reject)=>{
  timer=setTimeout(()=>{img.removeAttribute('src');reject(Error('Game image timed out'));},patience);
 });
 try{
  await Promise.race([img.decode(),timeout]);
  if(!img.naturalWidth||!img.naturalHeight)throw Error('Incomplete game image');
  return img;
 }finally{clearTimeout(timer);}
}
// Some 2D backends read the entire atlas for every ImageBitmap crop. Check
// two poses while loading, before the first real swing.
function preferSource(sheet,bitmap){
 if(!globalThis.performance?.now||!globalThis.document?.createElement)return false;
 const tile=document.createElement('canvas'),{cell,height}=model01;
 // Match the actual shrink used for Butter's moving ink mask. A 1:1 copy
 // can be fast even on backends that rebuild a full mipmap for a small crop.
 tile.width=cell/2;tile.height=height/2;
 const c=tile.getContext('2d');
 if(!c)return false;
 function cost(source,x){
  const start=performance.now();
  c.drawImage(source,x,0,cell,height,0,0,tile.width,tile.height);
  return performance.now()-start;
 }
 // Retain the bitmap on a fast path, including a modest one-off upload.
 // A long task on first use would recur for each of the larger sheets.
 const frame=1000/60,first=cost(bitmap,0);
 if(first<frame/3)return false;
 if(first>=50)return cost(sheet,cell)<frame/3;
 const again=cost(bitmap,cell);
 return again>=frame/10&&cost(sheet,cell)<again*.6;
}
function actorSheets(design){
 return {
  butter:design?'worldtree-plush/swish357/'+design+'.png':paths.butter,
  stroke:design?'worldtree-plush/grip352/swing/'+design+'.png':'worldtree-plush/arc351/butter.png',
  steps:design&&'worldtree-plush/swish357/steps/'+design+'.png',
  passing:'worldtree-plush/swing369/G.png',swingSteps:'worldtree-plush/swing369/G-steps.webp',
  action:'worldtree-plush/action386/G.webp',actionSteps:'worldtree-plush/action386/G-steps.webp'
 };
}
// The offline edition needs every room, including rooms never opened online.
export function gArtPaths(){
 return [...new Set(Object.values({...paths,...actorSheets('G')}).map(path=>path.split('?')[0]))];
}
export function createArtLibrary(look){
 const design=look==='G'||look==='K'?look:null;
 const extras=design?['eliasAtlas','stroke','steps']:['eliasAtlas','stroke'];
 if(design==='G')extras.push('passing','swingSteps','action','actionSteps');
 const actorPaths=actorSheets(design);
 // Normally retain full resolution action sheets to avoid re-decoding on a
 // later input. Only probe once per library, also for concurrent requests.
 let useSource;
 async function actionSheet(sheet){
  if(useSource||!globalThis.createImageBitmap)return sheet;
  let image;
  try{
   image=await createImageBitmap(sheet);
   if(image.width===sheet.naturalWidth&&image.height===sheet.naturalHeight){
    useSource??=preferSource(sheet,image);
    if(!useSource)return image;
   }
  }catch{} // A faulty decoder or canvas must leave the original playable.
  try{image?.close?.();}catch{} // Already released by the decoder.
  return sheet;
 }
 const pending=new Map(),attempts=new Map(),warmFailures=new Set(),environmentFailures=new Set();
 const art={uros:null,studies:null,butterLayout:design?{...model01,design}:model01,npcLayout:NATIVE_NPC,staffGripX:20,prepare,prepareAll,warm,ensurePortrait,ensureStudies:()=>optionalImage('studies'),ensureUros:()=>optionalImage('uros')};
 async function ensurePortrait(key){
  if(key===BOSS_WALK_SHEETS.uros)return await optionalImage(key)||optionalImage('uros');
  return Object.hasOwn(nativeCast,key)&&optionalImage(key);
 }
 async function fetchSheet(key,priority){
  for(let repeat=0;;repeat++){
   const attempt=attempts.get(key)??0;attempts.set(key,attempt+1);
   try{
    const read=path=>imageAt(path,attempt,priority);
    const sheet=await read('./assets/'+(actorPaths[key]??paths[key]));
    if(key==='eliasAtlas'&&(sheet.naturalWidth!==ELIAS_SIZE[0]||sheet.naturalHeight!==ELIAS_SIZE[1]))throw Error('Invalid Elias atlas');
    if(key==='butter'&&(sheet.naturalWidth!==model01.columns*model01.cell||sheet.naturalHeight!==model01.height*4))throw Error('Invalid common Butter atlas');
    if(key==='steps'&&(sheet.naturalWidth!==stepFrames.length*model01.cell||sheet.naturalHeight!==model01.height*4))throw Error('Invalid walk atlas');
    if(key==='stroke'&&(sheet.naturalWidth!==extraCount*model01.cell||sheet.naturalHeight!==model01.height*4))throw Error('Invalid swing atlas');
    if(key==='passing'&&(sheet.naturalWidth!==passCount*model01.cell||sheet.naturalHeight!==model01.height*5))throw Error('Invalid G passing poses');
    if(key==='swingSteps'&&(sheet.naturalWidth!==swingSteps.poses.length*swingSteps.width||sheet.naturalHeight!==swingSteps.height*swingSteps.phases*4))throw Error('Invalid G moving swing');
    if(key==='action'&&(sheet.naturalWidth!==actionColumns*model01.cell||sheet.naturalHeight!==model01.height*8))throw Error('Invalid G action poses');
    if(key==='actionSteps'&&(sheet.naturalWidth!==actionCount*actionSteps.width||sheet.naturalHeight!==actionSteps.height*actionSteps.phases*4))throw Error('Invalid G moving action');
    if(Object.hasOwn(nativeCast,key))markNative(sheet,key);
    if(Object.values(BOSS_WALK_SHEETS).includes(key)&&(sheet.naturalWidth!==640||sheet.naturalHeight!==640))throw Error('Invalid boss movement atlas');
    if(key==='combatFx'&&(sheet.naturalWidth!==384||sheet.naturalHeight!==256))throw Error('Invalid combat effects atlas');
    if((key==='relicNetiGear'||key==='relicShadyGear')&&(sheet.naturalWidth!==256||sheet.naturalHeight!==128))throw Error('Invalid treasure arena props');
    const foeRows={small:6,patrols:2,companions:2}[key];
    if(foeRows&&(sheet.naturalWidth!==18*128||sheet.naturalHeight!==foeRows*128))throw Error('Invalid monster atlas');
    if(key==='treasures'){
     const staff=document.createElement('canvas');staff.width=30;staff.height=54;
     const c=staff.getContext('2d');c.imageSmoothingEnabled=false;c.drawImage(sheet,...treasureBounds[0],0,0,30,54);art.staff=staff;
    }
    art[key]=key!=='butter'&&actorPaths[key]?await actionSheet(sheet):sheet;return;
   }catch(error){
    if(repeat>=2||priority==='low')throw error;
    await pause(repeat===0?180:520);
   }
  }
 }
 function request(key,priority='auto'){
  if(art[key])return Promise.resolve();
  const source=sharedSheets[key];
  if(source)return request(source,priority).then(()=>{art[key]=art[source];});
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
 function prepare(s,opening=false){
  const required=sceneSheets(s,s.scene,opening);
  // A cold resume in a cave or a duel can receive a transmission before
  // visiting town. Never fetch the full resident sheet for that alone.
  const companions=guestSheets(s).filter(k=>!required.includes(k));
  const voice=[...extras,...companions];
  if(!art.npcs&&!required.includes('npcs')&&!companions.includes('npcs'))voice.push('winterVoice');
  // Give the large G pose sheets a head start while the prologue loads.
  // Both batches start this turn and the same readiness barrier covers them.
  if(design==='G'&&opening)return together(environment(voice),batch(required));
  return together(batch(required),environment(voice));
 }
 function prepareAll(){return together(batch(Object.keys(paths).filter(key=>!optional.has(key))),environment(extras));}
 function warm(s,scene){
  for(const key of [...sceneSheets(s,scene),...guestSheets(s,scene),'eliasAtlas']){
   if(art[key]||pending.has(key)||warmFailures.has(key)||environmentFailures.has(key))continue;
   request(key,'low').catch(()=>warmFailures.add(key));
  }
 }
 function optionalImage(key){return request(key).then(()=>true,()=>false);}
 return art;
}
