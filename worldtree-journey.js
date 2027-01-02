import {gatherGift} from './worldtree-handoff.js?v=lantern406';
import {inYard,oreSolid} from './worldtree-ore-lift.js?v=ore405';
import {listener,hearStone} from './worldtree-foe-awareness.js?v=gather341';
import {trips,tripStory,friendName,visitAt,keepPromise,packPromises,unpackPromises,rememberSnack,takeWatch} from './worldtree-promises.js?v=promise407';
import {metSpirit,packSpirit} from './worldtree-spirits.js?v=spirits397';
import {canInterrupt,canWindBat,canBat,markReturnTap,prepareBat,batAcorn,answerPulse,advanceAcorn,acornBeat,pullPrizes,offerAcorn,slingReturn} from './worldtree-acorn.js?v=sling399';
import {CHAIN,planChain,chainAim,chainContact,freeHand,stepReady,seedRange,retreatShot,landingWait} from './worldtree-follow-through.js?v=hold396';
import {foeInvulnerable} from './worldtree-foe-hurt.js?v=combat201';
import {bossApproach} from './worldtree-boss-approach.js?v=breath398';
import {DODGE,dodgeState,dodgeContact,counterReady,pendingCounter,confirmCounter} from './worldtree-dodge.js?v=tempo385';
import {fieldNote,clockNote} from './worldtree-field-notes.js?v=journal367';
import {restoreExpedition,equipmentLock,wheelBarrier,briars,behindThicket,fireflower,bloom} from './worldtree-expedition.js?v=grove367';
import {readPair,swapTarget,rememberMember} from './worldtree-quick-pair.js?v=swap391';
import {windOpening,tiedReach,tiedSweep,landBehind,shadowTarget,canSlipPast,lightReturning,lightTarget} from './worldtree-treasure-links.js?v=links391';
import {hasCatch,castHook,cancelHook,advanceHook,takeGathered,canReel,reelAt,linedCord} from './worldtree-rope-combat.js?v=gather341';
import {resumeRelay} from './worldtree-relic-relay.js?v=var330';
import {packCargo,shearBriar,restoreCargo,cargoAt,cargoSolid,cargoPrompt,cargoHint,resetBox,pushBox,pouch,paired,west,east,mill,millApple} from './worldtree-cargo.js?v=lane336';
import {restoreOrchard,packOrchard,fruitTrees,shakeTree,eatApple} from './worldtree-orchard.js?v=lane336';
import {refinements,refined,dashRecovery,staffScale,cloakPace,shroudAmbushTargets} from './worldtree-treasure-growth.js?v=weave339';
import {beginMeleeSequence,rushPartner,requestMeleeFollow,takeMeleeFollow,cancelMeleeFollow,meleeBeat,paceDuel,meleeReady,repeatReady} from './worldtree-melee-links.js?v=duel390';
import {queueContext,contextMatches,forgetContext,deferContext} from './worldtree-context-action.js?v=context238';
import {bendDash} from './worldtree-bow-steer.js?v=weave339';
import {ropeLootPrompt,useRopeLoot,advanceRopeLoot,cancelRopeLoot} from './worldtree-rope-loot.js?v=gather341';
import {wearing,restoreCharms,packCharms,rewardCounter} from './worldtree-charms.js?v=bag390';
import {watchRecord,packWatch} from './worldtree-bread-watch.js?v=watch390';
import {gauntletRecord,gauntletReady,packGauntlet} from './worldtree-gauntlet.js?v=duels390';
import {advanceBell} from './worldtree-bell.js?v=bag390';
import {outingDoor} from './worldtree-outings.js?v=letter390';
import {secretId,secretRoom,SECRET_CLUES} from './worldtree-secret-fields.js?v=secrets313';
import {secretState,packSecrets,secretEntry,secretSolid,secretJump,secretSealUse,discoverSecret,lightSecretLamp,pushSecretBlock,pushSecretPrism,secretPrismSolid,secretPrompt,secretInspect,secretTime,secretLead,secretObservation} from './worldtree-secrets.js?v=weave339';
import {netiLead,excavationMouth,compassDoor,compassOpening} from './worldtree-neti.js?v=home100';
import {signText} from './worldtree-signposts.js?v=sign288';
import {towards} from './worldtree-facing.js?v=turn11';
import {winterReply} from './worldtree-return.js?v=voices189';
import {archiveRooms,archiveState,archiveOpen,archiveSolid,archiveTime,archiveLead,archiveInspect,resetArchive,cutArchive,archiveStairRing,lowerArchiveStair,FERRY,ferryRow,ridingShelf,shelfShot} from './worldtree-archive.js?v=dungeons293';
import {nearestPoint} from './worldtree-contact-geometry.js?v=encounters301';
import {slingOrigin} from './worldtree-sling-origin.js?v=bindery105';
import {archiveBody} from './worldtree-archive-body.js?v=dungeons293';
import {strikeArchive,interceptArchive} from './worldtree-archive-contact.js?v=gale327';
import {isDark,lanternPrompt,setLantern,restoreLamps,lightNearbyLamps} from './worldtree-lantern.js?v=weave339';
import {barriers,breakBarrier} from './worldtree-rebound.js?v=gale327';
import {inspectionAvailable} from './worldtree-object-purpose.js?v=gather341';
import {prismPrompt,prismSolid,pushPrism} from './worldtree-glass.js?v=reflect247';
import {forkSolid,forkPrompt,forkUse,forkGuide,hookable} from './worldtree-thorn.js?v=weave339';
import {SCREE,openScree,passLead,packSupport,restoreSupport} from './worldtree-highpass.js?v=dungeons293';
import {cragPrompt,rollCrag,cragSolid} from './worldtree-crag.js?v=crag76';
import {boxEntry,intercept} from './worldtree-occlusion.js?v=amberglass44';
import {AID_ROUTE,reliefState,aidPosition,delivered,clinicStairOpen,aidSolid,aidPrompt,advanceRelief,aidInteract,aidLead,saveWithFlask,posherPresent} from './worldtree-relief.js?v=dungeons293';
import {CLOTH_LINE,dryingLine,rollLine,screenSolid,screenAlong,catchPellet} from './worldtree-drying.js?v=amberglass44';
import {yardSolid,yardPrompt,conductPulses,inspectYard,yardLead,batteryInReach} from './worldtree-yard.js?v=circuit142';
import {CAVES,geology,packGeology,inScree,looseGround,onSlab,glideStone,slabPosition,settleStone,rockConversation,caveLead} from './worldtree-cave.js?v=dungeons293';
import {trailState,packTrails,travelTrail,trailSolid,trailJump,trailInteract,trailLead,freightGap,lostWalk,streamWidth,streamDistance} from './worldtree-journey-trails.js?v=gather341';
import {WALK_SECONDS,DIRECTIONS,dist,same,shift} from './worldtree-world.js?v=relic23';
import {alongPassage,roadVergeAt} from './worldtree-passages.js?v=lane336';
import {SCENES,START,PROLOGUE,TREASURES,TRANSMISSIONS,SLUICES,lakeFloodCell,FORD,WINCH,YARD,CONNECTIONS,SPAN,gapAt,roadKey} from './worldtree-journey-world.js?v=gather341';
import {waterworks,freeWater,drained,rubbleNote,sluiceLift,fordGap,fordJump,waterSolid,pushStone,weightPrompt,weightHint,weightLead,visitSpirit,mistPrompt,inspectMist} from './worldtree-river.js?v=gather341';
import {fieldApproach,hurtFoe,pelletContact,pelletTime,interruptTarget,clearedFoes,patrolDefeats,renewPatrol,foePosition,walkBodyInWay,enterField,advanceField,settleDashLanding,swordStrike,swordCleave,staffStrike} from './worldtree-journey-combat.js?v=sling399';
import {returnLanding,finishLanding} from './worldtree-touchdown.js?v=return262';
import {WARDEN_HP,wardenPending,retainOldPassage} from './worldtree-mist-warden.js?v=hop244';
import {STAFF,SLING_RECOVERY,SLING_POSE_DURATION,staffReach,staffObstacle,meetsBossEdge} from './worldtree-strikes.js?v=gale327';
import {finisherPosition,finisherBeat,finisherDuration,interruptFinisher} from './worldtree-finisher.js?v=weave339';
import {crownGuardPrompt} from './worldtree-crown-guard.js?v=gather341';
import {bossOpen} from './worldtree-boss-cycles.js?v=weave339';
import {motionPoint} from './worldtree-boss-path.js?v=body307';
import {bossBody,bossWalkBlocked,bossLandingBlocked,settleBossContact} from './worldtree-boss-contact.js?v=gather341';

import {rigState,openWinchCover,updateMine,switchTrack,lowerBridge,mineBlocked,target,canLeap,dispatchFreight,excavationDrive,freightLift,returnLineTaut,FREIGHT_PAY} from './worldtree-mine.js?v=gather341';

import {provisions,recordedGold,packProvisions,regrowGrass,cutGrass,brushGrass,sweepLoot,pickGold,eatBread,openCache,purchaseSupply,gatherStones,stoneCapacity,STONE_PACK} from './worldtree-journey-forage.js?v=gather341';

import {onReedBellCord,ringReedBell,rigging,packRigging,witchSolid,tipShelf,shelfBlockedText,settleShelf,ropeTarget,ropeUse,ropePrompt,checkTether,tiePrompt,settleKnot,witchInteract,witchLead} from './worldtree-witch.js?v=gather341';
import {SEAMSTRESSES,seamstressHome,tailoring,finishedSeams,restoreThread,yarnPrompt,layYarn,warpSnag,trailYarn,prepareWatch,wardAt,flipShroud,breakShroud,observe,escapedGaze,shroudInteract,shroudLead} from './worldtree-shroud.js?v=hop244';
import {audience,resetCourt,steadyCrown,turnFacet,palaceTime,courtInteract,crownLead} from './worldtree-crown.js?v=dungeons293';
import {roots,rootEntry,rootGap,THROAT,ashNote,ashSettled,ashPrompt,rootJump,rootsSolid,rootStep,leverRoot,rootsTime,rootsInteract,rootsLead,retreatOpening,pullRootStair,RETURN_RING} from './worldtree-roots.js?v=cycles308';
import {enterUros,strikeUros,urosTime,urosPosition,packUros,urosOpening} from './worldtree-uros.js?v=gather341';
import {maxHealth} from './worldtree-health.js?v=dungeons293';
import {bossWhisper,bossWhisperId} from './worldtree-boss-whispers.js?v=weave339';
import {restSite,recordRest} from './worldtree-rest.js?v=gather341';
import {SLUICE_STONE,SLUICE_HP} from './worldtree-sluice.js?v=sluice82';
import {SENTRY,sentryGateOpen} from './worldtree-sentry.js?v=foundry68';

import {trialAim} from './worldtree-relic-trials.js?v=flow331';
import {RELIC_DUNGEONS,restoreDungeonProgress,collectorOpen,passageOpen,restorePassage,unsafeRelicLanding,hallBarrier,passageNote,packDungeons,packRelicBoss,relicEntry,relicReplay,relicHint,relicGiftReady,claimRelicKey,relicUseTool,relicSealed,relicRoomCleared,relicGuardsClear,relicPracticeReady,relicJump,relicBlocks,relicPrompt,relicAction,enterRelicRoom,advanceRelicRoom} from './worldtree-relic-dungeons.js?v=vault360';

export const SAVE='butter.elias-treasures.v1';
// Allow aiming with a walking step before the first bow dash. Two walking
// strides plus a dash can beat the clock; four ordinary strides still cannot.
export const DOOR_SECONDS=.46, DASH_STEP=.047, DASH_TILES=4;
const floor=(map,p)=>map.tiles[p.y]?.[p.x]==='.';
const propAt=(map,p)=>map.props.find(o=>same(o,p));
const doorAt=(map,p)=>map.exits.find(e=>same(e,p));
const validFace=f=>Object.hasOwn(DIRECTIONS,f);
const known=(values,keys)=>new Set(Array.isArray(values)?values.filter(id=>keys.includes(id)):[]);
const cue=(s,text,span=3.8)=>{s.message=text;s.messageUntil=s.clock+span;s.notice++;};
function event(s,type,extra={}){s.events.push({type,t:s.clock,...extra});}
export const has=(s,id)=>s.owned.includes(id);
export const primaryWeapon=s=>s.relicBoss?.hp||s.uros?.hp?'staff':s.dungeons&&has(s,'sword')&&SCENES[s.scene].relicDungeon?.id!=='staff'?'sword':'staff';
export function toggleLantern(s){
 if(!has(s,'staff')||s.finisher||s.clock<s.recoveryUntil)return false;
 return setLantern(s,!s.lanternOn);
}
export function activeProp(s,o){
 if(o.kind==='relicPedestal')return !has(s,SCENES[s.scene].relicDungeon.id);
 if(o.kind==='secretSeal')return !s.secrets.found.has(o.secret);
 if(o.ground)return false;
 if(SEAMSTRESSES.includes(o.kind))return s.scene===seamstressHome(s);
 if(o.kind==='shoveBarrier')return !s.trails[barriers[s.scene].key];
 if(o.kind==='passStone')return !s.trails.breach;
 if(o.kind==='passRoller')return !s.trails.roller;
 if(o.kind==='posher')return posherPresent(s);
 if(o.kind==='wardPosher')return delivered(s);
 if(o.kind==='altar')return !s.root.altar;
 if(o.kind==='rootGrip')return !s.root.cooled;
 if(o.kind==='erpin')return !s.court.inside;
 if(o.kind==='hinge')return s.witch.shelf==='standing';
 if(o.kind==='grass')return (!o.extraPatch||!!s.dungeons)&&!s.purse.cut.has(o.id);
 return o.kind!=='rubble'||!s.water.rubble;
}
// Keep the single touch slot. Save the larger serving when only one heart is missing.
export const quickFood=s=>s.orchard.count&&(!s.purse.bun||maxHealth(s)-s.hp<=1)?'apple':'bun';
export function snack(s,food=quickFood(s)){
 const ate=food==='apple'?eatApple(s,cue):eatBread(s,cue);
 if(ate)rememberSnack(s,food==='apple'?'apple':'bun');
 return ate;
}
export const buySupply=(s,item)=>s.intro>=PROLOGUE.length&&s.clock>=s.recoveryUntil&&purchaseSupply(s,item,cue);
const defaultSpawn={witch:START.p,hub:{x:2,y:8},bakery:{x:12,y:12},works:{x:12,y:2},entry:{x:12,y:11},cache:{x:4,y:12},gallery:{x:5,y:8},falls:{x:21,y:10},lake:{x:21,y:10},hearth:{x:7,y:14},foot:{x:21,y:9},refuge:{x:12,y:12},ashmarket:{x:3,y:10},stackroom:{x:4,y:11},witchCourt:{x:4,y:10},belfry:{x:12,y:13},reedgate:{x:3,y:10},watchmere:{x:3,y:9},dyeYard:{x:6,y:3},loomhouse:{x:5,y:12},hedgepath:{x:20,y:10},palaceGarden:{x:12,y:13},throneHall:{x:12,y:13},sunPorch:{x:4,y:11},nave:{x:12,y:13},rootCellar:{x:12,y:13},rootLift:{x:4,y:10},emberway:{x:4,y:10},heartwell:{x:12,y:13}};

export function progress(s){
 // A confirmed pin hit survives a reload during the falling animation. Save
 // its settled latch; live geometry still waits for the original PIN_FALL.
 const pinReleased=Number.isFinite(s.pinAt),revealed=[...s.revealed],urosState=packUros(s);
 if(pinReleased&&!s.revealed.has('entry'))revealed.push('entry');
 // A crossing can briefly share a tile with the guard. Until both feet
 // are clear, a reload must return to the last unoccupied footprint.
 const crossing=s.veilRush?.home&&!s.veilRush.until;
 const savedFoot=s.leap||(crossing?s.veilRush.home:s.p);
 return {v:1,...(s.expedition?{expedition:{...s.expedition}}:{}),...packCargo(s.cargo),...(s.dungeons?{dungeons:packDungeons(s.dungeons),...(s.relicBoss?.hp?{relicBossHp:s.relicBoss.hp,relicBossState:packRelicBoss(s)}:{})}:{}),scene:s.scene,checkpoint:{...s.checkpoint},p:{...savedFoot},face:s.face,owned:[...s.owned],equipped:s.equipped,previous:s.previous,...(s.quickPair?{quickPair:[...s.quickPair]}:{}),intro:s.intro,lanternOn:s.lanternOn,litLamps:[...s.litLamps],
  upgrades:[...s.upgrades],...packCharms(s),...packSpirit(s),...packPromises(s),...packWatch(s),...packGauntlet(s),secrets:packSecrets(s.secrets),patrolDown:[...s.patrolDown],...(s.latches.has('main')&&!s.latches.has('practice')?{bridgeFolded:true}:{}),
  ...(s.scene==='watchmere'&&s.foes.some(e=>e.warden&&e.hp>0)?{wardenHp:s.foes.find(e=>e.warden&&e.hp>0).hp}:{}),
  latches:[...s.latches],heard:[...s.heard],seen:[...s.seen],roads:[...s.roads],revealed,trails:packTrails(s.trails),returned:s.returned,archive:{...s.archive},rig:{...s.rig,open:s.rig.open||pinReleased},water:{...s.water},earth:packGeology(s.earth),drying:{...s.drying},witch:packRigging(s.witch),veil:{...s.veil},seams:s.seams.map(path=>path.map(p=>({...p}))),thread:s.thread?.map(p=>({...p}))??null,worn:s.worn,court:{...s.court},root:{...s.root},relief:{...s.relief},battleHp:s.uros?.hp||null,...(urosState?{urosState}:{}),guardianHp:s.scene==='lake'?s.foes.find(e=>e.id===SLUICE_STONE&&e.hp>0)?.hp??null:null,purse:packProvisions(s.purse),...packOrchard(s.orchard),hp:s.hp,cleared:[...s.cleared],...packSupport(s)};
}
// Only the persisted campaign passes through here. Preserve completed
// rewards (including max HP), but retire old room and checkpoint links.
export function loadCampaign(raw){
 const retired=id=>typeof id==='string'&&id.startsWith('relic-staff-');
 const returning=raw?.v===1&&retired(raw.scene);
 const saved=returning?{...raw,scene:'witch',p:{x:11,y:8},checkpoint:{x:11,y:8},face:'up',
  intro:PROLOGUE.length,relicBossHp:undefined,relicBossState:undefined}:raw;
 const s=game(saved,{campaign:true});
 for(const rooms of [s.seen,s.revealed])for(const id of rooms)if(retired(id))rooms.delete(id);
 if(returning)cue(s,has(s,'staff')?'겨우살이　“지팡이는 잘 챙겼네. 동쪽 들길로 가면 에르피엔이야.”':'겨우살이　“버터, 여기야. 지팡이를 받아 줘.”',5);
 return s;
}
export function game(raw,{campaign=false}={}){
 const data=raw?.v===1?raw:{};
 const expedition=campaign||!!data.expedition;
 const dungeons=expedition||data.dungeons?restoreDungeonProgress(data.dungeons):null;
 const owned=[];
 for(const {id} of TREASURES){if(!Array.isArray(data.owned)||!data.owned.includes(id))break;owned.push(id);}
 const upgrades=refinements(data.upgrades,owned),secrets=secretState(data.secrets,owned,upgrades);
 const earth=geology(data.earth,owned.includes('sword')||data.scene==='hearth'||Array.isArray(data.seen)&&data.seen.includes('hearth'));
 const water=waterworks(data.water,owned),witch=rigging(data.witch,owned);
 // Migration is one-way. Once an expedition is saved, representing a later
 // treasure in the inventory cannot substitute for operating an earlier lock.
 if(!data.expedition&&owned.includes('rope'))water.rubble=true;
 if(!data.expedition&&owned.includes('shroud')){witch.ties.add('reeds');witch.ring=true;}
 const veil=tailoring(data.veil,owned,witch.ring);
 if(!data.expedition&&owned.includes('crown'))veil.reached=veil.latch=true;
 retainOldPassage(data,owned,veil,p=>!data.expedition&&floor(SCENES.watchmere,p)&&!propAt(SCENES.watchmere,p)&&(p.x!==10||data.worn===true&&data.equipped==='shroud'));
 const court=audience(data.court,owned),root=roots(data.root,owned,court,witch);
 const latches=known(data.latches,owned.includes('bow')?['practice','main',...(secrets.found.has('bow')?['secretBow']:[])]:[]);
 // Older saves could omit the winch latch even though reaching the gate required it.
 const tookChute=data.bridgeFolded===true&&data.trails?.oreChute===true;
 if(latches.has('main')&&!tookChute)latches.add('practice');
 const oldPalace=owned.includes('rope')||data.scene==='witchCourt'||Array.isArray(data.seen)&&data.seen.includes('witchCourt');
 const archive=archiveState(data.archive,oldPalace,owned);
 const rig=rigState(data,owned.includes('bow'));
 if(!latches.has('main'))rig.freight=false;
 let scene=(owned.length||dungeons&&SCENES[data.scene]?.relicDungeon?.id==='staff')&&Object.hasOwn(SCENES,data.scene)?data.scene:START.scene;
 // The old western approach to the throne's guard now sits beyond a
 // crown shutter. Bring pre-gift visitors back inside the hall, retaining
 // their visited rooms, actual seals and defeated patrols.
 if(expedition&&scene==='relic-crown-west'&&!owned.includes('crown'))scene='relic-crown-hall';
 if(scene==='netiStore'&&!rig.compass)scene='netiHut';
 if((scene==='netiCave'||scene==='netiHut')&&!rig.docked)scene='cache';
 if((scene==='serviceHall'||scene==='gallery'&&!expedition)&&!owned.includes('bow'))scene='cache';
 if((scene==='lake'||scene==='hearth'||CAVES[scene])&&!owned.includes('bow'))scene='falls';
 if((scene==='hearth'||CAVES[scene])&&!water.spring)scene='lake';
 if(['refuge','ashmarket','stackroom','witchCourt','belfry','dispensary'].includes(scene)&&!water.rubble)scene='witch';
 if(archiveRooms.has(scene)&&!water.rubble)scene='witch';
 if(scene==='firstLeaf'&&(!archive.water||!archive.print))scene='archiveHall';
 if(scene==='witchCourt'&&archive.clasps!==3)scene='stackroom';
 if(scene==='belfry'&&!owned.includes('rope')&&(!expedition||archive.clasps!==3))scene=archive.clasps===3?'witchCourt':'stackroom';
 if(['watchmere','dyeYard','loomhouse'].includes(scene)&&!witch.ring)scene='reedgate';
 if(scene==='hedgepath'&&!veil.latch)scene='hub';
 if(scene==='sunPorch'&&!expedition&&!owned.includes('crown'))scene='throneHall';
 if(scene==='heartwell'&&!root.crossed)scene='emberway';
 if(scene==='emberway'&&!witch.ties.has('rootspan'))scene='rootLift';
 if(scene==='rootLift'&&!root.cooled)scene='rootCellar';
 if(scene==='rootCellar'&&!root.altar)scene='nave';
 if(scene==='palaceGarden'||scene==='throneHall')court.inside=true;
 if(secretId(scene)&&!owned.includes(secretId(scene)))scene=START.scene;
 const fresh=expedition&&raw?.v!==1;
 const map=SCENES[scene],spawn=fresh?{x:14,y:9}:map.spawn??defaultSpawn[scene];
 const savedPoint=scene===data.scene&&Number.isInteger(data.p?.x)&&Number.isInteger(data.p?.y)?data.p:null;
 const p=savedPoint&&floor(map,savedPoint)?{...savedPoint}:null;
 const cleared=clearedFoes(data.cleared),patrolDown=patrolDefeats(data.patrolDown,cleared),vitality=maxHealth({cleared,dungeons,root});
 const cargo=restoreCargo(data.cargo);
 const trails=trailState(data.trails,latches.has('main')&&data.returned===true);
 const validDrop=(id,at)=>{
  const prop=propAt(SCENES[id],at);
  // A destroyed post is the same floor used by walking after resume. Keep an
  // earned pickup there; standing posts and other occupied cells still reject it.
  const ground=!prop||prop.ground===true||prop.kind==='grass'||prop.kind==='shoveBarrier'&&!activeProp({scene:id,trails},prop);
  return floor(SCENES[id],at)&&ground&&(id!=='switchyard'||batteryInReach(at,trails));
 };
 const s={scene,cargo,dungeons,expedition:expedition?restoreExpedition(data,owned,root,witch):null,p:p??{...spawn},upgrades,secrets,patrolDown,face:fresh?'right':validFace(data.face)?data.face:START.face,owned,equipped:owned.includes(data.equipped)?data.equipped:owned[0]??null,
  intro:owned.length?PROLOGUE.length:Math.max(0,Math.min(PROLOGUE.length,Number.isInteger(data.intro)?data.intro:0)),
  lanternOn:owned.includes('staff')&&data.lanternOn!==false,litLamps:restoreLamps(data.litLamps),
  latches,heard:known(data.heard,Object.keys(TRANSMISSIONS)),seen:known(data.seen,Object.keys(SCENES)),revealed:known(data.revealed,Object.keys(SCENES)),
  archive,returned:latches.has('main')&&data.returned===true,clock:0,revision:0,notice:0,message:'',messageUntil:0,doorUntil:-1,
  motion:null,turn:null,strides:0,walkEnded:-1,dashLeft:0,dashFace:null,buffer:null,dashReady:0,shotReady:0,attackReady:0,melee:null,finisher:null,dodge:null,recoveryUntil:0,flashUntil:0,castAt:-5,shotAt:-5,pickupAt:-8,events:[],
  water,earth,relief:reliefState(data.relief,witch,owned.includes('sword')),drying:dryingLine(data.drying),railMove:null,glide:null,slabTurnUntil:0,witch,tether:null,veil,court,root,rig,trails,thread:null,worn:owned.includes('shroud')&&(data.equipped==='shroud'||!!(dungeons&&map.relicDungeon?.id==='shroud'&&map.relicDungeon.part==='boss'&&!dungeons.cleared.has('shroud')))&&data.worn===true,orchard:restoreOrchard(data.orchard,SCENES),purse:provisions(data.purse,cleared,validDrop,rig.freight?FREIGHT_PAY:0,archive.stair,!!dungeons,stoneCapacity({cargo})),hp:Number.isInteger(data.hp)&&data.hp>0?Math.min(data.hp,vitality):vitality,cleared,immuneUntil:0,checkpoint:{...spawn}};
 s.watchRecord=watchRecord(owned.includes('staff')?data.breadWatch:null);
 s.gauntletRecord=gauntletRecord(gauntletReady(s)?data.gauntlet:null);
 if(metSpirit(s,data.spirit))s.spirit=data.spirit;
 if(dungeons)s.charms=restoreCharms(data.charms,recordedGold(s.purse,rig.freight?FREIGHT_PAY:0)-s.purse.gold);
 // Older saves retain their equipped tool. Put the last other acquired treasure in the return slot.
 secretEntry(s);
 s.quickPair=readPair(data.quickPair,owned);
 rememberMember(s,s.equipped);
 s.previous=owned.includes(data.previous)&&data.previous!==s.equipped?data.previous:owned.findLast(id=>id!==s.equipped)??null;
 s.pending=null;s.pinAt=null;s.bridgeAt=null;s.cart=null;s.cartRest=null;s.leap=null;s.inFlight=null;s.slingFace=s.face;
 s.guardianHp=scene==='lake'&&Number.isInteger(data.guardianHp)&&data.guardianHp>0&&data.guardianHp<=SLUICE_HP?data.guardianHp:null;
 s.wardenHp=scene==='watchmere'&&Number.isInteger(data.wardenHp)&&data.wardenHp>0&&data.wardenHp<=WARDEN_HP?data.wardenHp:null;
 s.roads=known(data.roads,CONNECTIONS.map(([a,b])=>roadKey(a,b)));
 if(!Array.isArray(data.roads)){
  // These were the only inter-region entrances on the original linear route.
  for(const [seen,a,b] of [['hub','witch','hub'],['works','hub','works'],['entry','works','dig']])if(s.seen.has(seen))s.roads.add(roadKey(a,b));
 }
 if(savedPoint&&!p&&map.solidCells?.some(([x,y])=>same(savedPoint,{x,y}))){
  // Only search through the changed footprint. Keep a resumed player on the
  // nearest legal paving without crossing a lock or moving to another region.
  const queue=[savedPoint],seen=new Set();
  for(let i=0;i<queue.length;i++){
   const cell=queue[i];
   if(!blocked(s,cell)&&!doorAt(map,cell)){s.p={...cell};break;}
   if(!map.solidCells.some(([x,y])=>same(cell,{x,y})))continue;
   for(const d of [[0,1],[-1,0],[1,0],[0,-1]]){
    const q=shift(cell,...d),key=q.x+','+q.y;
    if(!seen.has(key)){seen.add(key);queue.push(q);}
   }
  }
 }
 restorePassage(s,map.relicDungeon,!data.expedition);
 resumeRelay(s,map.relicDungeon);
 enterRelicRoom(s,map,data.relicBossHp,data.relicBossState);
 if(p&&blocked(s,s.p)&&(cargoSolid(s,p)||propAt(map,p)?.fieldEdge||[...SEAMSTRESSES,'roadSign','grass','shoveBarrier','passStone','passRoller','insulator','breadCart','breadWrap','coinChest','clothDrum','dyeScreen','dyeVat','selvageClamp','shearsBench','loomPedal','leafSocket'].includes(propAt(map,p)?.kind)||scene==='rootLift'&&propAt(map,p)?.kind==='rootStump'||scene==='secretCrown'&&propAt(map,p)?.kind==='secretSocket'||screenSolid(s,p)||aidSolid(s,p)||prismSolid(s,p))){
  const clear=Object.values(DIRECTIONS).map(dir=>shift(p,...dir)).find(q=>!blocked(s,q)&&!doorAt(map,q));
  if(clear)s.p=clear;
 }
 // Legacy halls used to let Butter walk right up to the east door.
 // A newly introduced wall must never leave her or her respawn point
 // stranded on the far side of an unopened passage.
 const unsafe=at=>blocked(s,at)||behindThicket(s,at)||
  unsafeRelicLanding(s,map.relicDungeon,at)||
  s.scene==='gallery'&&!has(s,'bow')&&at.x>SPAN.left||
  s.expedition&&s.scene==='belfry'&&!has(s,'rope')&&at.y<=6||
  s.expedition&&s.scene==='rootLift'&&!s.witch.ties.has('rootspan')&&at.x>=15||
  s.expedition&&s.scene==='emberway'&&!s.root.crossed&&at.x>=THROAT.east||
  s.expedition&&s.scene==='watchmere'&&at.x>=10&&(!has(s,'shroud')||wardenPending(s))||
  s.expedition&&s.scene==='reedgate'&&!s.witch.ties.has('reeds')&&at.x>=15||
  s.scene==='entry'&&at.y<6&&!s.latches.has('main');
 if(unsafe(s.p))s.p={...spawn};
 const cp=data.checkpoint;
 if(scene===data.scene&&Number.isInteger(cp?.x)&&Number.isInteger(cp?.y)&&!unsafe(cp)&&!doorAt(map,cp))s.checkpoint={x:cp.x,y:cp.y};
 else if(scene==='falls'&&s.p.x<=11)s.checkpoint={x:2,y:6};
 else if(scene==='ashmarket'&&s.p.x>=19)s.checkpoint={x:21,y:6};
 else if(scene==='belfry'&&s.p.y<=6)s.checkpoint={x:12,y:4};
 s.seams=finishedSeams(data.seams,veil.stitches);s.thread=restoreThread(data.thread,s);resetArchive(s);resetCourt(s);prepareWatch(s);rootEntry(s);enterUros(s,data.battleHp,data.urosState);populateField(s);if(scene===data.scene)restoreSupport(s,data.supportSpent);s.seen.add(scene);
 unpackPromises(s,data.promises);
 return s;
}
export function nextIntro(s,skip=false){
 if(s.intro>=PROLOGUE.length)return;
 s.intro=skip?PROLOGUE.length:s.intro+1;s.revision++;
 if(s.intro===PROLOGUE.length)cue(s,'겨우살이　“버터… 여기야. 무너진 입구 옆으로 와 줄래?”',5);
}
function finishHandoff(s){
 if(s.clock-s.pickupAt>=2)return;
 const gift=s.events.findLast(e=>e.type==='acquire');
 if(gift)gift.stowed=true;
}
function releaseTool(s){
 if(s.lastMelee?.pullStep)delete s.lastMelee.pullStep;
 s.lining=null;
 cancelHook(s);
 if(s.motion?.tiedTargets)delete s.motion.tiedTargets;
 if(!s.veilRush?.home||s.veilRush.until)s.veilRush=null;
 if(s.dashTargets?.size)s.dashTargets.clear();
 cancelRopeLoot(s);
 cancelMeleeFollow(s);
 finishHandoff(s);
 s.tether=null;s.buffer=null;s.turn=null;s.focus=false;if(s.melee?.weapon==='sword')s.melee=null;breakShroud(s);
}
export function equip(s,id){
 if(!has(s,id))return false;
 if(s.equipped===id)return true;
 // A fast second thumb can change equipment before a walking foot
 // lands. Only a deliberate X on the cloth may pass to a cord. Never
 // execute a pending puzzle action or grant hidden movement on the way.
 const folded=!s.motion?.exit&&!s.motion?.impact&&!s.motion?.dash&&
  s.buffer?.item==='shroud'&&!s.buffer.at&&!s.buffer.thenDash&&!s.buffer.follow&&
  s.buffer.pressedAt>=s.castAt+.3&&s.clock>=s.attackReady;
 const passing=s.dungeons&&s.equipped==='shroud'&&id==='rope'&&(s.worn||folded)&&
  !s.thread&&!s.uros?.hp&&!s.relicBoss?.hp&&s.foes.some(e=>e.hp&&!e.sentry&&!e.warden&&!e.guardian);
 if(passing&&!s.worn)s.castAt=s.buffer.pressedAt;
 releaseTool(s);
 if(passing)s.lining={scene:s.scene,start:s.clock,until:s.clock+1.65,hp:s.hp};
 s.previous=s.equipped;
 s.equipped=id;rememberMember(s,id);s.revision++;return true;
}
export function previousTreasure(s){
 const id=swapTarget(s);return id?equip(s,id):false;
}
export function cycle(s){if(s.owned.length)equip(s,s.owned[(s.owned.indexOf(s.equipped)+1)%s.owned.length]);}
function receive(s,id){
 if(has(s,id))return;
 if(id!=='staff'&&s.dungeons&&!SCENES[s.scene].relicDungeon){
  enter(s,relicEntry(id));return;
 }
 const source=nearby(s);
 const from=source?{x:source.x,y:source.y,face:towards(s.p.x-source.x,s.p.y-source.y)}:null;
 if(SCENES[s.scene].relicDungeon)s.dungeons.earned.add(id);
 s.owned.push(id);if(id==='staff'&&s.dungeons)setLantern(s,true);equip(s,id);s.pickupAt=s.clock;
 const dungeonGift=SCENES[s.scene].relicDungeon?.part==='treasure'?{sword:'화로에 놓인 이프리트의 검을 두 손으로 들었다. 낯선 자의 활이 검의 무게를 덜어 준다.',rope:'말려 있던 밧줄이 손목에 감겼다. 이프리트의 검이 밧줄의 쇠약을 막아 준다.',shroud:'세 유령의 바느질 자국이 남은 수의를 어깨에 둘렀다. 밧줄이 천의 부작용을 붙잡아 준다.',crown:'에르핀이 맡긴 왕관을 받침대에서 들어 올렸다. 지팡이의 어둡던 빛도 맑게 돌아온다.'}[id]:null;
 event(s,'acquire',{id,from,side:source&&source.x>s.p.x?-1:1});cue(s,dungeonGift??{staff:'겨우살이　“이건 마카샤의 지팡이야. 그… 우로스는 내가 꺼내 버렸어. 나머지 다섯 보물도 모아야 해. 버터, 도와줄래?”',bow:'버터가 나무 고무줄총을 집어 들었다. 초대 인간이 엘드르에게 장난치려고 만든 낯선 자의 활이다.',sword:'이프리트　“하핫! 이 몸의 검을 빌려주지! 우로스한테… 한 방 제대로 보여 주라고!”',rope:'벨리타　“무사했구나, 버터여. 이 밧줄은 그대에게 맡기마. 돌아오는 길에도 놓지 말거라.”',shroud:'베루　“겨우 한 벌 됐다… 빌려줄게. 올이 풀리면 꼭 나한테 가져와.”',crown:s.court.met?'에르핀　“어? 버터였어?! 아까 케이크 배달 왔냐고 한 게 너였구나! 자, 내 왕관! 잘 부탁해!”':'에르핀　“버터! 이제 얼굴이 제대로 보이잖아! 이 왕관, 네가 좀 맡아 줘. 꼭 잘 써야 해!”'}[id],id==='staff'||id==='crown'||id==='bow'?6.6:4.4);
}
function pushStoreroomDoor(s){
 if(s.rig.compass)return;
 s.rig.compass=true;s.revision++;event(s,'storeDoorPush',{life:.65});
 cue(s,'잠금쇠는 이미 풀려 있다. 버터가 어깨로 밀자 나무문이 스르륵 열린다.');
}
export function gateOpen(s,at=s.clock){
 const gate=SCENES[s.scene].gate;
 if(!gate)return false;
 if(s.latches.has(gate.id))return true;
 if(!SCENES[s.scene].secret&&s.rig.open&&!returnLineTaut(s))return false;
 return (!s.motion&&same(s.p,gate.plate))||at<=s.doorUntil;
}
export function exitLocked(s,door){
 if(s.gauntlet)return true;
 if(equipmentLock(s,door))return true;
 if(s.expedition&&s.scene==='lake'&&door.to==='hearth'&&!freeWater(s,'hearth'))return true;
 const room=SCENES[s.scene].relicDungeon;
 if(room?.part==='boss'&&s.relicBoss?.hp&&s.relicBoss.round>0&&!door.relicVictory)return true;
 if(s.expedition&&room){
  if(door.collector){
   if(!collectorOpen(s,door.collector))return true;
  }else if(room.passage&&door.relicKey&&door.needs&&!passageOpen(s,room))return true;
  if(door.relicBack&&s.dungeons.earned.has(room.id)&&!relicPracticeReady(s,room)&&!passageOpen(s,room))return true;
 }
 if(door.relicShortcut&&s.dungeons&&!s.dungeons.seals.has(room.id+'-east'))return true;
 if(room?.id==='staff'&&room.part==='entry'&&door.relicKey&&!has(s,'staff'))return false;
 if(door.relicWing&&s.dungeons&&!s.dungeons.seals.has(room.id+'-'+door.relicWing))return true;
 if(door.relicGuard&&s.dungeons&&!relicGuardsClear(s,room.id))return true;
 if(door.relicPractice&&s.dungeons&&!relicPracticeReady(s,room))return true;
 if(door.relicAntechamber&&(relicSealed(s,room)||s.dungeons&&(!has(s,room.id)||!s.dungeons.keys.has(room.id))))return true;
 if(door.relicKey&&s.dungeons&&!s.dungeons.keys.has(room.id))return true;
 if(door.relicRetreat&&s.dungeons?.earned.has(room.id)&&!relicRoomCleared(s,room))return true;
 if(door.relicSeal&&(relicSealed(s,room)||s.dungeons&&(!has(s,room.id)||!s.dungeons.keys.has(room.id)||!s.dungeons.master.has(room.id)))||door.relicVictory&&!relicRoomCleared(s,room))return true;
 if(door.secret&&!s.secrets.found.has(door.secret))return true;
 if(door.secretReturn&&!s.upgrades.has(door.secretReturn))return true;
 if(door.sentry&&!sentryGateOpen(s))return true;
 if(door.archive&&!archiveOpen(s,door.archive))return true;
 if(door.aid&&!clinicStairOpen(s))return true;
 if(door.yard&&s.trails.contacts!==3)return true;
 if(door.freight&&freightLift(s)<1||door.rig&&!s.rig[door.rig])return true;
 if(door.rig==='docked'&&excavationDrive(s).lift<1)return true;
 if(door.rig==='compass'&&compassOpening(s)<1)return true;
 if(door.trace&&!s.rig.open)return true;
 if(door.root==='retreat'&&retreatOpening(s)<1)return true;
 return !!((door.latch&&!s.latches.has(door.latch))||(door.water&&sluiceLift(s,door.water)<1)||(door.witch&&!s.witch[door.witch])||(door.veil&&!s.veil[door.veil])||(door.court&&!s.court[door.court])||(door.root&&!s.root[door.root])||(door.trail&&!s.trails[door.trail])||(door.bridge&&!s.witch.ties.has(door.bridge)));
}
function worldBlocked(s,p,arrival,jumping,airborne){
 const map=SCENES[s.scene],prop=propAt(map,p);if(!floor(map,p)||briars(s,p)||cargoSolid(s,p)||relicBlocks(s,map,p,jumping,airborne)||prop&&prop.kind!=='grass'&&activeProp(s,prop)||cragSolid(s,p)||archiveSolid(s,p)||looseGround(s,p)||screenSolid(s,p)||aidSolid(s,p)||yardSolid(s,p)||trailSolid(s,p,jumping,airborne)||mineBlocked(s,p,jumping,airborne)||waterSolid(s,p,jumping,airborne)||witchSolid(s,p)||wardAt(s,p)||rootsSolid(s,p,jumping,airborne)||forkSolid(s,p)||prismSolid(s,p)||secretSolid(s,p,jumping))return true;
 if(map.gate&&same(map.gate.p,p)){
  if(!gateOpen(s,arrival))return true;
  if(s.expedition&&map.gate.id==='main'&&!s.latches.has('main')&&
   (!jumping||!has(s,'bow')||!returnLineTaut(s)))return true;
 }
 if(wheelBarrier(s,p))return true;
 const door=doorAt(map,p);return !!door&&exitLocked(s,door);
}
export function blocked(s,p,arrival=s.clock,jumping=false){return worldBlocked(s,p,arrival,jumping,s.leap);}
// Use the same walls, props and locks. Only the authored gaps that already
// admit an airborne crossing stop being cover; this never changes walking
// support or invents a leap/position in the live state.
export function projectileBlocked(s,p){return worldBlocked(s,p,s.clock,true,true);}
function populateField(s){
 const map=SCENES[s.scene];enterField(s,p=>{
  // Keep the authored arrivals visibly clear of uncut plants. Walking and
  // pursuit may subsequently part them without moving an old saved patrol.
  const prop=propAt(map,p);return blocked(s,p)||!!doorAt(map,p)||prop?.kind==='grass'&&activeProp(s,prop);
 });
}
export function takeOuting(s,to){
 const door=outingDoor(s,to);
 if(!door)return false;
 enter(s,door);
 // This caller is the paused book, outside the movement loop.
 s.sceneChanged=false;
 cue(s,SCENES[s.scene].name,1.75);
 return true;
}
function enter(s,door){
 interruptFinisher(s);
 const first=!s.seen.has(door.to);
 const origin=SCENES[s.scene].region,destination=SCENES[door.to].region;
 const back=SCENES[door.to].exits.find(e=>e.to===s.scene&&same(alongPassage(e,-1),door.arrive));
 if(!door.outing&&!travelTrail(s,s.scene,door.to)&&origin!==destination)s.roads.add(roadKey(origin,destination));
 s.scene=door.to;regrowGrass(s,SCENES[s.scene]);s.p={...door.arrive};s.seen.add(s.scene);s.revision++;
 if(validFace(door.arriveFace))s.face=door.arriveFace;
 else if(back)s.face=({up:'down',right:'left',down:'up',left:'right'})[back.face];
 s.doorUntil=first&&door.to==='entry'?s.clock+DOOR_SECONDS:-1;s.flashUntil=0;s.events=[];s.dashLeft=0;s.buffer=null;
 s.sceneChanged=true;s.aimedEnd=null;s.dodge=null;s.hook=null;s.gathered=null;s.veilRush=null;s.gleam=null;s.lining=null;s.hookReady=0;s.dashTargets=null;s.glide=null;s.turn=null;s.walkEnded=-1;s.tether=null;s.cart=null;s.cartRest=null;s.pending=null;s.leap=null;s.pinAt=null;s.bridgeAt=null;s.inFlight=null;s.shotAt=-5;s.melee=null;s.lastMelee=null;
 s.thread=null;resetArchive(s);resetCourt(s);prepareWatch(s);rootEntry(s);enterUros(s);secretEntry(s);
 if(aidSolid(s,s.p)){
  const arrivalMap=SCENES[s.scene],clear=Object.values(DIRECTIONS).map(dir=>shift(s.p,...dir)).find(p=>!blocked(s,p)&&!doorAt(arrivalMap,p));
  if(clear)s.p=clear;
 }
 enterRelicRoom(s,SCENES[s.scene]);s.relicRun=null;
 s.checkpoint={...s.p};renewPatrol(s,s.scene);populateField(s);
 if(door.outing)return;
 if(s.scene==='palaceGarden')s.court.inside=true;
 if(door.finish&&!s.returned){
  s.returned=true;event(s,'wheelWake',{life:2.5});cue(s,'돌진으로 시간문을 뚫자 멎었던 물레가 돌아간다. 폭포 소리가 들린다.',3.2);return;
 }
 if(SCENES[s.scene].relicDungeon){cue(s,SCENES[s.scene].name,2);return;}
 if(first&&secretId(s.scene)){cue(s,secretObservation(s),4.2);return;}
 const region=SCENES[s.scene].region;
 if(first&&isDark(s.scene)&&!s.lanternOn){cue(s,'등불 너머는 어둡다. 지팡이의 불을 켜면 주변을 밝힐 수 있다.',4);return;}
 if(first&&s.scene==='netiHut'){cue(s,'엘드르와 초대 인간이 함께 지내던 집이다. 버터가 까치발을 들어야 식탁 위가 보인다.',5.5);return;}
 if(first&&s.scene==='archiveHall'){cue(s,'겨우살이　“저 안에… 내가 펼친 책이 있어. 아직도 타고 있네.”',4.4);return;}
 if(first&&s.scene==='firstLeaf'){cue(s,'겨우살이　“저 책이야. 그… 손을 뗐는데도 혼자 책장을 넘겼어.”',4);return;}
 // The pier is shared with a patrol. Save the marsh conversation for
 // the quiet landing beyond the plank, outside the eye curtain.
 if(s.expedition&&s.scene==='reedgate'){cue(s,SCENES[s.scene].name,1.7);return;}
 if(TRANSMISSIONS[region]&&!s.heard.has(region)&&!SCENES[s.scene].trail){
  s.heard.add(region);
  if(s.scene==='entry')cue(s,SCENES[s.scene].name,1.7);
  else cue(s,'겨우살이　“'+TRANSMISSIONS[region]+'”',5.6);
 }else{cue(s,SCENES[s.scene].name,1.7);}
}
function lockedText(s,p){
 const room=SCENES[s.scene].relicDungeon;
 if(hallBarrier(s,room,p))return passageNote(s,room);
 if(room?.part==='practice'&&room.id==='shroud'&&same(room.device.hazard[0],p))return '발이 닿자 눈이 떴다. 천 아래로는 시선이 닿지 않는다.';
 if(briars(s,p))return has(s,'staff')?'꽃망울 속에 지팡이 불빛이 비친다.':'가시 사이로 하얀 꽃망울이 보인다. 겨우살이가 든 등불과 같은 빛이다.';
 const seal=propAt(SCENES[s.scene],p);if(seal?.kind==='secretSeal'&&!s.secrets.found.has(seal.secret))return SECRET_CLUES[seal.secret].observation;
 if(secretSolid(s,p))return secretObservation(s);
 const door=doorAt(SCENES[s.scene],p);
 if(wheelBarrier(s,p))return '물레가 멎었다. 빗장에 달린 시계에서 쇠사슬이 땅속으로 이어진다.';
 if(door?.water==='rubble')return rubbleNote(s);
 if(s.scene==='lake'&&door?.to==='hearth')return '불꽃 무늬가 새겨진 물막이다. 머리 위쪽에서 쇠줄이 팽팽하게 당겨진다.';
 if(s.scene==='entry'&&door?.to==='gallery')return '접힌 계단 끝이 정비교의 손잡이에 매달렸다.';
 if(s.expedition&&s.scene==='gallery'&&gapAt(p))return p.y===SPAN.lane?'틈 양쪽에 같은 깃털이 새겨져 있다.':'발밑이 부서져 내린다. 맞은편에 황동 테두리를 두른 턱이 보인다.';
 if(s.scene==='gallery'&&door?.to==='netiStore')return '나무문 너머에 커다란 살림살이가 보인다. 빗장은 집 안쪽에 있다.';
 if(door?.secretReturn)return '계단의 빗장이 안쪽 보물 받침대와 이어져 있다.';
 if(door?.relicBack)return '받침대가 올라오며 계단이 접혔다. 옆방에서 바람이 불어온다.';
 if(door?.collector)return '유리잎 뒤로 빛이 지나는 홈이 있다.';
 if(door?.relicKey&&door.needs&&!has(s,door.needs)&&s.dungeons?.keys.has(door.needs))return '서쪽 회랑 너머에 있는 보물이 이 문과 짝을 이룬다.';
 if(door?.relicKey)return '상자에 든 작은 열쇠로 여는 문이다.';
 if(door?.relicWing)return '장치에서 이어진 선이 이 문의 자물쇠까지 닿는다.';
 if(door?.relicGuard)return '방 안의 문지기와 연결된 자물쇠다.';
 if(door?.relicPractice)return '귀환로 안쪽의 장치에 걸린 빗장이다.';
 if(door?.relicAntechamber)return '양쪽 회랑에서 이어진 문양이 만나는 문이다.';
 if(door?.relicShortcut)return '동쪽 방의 문양과 연결된 빗장이다.';
 if(door?.relicSeal)return '큰 열쇠 구멍이 있다. 전실 안쪽 상자와 모양이 같다.';
 if(door?.relicRetreat)return '보물과 파수꾼의 봉인이 연결되어 있다. 파수꾼을 쓰러뜨리면 샛문이 열린다.';
 if(door?.relicVictory)return '파수꾼과 연결된 빗장이다.';
 if(propAt(SCENES[s.scene],p)?.kind==='passRoller'&&!s.trails.roller)return '비탈 돌판 밑에 칼을 받칠 홈이 있다. 남쪽 좁은 길로 돌아갈 수도 있다.';
 if(door?.archive==='sealed')return '문에 붉은 종이끈이 걸렸다. 문틈 너머에서 두꺼운 책장이 넘어간다.';
 if(door?.archive==='ready')return s.archive.water?'수반에 물이 찼다. 동쪽 벽의 마른 천이 아직 감겨 있다.':s.archive.print?'방화포가 펼쳐졌다. 서쪽 관에는 아직 물소리가 없다.':'문 위에서 파란 관과 감긴 천이 만난다. 각각 옆 회랑으로 이어진다.';
 if(door?.archive==='stair')return '계단이 천장 쪽에 접혀 있다. 위층에 놋쇠 고리가 보인다.';
 if(door?.archive==='water')return '나무쐐기에 눌린 관문이다. 건너쪽 빗물통과 한 줄로 이어져 있다.';
 if(looseGround(s,p))return onSlab(s)?'돌판이 발밑에서 살짝 밀린다. 깃 무늬 곁에 모래가 쓸린 자국이 보인다.':'모래가 깊다. 납작한 돌이나 눌린 발자국은 발을 받쳐 준다.';
 if(door?.trail==='oreChute')return '광석을 쏟던 통로다. 금이 간 널빤지가 가로막고 있다.';
 if(door?.trail==='breach'&&!has(s,'sword'))return '굴 문턱에 이프리트의 검이 들어맞을 만한 홈이 파여 있다.';
 if(door?.trail==='breach'&&!s.trails.breach)return '고개 쪽에서 느슨한 돌이 굴을 막고 있다. 정령산 기슭에서 밀면 움직일 것 같다.';
 if(s.scene==='gallery'&&door?.latch==='practice')return '계단 앞 발판이 접혀 있다. 매달린 쇠줄이 정비교 손잡이까지 이어진다.';
 if(door?.aid)return s.scene==='dispensary'?'이쪽에서 계단 빗장을 들어 올릴 수 있다.':'계단 빗장이 약방 안쪽에 걸려 있다. 작은 약병 그림이 등잔에 매달렸다.';
 if(door?.yard||yardSolid(s,p))return '철교 아래로 물이 흐른다. 검수반에서 이쪽으로 전선 두 가닥이 뻗어 있다.';
 if(door?.rig==='docked')return '갱도 빗장에서 나온 쇠줄이 하역장 저울에 걸려 있다.';
 if(door?.sentry)return '정비반의 경보등이 붉다. 셔터 옆 전선이 드론의 충전대까지 이어진다.';
 if(door?.freight)return s.rig.freight?'저울의 추가 내려가며 승강기의 철창을 끌어올리고 있다.':'승강기 옆 저울이 비어 있다. 지하 분기장에서 광석을 실어 오면 추가 내려간다.';
 if(s.scene==='emberway'&&rootGap(p))return !ashSettled(s)?ashNote:s.expedition?'잿빛 바람이 멎었다. 양쪽 턱의 깃털이 선명하다.':'뜨거운 틈 가장자리만 하얗게 말랐다. 맞은편 흰 턱까지는 활로 닿을 거리다.';
 if(door?.trail==='wicket')return '샛문 위를 가로지른 쇠줄이 화물 수로의 북쪽 둑으로 이어져 있다.';
 if(trailSolid(s,p))return s.scene==='fenroad'?'안개 속에서 등이 푸르게 반짝인다. 물살 아래 디딜 것이 있는 모양이다.':'수로의 철판 석 장이 빠졌다. 맞은편에 황동 턱이 남았다.';
 if(door?.root==='altar')return '제단의 여섯 문양 아래에 계단이 비친다.';
 if(door?.root==='retreat')return s.scene==='nave'?'빗장이 안쪽에서 걸려 있다. 사슬은 지하의 뿌리길까지 이어진다.':s.root.retreat?'사슬이 당겨지며 빗장이 올라가는 중이다.':'사슬이 북쪽 계단의 빗장을 붙들고 있다. 아래쪽 고리에 잘린 줄이 남았다.';
 if(door?.root==='ending')return '붉은 실 너머에 햇빛 한 줄기가 남아 있다.';
 if(door?.court==='glass'||door?.court==='procession')return '문 옆 유리잎이 어둡다. 바닥의 가는 황동 줄이 들어온 쪽으로 이어진다.';
 if(door?.needs==='crown')return '채광 회랑의 문손잡이에 작은 금관 무늬가 있다. 왕좌 쪽에서 유리가 흔들린다.';
 if(door?.bellStair)return '계단에 종 두 개가 걸려 있다. 금빛 줄이 흔들리는 나무판까지 이어진다.';
 if(door?.witch==='ring')return s.expedition&&!s.witch.ties.has('bell')?'작은 종이 한 번 울리고 만다. 마녀 왕궁의 큰 종은 조용하다.':'나무문에서 가는 실이 늘어져 옆에 매달린 작은 종에 닿는다.';
 if(door?.veil==='latch')return s.scene==='hub'?'젖은 나무문 너머로 갈대 냄새가 난다. 빗장은 방죽 쪽에 걸렸다.':'물문은 오른쪽 빗장에 걸렸다.';
 if(wardAt(s,p))return wardenPending(s)?'천막을 지키는 호바깅은 두 번 뛴 뒤 잠깐 쉰다.':'눈동자들이 일제히 버터를 본다. 바닥에 흰 천 자락만 한 그림자가 남았다.';
 if(door?.water==='spring')return '안개 속으로 낮은 바위턱이 이어진다. 가까이서 길을 살펴볼 수 있다. 건너편 선착장에는 나이아가 있다.';
 if(SLUICES[s.scene]&&same(p,SLUICES[s.scene].groove[s.water[s.scene]]))return weightHint(s);
 if(door?.water==='lake'||s.scene==='lake'&&same(p,SLUICES.lake.gate))return '수문 아래 물살이 거세다. 쇠줄이 호숫가 돌추까지 이어져 있다.';
 if(door?.water==='hearth'||s.scene==='hearth'&&same(p,SLUICES.hearth.gate))return '물막이가 내려와 있다. 위쪽 돌추 곁에 받침이 보인다.';
 if(s.scene==='falls'&&fordGap(p))return has(s,'bow')?'흰 돌 양쪽에 깃털 자국이 한 쌍씩 나 있다.':'물살이 세다. 건너편 흰 돌까지 한달음에 가야 한다.';
 if(door?.trace)return '셔터에 걸린 쇠줄이 권양기까지 이어져 있다.';
 if(door?.needs==='staff')return '겨우살이가 입구에서 지팡이를 건네려 한다.';
 if(door?.needs==='rope')return '종각 아래 판자가 흔들린다. 벨리타가 붉은 줄을 감고 있다.';
 if(witchSolid(s,p)){
  if(s.scene==='stackroom')return shelfBlockedText(s,p);
  return '발판 끝의 놋쇠 고리가 둑에 가까워질 때마다 반짝인다.';
 }
 if(door?.needs==='bow')return '틈 너머에 황동못이 박힌 발판이 있다. 오두막 창고의 활이라면 닿을 듯하다.';
 if(door?.latch==='main')return '빗장이 안쪽에서 걸렸다. 지하의 철문과 연결된 사슬이다.';
 if(SCENES[s.scene].gate&&same(SCENES[s.scene].gate.p,p))return s.scene==='entry'?clockNote(s,returnLineTaut(s)):'발판의 불이 다 꺼지자 철문이 닫혔다.';
}
const yieldsToImpact=o=>o?.kind==='shoveBarrier'||o?.kind==='passStone'||o?.kind==='secretSeal'&&o.secret==='bow';
// The same loose objects give way to a shoulder, dash or a real staff contact.
// Heavy rubble, weights and the sword's other mechanisms stay separate.
function strikeLooseObstacle(s,object,cause,face){
 if(object?.kind==='fruitTree')return cause==='dash'&&shakeTree(s,object,cue);
 if(object?.kind==='secretSeal')return cause==='dash'&&discoverSecret(s,object.secret,object,cue);
 if(object?.kind==='passStone'){
  if(!openScree(s,cause))return false;
  cue(s,cause==='staff'?'지팡이가 흰 금을 때리자 갈라진 돌이 양쪽으로 굴러갔다.':'버터가 어깨를 대자 갈라진 돌이 양쪽으로 굴러갔다.');return true;
 }
 if(object?.kind==='shoveBarrier'&&breakBarrier(s,object,cause,face)){
  cue(s,barriers[s.scene].opened);return true;
 }
 return false;
}
function cargoOccupied(s,p){
 return s.foes.some(e=>e.hp>0&&(same(e.p,p)||e.phase==='step'&&same(e.to,p)||e.shove&&same(e.shove.end,p)||
  (e.phase==='strike'||e.phase==='wind')&&e.tip&&same(e.tip,p)));
}
function deliverCargo(s,r){
 if(r===mill){millApple(s,cue);return;}
 if(r===west||r===east){
  const opened=r===west?'울타리가 부서져 위쪽 길이 열렸다.':'동쪽 화물이 하역대에 도착했다.';
  if(!pouch(s.cargo)){cue(s,opened+(r===west?'  강 건너에도 같은 상자가 있다.':'  서쪽 울타리 쪽에 한 상자가 남았다.'),3);return;}
  const gain=s.dungeons?gatherStones(s,STONE_PACK):0;
  cue(s,opened+(s.dungeons?'  짱돌 주머니 확장!  최대 '+stoneCapacity(s)+'개  ·  짱돌 +'+gain:'  하역 완료!'),3.6);
  event(s,'cargoPouch',{at:r.end,life:1.2});return;
 }
 if(!paired(s.cargo)){cue(s,'한쪽 전선에 불이 켜졌다. 맞은편 단자는 아직 어둡다.',2.1);return;}
 const drone=s.foes.find(e=>e.sentry&&e.hp);
 if(drone){
  // Drop the armour before damage; a normal hit otherwise shortens recovery.
  Object.assign(drone,{phase:'resting',tip:null,targets:[],locked:false});
  hurtFoe(s,drone,2,s.face,'collision');
  if(drone.hp)Object.assign(drone,{phase:'resting',since:s.clock,until:s.clock+4});
  event(s,'cargoShort',{at:drone.p,life:.72});
 }
 s.hp=maxHealth(s);
 if(s.dungeons)gatherStones(s,STONE_PACK);
 if(!drone||drone.hp)cue(s,drone?'합선! 드론의 장갑이 열렸다. 체력도 회복됐다.':'두 단자가 연결됐다. 정비실에서 체력과 탄약을 보충했다.',2.7);
}
function moveCargo(s,r,face,dash){
 const move=pushBox(s,r,face,dash,p=>cargoOccupied(s,p),cue);
 if(move?.done)deliverCargo(s,r);
 return move;
}
function startStep(s,face,dash=false,dismount=false,chain=false){
 if(s.hook)return false;
 if(s.finisher||s.intro<PROLOGUE.length||s.clock<s.recoveryUntil||s.motion||!validFace(face))return false;
 if(s.melee?.weapon==='sword'&&!s.melee.hit)return false;
 if(ridingShelf(s))return false;
 if(s.glide){if(s.face!==face){s.face=face;s.revision++;}return false;}
 if(!dismount&&!dash&&onSlab(s)){
  if(face!==s.face){s.face=face;s.slabTurnUntil=s.clock+.23;s.revision++;return false;}
  if(s.clock<s.slabTurnUntil)return false;
 }
 if(turnFacet(s,face))return false;
 const map=SCENES[s.scene],next=shift(s.p,...DIRECTIONS[face]),duration=dash?(s.dashStride??DASH_STEP):chain?CHAIN.stride:WALK_SECONDS*cloakPace(s);
 if(s.face!==face){s.face=face;s.revision++;}
 // On open ground a player can cross a road mouth sideways, then turn out.
 // Take the last half-step to the edge without entering the scenery beyond it.
 const standing=doorAt(map,s.p)??roadVergeAt(map,s.p);
 if(standing&&standing.face===face&&!exitLocked(s,standing)){
  s.motion={from:{...s.p},to:shift(s.p,...DIRECTIONS[face],.5),face,dash,start:s.clock,duration:duration/2,exit:standing};return true;
 }
 if(warpSnag(s,s.p,next)){
  const msg='실이 팽팽해졌다. 금빛 바늘귀까지 얕은 홈이 파여 있다.';
  if(s.message!==msg||s.clock>s.messageUntil){cue(s,msg,2);event(s,'snag',{at:{...s.p}});}
  s.dashLeft=0;return false;
 }
 if(s.scene==='reedgate'&&!s.witch.ring&&onReedBellCord(s,map)&&(face==='up'||doorAt(map,next)?.witch==='ring'))ringReedBell(s,cue);
 if(map.gate&&same(s.p,map.gate.plate))s.doorUntil=s.clock+(map.gate.seconds??DOOR_SECONDS);
 if(blocked(s,next,s.clock+duration,dash)){
  const rail=!s.leap&&cargoAt(s,next);
  if(rail){
   if(dash){
    s.motion={from:{...s.p},to:shift(s.p,...DIRECTIONS[face],.38),face,dash,start:s.clock,duration:.075,impact:rail,cargo:true};
    s.dashLeft=0;return true;
   }
   if(walkBodyInWay(s,s.p,next,.23))return false;
   const move=moveCargo(s,rail,face,false);
   if(!move)return false;
   s.motion={from:{...s.p},to:next,face,dash:false,start:s.clock,duration:move.duration};return true;
  }
  const tree=dash&&!s.leap&&fruitTrees(map).find(t=>same(t,next));
  const obstacle=tree||propAt(map,next);
  if(tree||yieldsToImpact(obstacle)&&activeProp(s,obstacle)){
   // Lean into the near face. The saved position stays on the last legal tile.
   const reach=dash ? .48 : .35;
   const approach=dash ? .078 : (obstacle.kind==='passStone' ? .28 : .18);
   s.motion={from:{...s.p},to:shift(s.p,...DIRECTIONS[face],reach),face,dash,start:s.clock,duration:approach,impact:obstacle};
   s.dashLeft=0;return true;
  }
  if(!dash&&doorAt(map,next)?.rig==='compass'){pushStoreroomDoor(s);return false;}
  const msg=lockedText(s,next);
  if(msg&&(s.message!==msg||s.clock>s.messageUntil+.65)){
   cue(s,msg);
   if(!dash&&facesCrossing(s))event(s,'bankBlocked',{at:{...s.p},notice:s.notice,life:s.messageUntil-s.clock});
   if(map.gate&&same(next,map.gate.p)&&s.scene==='entry'&&!s.rig.open)event(s,'rigTug',{life:2.3});
  }
  s.dashLeft=0;return false;
 }
 const door=doorAt(map,next);
 if(door&&!door.road&&!door.groundEntry&&door.face!==face){s.dashLeft=0;return false;}
 if(!dash&&(walkBodyInWay(s,s.p,next,duration)||bossWalkBlocked(s,s.p,next,duration)))return false;
 if(!dash)s.dashTargets?.clear();
 s.motion={from:{...s.p},to:next,face,dash,start:s.clock,duration};return true;
}
export function walk(s,face){
 const moved=startStep(s,face);
 if(moved&&s.clock-s.pickupAt<2)gatherGift(s);
 return moved;
}
export function pressDirection(s,face,source){
 if(!validFace(face)||s.intro<PROLOGUE.length)return false;
 if(s.buffer?.chain||s.buffer?.coil||s.buffer?.planted||s.buffer?.fork)s.buffer=null;
 if(s.lastMelee?.down)s.lastMelee.down.walked=true;
 if(s.lastMelee?.pullStep)delete s.lastMelee.pullStep;
 if(s.turn?.hook)s.turn=null;
 if(s.dodge&&!s.dodge.spent)s.dodge.steered=true;
 if(s.buffer?.inspect&&face!==s.buffer.face)forgetContext(s);
 if(s.buffer?.light||(s.buffer?.plates||s.buffer?.lining)&&s.buffer.face!==face)s.buffer=null;
 // The pull holds the feet for a third of a second. A brief steering
 // tap still owns the next step, after the sweep if one was requested.
 if(s.hook||s.buffer?.hook){
  if(s.buffer?.dash)return false;
  s.turn={face,source,hook:true};return true;
 }
 if(ridingShelf(s)){
  // At the end of the eased lift the deck already looks level. Keep just
  // the last tap for one normal, collision-checked step after it moors.
  if(s.ferryTrip.since+FERRY.time-s.clock>WALK_SECONDS+1e-8)return false;
  s.turn={face,source};return true;
 }
 if(s.melee?.weapon==='sword'&&!s.melee.hit){s.turn={face,source};return true;}
 if(onSlab(s)&&!s.glide&&s.face===face)s.slabTurnUntil=0;
 if(!s.motion&&!s.finisher&&!s.dashLeft)return walk(s,face);
 // A deliberate tap can end before the current 150 ms step lands. Keep one
 // turn, always the latest, through a walk or finisher recovery without
 // turning an OS key repeat into more steps. The attack keeps its own facing.
 s.turn={face,source};return true;
}
export function gait(s){
 const m=s.motion;
 if(m?.impact)return {moving:false,phase:2*s.strides};
 const part=m?Math.max(0,Math.min(1,(s.clock-m.start)/m.duration)):0;
 return {moving:!!m||s.clock-s.walkEnded<.065,phase:2*(s.strides+part)};
}
export function position(s){
 const finishing=finisherPosition(s);if(finishing)return finishing;
 if(ridingShelf(s))return {x:s.p.x,y:ferryRow(s)};
 if(s.glide)return slabPosition(s);
 const m=s.motion;if(!m)return s.p;
 return motionPoint(m,s.clock);
}
function finishStep(s){
 const m=s.motion,map=SCENES[s.scene];s.motion=null;
 if(m.impact){
  s.veilRush=null;
  if((s.buffer?.rush||s.buffer?.reel)&&!m.rushStop)s.buffer=null;
  if(m.recoil){if(m.landingReturn)finishLanding(s,s.p);return;}
  const cause=m.dash?'dash':'shoulder';
  if(m.cargo)moveCargo(s,m.impact,m.face,true);
  else strikeLooseObstacle(s,m.impact,cause,m.face);
  s.motion={...m,from:m.to,to:m.from,dash:false,recoil:true,start:s.clock,duration:m.dash ? .11 : .14};
  return;
 }
 if(m.exit){enter(s,m.exit);return;}
 const down=s.lastMelee?.down;
 if(down){
  if(m.dash||s.clock>down.t+CHAIN.until||!chainFloor(s,m.from,m.to))delete s.lastMelee.down;
  else {down.origin=m.to;down.mark=null;down.walked=true;}
 }
 s.p=m.to;s.revision++;
 if(m.dash)landBehind(s);
 else s.veilRush=null;
 bendDash(s,m,(p,jumping)=>blocked(s,p,s.clock,jumping));
 if(s.scene==='reedgate'&&!s.witch.ring&&onReedBellCord(s,map))ringReedBell(s,cue);
 if(!m.dash){s.strides=(s.strides+1)%2;s.walkEnded=s.clock;}
 if(onSlab(s)&&s.earth[s.scene].trail.size===1)cue(s,'폭포에서 본 깃 무늬다. 발을 구르자 돌판 아래 모래가 흩어진다.',3.3);
 const bank=s.leap;
 if(bank&&!blocked(s,s.p)){
  s.motion=m;
  if(bossLandingBlocked(s,s.p)){returnLanding(s,s.p,s.leap,m.face);return;}
  if(settleDashLanding(s,s.p,p=>blocked(s,p)||!!doorAt(map,p),dashSurface))return;
  s.motion=null;finishLanding(s,s.p);
 }
 relicAction(s,map,m.dash?'dashStep':'step',m.face,cue);
 pickGold(s,map,cue);checkTether(s,cue);trailYarn(s,cue);escapedGaze(s,cue);rootStep(s,cue,bank);
 const gate=map.gate;
 if(gate&&same(s.p,gate.p)&&!s.latches.has(gate.id)){
  s.latches.add(gate.id);
  if(gate.id==='main'&&s.expedition)delete s.expedition.formerMill;
  event(s,'latch',{at:gate.p});cue(s,gate.id==='main'?'문 안쪽 빗장이 풀렸다. 계단이 지상으로 이어진다.':gate.id==='secretBow'?'시간문이 안쪽 빗장에 걸렸다. 북쪽 받침대의 고무줄 문양이 빛난다.':'건넜다! 건너편 통로가 처음 본 철문 앞으로 이어진다.');
 }
 const door=doorAt(map,s.p);
 if(door&&(door.groundEntry||door.face===m.face)){enter(s,door);return;}
 const verge=roadVergeAt(map,s.p);
 if(verge&&verge.face===m.face&&!exitLocked(s,verge)){enter(s,verge);return;}
 if(!m.dash&&gate&&same(s.p,gate.plate)&&!s.latches.has(gate.id))event(s,'plate',{at:s.p});
 if(!m.dash&&gate?.id==='main'&&same(s.p,gate.plate)&&!s.rig.open)event(s,'rigTug',{life:2.3});
}
function facesCrossing(s){
 const dir=DIRECTIONS[s.face];
 return relicJump(s,SCENES[s.scene],dir)||secretJump(s,dir,DASH_TILES)||trailJump(s,dir,DASH_TILES)||canLeap(s,dir,DASH_TILES)||fordJump(s,dir,DASH_TILES)||rootJump(s,dir,DASH_TILES);
}
// Describe the same authored crossing used by X. Map planning uses a copy;
// cooldowns and moving actors do not turn a known route on and off.
export function bowCrossing(s,from,face){
 if(!has(s,'bow')||!DIRECTIONS[face])return null;
 const test={...s,p:{...from},face,leap:{...from},motion:null,glide:null};
 if(!facesCrossing(test)||blocked(s,from))return null;
 const [dx,dy]=DIRECTIONS[face];
 for(let i=1;i<=DASH_TILES;i++){
  const p=shift(from,dx,dy,i);
  if(blocked(test,p,s.clock,true)||doorAt(SCENES[s.scene],p))return null;
 }
 const to=shift(from,dx,dy,DASH_TILES);
 if(blocked(s,to))return null;
 return {from:{...from},to,face,tool:'bow'};
}
function dash(s){
 if(s.clock<s.dashReady)return false;
 s.dashStride=DASH_STEP;
 if(facesCrossing(s))s.leap={...s.p};
 const ok=startStep(s,s.face,true);
 if(ok){
  s.relicRun={...s.p};
  s.dashBendUsed=false;s.dashTargets=new Map();s.veilRush=null;
  s.dashAirborne=!!s.leap;
  if(!s.leap&&s.equipped==='rope'&&s.gathered&&!s.motion.exit&&!s.motion.impact){
   const {shade}=s.gathered,row=takeGathered(s,s.face);
   if(row&&[...row.values()].some(p=>same(p,s.motion.to))){
    // Move with the bound row instead of overtaking the slower launch.
    s.motion.tiedTargets=row;s.motion.shade=shade;s.dashStride=s.motion.duration=.105;
   }
  }
  s.dashReady=s.clock+dashRecovery(s);s.dashFace=s.face;s.dashLeft=s.motion.impact ? 0 : DASH_TILES-1;
  event(s,'dash',{at:{...s.p},face:s.face});
 }else{
  s.leap=null;s.dashLeft=0;
  if(s.scene==='gallery'&&gapAt(shift(s.p,...DIRECTIONS[s.face])))cue(s,'맞은편에 발 디딜 턱이 있는지 살펴보자.');
 }
 return ok;
}
function alignTrial(s,tool){
 const face=trialAim(s,SCENES[s.scene].relicDungeon,tool);
 if(face!==s.face){s.face=face;s.turn=null;s.revision++;}
}
function launchBow(s){
 alignTrial(s,'bow');
 const used=onSlab(s)?glideStone(s,cue):dash(s);
 if(used)cancelRopeLoot(s);
 return used;
}
export const DASH_INPUT_BUFFER=.12;
export function quickBowState(s){
 if(!has(s,'bow'))return {kind:'locked',label:'낯선 자의 활을 먼저 찾아야 한다.',remaining:0};
 if(s.intro<PROLOGUE.length)return {kind:'locked',label:'이야기가 끝나면 돌진할 수 있다.',remaining:0};
 if(s.thread)return {kind:'locked',label:'수선을 잠시 멈춘 뒤 돌진할 수 있다.',remaining:0};
 if(s.glide)return {kind:'active',label:'돌판이 움직이는 중',remaining:0};
 if(ridingShelf(s))return {kind:'locked',label:'움직이는 책장에서 내린 뒤 돌진할 수 있다.',remaining:0};
 if(s.motion?.exit)return {kind:'active',label:'다음 길로 이동 중',remaining:0};
 if(s.motion?.dash||s.dashLeft)return {kind:'active',label:'돌진 중',remaining:0};
 let readyAt=Math.max(s.dashReady,s.recoveryUntil);
 const staffWind=s.melee&&!s.melee.hit?s.melee.start+STAFF.wind:0;
 readyAt=Math.max(readyAt,staffWind);
 if(s.finisher){
  const end=s.finisher.start+finisherDuration(s.finisher);
  if(!Number.isFinite(end))return {kind:'active',label:'내려찍기 중',remaining:0};
  readyAt=Math.max(readyAt,end);
 }
 const remaining=Math.max(0,readyAt-s.clock);
 if(s.buffer?.dash)return {kind:'queued',label:'돌진 예약',remaining};
 if(remaining>1e-8)return {kind:'waiting',label:s.finisher?'내려찍기 회수 중':s.clock<s.recoveryUntil?'피격에서 회복 중':s.clock<staffWind?(s.melee?.weapon==='sword'?'검 내려찍기 준비':'지팡이 내려찍기 준비'):'돌진 준비 중',remaining,readyAt,queueable:remaining<=DASH_INPUT_BUFFER+1e-8};
 return {kind:s.motion?'step':'ready',label:onSlab(s)?'돌판 밀기':'총 돌진',remaining:0};
}
export function canQuickBow(s){return ['ready','step'].includes(quickBowState(s).kind);}
// Preview only the first body in a straight, open lane. The sweep checks
// the real position and the landing again when the charge actually arrives.
export function veilLane(s){
 if(!s.worn||!s.dungeons||s.equipped!=='shroud'||!s.foes.length||s.motion||facesCrossing(s))return false;
 const dir=DIRECTIONS[s.face],solid=p=>blocked(s,p)||!!doorAt(SCENES[s.scene],p);
 for(let i=1;i<DASH_TILES;i++){
  const at=shift(s.p,...dir,i);
  if(solid(at))return false;
  for(const e of s.foes)if(e.hp){
   const pos=foePosition(e,s.clock);
   if(Math.hypot(at.x-pos.x,at.y-pos.y)<.68)return canSlipPast(s,e,at,s.face,solid,foePosition);
  }
 }
 return false;
}
// A tick can stop exactly on the landing. The walk is gone then, but
// the tool still belongs to the next tick. Chain to the actual pending
// press even in that gap. A queued puzzle interaction has its own target.
function waitingForTool(s){
 const b=s.buffer;
 return b&&!b.at&&(b.item==='rope'||b.item==='shroud');
}
export function quickBow(s,{feedback=false}={}){
 forgetContext(s);
 const state=quickBowState(s),face=s.turn?.face??s.face;
 // With an eye sounding its alarm, escape takes priority over a pull
 // that has not left the hand. A live line still has to finish.
 if(s.buffer?.coil&&s.warnedGaze)s.buffer=null;
 if(waitingForTool(s)){
  s.buffer.thenDash=true;return false;
 }
 if(s.hook&&(state.kind==='ready'||state.kind==='waiting'&&state.readyAt<=s.hook.end)){
  const {end,face}=s.hook;
  if(s.turn?.hook)s.turn=null;
  s.buffer={hook:true,dash:true,face,readyAt:end,expiresAt:end+.14,follow:s.buffer?.attack};
  return false;
 }
 if(state.kind==='step'||state.kind==='waiting'&&state.queueable){
  s.buffer={dash:true,face,readyAt:state.readyAt??s.clock,expiresAt:(state.readyAt??s.clock)+WALK_SECONDS+.14};s.turn=null;return false;
 }
 if(state.kind!=='ready'){
  if(feedback&&state.kind!=='queued')cue(s,state.label,.8);
  return false;
 }
 const concealed=s.dungeons&&s.worn&&s.equipped==='shroud';
 s.lining=null;
 cancelHook(s);finishHandoff(s);s.melee=null;s.tether=null;s.focus=false;breakShroud(s);s.buffer=null;
 if(s.face!==face){s.face=face;s.revision++;}s.turn=null;
 // A dedicated ability never changes the selected X treasure or its C history.
 const notice=s.notice,used=launchBow(s);
 if(concealed&&used&&groundRush(s)&&s.foes.some(e=>e.hp>1)){
  s.veilRush={start:s.clock};
  const fold=s.events.findLast(e=>e.type==='veil');if(fold)fold.rushing=true;
 }
 if(!used&&feedback&&s.notice===notice)cue(s,'앞이 막혀 돌진할 수 없다.',.9);
 return used;
}
function equipAndUse(s,id){
 // Keep the requested direction when combining two ordinary actions. A later
 // turn remains walking input; use() already captures the action at landing.
 const turn=s.turn;equip(s,id);s.turn=turn;
 return use(s);
}
// The thumb can reach the cloth while a reply is still coming down.
// Let the swing finish its hit window and the feet keep moving. Never
// carry a generic X interaction onto a different tile.
function requestVeil(s){
 const m=s.melee,b=s.buffer;
 if(b?.afterStrike)return true;
 if(!s.dungeons||s.worn||s.thread||s.tether||s.leap||s.dashLeft||s.focus||
    s.motion?.dash||s.motion?.exit||s.clock<s.castAt+.3||
    (!s.relicBoss?.hp&&!s.uros?.hp&&!s.foes.some(e=>e.hp)))return false;
 const reply=b?.combat&&b.combat!=='sling'&&s.dodge&&s.clock-s.dodge.start<DODGE.landing;
 if(reply||b?.attack&&!b.hook){
  b.veil=s.immuneUntil;return true;
 }
 if(!m||m.hit||m.start>s.clock||b)return false;
 s.buffer={item:'shroud',afterStrike:m,veil:s.immuneUntil,readyAt:m.start+(m.weapon==='staff'?STAFF.active:STAFF.wind)};
 return true;
}
function veilInterrupted(s,b){
 const m=s.motion;
 return b.veil!==s.immuneUntil||b.afterStrike!==s.melee||m?.exit||m?.dash||
  m?.impact&&!(m.recoil&&b.afterStrike.sequence?.counter);
}
// During the backswing an X can otherwise miss a whole pack just
// because the grab and the blade share a hand. Reserve only the cast.
// Nothing is tethered, shielded or moved until both hands are free.
function requestGather(s,lined){
 if(s.buffer?.coil)return true;
 if(!s.dungeons||!s.melee||s.melee.start>s.clock||s.clock>=s.attackReady||
    s.buffer||s.turn||s.dashLeft||s.leap||s.tether||s.lootRope||
    s.relicBoss?.hp||s.uros?.hp||!s.foes.length||s.attackReady<s.hookReady||
    ropeTarget(s)||ropeLootPrompt(s,p=>blocked(s,p)))return false;
 if(!hasCatch(s,p=>blocked(s,p)||!!doorAt(SCENES[s.scene],p),foePosition,lined))return false;
 s.buffer={item:'rope',face:s.face,coil:s.lastMelee,immune:s.immuneUntil,readyAt:s.attackReady};
 return true;
}
function castGather(s,escape){
 if(escape&&s.warnedGaze)return;
 if(s.tether||s.lootRope||ropeTarget(s)||s.clock<s.recoveryUntil||s.clock<s.castAt+.3)return;
 const lined=linedCord(s);s.lining=null;s.castAt=s.clock;
 if(!castHook(s,p=>blocked(s,p)||!!doorAt(SCENES[s.scene],p),foePosition,lined))ropeUse(s,cue);
}
export function use(s,press){
 const tool=relicUseTool(s);
 if(s.finisher||s.hook)return false;
 if(s.intro<PROLOGUE.length||s.clock<s.recoveryUntil||!tool)return false;
 finishHandoff(s);
 if(tool==='staff'&&queueContext(s,nearby,'staff'))return false;
 forgetContext(s);
 if(tool==='staff'){
  if(s.clock<s.castAt+.3)return false;
  s.castAt=s.clock;s.flashUntil=0;
  if(bloom(s,s.face,cue)||s.scene==='relic-bow-west'&&relicAction(s,SCENES[s.scene],'light',s.face,cue)){setLantern(s,true);return true;}
  if(secretSealUse(s,'staff',SCENES[s.scene],cue)||lightSecretLamp(s,cue))return true;
  setLantern(s,!s.lanternOn);
  cue(s,s.lanternOn?'지팡이 등불 켜짐':'지팡이 등불 꺼짐',1.5);return true;
 }
 if(s.glide||ridingShelf(s))return false;
 if(layYarn(s,cue))return true;
 if(tool==='sword'&&queueRushAttack(s,tool))return true;
 if(tool==='shroud'&&requestVeil(s))return false;
 if(tool==='rope'&&s.dungeons&&!s.tether&&s.clock>=(s.hookReady??0)&&s.foes.length){
  if(s.buffer?.dash){s.buffer.thenHook=true;return false;}
  if(groundRush(s)||!s.motion&&!ropeTarget(s)&&s.clock>=s.castAt+.3&&reelAt(s)>s.clock+1e-8){
   s.buffer={reel:true,follow:s.buffer?.rush||s.buffer?.follow};return false;
  }
 }
 if(s.motion){
  if(!s.motion.dash){
   // The turn before X aims this action. A later turn is still a walking input.
   s.buffer={item:tool,face:s.turn?.face??s.face};s.turn=null;
   if(tool==='shroud')s.buffer.pressedAt=s.clock;
  }
  return false;
 }
 if(tool==='bow'){
  alignTrial(s,'bow');s.melee=null;
  // A gap's context action already waits for recovery. Keep the same single,
  // position-and-facing-checked request when the player uses X directly.
  if(!onSlab(s)&&s.clock<s.dashReady&&facesCrossing(s)){
   s.buffer={item:'bow',face:s.face,at:{...s.p},readyAt:s.dashReady};return false;
  }
  return launchBow(s);
 }
 if(tool==='sword'&&s.clock<s.attackReady){
  const follow=requestMeleeFollow(s,'sword',s.face);
  if(follow){s.buffer=null;if(follow.targets)beginFollow(s,follow);}
  return !!follow;
 }
 // A knot secures a line already in hand. Use the same action as E
 // without starting a new cast or spending a combat cooldown.
 if(tool==='rope'&&s.dungeons&&tiePrompt(s)){
  if(press||s.melee&&!s.melee.hit)return false;
  return ropeUse(s,cue);
 }
 if(s.clock<s.castAt+.3){
  if(tool==='rope'&&linedCord(s)&&!s.buffer&&!ropeTarget(s)){
   s.buffer={item:tool,face:s.face,readyAt:s.castAt+.3,lining:true};
  }
  return false;
 }
 if(tool==='rope'){
  const lined=linedCord(s),raised=s.melee&&!s.melee.hit;
  // A quick slide to a boss hook can reach it before the staff comes
  // down. Resolve the throw at this exact aim and time. Only a real
  // tool action can take the swing, and its recovery is still owed.
  if(!raised||s.relicBoss?.id==='rope'||s.uros?.pin){
   alignTrial(s,'rope');
   if(relicAction(s,SCENES[s.scene],'rope',s.face,cue)||secretSealUse(s,'rope',SCENES[s.scene],cue)||pullRootStair(s,cue)||lowerArchiveStair(s,cue)||forkUse(s,SCENES[s.scene],cue)){
    if(raised)cancelMeleeFollow(s);
    s.castAt=s.clock;s.melee=null;s.lining=null;cancelRopeLoot(s);return true;
   }
  }
  if(requestGather(s,lined)||s.melee&&!s.melee.hit)return false;
  s.melee=null;s.lining=null;s.castAt=s.clock;
  if(!s.tether&&!ropeTarget(s)&&castHook(s,p=>blocked(s,p)||!!doorAt(SCENES[s.scene],p),foePosition,lined))return true;
  return useRopeLoot(s,p=>blocked(s,p),cue)||ropeUse(s,cue,press);
 }
 if(tool==='shroud'&&s.melee&&!s.melee.hit)return false;
 s.melee=null;
 if(tool==='crown'){
  s.castAt=s.clock;cancelMeleeFollow(s);
  return relicAction(s,SCENES[s.scene],'crown',s.face,cue)||secretSealUse(s,'crown',SCENES[s.scene],cue)||steadyCrown(s,cue);
 }
 if(tool==='shroud'){s.castAt=s.clock;cancelMeleeFollow(s);return secretSealUse(s,'shroud',SCENES[s.scene],cue)||flipShroud(s,cue);}
 if(tool==='sword'){
  s.castAt=s.clock;startMelee(s,'sword',s.face);return true;
 }
 return false;
}
const woodenTargets=new Set(['phialCrate','sickCot','herbPress','clothDrum','roadSign','hutTable','hutBed','bowShelf','coinChest','relicCrate','relicRack','fordSign','breadCart','breadDisplay','pastryTable','bakeryTill','bakeryRack','teaChair','teaStand','cot','lampNote','hinge','dyeScreen','dyeVat','rootStump','choirBench','ferryLamp']);
const metalTargets=new Set(['still','wardBasin','yardCabinet','cableSpool','insulator','hoist','lever','drum','bridgeWinch','freightBrake','railCrate','workTicket','millCup','sluiceBolt','rootWinch','ferryRing','retreatRing']);
const stoneTargets=new Set(['rubble','passStone','passRoller','trailCairn','foot','passCrag','passSpur','passVein','bakeOven','altar','rootGrip']);
function staffSurface(s,contact,face,obj){
 if(!contact)return false;
 if(!obj||!activeProp(s,obj))return false;
 if(!woodenTargets.has(obj.kind)&&!metalTargets.has(obj.kind)&&!stoneTargets.has(obj.kind))return false;
 const surface=strikeSurface(s,contact.cell,obj,true);
 // The prop's painted body is above its floor footprint. Keep the brief
 // response on that body as Butter keeps walking into the near face.
 event(s,'staffSurface',{at:{x:contact.at.x,y:contact.cell.y},cell:contact.cell,face,surface,height:.38,life:.23});return true;
}
// Called only at the first blocked cell. A walkable bridge, a drained
// channel or an open plank can never be mistaken for the water beneath it.
export function dashSurface(s,p){
 const map=SCENES[s.scene];
 if(!map.tiles[p.y]?.[p.x]||doorAt(map,p))return 'stop';
 if(cargoSolid(s,p))return 'wall';
 const prop=propAt(map,p);
 if(prop&&activeProp(s,prop)&&prop.kind!=='grass')
  return prop.fieldEdge||yieldsToImpact(prop)?'wall':'stop';
 if(s.scene==='lake'&&lakeFloodCell(p)&&sluiceLift(s)<1)return 'water';
 if(strikeSurface(s,p,null,true)==='water')return 'water';
 return !floor(map,p)||map.gate&&same(map.gate.p,p)?'wall':'stop';
}
function strikeSurface(s,p,o,barrier){
 if(o?.kind==='dyeScreen')return 'cloth';
 if(woodenTargets.has(o?.kind))return 'wood';
 if(metalTargets.has(o?.kind)||secretPrismSolid(s,p)||barrier&&SCENES[s.scene].region==='dig')return 'metal';
 const wetGap=s.scene==='falls'&&fordGap(p)||s.scene==='freightCut'&&freightGap(p)||s.scene==='fenroad'&&lostWalk(p);
 if(wetGap)return 'water';
 if(!barrier)return 'earth';
 if(!o&&!floor(SCENES[s.scene],p)){
  if(['falls','lake','fenroad','reedgate','watchmere','dyeYard'].includes(s.scene))return 'water';
  if(SCENES[s.scene].openField)return SCENES[s.scene].openField.terrain[p.y]?.[p.x]==='W'?'water':'stone';
  const width=streamWidth[s.scene];
  if(width&&streamDistance(s.scene,p.x,p.y)<=width/64)return 'water';
 }
 return 'stone';
}
// A stone is loaded more slowly than Butter can put the sling away. Keep a
// single, aimed handoff separate from the E prompt (which checks its tile).
// Melee hit-stop consumes 32 ms of real thumb time. Allow one extra
// mobile frame on the put-away, without advancing the actual launch.
const SHOT_BUFFER=.16,MELEE_SHOT_BUFFER=.20,SLING_DRAW=.10;
export function slingInput(s){
 const readyAt=Math.max(s.shotReady,s.attackReady),wait=Math.max(0,readyAt-s.clock);
 const queued=s.buffer?.combat==='sling';
 const available=!(s.dungeons&&!s.purse.stones||s.hook||s.finisher||s.clock<s.recoveryUntil||s.motion?.exit);
 const window=s.melee?.hit&&s.attackReady>=s.shotReady?MELEE_SHOT_BUFFER:SHOT_BUFFER;
 return {readyAt,wait,queued,enabled:available&&!queued&&(!wait||wait<=window+1e-8&&
  !s.buffer&&!s.motion?.dash&&!s.dashLeft&&!s.glide)};
}
export function pressSling(s,grip){
 const input=slingInput(s);
 if(!input.enabled){
  if(!input.wait&&s.dungeons&&!s.purse.stones)shoot(s); // No-ammo hint on a shortcut.
  return false;
 }
 const face=s.turn?.face??s.face;
 // Don't spend a buffered stone against the protection of the ordinary foe
 // we just struck. A turn, a miss, armor or a different lane earns no delay.
 let readyAt=input.readyAt;
 const m=s.lastMelee;
 if(!s.buffer&&m?.contactAt!=null&&m.weapon!=='bow'&&m.scene===s.scene&&s.clock-m.contactAt<STAFF.recovery){
  const origin=position(s),[dx,dy]=DIRECTIONS[face];
  for(const e of s.foes){
   if(!m.contacts.has(e.id)||!e.hp||e.hurtAt!==m.contactAt||e.hurtUntil<=readyAt)continue;
   const p=foePosition(e,s.clock),x=p.x-origin.x,y=p.y-origin.y;
   if(x*dx+y*dy>0&&Math.abs(x*dy-y*dx)<=.48)readyAt=e.hurtUntil;
  }
 }
 // A thumb already pressing as the gold cue appears may finish drawing
 // the band. Only a real hold gets this lead, on a committed wind-up in
 // the current lane. Manual shots and the live gold window stay immediate.
 if(readyAt<=s.clock&&grip?.id!=null&&!s.buffer&&!s.aimFace&&!s.acorn&&!s.motion&&!s.turn&&
    canInterrupt(s)&&!slingOpeningNow(s,true)){
  const target=interruptTarget(s,slingRay(s,face),true,SLING_DRAW);
  if(target&&target.since<=s.clock&&target.kind!=='drone'){
   s.buffer={combat:'sling',face,readyAt:s.clock+SLING_DRAW,grip,draw:{id:target.id,since:target.since}};
   return false;
  }
 }
 if(readyAt<=s.clock)return shoot(s,face,grip);
 cancelMeleeFollow(s);
 s.buffer={combat:'sling',face,readyAt};
 if(grip)s.buffer.grip=grip;
 return false;
}
function slingPath(s,face){
 const from={...position(s)},map=SCENES[s.scene],[dx,dy]=DIRECTIONS[face];
 const cell={x:Math.round(from.x),y:Math.round(from.y)};let to=shift(from,dx,dy,5),hit=null;
 let surface=strikeSurface(s,shift(cell,dx,dy,5),null,false);
 for(let n=1;n<=5;n++){
  const p=shift(cell,dx,dy,n);
  const obj=propAt(map,p);
  if(s.scene==='rainStacks'&&same(FERRY.bell,p)){hit='shelfBell';to=p;surface='metal';break;}
  if(oreSolid(s,p)||prismSolid(s,p)||secretPrismSolid(s,p)||forkSolid(s,p)){
   to=shift(from,dx,dy,Math.max(0,(p.x-from.x)*dx+(p.y-from.y)*dy-.38));surface='metal';break;
  }
  if(!floor(map,p)||obj&&activeProp(s,obj)&&obj.kind!=='grass'||doorAt(map,p)||s.scene!=='falls'&&waterSolid(s,p)||map.gate&&same(map.gate.p,p)&&!gateOpen(s)){
   const length=Math.min(5,(p.x-from.x)*dx+(p.y-from.y)*dy-.45);to=shift(from,dx,dy,length);surface=strikeSurface(s,p,obj,true);break;
  }
  hit=target(s,p);if(hit){to=p;surface='metal';break;}
 }
 return {from,to,hit,surface,face};
}
// The separate aiming gesture never holds a buffered shot or an extra tile.
// Release checks the live state again, including anything that happened
// while the player was deciding which direction to face.
export function canAim(s){
 return s.intro>=PROLOGUE.length&&!s.motion&&!s.glide&&!s.leap&&!s.dashLeft&&!s.hook&&!s.tether&&!s.finisher&&
  !s.focus&&!s.worn&&!s.thread&&!s.turn&&!s.buffer&&!s.melee&&!s.inFlight&&!s.ferryTrip?.rider&&
  !(s.dungeons&&!s.purse.stones)&&s.clock>=Math.max(s.shotReady,s.attackReady,s.recoveryUntil,s.castAt+.23)&&
  !(s.dodge&&s.clock-s.dodge.start<DODGE.landing)&&!(s.clock<s.secretCaughtUntil);
}
export function aimedShot(s,face,grip){
 if(!validFace(face)||!canAim(s)||!shoot(s,face,grip))return false;
 // Only a deliberate aim gesture can call a patrol. A moving target,
 // body hit or intercept replaces the endpoint, cancelling that invitation.
 if(!s.pending&&!s.inFlight.shelfBell)s.aimedEnd=s.inFlight.to;
 if(s.face!==face){s.face=face;s.revision++;}
 return true;
}
const guardRadius=.46;
// Preview the lane as it is now. Nothing is locked on, including a moving
// enemy or shelf. The launched pellet still sweeps each simulation step.
function slingRay(s,face){
 const ray=slingPath(s,face);
 const trim=(center,rx,ry,surface,from=ray.from)=>{
  const relative=p=>({x:p.x-center.x,y:p.y-center.y});
  const t=boxEntry(relative(from),relative(ray.to),rx,ry);
  if(!Number.isFinite(t))return;
  ray.to={x:from.x+(ray.to.x-from.x)*t,y:from.y+(ray.to.y-from.y)*t};
  ray.surface=surface;ray.hit=null;
 };
 const aid=aidPosition(s),body=archiveBody(s,.57),boss=bossBody(s);
 if(aid)trim(aid,.46,.39,'wood');
 if(s.scene==='dyeYard')trim({x:screenAlong(s),y:CLOTH_LINE.y},.47,.30,'cloth');
 if(body)trim(body.center,body.rx,body.ry,body.book?'wood':'metal',slingOrigin(ray));
 if(boss&&!boss.airborne){
  if(boss.id==='uros'){
   const to=nearestPoint(ray.from,ray.to,boss.at);
   if(Math.hypot(to.x-boss.at.x,to.y-boss.at.y)<.59)return {...ray,to,surface:'foe'};
  }else if(boss.phase!=='leap')trim(boss.at,guardRadius,guardRadius,'shield');
 }
 return ray;
}
export function slingOpeningNow(s,assist=false){
 return !!slingOpeningTarget(s,assist);
}
export function slingOpeningTarget(s,assist=false){
 if(!canInterrupt(s)||s.intro<PROLOGUE.length||!s.purse.stones||s.hook||s.finisher||
    s.clock<Math.max(s.shotReady,s.attackReady)||
    !s.foes.some(e=>e.hp>1&&e.phase==='wind'&&!e.sentry&&!e.warden&&!e.guardian))return null;
 return interruptTarget(s,slingRay(s,s.aimFace??s.turn?.face??s.face),assist);
}
function noiseWall(s){
 const map=SCENES[s.scene];
 return p=>blocked(s,p)||!!doorAt(map,p);
}
export function slingSight(s,face){
 const ray=slingRay(s,face);
 const hit=pelletContact(s,ray.from,ray.to);
 if(hit.first)return {...ray,to:hit.point,surface:'foe',hit:null};
 const heard=listener(s,ray,noiseWall(s),foePosition);
 return heard?{...ray,heard:heard.at}:ray;
}
function blockRelicShot(s,shot,before,from){
 if(!shot||!from||from.airborne||from.phase==='leap'||from.actor!==s.relicBoss)return;
 const body=bossBody(s);
 if(!body||body.airborne||body.phase==='leap')return;
 const end=shot.to;
 intercept(s,shot,before,from.at,body.at,guardRadius,guardRadius,'shield');
 if(shot.to===end)return;
 if(s.pending?.shot===shot)s.pending=null;
 // These guardians can only be wounded with the staff. Put a shield at the
 // real impact instead of making the stone disappear into distant earth.
 shot.boss=true;
 event(s,'relicDeflect',{id:body.id,at:body.at,face:shot.face,life:.25,cause:'sling'});
}
export function shoot(s,face=s.turn?.face??s.face,grip){
 if(s.hook)return false;
 forgetContext(s);
 if(s.intro<PROLOGUE.length||s.clock<s.recoveryUntil||s.clock+1e-8<s.shotReady||s.clock+1e-8<s.attackReady)return false;
 if(s.dungeons){
  if(!s.purse.stones){cue(s,'짱돌이 없다. 풀숲이나 쓰러뜨린 적을 살펴보자.',1.65);return false;}
  if(s.purse.stones){s.purse.stones--;s.revision++;}
 }
 cancelRopeLoot(s);
 finishHandoff(s);
 if(s.buffer?.rush||s.buffer?.combat||s.buffer?.fork)s.buffer=null;
 s.lastMelee=null;
 s.shotReady=s.clock+SLING_RECOVERY;s.attackReady=s.clock+STAFF.recovery;s.melee=null;s.shotAt=s.clock;s.focus=false;breakShroud(s);layYarn(s,cue);
 s.slingFace=face;
 const {from,to,hit,surface}=slingPath(s,face);
 const flight=pelletTime(from,to);
 s.aimedEnd=null;
 const shot={type:'shot',t:s.clock,from,to,face,flight,surface};s.inFlight=shot;s.events.push(shot);
 if(grip)shot.grip=grip;
 if(wearing(s,'knot'))shot.knot=true;
 if(hit==='shelfBell')shot.shelfBell=true;
 else if(hit)s.pending={at:s.clock+flight,key:hit,shot};
 if(s.foes.length)s.pellet=shot;if(s.uros?.hp)s.bossPellet=shot;return true;
}
export function groundRush(s){
 const m=s.motion;
 return !!(m?.rushStop||!s.dashAirborne&&!s.leap&&(m?.dash&&!m.exit&&!m.impact||!m&&s.dashLeft>0));
}
function queueRushAttack(s,weapon){
 // A thumb can reach Attack before the walking step that queued V
 // finishes. Attach the tap to that request, never to the intervening tile.
 if(s.buffer?.dash&&!s.motion?.impact&&!s.motion?.exit){
  s.buffer.follow=weapon;return true;
 }
 if(!groundRush(s))return false;
 // One tap per rush. Keep steering live through the last joint. Re-read the
 // facing on arrival so an upgraded corner dash can still turn.
 const afterShot=s.shotAt>=0&&!s.melee&&s.attackReady<=s.shotAt+STAFF.recovery+1e-8;
 if(!afterShot&&s.attackReady>s.clock+STAFF.recovery-STAFF.wind+1e-8)return false;
 s.buffer={rush:weapon,expiresAt:Math.max(s.attackReady+.04,s.clock+DASH_TILES*DASH_STEP+.10+DASH_INPUT_BUFFER)};
 return true;
}
// The player let go of movement and pressed Attack during a ground
// dash. Stop on the last tile that puts an exposed boss in the real
// swing. A dash on its own, steering and a closed guard always pass.
function plantRush(s){
 const b=s.relicBoss??s.uros;
 if(!b?.hp||s.buffer?.rush!=='staff'||s.turn||s.leap||s.dashAirborne||
    b.phase!=='stun'||s.face!==s.dashFace||s.clock>s.buffer.expiresAt)return;
 const readyAt=Math.max(s.clock,s.attackReady,(b.hurtUntil??0)-STAFF.wind);
 if(readyAt>s.buffer.expiresAt||!bossOpen(b,readyAt+STAFF.wind))return;
 const solid=p=>blocked(s,p),at=b.p;
 if(!staffReach(s.p,at,s.face,solid))return;
 if(s.dashLeft){
  const step=shift(s.p,...DIRECTIONS[s.face]);
  if(!bossLandingBlocked(s,step)&&staffReach(step,at,s.face,solid))return;
  s.dashLeft=0;
 }
 if(readyAt>s.clock+1e-8)s.buffer={combat:'staff',face:s.face,readyAt,planted:true};
}
function pursuitTargets(s,face,late=false){
 if(!s.dashTargets?.size)return null;
 const targets=new Map();
 const [dx,dy]=DIRECTIONS[face];
 for(const e of s.foes){
  const shove=s.dashTargets.get(e.id);
  if(!shove)continue;
  // The launcher can drop out on impact just before the tap. Keep the
  // same short landing window for its actual surviving contact.
  if(!e.hp&&s.dungeons&&late&&s.clock-e.hurtAt<.20&&s.foes.some(o=>rushPartner(o,shove,face,s.clock)))targets.set(e.id,shove);
  if(shove!==e.shove||!e.hp||e.phase!=='tumble'&&e.phase!=='stun')continue;
  const adjacent=!late&&shove.end.x===s.p.x+dx&&shove.end.y===s.p.y+dy;
  if(shove.tied?tiedReach(s,shove,face):adjacent||windOpening(s,e,face))targets.set(e.id,shove);
 }
 return targets;
}
// At rest the two curls of the dodge icon gather at the planted feet.
// Leave a small margin for the tick that commits a wind-up into a strike.
export function dodgeTell(s,step=dodgeState(s),sample){
 const measured=Number.isFinite(sample)&&sample>0;
 if(!step.enabled||s.motion||s.watch||s.turn)return;
 const frame=measured?Math.min(.1,Math.max(1/144,sample)):1/60;
 const boss=s.relicBoss?.hp||s.uros?.hp||s.compositor;
 // Leave a quarter second to respond to the folded wings, even if
 // their first frame lands an entire display interval late. The bright
 // tips below still use the original dodge window.
 const lead=Math.max(.325,.25+frame+1e-8);
 const field=s.clock>=s.immuneUntil&&(s.foes.length||s.pulses.length);
 if(!boss&&!field||s.clock+lead<s.immuneUntil)return;
 const patrol=field?fieldApproach(s,s.p,lead,p=>chainSolid(s,p),p=>projectileBlocked(s,p)):null;
 const at=Math.min(boss?bossApproach(s,SCENES[s.scene],s.p,lead,frame):Infinity,patrol?.time??Infinity);
 const left=at-s.clock;
 if(left<0||left>lead||at<s.immuneUntil)return;
 // A locked drop and a launched pulse have a fixed impact time. The tick
 // already splits at the dodge boundary. Holding their star for another
 // wind-up frame leaves no time to react on a slow display.
 const fixed=s.compositor?.phase==='poise'&&at===s.compositor.until||
  s.pulses.some(p=>p.fired&&p.start+p.duration===at);
 // Round down to a whole number of measured frames. With no frame
 // sample, keep the conservative field margin used for moving targets.
 // A wind-up projected with a 20 ms release may commit as late as
 // the next 100 ms update. Reserve that difference for the gold tips
 // only. Once the body moves there is no launch delay left to pay.
 const launching=patrol?.wind&&patrol.time===at;
 const margin=Math.max(.06,boss?frame:0,launching ? .08 : 0);
 const now=fixed&&measured?Math.floor(DODGE.window/frame+1e-8)*frame-1e-6:DODGE.window-margin;
 return {now:left<=now+1e-8,phase:Math.min(1,(lead-left)/(lead-now))};
}
function chainSolid(s,p){
 return blocked(s,p)||!!doorAt(SCENES[s.scene],p);
}
function chainFloor(s,from,to){
 const map=SCENES[s.scene];
 const special=p=>doorAt(map,p)||roadVergeAt(map,p)||onSlab(s,p)||
  !s.witch.ring&&onReedBellCord(s,map,p)||
  map.gate&&(same(map.gate.p,p)||same(map.gate.plate,p));
 return !special(from)&&!special(to)&&!blocked(s,to,s.clock+CHAIN.stride)&&!warpSnag(s,from,to);
}
export function chainTarget(s,ranged=false){
 if(!s.lastMelee?.down||ridingShelf(s)||SCENES[s.scene].secret||s.clock<s.secretCaughtUntil)return null;
 return planChain(s,p=>chainSolid(s,p),(a,b)=>chainFloor(s,a,b),ranged);
}
function fireSeed(s,chain){
 const {id,face,flight,beat,to,hull}=chain,origin={...s.p},start=s.clock;
 const [dx,dy]=DIRECTIONS[face],from=shift(origin,dx,dy,.56);
 s.face=s.slingFace=face;s.shotAt=start;s.melee=null;s.revision++;
 s.attackReady=start+STAFF.recovery;
 const sequence=beginMeleeSequence(s,primaryWeapon(s));
 sequence.face=face;sequence.beat=beat;sequence.seed=true;
 s.acorn={scene:s.scene,chain,start,beat,side:face,receipts:new Set(chain.receipts),
  flight:{from,origin,start,end:start+flight,id,to:{...to},hull,sling:face}};
 event(s,'seedShot',{at:origin,beat,face,life:.22});
}
function landSeed(s,r,e,at,solid){
 const {origin}=r.flight,{side:face,beat}=r;
 if(Math.hypot(origin.x-at.x,origin.y-at.y)>seedRange+.4||
    pelletContact(s,origin,at).first!==e||e.hook||e.shove||e.finishAt||e.finishReturn)return;
 const hp=e.hp;
 const chase=r.chain.chase;
 hurtFoe(s,e,chase?1:beat===CHAIN.limit?3:2,face,'acorn',origin);
 if(hp===e.hp)return;
 if(!e.hp){
  r.receipts.add(e.id);
  // A spent shot may land after a turn. Never resume a cancelled chain.
  const m=s.lastMelee;
  if(m?.seed&&m.start===r.start&&same(origin,s.p)&&!s.motion&&!s.turn&&s.face===face)
   m.down={t:s.clock,origin,beat:chase?0:beat,ids:[e.id]};
 }else if(!chase)offerAcorn(s,e,at,{carry:true});
 pullPrizes(s,r,origin,solid);
 if(chase)return;
 event(s,'chainHit',{from:origin,at:{...at},hull:r.flight.hull,id:e.id,beat,face,ranged:true,life:.27});
}
// Commit only to the advertised lane. A moving enemy may still escape,
// a new obstruction stops the next step, and a turn or dodge takes over.
function carryStrike(s,chain){
 const {face,id,beat}=chain,e=s.foes.find(f=>f.id===id);
 if(!freeHand(s,chain.start)||!e?.hp||ridingShelf(s))return false;
 const readyAt=stepReady(s);
 if(s.clock+1e-8<readyAt){
  s.buffer={chain,readyAt};
  return true;
 }
 const solid=p=>chainSolid(s,p);
 const aim=chainAim(e,s.p,Math.max(s.attackReady,s.clock)+STAFF.wind,chain.aim,solid);
 if(chain.steps&&!aim){
  const next=shift(s.p,...DIRECTIONS[face]);
  if(!chainFloor(s,s.p,next)||!startStep(s,face,false,false,true))return false;
  s.motion.chain=beat;
  event(s,'chainStep',{at:{...s.p},foot:s.strides,face,beat,life:.28});
  s.buffer={chain:{...chain,steps:chain.steps-1}};
  return true;
 }
 if(s.clock+1e-8<s.attackReady){
  s.buffer={chain:{...chain,steps:0},readyAt:s.attackReady};
  return true;
 }
 const facing=aim??chain.aim;
 if(s.face!==facing){s.face=facing;s.revision++;}
 startMelee(s,primaryWeapon(s),facing);
 s.melee.chain=chain;
 s.melee.sequence.beat=beat;
 return true;
}
function chainStrike(s,m){
 const {face,weapon,chain}=m,solid=p=>chainSolid(s,p);
 const e=s.foes.find(f=>f.id===chain.id);
 const from=position(s);
 if(!chainContact(s,e,m,solid,from))return;
 const before=e.hp;
 hurtFoe(s,e,chain.beat===CHAIN.limit?3:2,face,weapon,from);
 if(e.hp===before)return;
 const receipts=e.hp?chain.receipts:[...chain.receipts,e.id];
 pullPrizes(s,{receipts},from,solid);
 event(s,'chainHit',{from:{...from},at:foePosition(e,s.clock),hull:e.kind==='drone',id:e.id,beat:chain.beat,face,life:.27});
}
// Touch, keyboard and pad taps can arrive before the sling pose finishes.
// Record one press, never a repeating source, and leave movement independent.
export function pressAttack(s,assist=false){
 if(s.lastMelee?.pullStep)delete s.lastMelee.pullStep;
 const weapon=primaryWeapon(s);
 if(s.buffer?.chain)return false;
 const chain=assist&&chainTarget(s);
 if(chain){
  delete s.lastMelee.down;
  if(carryStrike(s,chain))return true;
 }
 // A fast reply as the reflected shot flies waits for the actual return.
 // A missed shot still gets a normal swing. Moving or dodging cancels it.
 if(!s.motion&&!s.melee&&!s.buffer&&!s.finisher&&!s.turn&&s.clock>=s.attackReady&&
    s.clock>=s.recoveryUntil&&lightReturning(s)){
  s.buffer={combat:weapon,face:s.face,light:true,readyAt:s.clock+.62};return true;
 }
 const switching=s.shotAt>=0&&s.clock-s.shotAt<STAFF.recovery||s.dodge&&s.clock-s.dodge.start<DODGE.landing;
 const returning=s.acorn?.interrupt===s.shotAt&&canWindBat(s);
 if(switching&&!s.buffer&&!s.melee&&s.clock<s.attackReady&&
    has(s,'staff')&&!s.motion?.dash&&!s.motion?.exit&&!s.dashLeft&&!s.glide&&!s.hook&&!s.finisher&&s.clock>=s.recoveryUntil){
  s.buffer={combat:weapon,face:s.turn?.face??s.face,readyAt:s.attackReady};
  if(returning){s.buffer.bat=true;s.acorn.press=s.clock;}
  else markReturnTap(s,s.clock);
  return true;
 }
 if(assist&&!switching)faceThreat(s,weapon);
 const ready=switching?returning:canWindBat(s);
 if(ready)s.acorn.press=s.clock;
 const accepted=attack(s,weapon,true);
 if(!accepted&&ready)s.acorn.press=null;
 if(accepted&&!ready)markReturnTap(s,s.clock);
 return accepted;
}
// A fresh neutral press may turn to an exposed foe. A held repeat has a
// narrower invitation: one neighbour began aiming at us during a missed
// swing. Both must still connect at the normal, later contact time.
function faceThreat(s,weapon,miss=null){
 if(!has(s,'staff')||s.watch||s.relicBoss?.hp||s.uros?.hp||s.motion||s.turn||s.buffer||
    s.finisher||s.hook||s.glide||s.leap||s.tether||s.dashLeft||s.gathered||s.worn||s.thread||
    s.melee||s.inFlight||s.focus||s.clock<s.recoveryUntil||s.clock+1e-8<s.attackReady||counterReady(s)||
    s.clock-s.walkEnded<.18||!miss&&s.lastMelee&&s.clock-s.lastMelee.start<STAFF.recovery+.10)return;
 const map=SCENES[s.scene],front=shift(s.p,...DIRECTIONS[s.face]);
 const solid=p=>blocked(s,p)||!!doorAt(map,p);
 if(propAt(map,front)||solid(front)||map.secret||s.scene==='witch')return;
 const scale=weapon==='staff'?staffScale(s):refined(s,'sword')?1.18:0;
 let found=null;
 for(const e of s.foes){
  if(!e.hp||e.finishAt)continue;
  const at=foePosition(e,s.clock);
  if(dist(s.p,at)>Math.max(1.78,STAFF.reach*scale))continue;
  const reaches=f=>{
   if(scale)return staffReach(s.p,at,f,solid,scale);
   const tile=shift(s.p,...DIRECTIONS[f]);
   return dist(tile,at)<.8&&!solid(tile);
  };
  if(reaches(s.face))return;
  if(miss){
   // Leave facing alone in a crowd, at a shield or for an attack aimed
   // somewhere else. Never rotate towards a switch or through a corner.
   if(found||e.phase!=='wind'||e.since<miss.start-1e-8||e.kind==='guard'||
      !e.targets?.some(p=>same(p,s.p))||dist(s.p,at)!==1)return;
  }
  if(e.sentry||e.guardian||e.warden||e.shove||foeInvulnerable(e,s.clock)||
    !['wind','strike','resting','stun'].includes(e.phase))continue;
  const face=towards(at.x-s.p.x,at.y-s.p.y,s.face);
  if(miss&&propAt(map,at))return;
  if(!reaches(face))continue;
  if(found&&found!==face)return;
  found=face;
 }
 // With a free swing, turn towards the sprout. A reachable melee
 // contact, a deliberate direction and any nearby device still win.
 if(!found&&canWindBat(s)&&s.acorn.target){
  const e=s.foes.find(e=>e.id===s.acorn.target&&e.hp);
  if(e){
   const q=foePosition(e,s.clock),f=towards(q.x-s.p.x,q.y-s.p.y,s.face);
   const next=shift(s.p,...DIRECTIONS[f]);
   if(!propAt(map,next)&&!solid(next))found=f;
  }
 }
 if(found&&found!==s.face){s.face=found;s.revision++;}
}
export function attack(s,weapon=primaryWeapon(s),answer=false){
 forgetContext(s);
 if(!has(s,'staff')||s.intro<PROLOGUE.length||s.clock<s.recoveryUntil||s.glide||s.finisher)return false;
 if(s.buffer?.reel||waitingForTool(s)){
  s.buffer.follow=weapon;return true;
 }
 if(queueRushAttack(s,weapon))return true;
 if(s.hook){
  s.buffer={hook:true,attack:weapon,face:s.hook.face,readyAt:s.hook.end};return true;
 }
 if(s.motion?.dash||s.dashLeft)return false;
 if(s.clock+1e-8<meleeReady(s,weapon,s.turn?.face??s.face)){
  const follow=requestMeleeFollow(s,weapon,s.turn?.face??s.face);
  if(follow){s.buffer=null;if(follow.targets)beginFollow(s,follow);}
  return !!follow;
 }
 if(weapon==='sword'&&s.motion){
  s.buffer={attack:weapon,face:s.turn?.face??s.face};s.turn=null;return true;
 }
 const face=s.turn?.hook&&s.gathered?s.gathered.face:s.turn?.face??s.face;
 return primarySwing(s,weapon,answer?counterFace(s,weapon,face):face);
}
// On a stationary, unaimed reply, turn once towards the attacker we slipped.
// The normal wind-up and collision still decide whether that attack connects.
// A charging foe is already braking onto its free tile during the wind-up.
function counterFace(s,weapon,face){
 const d=s.dodge;
 if(!counterReady(s)||d.attacker==null||d.steered||s.motion||s.turn||face!==d.face||face!==s.face)return face;
 // Only direct lunges and blade contact identify a boss. A volley,
 // wave or distant mark never pulls a planted reply off its chosen line.
 const body=s.relicBoss?.id===d.attacker&&bossBody(s);
 let at;
 if(body){
  if(body.airborne||body.phase==='reform')return face;
  at=body.at;
 }else{
  const e=s.foes.find(f=>f.id===d.attacker&&f.hp>0);
  if(!e)return face;
  at=e.brake&&e.phase==='resting'&&e.brake.start===e.since?e.p:foePosition(e,s.clock);
 }
 const next=towards(at.x-s.p.x,at.y-s.p.y,face);
 if(next===face)return face;
 const solid=p=>blocked(s,p)||!!doorAt(SCENES[s.scene],p);
 const canHit=f=>{
  if(weapon==='staff')return staffReach(s.p,at,f,solid,body?1:staffScale(s));
  const front=shift(s.p,...DIRECTIONS[f]);
  return dist(front,at)<.8&&!solid(front);
 };
 if(canHit(face)||!canHit(next))return face;
 s.face=next;s.revision++;
 return next;
}
// A slipped slam or hop keeps its armour until the full strike ends.
// Let a planted answer take that opening without pausing either actor.
function plateEnd(s,face){
 if(!s.dungeons||s.motion||s.turn||!counterReady(s))return;
 const guard=s.foes.find(e=>e.id===s.dodge.attacker&&e.hp&&e.phase==='strike');
 if(guard?.guardian&&same(guard.p,shift(s.p,...DIRECTIONS[face])))return guard.until;
 // A short pounce lands twice on the same tile. Plant the downswing
 // just after the second landing. Moving or turning can still opt out.
 if(guard?.warden&&!s.dodge.steered&&guard.tip&&same(guard.tip,s.p))return guard.until;
}
function primarySwing(s,weapon,face,pursuit=pursuitTargets(s,face,true)){
 const plates=plateEnd(s,face);
 // Keep movement free until wind-up. Turning away cancels the queued
 // tap. Split long frames at the real opening before resolving contact.
 if(plates&&plates+.035>s.clock+STAFF.wind+1e-8){
  s.buffer={combat:weapon,face,plates,readyAt:plates+.035-STAFF.wind};return true;
 }
 const behind=shadowTarget(s,face);
 const fromShroud=s.worn||!!behind,ambush=behind?new Set([behind.id]):shroudAmbushTargets(s);
 s.veilRush=null;
 finishHandoff(s);s.buffer=null;s.focus=false;breakShroud(s);layYarn(s,cue);
 startMelee(s,weapon,face,pursuit?.size?new Set(pursuit.keys()):null);
 if(plates)s.melee.landing=plates;
 if(pursuit?.size){
  // Hold the raised pose only as long as necessary. Do not move the target,
  // skip its floor collision or allow a mid-air hit through its protection.
  const swing=s.melee;swing.pursuit=pursuit;
  let landing=s.clock;
  for(const e of s.foes)if(pursuit.has(e.id)&&e.phase==='tumble')landing=Math.max(landing,e.until);
  swing.landing=landing;
  const delay=Math.max(0,landing+.035-s.clock-STAFF.wind);
  swing.start+=delay;swing.sequence.start+=delay;s.attackReady+=delay;
 }
 const reel=s.gathered?.reel,shade=s.gathered?.shade??[...(pursuit??[])].find(([,r])=>r.tied?.lined)?.[0];
 const gathered=takeGathered(s,face)??tiedSweep(pursuit);
 s.dashTargets?.clear();
 if(gathered)s.melee.hookStrike=gathered;
 if(gathered&&reel?.size)s.melee.reel=reel;
 if(behind)s.melee.behind=behind.id;
 if(fromShroud)s.melee.fromShroud=true;
 if(ambush)s.melee.ambush=ambush;
 if(shade&&gathered?.has(shade)){
  s.melee.shade=shade;s.melee.ambush=new Set([shade]);
 }
 return true;
}
function startMelee(s,weapon,face,linkTargets=null){
 s.lining=null;
 // A new two-hand swing releases an optional loot pull at its real position.
 cancelRopeLoot(s);
 // A grounded bow hit can precede Z/X without a weapon swap or a shorter
 // enemy hurt clock. Only its actually struck ordinary targets qualify.
 if(!linkTargets&&s.lastMelee?.weapon==='bow')linkTargets=requestMeleeFollow(s,weapon,face)?.targets??null;
 // The animation can follow through on the previous beat. These tags
 // expire with the sequence and do not open links or change the hit clock.
 const previous=s.lastMelee,counter=counterReady(s);
 if(counter)s.dodge.spent=true;
 const sequence=beginMeleeSequence(s,weapon,!!linkTargets);
 sequence.face=face;sequence.counter=counter;sequence.origin={...s.p};
 const repeated=!counter&&!linkTargets&&previous?.face===face&&previous.weapon===weapon&&
  s.clock-previous.start<=STAFF.recovery+.14&&s.clock>=previous.start+STAFF.recovery-1e-8;
 sequence.beat=repeated?(previous.beat+1)%3:0;
 s.attackReady=s.clock+STAFF.recovery;s.melee={weapon,face,start:s.clock,hit:false,contacts:new Set(),bossContact:false,sequence,...(linkTargets?{linkTargets}:{})};
 if(s.acorn)prepareBat(s);
 if(s.gleam){s.melee.light=s.gleam;s.gleam=null;}
 event(s,weapon==='sword'?'swordWind':'staffWind',{at:{...position(s)},face,life:STAFF.duration});
}
function beginFollow(s,follow){
 const continued=s.lastMelee?.weapon==='staff'||s.lastMelee?.weapon==='sword';
 finishHandoff(s);s.buffer=null;s.focus=false;breakShroud(s);layYarn(s,cue);
 if(follow.weapon==='sword')s.castAt=s.clock;
 startMelee(s,follow.weapon,follow.face,follow.targets);
 s.melee.continued=continued;
 if(follow.next)s.lastMelee.follow=follow.next;
}
function cutAtBlade(s,at){
 const book=s.compositor;
 // A timely sidestep in place lands on top of the open binding. Only
 // the riposte to this exact impact can cut at the hilt as well as ahead.
 const answer=book?.book&&book.phase==='open'&&pendingCounter(s)&&s.dodge.hit===book.since;
 const planted=answer&&!s.motion&&same(s.p,book.at);
 if(!cutArchive(s,planted?book.at:at,cue))return false;
 if(answer){rewardCounter(s);confirmCounter(s,book.at);}
 return true;
}
function swordContact(s,face){
 const at=shift(s.p,...DIRECTIONS[face]);event(s,'swing',{at,face,wide:refined(s,'sword'),life:STAFF.duration});
 if(shearBriar(s,at,cue)||relicAction(s,SCENES[s.scene],'sword',face,cue)||secretSealUse(s,'sword',SCENES[s.scene],cue)||pushSecretBlock(s,face,SCENES[s.scene],cue)||pushSecretPrism(s,face,cue))return;
 if(s.dungeons){
  const origin=position(s),map=SCENES[s.scene];
  sweepLoot(s,map,cue,origin,face,p=>blocked(s,p)||!!doorAt(map,p),refined(s,'sword')?1.18:1);
  for(const blade of SCENES[s.scene].props){
   if(blade.kind!=='grass'||!activeProp(s,blade)||!staffReach(origin,blade,face,p=>blocked(s,p),refined(s,'sword')?1.18:1))continue;
   cutGrass(s,SCENES[s.scene],cue,blade);
  }
 }
 if(refined(s,'sword')){
  swordCleave(s,position(s),face,p=>blocked(s,p)||!!doorAt(SCENES[s.scene],p));
  const [dx,dy]=DIRECTIONS[face];for(const side of [-1,1]){
   const target=shift(at,dy*side,-dx*side);
   if(staffReach(position(s),target,face,p=>blocked(s,p),1.18))cutGrass(s,SCENES[s.scene],cue,target);
  }
 }
 if(rollCrag(s,cue))return;
 if(breakBarrier(s,at,'sword',face)){cue(s,barriers[s.scene].opened);return;}
 if(s.scene==='highpass'&&same(at,SCREE)&&openScree(s,'sword')){cue(s,'검으로 돌허리를 밀었다. 흰 금을 따라 바위가 갈라지며 옛 발자국이 드러난다.');return;}
 if(!cutAtBlade(s,at)&&!strikeArchive(s,position(s),face,p=>blocked(s,p),'sword')&&!pushPrism(s,cue)&&!pushStone(s,cue)&&!tipShelf(s,cue)&&!leverRoot(s,cue)&&(s.dungeons||!cutGrass(s,SCENES[s.scene],cue))&&!strikeUros(s,2,at,cue,'sword')&&!refined(s,'sword'))swordStrike(s,at,s.dungeons?face:s.face,p=>blocked(s,p)||!!doorAt(SCENES[s.scene],p));
}
export function lightAim(s,mark=s.gleam,face=s.face){
 return lightTarget(s,mark,position(s),face,p=>blocked(s,p)||!!doorAt(SCENES[s.scene],p),foePosition);
}
function advanceStaff(s){
 const swing=s.melee;if(!swing)return;
 if(s.motion?.dash){s.melee=null;return;}
 if(swing.chain){
  if(!swing.hit&&s.clock+1e-8>=swing.start+STAFF.wind){
   swing.hit=true;
   chainStrike(s,swing);
   const sword=swing.weapon==='sword';
   event(s,sword?'swing':'staffSwing',{at:sword?shift(s.p,...DIRECTIONS[swing.face]):{...s.p},face:swing.face,life:STAFF.duration});
  }
  if(s.clock+1e-8>=swing.start+STAFF.recovery)s.melee=null;
  return;
 }
 // Keep the loose cloth moving if a second swing takes over the recovery.
 if(swing.light&&!swing.hit&&s.clock+1e-8>=swing.start+STAFF.wind){
  const at=lightAim(s,swing.light,swing.face);
  if(at){
   swing.lit=swing.light.id;
   if(!swing.light.boss){
    (swing.linkTargets??=new Set()).add(swing.lit);swing.sequence.linked=true;
   }
   else event(s,'lightStrike',{from:{...position(s)},at:{...at},face:swing.face,boss:true,life:.29});
  }
 }
 if(swing.fromShroud&&!swing.hit&&s.clock+1e-8>=swing.start+STAFF.wind){
  event(s,'shedHood',{at:{...position(s)},face:swing.face,scene:s.scene});
 }
 if(swing.weapon==='sword'){
  if(!swing.hit&&s.clock+1e-8>=swing.start+STAFF.wind){swing.hit=true;swordContact(s,swing.face);}
  if(s.clock+1e-8>=swing.start+STAFF.recovery)s.melee=null;
  return;
 }
 if(s.clock+1e-8>=swing.start+STAFF.wind&&s.clock<=swing.start+STAFF.active+1e-8){
  const origin=position(s),map=SCENES[s.scene],solid=p=>blocked(s,p)||!!doorAt(map,p);
  if(!swing.hit)sweepLoot(s,map,cue,origin,swing.face,solid,staffScale(s));
  const hit=staffStrike(s,origin,swing.face,solid,swing.contacts);
  brushGrass(s,map,origin,swing.face,solid,swing.brushContacts??=new Set(),staffScale(s));
  const archiveHit=!swing.archiveContact&&strikeArchive(s,origin,swing.face,solid);
  if(archiveHit)swing.archiveContact=true;
  const boss=!swing.bossContact&&s.uros?.hp&&urosPosition(s);
  const bossHit=boss&&(swing.lit==='uros'||staffReach(origin,boss,swing.face,solid,staffScale(s))||
   urosOpening(s)&&meetsBossEdge(s,origin,boss,swing.face,solid))&&strikeUros(s,1,boss,cue,'staff',origin);
  if(bossHit)swing.bossContact=true;
  const surface=!swing.surfaceContact&&staffObstacle(origin,swing.face,solid),object=surface&&(propAt(map,surface.cell)??(cargoSolid(s,surface.cell)?{...surface.cell,kind:'railCrate'}:null));
  const obstacleHit=yieldsToImpact(object)&&strikeLooseObstacle(s,object,'staff',swing.face);
  if(obstacleHit)swing.surfaceContact=true;
  if(!swing.surfaceContact&&!swing.archiveContact&&!swing.bossContact&&!swing.contacts.size&&staffSurface(s,surface,swing.face,object))swing.surfaceContact=true;
  const relicHit=!swing.hit&&(bloom(s,swing.face,cue)||relicAction(s,map,'staff',swing.face,cue,origin));
  if(relicHit||bossHit)paceDuel(s,s.relicBoss??s.uros);
 if(!swing.hit){swing.hit=true;event(s,'staffSwing',{at:{...origin},face:swing.face,scale:staffScale(s),hit:hit||!!bossHit||archiveHit||obstacleHit||relicHit,life:.28});}
  else if(hit||bossHit||archiveHit||obstacleHit){const contact=s.events.findLast(e=>e.type==='staffSwing');if(contact)contact.hit=true;}
 }
 if(s.clock+1e-8>=swing.start+STAFF.recovery)s.melee=null;
}
function advanceBat(s){
 const m=s.melee,source=m&&!m.hit&&m.sequence?.counter&&s.dodge?.pulse;
 advanceStaff(s);
 // Resolve the ordinary weapon first. A close hit or a solid obstacle
 // owns that swing, even when the drone itself is in range.
 if(source&&m.hit&&!s.acorn&&!s.dodge.answer&&!m.contacts.size&&!m.surfaceContact){
  const hero=position(s),e=s.foes.find(f=>f.id===source&&f.hp);
  if(e&&pelletContact(s,hero,foePosition(e,s.clock)).first===e)
   answerPulse(s,e,hero,p=>chainSolid(s,p),foePosition);
 }
 // hurtFoe records a kill before the drop is placed. Collect after all
 // contacts of this beat, using the same path and payment as a batted nut.
 if(m?.returnDrops){
  pullPrizes(s,{receipts:m.returnDrops},position(s),p=>blocked(s,p)||!!doorAt(SCENES[s.scene],p));
  delete m.returnDrops;
 }
 if(m?.hit&&(m.caught||m.bat&&s.acorn?.wind===m.start&&!s.acorn.flight)){
  batAcorn(s,position(s),p=>blocked(s,p)||!!doorAt(SCENES[s.scene],p),foePosition);
 }
}
function recover(s){
 interruptFinisher(s);
 const from={...position(s)};
 s.hp=maxHealth(s);s.p={...s.checkpoint};s.hook=null;s.gathered=null;s.veilRush=null;s.gleam=null;s.lining=null;s.dashTargets=null;s.glide=null;s.thread=null;s.tether=null;s.motion=null;s.leap=null;s.buffer=null;s.turn=null;s.walkEnded=-1;s.dashLeft=0;s.immuneUntil=s.clock+2;
 s.recoveryUntil=s.clock+.65;s.dodge=null;
 s.aimedEnd=null;s.inFlight=null;s.pending=null;s.shotAt=-5;s.melee=null;s.lastMelee=null;resetArchive(s);resetCourt(s);prepareWatch(s);rootEntry(s);enterUros(s);enterRelicRoom(s,SCENES[s.scene]);populateField(s);event(s,'recover',{at:{...s.p},from,life:.85});
 cue(s,'버터가 숨을 고르고 길목에 다시 섰다. 보물과 열어 둔 길은 간직하고 있다.');
}
function harm(s,hero,reason,kind,from,attacker){
 if(s.clock<s.immuneUntil)return false;
 // Boss attacks count as resolved on a dodge. Environmental hazards (steam,
 // surveillance glyphs and the chapel eyes) keep their own rules.
 if((s.relicBoss?.hp||s.uros?.hp||kind==='ink')&&dodgeContact(s,hero,kind,from,attacker))return true;
 interruptFinisher(s,'hurt');
 s.hp--;s.revision++;s.immuneUntil=s.clock+1.35;event(s,'hurt',{at:{...hero},kind,from:from&&{...from}});
 if(!s.hp)resolveLethal(s,hero);else cue(s,reason,2.5);return true;
}
function resolveLethal(s,at=position(s)){
 if(!saveWithFlask(s,at,cue))recover(s);
}
function advanceClock(s,dt){
 const before=s.clock,beforeBoss=bossBody(s);
 let fromHero=position(s);
 const aid=s.inFlight&&aidPosition(s);
 const column=s.scene==='dyeYard'&&s.inFlight?screenAlong(s):null;
 const archive=s.inFlight&&archiveBody(s,.57);
 s.clock+=dt;
 if(s.gathered?.until<=s.clock)s.gathered=null;
 if(s.lining&&!linedCord(s)){s.lining=null;if(s.buffer?.lining)s.buffer=null;}
 if(s.gleam?.until<=s.clock)s.gleam=null;
 if(s.veilRush&&(s.veilRush.until<=s.clock||!s.veilRush.until&&!groundRush(s)))s.veilRush=null;
 settleShelf(s,before,cue);
 if(s.tether?.tieFace)settleKnot(s,cue);
 if(s.glide)settleStone(s,cue);
 lightNearbyLamps(s,SCENES[s.scene],position(s));
 advanceRelief(s,dt,cue);rollLine(s,before);
 secretTime(s,SCENES[s.scene],position(s),dt,cue);
 const shot=s.inFlight;catchPellet(s,shot,before,column);
 if(aid)intercept(s,shot,before,aid,aidPosition(s)??AID_ROUTE.at(-1),.46,.39,'wood');
 if(observe(s,SCENES[s.scene],position(s),dt,cue)){
  // This return is not a charge across the field. Drop body-bound actions
  // and buffered replies, but let a pellet already in flight finish.
  interruptFinisher(s,'spotted');cancelHook(s);cancelRopeLoot(s);
  s.dashTargets=null;s.veilRush=null;s.gathered=null;s.gleam=null;s.lining=null;
  s.melee=null;s.lastMelee=null;
  if(!s.acorn?.flight)s.acorn=null;
  if(s.dodge){s.dodge.spent=true;s.dodge.hit=null;}
  fromHero=s.p;
 }
 palaceTime(s,SCENES[s.scene],position(s),dt,cue);
 rootsTime(s,position(s),dt,cue,harm);urosTime(s,SCENES[s.scene],position(s),before,dt,cue,harm);
 if(archiveRooms.has(s.scene))archiveTime(s,SCENES[s.scene],position(s),cue,harm);
 interceptArchive(s,shot,before,archive);
 advanceHook(s,p=>blocked(s,p)||!!doorAt(SCENES[s.scene],p),foePosition);
 advanceBat(s);
 const struck=s.relicBoss??s.uros;
 if(struck?.hitAt===s.clock){rewardCounter(s);confirmCounter(s,struck.p);}
 advanceRelicRoom(s,SCENES[s.scene],position(s),cue,harm);
 settleBossContact(s,SCENES[s.scene],fromHero,beforeBoss,position(s),cue,harm,p=>blocked(s,p)||!!doorAt(SCENES[s.scene],p));
 if(shot&&s.relicBoss?.hp)blockRelicShot(s,shot,before,beforeBoss);
 {
  const cursor=s.events.length,projectile=p=>projectileBlocked(s,p);
  advanceField(s,before,position(s),p=>blocked(s,p),()=>resolveLethal(s),fromHero,p=>blocked(s,p)||!!doorAt(SCENES[s.scene],p),{projectile,surface:dashSurface,droneSight:p=>projectile(p)||!!doorAt(SCENES[s.scene],p)});
  if(s.acorn||s.acornPull)advanceAcorn(s,position(s),p=>blocked(s,p)||!!doorAt(SCENES[s.scene],p),foePosition,hurtFoe,
   ids=>pickGold(s,SCENES[s.scene],cue,ids),landSeed);
  if(!s.motion&&s.purse.drops.size)pickGold(s,SCENES[s.scene],cue);
  for(let i=cursor;i<s.events.length;i++){
   const e=s.events[i];
   if(e.type==='breakBarrier')cue(s,barriers[s.scene].opened,3.4);
   else if(e.type==='splitScree')cue(s,e.cause==='roller'?'굴러간 돌판이 고갯돌을 깨뜨렸다. 동굴로 이어지는 길이 열렸다.':'도끼가 박힌 흰 금이 벌어졌다. 떨어져 나간 돌 사이로 고갯길이 이어진다.',3.3);
   else if(e.type==='stealBead')cue(s,e.healed?'버터가 먼저 구슬을 받았다. 체력 한 칸이 찼다.':'버터가 앞에서 구슬을 가로챘다.',2.6);
  }
 }
 if(s.scene==='switchyard')conductPulses(s,before,cue);
 const waking=s.scene==='gallery'&&s.bridgeAt!==null;
 updateMine(s,cue);
 if(waking&&s.latches.has('practice')){
  populateField(s);cue(s,s.foes.length?'철판이 걸렸다. 동쪽 광석 더미에서 발소리가 들린다.':'철판이 걸렸다. 다리와 북쪽 계단을 건널 수 있다.',4);
 }
 if(shot&&s.clock+1e-8>=shot.t+shot.flight){
  if(shot.shelfBell)shelfShot(s,cue);
  if(shot===s.inFlight&&s.aimedEnd===shot.to)hearStone(s,shot,noiseWall(s),foePosition);
  s.aimedEnd=null;
  event(s,'slingImpact',{at:{...shot.to},face:shot.face,surface:shot.surface,boss:!!shot.boss,counter:!!shot.counter,
   ...(shot.hull?{hull:shot.hull}:{}),...(shot.air?{air:shot.air}:{})});
  s.inFlight=null;
 }
 const follow=takeMeleeFollow(s);if(follow)beginFollow(s,follow);
 // Pin the first available target while it remains in reach. Comparing
 // distances on every frame would make the paw jump between neighbours.
 const down=s.lastMelee?.down;
 if(down){
  if(s.clock>down.t+CHAIN.until||s.events.some(e=>e.type==='hurt'&&e.t>=down.t))delete s.lastMelee.down;
  else if(!s.motion)down.mark=chainTarget(s)?.id;
 }
 advanceRopeLoot(s,SCENES[s.scene],p=>blocked(s,p),cue,position(s));
 if(wearing(s,'bell')&&(s.purse.drops.size||s.bellPull)){
  const map=SCENES[s.scene];
  advanceBell(s,map,position(s),p=>blocked(s,p)||!!doorAt(map,p),s.messageUntil>s.clock?()=>{}:cue);
 }
}
function combatReadyAt(s){
 if(s.buffer.plates||s.buffer.planted)return s.buffer.readyAt;
 if(s.buffer.light)return lightReturning(s)?s.buffer.readyAt:s.clock;
 // A successful sling interrupt can bring the melee follow forward.
 return s.buffer.combat==='sling'?s.buffer.readyAt:Math.min(s.buffer.readyAt,s.attackReady);
}
function nextCombatBeat(s,repeat){
 const input=s.buffer?.combat?combatReadyAt(s):s.buffer?.chain?s.buffer.readyAt:repeat?repeatReady(s):0;
 // Split a long display frame at the end of the dodge window, before
 // resolving the next swept body contact.
 const end=s.dodge?s.dodge.start+DODGE.window:0;
 return Math.min(meleeBeat(s),acornBeat(s),input>s.clock+1e-8?input-s.clock:Infinity,end>s.clock+1e-8?end-s.clock:Infinity);
}
function combatInput(s,repeat,sustain,held,grip){
 if(s.buffer?.combat){
  const {combat,face,returnTap,veil,grip:queuedGrip,draw}=s.buffer,readyAt=combatReadyAt(s);
  // Releasing early sends a normal tap on release. A recycled touch ID
  // or another body stepping in front cannot inherit the assisted catch.
  if(s.clock+1e-8<readyAt&&(!draw||grip===queuedGrip))return;
  s.buffer=null;
  if(s.clock>readyAt+.12||s.motion?.dash||s.motion?.exit||s.dashLeft||s.glide||s.hook||s.finisher||s.clock<s.recoveryUntil)return;
  if(combat==='sling'){
   const first=draw&&grip===queuedGrip&&interruptTarget(s,slingRay(s,face),true);
   const assist=!draw||first&&first.id===draw.id&&first.since===draw.since;
   if(draw&&assist)queuedGrip.opening=true;
   shoot(s,face,assist?queuedGrip:null);
  }
  else if(combat==='sword'&&s.motion)s.buffer={attack:combat,face,veil};
  else{
   primarySwing(s,combat,counterFace(s,combat,face));
   if(veil===s.immuneUntil&&relicUseTool(s)==='shroud')requestVeil(s);
  }
  if(returnTap!=null)markReturnTap(s,returnTap);
  return;
 }
 // Repeat on the same simulation beat at 30 and 60 Hz. Never overwrite a
 // deliberate turn, tool, dash, hook or landing follow with an extra swing.
 // The latest stance owns the hand. Old repeats cannot lower the
 // crown or shed the cloak, but a fresh attack still can. On a real
 // opening finishReflection resumes the hold.
 const returning=slingReturn(s,grip);
 if((repeat||returning)&&!s.focus&&!s.worn&&s.clock>=s.recoveryUntil&&!s.buffer&&!s.finisher&&!s.hook&&!s.glide&&!s.motion?.dash&&!s.motion?.exit&&
    !s.motion?.rushStop&&!s.dashLeft&&!s.leap&&s.clock+1e-8>=repeatReady(s)){
  if(sustain&&!held&&!s.motion&&!s.turn){
   const seed=chainTarget(s,true)??(!ridingShelf(s)&&!SCENES[s.scene].secret&&s.clock>=s.secretCaughtUntil&&
    retreatShot(s,p=>chainSolid(s,p)));
   if(seed?.readAt){s.lastMelee.repeatAt=seed.readAt;return;}
   if(seed){fireSeed(s,seed);return;}
   const landing=landingWait(s,p=>chainSolid(s,p));
   if(landing){s.lastMelee.repeatAt=landing;return;}
  }
  // A shot needs a planted stance. Once a nut is on its way back,
  // walking must not spend the next swing in empty air. Let a pending
  // turn land first, and never store an automatic sword tap after release.
  const r=s.acorn;
  if((sustain||returning)&&r&&!r.pitch){
   if(r.flight||s.turn||(s.motion&&primaryWeapon(s)==='sword'))return;
   if(r.press==null&&r.wind==null&&s.clock<=r.until){
    if(s.clock+1e-8<r.opens)return;
    if(canBat(s)){
     r.assisted=true;r.press=s.clock;
     if(attack(s,primaryWeapon(s),true))return;
     r.press=null;delete r.assisted;
    }
   }
  }
  // Holding the sling never fires another pellet or starts an ordinary
  // attack between catches, after a miss, or once the last nut lands.
  if(!repeat)return;
  const prev=s.lastMelee,weapon=primaryWeapon(s),face=s.face;
  const steady=sustain&&!held&&s.dungeons&&prev?.scene===s.scene&&prev.weapon===weapon&&
   prev.face===face&&prev.origin&&same(prev.origin,s.p)&&s.walkEnded<=prev.start&&
   s.clock<=prev.start+STAFF.recovery+1e-8;
  if(steady&&!prev.pivot&&!prev.counter&&!prev.linked&&!prev.down&&!prev.contacts.size&&
     !s.acorn&&!s.gleam&&!s.tether&&!s.lining&&!s.veilRush)faceThreat(s,weapon,prev);
  attack(s,weapon,true);
  // An ordinary repeat never refreshes the original expiry. A fresh
  // tap can still use the remaining time to advance on foot.
  const next=s.lastMelee;
  if(steady&&next&&next!==prev&&(prev.pivot||face!==s.face))next.pivot=true;
  if(prev?.down&&next&&prev!==next&&next.weapon===prev.weapon&&!next.linked&&!next.counter)next.down=prev.down;
 }
}
export function tick(s,elapsed,held=null,repeat=false,sustain=false,grip=null){
 if(s.intro<PROLOGUE.length)return;
 sustain=sustain&&repeat&&!s.watch&&!s.gauntlet&&!s.uros?.hp&&!s.relicBoss?.hp;
 if(held&&s.dodge&&!s.dodge.steered&&!s.dodge.spent)s.dodge.steered=true;
 if(s.lastMelee?.pullStep&&(!sustain||held))delete s.lastMelee.pullStep;
 const scene=s.scene,spotted=s.spottedAt;
 let left=Math.max(0,Math.min(.12,elapsed));
 while(left>1e-8&&s.spottedAt===spotted){
  if(s.finisher){const dt=Math.min(left,Math.max(1e-8,finisherBeat(s)));advanceClock(s,dt);left-=dt;continue;}
  // Defeat clears old holds. A fresh held direction should lead the first
  // swing on standing up, even on a frame spanning the end of recovery.
  if(s.clock<s.recoveryUntil&&(held||repeat)&&!s.buffer){
   const dt=Math.min(left,s.recoveryUntil-s.clock);
   advanceClock(s,dt);left-=dt;
   if(held&&s.clock>=s.recoveryUntil)pressDirection(s,held);
   continue;
  }
  combatInput(s,repeat,sustain,held,grip);
  if(s.buffer?.afterStrike&&veilInterrupted(s,s.buffer))s.buffer=null;
  if(s.buffer?.coil&&(s.motion||s.turn||s.buffer.face!==s.face||
     s.buffer.coil!==s.lastMelee||s.buffer.immune!==s.immuneUntil))s.buffer=null;
  if(!s.motion){
   if(s.leap&&!s.dashLeft){returnLanding(s,position(s),s.leap,s.dashFace);continue;}
   if(s.hook){
    const dt=Math.min(left,Math.max(1e-8,s.hook.end-s.clock));advanceClock(s,dt);left-=dt;continue;
   }
   if(s.buffer?.lining&&s.buffer.readyAt>s.clock){
    const wait=Math.min(left,s.buffer.readyAt-s.clock);advanceClock(s,wait);left-=wait;continue;
   }
   if(s.buffer?.reel&&!s.dashLeft){
    const wait=reelAt(s)-s.clock;
    if(wait>1e-8){const dt=Math.min(left,wait);advanceClock(s,dt);left-=dt;continue;}
    const {follow}=s.buffer;s.buffer=null;
    // A mid-rush button is a combat request, never an instruction to pull
    // a distant bridge, winch or puzzle switch on the destination tile.
    const caught=relicUseTool(s)==='rope'&&!s.tether&&!ropeTarget(s)&&!s.turn&&
     s.clock>=s.castAt+.3&&s.clock>=s.recoveryUntil&&s.foes.some(canReel)&&
     castHook(s,p=>blocked(s,p)||!!doorAt(SCENES[s.scene],p),foePosition);
    if(caught)s.castAt=s.clock;
    if(follow){
     if(caught)attack(s,follow);
     else s.buffer={rush:follow,expiresAt:s.clock+.20};
    }
   }
   if(s.buffer?.rush&&!held)plantRush(s);
   if(s.buffer?.rush&&!s.dashLeft){
    const {rush,expiresAt}=s.buffer;
    if(s.clock>expiresAt||s.clock<s.recoveryUntil||s.glide||s.leap||s.attackReady>expiresAt)s.buffer=null;
    else if(s.clock+1e-8>=s.attackReady){
     const face=s.turn?.face??s.face;
     if(s.face!==face){s.face=face;s.revision++;}
     s.turn=null;
     primarySwing(s,rush,face,pursuitTargets(s,face));
    }else{
     const dt=Math.min(left,s.attackReady-s.clock);advanceClock(s,dt);left-=dt;continue;
    }
   }
   if(s.buffer?.chain&&(s.buffer.readyAt??0)<=s.clock+1e-8){
    const {chain}=s.buffer;s.buffer=null;
    if(!held)carryStrike(s,chain);
   }
   if(s.buffer&&!s.buffer.chain&&!s.buffer.reel&&!s.buffer.rush&&!s.buffer.combat&&
      (s.buffer.readyAt??0)<=s.clock+(s.buffer.afterStrike||s.buffer.coil?1e-8:0)){
    const queued=s.buffer;s.buffer=null;
    const atTarget=!queued.at||same(s.p,queued.at)&&s.face===queued.face&&nearby(s)?.useTool===queued.item;
    if(queued.inspect){
     if(contextMatches(s,queued,nearby)){
      if(s.face!==queued.face){s.face=queued.face;s.revision++;}
      s.turn=null;interact(s);
     }
    }else if(queued.dash){
     if(s.clock<=queued.expiresAt){
      if(s.face!==queued.face){s.face=queued.face;s.revision++;}
      if(quickBow(s)){
       if(queued.follow)queueRushAttack(s,queued.follow);
       if(queued.thenHook&&groundRush(s))use(s);
      }
     }
    }else if(queued.attack){
     s.face=queued.face;
     if(attack(s,queued.attack)){
      if(queued.returnTap!=null)markReturnTap(s,queued.returnTap);
      if(queued.veil===s.immuneUntil&&relicUseTool(s)==='shroud')requestVeil(s);
     }
    }else if(queued.shot){
     if(same(s.p,queued.at)&&s.face===queued.face&&rangedPrompt(s))shoot(s);
    }else if(queued.item===relicUseTool(s)&&atTarget){
     if(queued.coil)castGather(s,queued.thenDash);
     else if(queued.afterStrike){
      // Only the cloth. Never press a seal, pull a thread, or store a
      // second interaction on the tile where the moving attack landed.
      if(!s.worn&&!s.thread&&!s.glide&&!s.leap&&s.clock>=s.castAt+.3&&s.clock>=s.recoveryUntil){
       s.melee=null;s.castAt=s.clock;cancelMeleeFollow(s);flipShroud(s,cue);
      }
     }else{
      if(s.face!==queued.face){s.face=queued.face;s.revision++;}
      use(s);
     }
     if(queued.thenDash&&(queued.coil||s.worn||s.hook||s.buffer?.lining))quickBow(s);
     if(queued.follow&&(queued.coil||s.worn||s.hook||s.buffer?.lining||groundRush(s)))attack(s,queued.follow);
     if(s.buffer?.lining)continue;
    }
   }
   if(!s.motion&&s.dashLeft){
    s.dashLeft--;
    if(!startStep(s,s.dashFace,true)&&(s.buffer?.rush||s.buffer?.reel)){s.dashLeft=0;continue;}
   }
   const planting=s.melee&&!s.melee.hit&&(s.melee.weapon==='sword'||s.turn?.hook&&s.melee.hookStrike);
   if(!s.motion&&!planting&&!ridingShelf(s)){
    const step=s.turn,direction=step?.face??held;s.turn=null;
    if(direction)startStep(s,direction);
    if(step?.hook&&sustain&&!held&&
       s.motion&&!s.motion.impact&&!s.motion.exit&&s.melee?.hookStrike&&s.lastMelee===s.melee.sequence&&
       chainFloor(s,s.p,s.motion.to)){
     // One short tap made before the catch may carry the volley out
     // of the crowd. The only eligible target is a survivor of this sweep.
     s.lastMelee.pullStep={to:s.motion.to,targets:s.melee.hookStrike};
    }
   }
   if(!s.motion){
    const until=nextCombatBeat(s,repeat);
    const step=Math.min(left,until>1e-8?until:left);advanceClock(s,step);left-=step;continue;
   }
  }
  const m=s.motion,remaining=Math.max(0,m.start+m.duration-s.clock),until=nextCombatBeat(s,repeat);
  // Give a short, two-tile drive a contact beat even on a long display frame.
  const hit=m.tiedTargets?m.start+m.duration/3-s.clock:Infinity;
  const dt=Math.min(remaining,left,until>1e-8?until:left,hit>1e-8?hit:Infinity);
  advanceClock(s,dt);left-=dt;
  if(s.motion!==m)break;
  if(remaining-dt<1e-8){finishStep(s);if(s.sceneChanged){s.sceneChanged=false;break;}}
 }
 if(elapsed>0&&s.scene===scene&&s.spottedAt===spotted)combatInput(s,repeat,sustain,held,grip);
 s.events=s.events.filter(e=>s.clock-e.t<(e.life??(e.type==='acquire'?2:.85)));
}
function rangedPrompt(s){
 if(s.motion)return null;
 if(inYard(s)&&!s.oreLift&&s.purse.stones){
  const ray=slingSight(s,s.face);
  if(ray.hit==='ore')return {...ray.to,kind:'rangedTarget',useAttack:'sling',label:'광석 걸쇠 쏘기'};
 }
 if(s.face!=='up')return null;
 let point,label;
 if(s.scene==='entry'&&s.rig.exposed&&!s.rig.open&&s.pinAt===null&&s.p.x===WINCH.pin.x&&s.p.y>WINCH.grate.y&&s.p.y<=WINCH.pin.y+5){point=WINCH.pin;label='새총으로 제동핀 맞히기';}
 if(s.scene==='cache'&&!s.rig.docked&&!s.cart&&s.p.x===YARD.brake.x&&s.p.y>=9&&s.p.y<=11){point=YARD.brake;label='새총으로 광차 브레이크 풀기';}
 if(s.scene==='rainStacks'&&!s.ferryTrip&&s.p.x===FERRY.bell.x&&[FERRY.low,FERRY.high].includes(s.p.y)){point=FERRY.bell;label='새총으로 승강종 맞히기';}
 return point?{...point,kind:'rangedTarget',useAttack:'sling',label:s.dungeons&&!s.purse.stones?'발밑의 짱돌 줍기':label}:null;
}
export function nearby(s){
 if(s.finisher)return null;
 if(s.clock<s.recoveryUntil)return null;
 const flower=fireflower(s)||ashPrompt(s);if(flower)return flower;
 const freight=cargoPrompt(s);if(freight)return freight;
 const localRelic=relicPrompt(s,SCENES[s.scene]);
 if(localRelic)return localRelic;
 const secret=secretPrompt(s,SCENES[s.scene]);if(secret)return secret;
 const prism=prismPrompt(s),device=forkPrompt(s)||prism||mistPrompt(s);
 if(device){
  if(device===prism&&has(s,'sword')&&!s.court.procession&&['left','right'].includes(s.face))return {...device,useTool:'sword',label:'검으로 겹유리 수레 밀기'};
  return device;
 }
 if(has(s,'rope')&&hookable(s,SCENES[s.scene]))return {...s.uros.pin.at,kind:'thornHook',useTool:'rope',label:'박힌 갈래에 밧줄 걸기'};
 if(s.glide)return null;
 if(!s.motion&&onSlab(s)){
  const step=shift(s.p,...DIRECTIONS[s.face]);
  // E keeps using the same impulse on a track already pressed flat. Walking
  // off is still a direction input; a hard bank retains its context exit.
  if(has(s,'bow')&&inScree(s.scene,step))return {...step,kind:'slabLaunch',useTool:'bow',label:'활로 돌판 밀기'};
  if(!blocked(s,step))return {...step,kind:'slabEdge',label:'돌판에서 내리기'};
 }
 const tool=cragPrompt(s)||aidPrompt(s)||yardPrompt(s)||tiePrompt(s)||yarnPrompt(s);if(tool)return tool;
 const map=SCENES[s.scene],front=shift(s.p,...DIRECTIONS[s.face]);
 if(s.scene==='netiHut'&&s.p.y===compassDoor.y+1&&(s.p.x===compassDoor.x||s.p.x===compassDoor.x-1)){
  return {...compassDoor,kind:'storeroomDoor',label:s.rig.compass?'여섯 나침반 살펴보기':'창고 문 밀기'};
 }
 if(s.scene==='dyeYard'&&!s.motion&&front.y===7&&Math.abs(front.x-screenAlong(s))<.55)return {...front,kind:'wetCloth',label:'젖은 천 살피기'};
 if(has(s,'sword')&&!s.motion){
  const book=s.compositor;
  if(s.scene==='firstLeaf'&&book?.book&&book.phase==='open'&&book.rest!==null&&same(front,book.at)){
   return {...book.at,kind:'bookBinding',useTool:'sword',label:'검으로 붉은 책끈 끊기'};
  }
  const object=map.props.find(o=>same(o,front));
  const action=object?.kind==='rubble'&&!s.water.rubble?(s.expedition&&!drained(s)?'검으로 잔해 떠보기':'검으로 잔해 치우기'):
   object?.kind==='hinge'&&['up','right'].includes(s.face)&&s.witch.shelf!==s.face?'검으로 책장 받치기':
   object?.kind==='rootValve'&&['up','left','right'].includes(s.face)?s.face==='up'?'검으로 북쪽 물길 열기':'검으로 벽감 물길 열기':
   object?.kind==='rainCork'&&!s.archive.water?'검으로 나무쐐기 빼기':
   object?.kind==='grass'&&!s.purse.cut.has(object.id)?'검으로 풀 베기':null;
  if(action)return {...object,useTool:'sword',label:action};
 }
 const stairRing=!s.archive.stair&&archiveStairRing(s);
 if(stairRing){
  return {...stairRing,kind:'stairRing',useTool:'rope',label:'밧줄로 접이계단 내리기'};
 }
 if(has(s,'rope')&&!s.motion&&s.scene==='emberway'&&s.root.crossed&&!s.root.retreat&&same(front,RETURN_RING)){
  return {...front,kind:'retreatRing',useTool:'rope',label:'밧줄로 귀환 계단 열기'};
 }
 // A friend may still want the fountain when Butter is at full health.
 const list=map.props.filter(o=>o.label&&dist(s.p,o)<=1&&activeProp(s,o)&&(inspectionAvailable(s,o,map,restSite(s,o))||visitAt(s,o))&&(o.kind!=='grass'||!s.purse.cut.size&&same(front,o)))
  .map(o=>{
   const visit=visitAt(s,o);
   if(visit)return {...o,label:trips[visit].action};
   if(o.kind==='workTicket'&&pouch(s.cargo)&&s.latches.has('main'))return {...o,label:s.rig.freight?'운반 기록 확인':'광석 운반 의뢰 살피기'};
   const chapter=relicReplay(s,map,o);
   if(chapter)return {...o,label:RELIC_DUNGEONS[chapter].title+' 들어가기'};
   const label=restSite(s,o)?.label??(o.kind==='coinChest'&&o.requires&&!s.cleared.has(o.requires)?'돌 문양의 동전함 살피기':o.kind==='coinChest'&&s.purse.caches.has(o.id)?'빈 동전함 살피기':
    o.kind==='drum'&&!s.rig.exposed?'권양기 덮개 열기':
    o.kind==='freightBrake'?(s.trails.wicket?'열린 화물 샛문 살피기':'화물 샛문 열기'):
    o.kind==='rootSpring'&&!s.root.shown?(s.expedition?'벽샘의 꽃눈 살피기':'벽샘을 막은 재 걷어내기'):
    o.kind==='sluiceBolt'&&s.veil.latch?'열린 물문 살피기':
    o.kind==='shearsBench'&&seamstressHome(s)==='palaceGarden'?'재단대의 쪽지 읽기':o.label);
   return label===o.label?o:{...o,label};
  });
 const ahead=list.find(p=>same(p,front));
 const ranged=rangedPrompt(s);if(ranged&&ahead?.kind==='floatBell')return ranged;
 if(ahead||s.motion)return ahead??list[0]??crownGuardPrompt(s);
 if(ranged)return ranged;
 if(has(s,'bow')&&facesCrossing(s))return {...front,kind:'jumpBank',useTool:'bow',label:'활로 맞은편 건너기'};
 const release=s.thread?{...s.p,kind:'yarnRelease',label:'수선 잠시 멈추기'}:null;
 const grass=has(s,'sword')&&map.props.find(o=>o.kind==='grass'&&same(o,s.p)&&!s.purse.cut.has(o.id));
 return weightPrompt(s)??list[0]??release??lanternPrompt(s)??ropePrompt(s)??ropeLootPrompt(s,p=>blocked(s,p))??(grass?{...grass,useTool:'sword',label:'검으로 발밑 풀 베기'}:null)??crownGuardPrompt(s);
}
export function interact(s){
 if(queueContext(s,nearby))return;
 const object=nearby(s),before=s.hp,notice=s.notice,result=inspectObject(s,object);
 recordRest(s,object,before);
 // Keep the real rest and its healing. A buffered or rejected press must
 // not consume a promise, even if it was made right beside the landmark.
 if(object&&s.notice!==notice){
  const key=keepPromise(s,object);
  if(key){
   cue(s,friendName(trips[key].id)+'　“'+tripStory(s,key).line+'”',4.6);
  }else{
   const thanks=takeWatch(s,object,s.hp-before);
   if(thanks)cue(s,thanks,4.2);
  }
 }
 return result;
}
function inspectObject(s,obj){
 if(s.intro<PROLOGUE.length){nextIntro(s);return;}
 if(s.clock<s.recoveryUntil)return;
 if(obj)finishHandoff(s);
 if(obj?.kind==='cargoDash'){quickBow(s,{feedback:true});return;}
 if(obj?.kind==='cargoPush'){walk(s,s.face);return;}
 if(obj?.kind==='cargoReset'){resetBox(s,cargoAt(s,obj),p=>cargoOccupied(s,p),cue);return;}
 if(obj?.kind==='cargoApple'){millApple(s,cue);return;}
 if(obj?.kind==='cargoFence'||obj?.kind==='cargoRelay'||obj?.kind==='cargoHint'){cue(s,cargoHint(s));return;}

 const replay=obj&&relicReplay(s,SCENES[s.scene],obj);
 if(replay){enter(s,relicEntry(replay));return;}
 if(obj?.kind==='relicPedestal'){
  const room=SCENES[s.scene].relicDungeon;
  if(relicGiftReady(s,room))receive(s,room.id);
  else if(room.id==='crown')cue(s,'받침대에 작은 열쇠와 두 파수꾼의 문양이 새겨져 있다.');
  else cue(s,'받침대의 서쪽 문양이 꺼져 있다. 서쪽 방을 먼저 살피자.');
  return;
 }
 if(obj?.kind==='relicSupplies'&&s.dungeons){
  const id=SCENES[s.scene].relicDungeon.id,flag=id+'-supplies';
  if(s.dungeons.seals.has(flag)){cue(s,'보급 상자는 비어 있다.');return;}
  s.dungeons.seals.add(flag);s.hp=maxHealth(s);gatherStones(s,6);s.revision++;
  event(s,'relicSpark',{at:obj,life:.8});cue(s,'체력을 채우고 짱돌 여섯 개를 챙겼다.',3);return;
 }
 if(s.dungeons&&['relicKeyChest','relicMasterChest'].includes(obj?.kind)){claimRelicKey(s,SCENES[s.scene],obj,cue);return;}
 if(obj?.kind==='relicSign'){
  const map=SCENES[s.scene],room=map.relicDungeon;
  if(room?.part==='boss'&&s.relicBoss?.hp){
   const d=RELIC_DUNGEONS[room.id];cue(s,d.boss+'　“'+d.greeting+'”',4.6);
  }else cue(s,relicHint(s,map)?.[1]??obj.label,4);
  return;
 }
 if(obj?.kind==='relicBell'){attack(s,'staff');return;}
 if(obj?.kind==='relicRope'){
  if(s.clock>=s.castAt+.3){alignTrial(s,'rope');s.castAt=s.clock;relicAction(s,SCENES[s.scene],'rope',s.face,cue);}
  else if(obj.useTool)deferContext(s,obj,{readyAt:s.castAt+.3});
  return;
 }
 if(obj&&secretInspect(s,obj,cue))return;
 if(obj?.kind==='yarnRelease')return layYarn(s,cue);
 if(obj?.kind==='lantern'){setLantern(s,true);cue(s,'지팡이 등불 켜짐',1.5);return;}
 if(obj?.kind==='caveMist'){inspectMist(s,cue);return;}
 if(obj?.kind==='crownGuard'){equipAndUse(s,'crown');return;}
 if(obj?.useAttack==='sling'){
  if(s.dungeons&&!s.purse.stones){
   gatherStones(s,1);cue(s,'장치 앞에 떨어진 짱돌을 주웠다.',2.3);return;
  }
  const readyAt=Math.max(s.shotReady,s.attackReady);
  if(readyAt>s.clock)s.buffer={shot:true,at:{...s.p},face:s.face,readyAt};else shoot(s);
  return;
 }
 if(obj?.useTool==='bow'&&(obj.kind==='jumpBank'||obj.kind==='slabLaunch')){
  const state=quickBowState(s);
  if(state.kind==='waiting')deferContext(s,obj,{readyAt:state.readyAt});
  else quickBow(s,{feedback:true});
  return;
 }
 if(obj?.kind==='ropeLoot'){
  if(s.motion||ridingShelf(s))return;
  // Borrow the rope for this interaction; E is not a change to either slot.
  releaseTool(s);
  const readyAt=Math.max(s.castAt+.3,s.shotAt+SLING_POSE_DURATION);
  if(readyAt>s.clock){deferContext(s,obj,{readyAt});return;}
  s.melee=null;s.castAt=s.clock;
  return useRopeLoot(s,p=>blocked(s,p),cue);
 }
 if(obj?.useTool){
  if(s.dungeons&&obj.useTool==='sword'){attack(s,'sword');return;}
  equip(s,obj.useTool);
  const readyAt=obj.useTool==='bow'?s.dashReady:Math.max(s.castAt+.3,obj.useTool==='sword'?s.attackReady:s.clock);
  if(readyAt>s.clock)s.buffer={item:s.equipped,face:s.face,at:{...s.p},readyAt};
  else use(s);
  return;
 }
 if(obj?.kind==='weightNotch'){cue(s,weightHint(s));return;}
 if(obj?.kind==='passRoller'){cue(s,'돌판의 서쪽 밑면에 검을 받칠 만한 홈이 있다. 아래로 난 좁은 길로 돌아갈 수도 있다.');return;}
 if(yieldsToImpact(obj)){s.focus=false;startStep(s,towards(obj.x-s.p.x,obj.y-s.p.y));return;}
 if(obj?.kind==='thornPost'){forkUse(s,SCENES[s.scene],cue);return;}
 if(!obj||archiveInspect(s,obj,cue)||aidInteract(s,obj,cue)||inspectYard(s,obj,cue)||rockConversation(s,obj,cue)||trailInteract(s,obj,cue)||rootsInteract(s,obj,cue)||courtInteract(s,obj,receive,cue)||shroudInteract(s,obj,receive,cue)||witchInteract(s,obj,receive,cue))return;
 switch(obj.kind){
 case 'coinChest':openCache(s,obj,cue);break;
 case 'slabEdge':startStep(s,s.face,false,true);break;
 case 'grass':cue(s,has(s,'sword')?'긴 풀잎에 이슬이 맺혀 있다. 검으로 한 번 베어 보자.':'버터의 발목까지 풀이 자랐다. 잎 사이에서 동전 빛이 난다.');break;
 case 'breadCart':case 'breadDisplay':cue(s,'우유빵 한 개는 2골드다. 가격표에서 살 물건을 고르자.');break;
 case 'bakeryTill':case 'breadWrap':cue(s,'우유빵은 2골드, 보온 보자기는 8골드다. 보자기에 감싼 빵은 체력 3칸을 회복한다.');break;
 case 'eshur':cue(s,s.root.ending?'에슈르　“버터 얼굴로 과자를 구웠는데… 볼이 부풀어서 다 붙어 버렸어요. 하나씩 떼어 먹을래요?”':s.purse.bun?'에슈르　“보온 마법을 조금만 더… 아휴, 또 서비스해 버렸네. 식기 전에 드세요.”':'에슈르　“우유빵 하나에 2골드예요. 이만큼 팔면 학교 운영비가… 아, 버터 건 갓 구운 걸로 드릴게요.”');break;
 case 'pastryTable':cue(s,s.promises?.erpin?.kept?.includes('cake')?'나란히 놓인 두 접시. 큰 딸기가 얹힌 쪽에 「버터 몫」이라고 쓰여 있다.':'딸기 케이크 위에 은박지가 꽂혀 있다. 「에르핀 몫. 딸기만 빼먹지 말 것!」');break;
 case 'teaStand':cue(s,'작은 찻잔 두 개가 놓여 있다. 한쪽 접시에는 딸기 꼭지만 세 개 남았다.');break;
 case 'bakeOven':s.hp=maxHealth(s);s.revision++;event(s,'ovenWarm',{at:obj});cue(s,'버터가 장갑을 벗고 화덕 가까이 손을 뻗었다. 발끝까지 기운이 돌아왔다.');break;
 case 'mistletoe':if(!has(s,'staff'))receive(s,'staff');else cue(s,winterReply(s));break;
 case 'drum':openWinchCover(s,cue);break;
 case 'lever':switchTrack(s,cue);break;
 case 'dock':if(!s.rig.docked)cue(s,'하역대가 비어 있다. 선로는 돌을 실은 광차까지 이어진다.');else if(!has(s,'bow'))cue(s,'동쪽 갱도가 열렸다. 돌기둥 사이로 집 지붕이 보인다.');else dispatchFreight(s,cue);break;
 case 'surveyPillar':cue(s,'네티 일행의 발굴 기록. 유난히 높은 식탁과 문짝, 안방의 여섯 나침반이 그려져 있다. 마지막 장에는 창고에서 발견한 고무줄총의 스케치가 있다.',6);break;
 case 'hutTable':cue(s,'높다란 식탁 위에 찻잔 두 개가 놓여 있다. 손잡이는 오래 쥐던 자리만 반들반들하다.',5);break;
 case 'hutBed':s.hp=maxHealth(s);s.revision++;cue(s,'큰 침상 가장자리에서 쉬었다. 체력이 찼다.');break;
 case 'hutStove':cue(s,'아궁이 안은 차갑다. 굴뚝으로 스민 흙이 다 타버린 장작 위에 소복이 쌓였다.');break;
 case 'storeroomDoor':
  if(!s.rig.compass)pushStoreroomDoor(s);
  else if(compassOpening(s)===1)cue(s,'나침반 여섯 개 사이에 둥근 자국이 패였다. 네티가 자철석 꼬리를 댔던 자리다.');
  break;
 case 'bowShelf':if(!has(s,'bow'))receive(s,'bow');else cue(s,'손잡이 모양으로 먼지가 걷혀 있다. 인간이 떠난 뒤 엘드르는 그 고무줄총을 집과 함께 흙으로 덮어 두었다.',5.5);break;
 case 'bridgeWinch':lowerBridge(s,cue);break;
 case 'rubble':cue(s,rubbleNote(s));break;
 case 'ifrit':case 'naia':visitSpirit(s,obj.kind,receive,cue);break;
 case 'fordSign':cue(s,'물에 씻겨 하얘진 바위가 양쪽에 마주 서 있다. 가느다란 돌길은 두 줄이다.');break;
 case 'cot':s.hp=maxHealth(s);s.revision++;cue(s,'따뜻한 담요 옆에서 숨을 돌렸다. 체력이 가득 찼다.');break;
 case 'lampNote':
  if(!s.water.letter){s.water.letter=true;s.revision++;event(s,'unseal');}
  cue(s,'마녀들의 쪽지　“우리는 왕궁으로 내려가요. 돌아오는 길을 알 수 있게 등불은 켜 둘게요.”');break;
 case 'roadSign':cue(s,signText(obj,door=>exitLocked(s,door)),5);break;
 default:cue(s,obj.label+' · 다음 여정에서 이어지는 길이다.');
 }
}
// Campaign notes describe what Butter has seen. Isolated practice scenes
// can still supply their own control help without marking the main journey.
function lead(s){
 if(s.expedition&&!bossWhisperId(s)){
  const map=SCENES[s.scene],note=fieldNote(s,map,returnLineTaut(s));
  return [note,note,note];
 }
 const boss=bossWhisperId(s);
 if(boss)return [boss==='uros'?'프론티어 우로스와 맞서기':RELIC_DUNGEONS[boss].boss+'와 맞서기',bossWhisper(s),bossWhisper(s,true),s.p.x,s.p.y];
 const dungeon=relicHint(s,SCENES[s.scene]);if(dungeon)return dungeon;
 const secret=secretLead(s);if(secret)return secret;
 if(s.scene==='serviceHall')return s.cleared.has(SENTRY)?
  ['열린 옆문으로 시간문 앞에 돌아가기','경보등이 꺼지고 동쪽 셔터가 올라갔어.','동쪽 옆문이 처음 본 시간문 앞으로 이어져. 서쪽으로 돌아가 정비교를 건너도 돼.',21,6]:
  ['정비실의 폭주한 드론과 맞서기','쏘고 난 뒤 옆 장갑이 열려. 방열하는 동안 렌즈 빛이 달라져.','조준이 멎으면 질주로 피해. 사격이 끝나 장갑이 열리면 가까이에서 지팡이로 반격해. 서쪽으로 물러나도 돼.',12,7];
 if(s.scene==='bakery')return ['에슈르 베이커리 · 쉬었다 광장으로','에슈르가 오븐에 우유빵을 넣었네. 난 따뜻한 냄새가 좋아.','나가려면 들어온 남쪽 문으로 가. 화덕 옆에서 쉬거나 진열대에서 빵을 살 수 있어.',12,13];
 const next=netiLead(s,has(s,'bow'))||archiveLead(s)||forkGuide(s)||passLead(s)||aidLead(s)||yardLead(s)||caveLead(s)||trailLead(s)||rootsLead(s)||crownLead(s)||shroudLead(s)||witchLead(s);if(next)return next;
 const bow=has(s,'bow'),sword=has(s,'sword');
 if(!has(s,'staff'))return ['겨우살이에게 지팡이 받기','무너진 입구 앞에 초록 머리가 보이지?','겨우살이 옆에 서서 조사해 줘.',11,7];
 if(s.scene==='witch'){
  if(s.water.rubble)return ['열린 계단으로 내려가 피난처 확인하기','처음 만났던 무너진 입구를 기억해?','북쪽 아치의 계단으로 걸어 들어가.',11,3];
  if(sword)return ['이프리트의 검으로 마녀 왕국 입구 열기','잔해 밑을 봐. 호숫가 돌추처럼 칼끝이 들어갈 틈이 있어.','잔해 한 칸 옆에서 마주 보고 검을 사용해.',11,3];
  return ['동쪽 들길로 에르피엔 외곽에 가기','불탄 길이 끝나는 쪽으로 나무색이 달라져.','겨우살이 오른쪽의 넓은 흙길을 끝까지 따라가.',23,9];
 }
 if(s.scene==='hub'){
  const road=SCENES.hub.exits.find(e=>e.to===(sword?'witch':'southwall')&&e.road);
  return sword?['서쪽의 마녀 왕국 입구로 돌아가기','처음 만났던 입구도 이 검이라면 열 수 있어.','광장에서 서쪽 들길로 가서 무너진 아치를 찾아.',road.x,road.y]:['남쪽 길로 모나티엄 발굴장에 가기','광장의 나뭇잎 문양 아래로 수레 자국이 나 있어.','왕궁을 등지고 광장에서 남쪽 흙길로 내려가.',road.x,road.y];
 }
 if(s.scene==='works')return s.returned||sword?['정령산 대폭포 · 물레 여울','작업구에서 물소리가 나.','수레 자국에 물이 튀어.',1,6]:['프로스트 노바 발굴구','땅 밑에서 쇳소리가 들려.','작업구 둘이 같은 사슬에 매달려 있어.',19,12];
 if(s.scene==='entry'){
  const note=clockNote(s,returnLineTaut(s)),at=s.latches.has('main')?{x:12,y:2}:returnLineTaut(s)?{x:12,y:10}:s.rig.open?{x:21,y:8}:s.rig.exposed?WINCH.pin:WINCH.drum;
  return [s.latches.has('main')?'지상 작업구':Number.isFinite(s.pinAt)?note:'시간문과 권양기',note,note,at.x,at.y];
 }
 if(s.scene==='cache'){
  if(bow)return ['동쪽 정비 통로로 가기','활을 쥐니 하역대 동쪽의 좁은 문을 열 수 있겠어.','하역대를 지나 오른쪽 위 통로로 가.',22,7];
  if(s.rig.docked)return ['열린 갱도를 따라 묻힌 옛집으로 가기','하역대에서 팽팽해진 쇠줄 끝에 밝은 틈이 보여.','하역장 오른쪽 아래에 열린 갱도로 들어가.',excavationMouth.x,excavationMouth.y];
  if(s.rig.track==='receiving')return ['브레이크를 풀어 광차 보내기','레일은 하역장으로 이어졌는데 바퀴가 아직 안 돌아.','광차 남쪽 창살 앞에서 북쪽으로 새총을 쏴.',8,7];
  return ['돌을 실은 광차로 발굴 통로 열기','갱도의 빗장과 하역장 저울이 같은 쇠줄에 묶였어.','아래 작업로의 전환기를 하역대 쪽에 붙인 뒤 광차 브레이크를 쏴.',12,10];
 }
 if(s.scene==='gallery'&&s.trails.oreChute&&(!s.latches.has('practice')||dist(s.p,{x:22,y:8})<=dist(s.p,{x:20,y:4})))return ['광석 배출구로 내려가 시간문 앞으로','아래쪽으로 굴러간 돌추가 문 톱니를 당겼어.','동쪽 벽의 열린 레일을 따라 내려가. 정비반 옆 통로에서 오른쪽으로 가면 황동 발판이 있어.',22,8];
 if(s.scene==='gallery'&&!s.trails.oreChute&&s.p.x>=17&&dist(s.p,barriers.gallery)<=4)return ['금 간 판자를 열고 시간문 앞으로','널빤지 뒤에 쇠줄이 달린 돌추가 걸려 있어.','금 간 널빤지를 지팡이로 치거나 몸으로 밀어 봐. 판자가 떨어지면 레일을 따라 내려가.',21,8];
 if(s.scene==='gallery')return s.latches.has('practice')?['북쪽 통로를 통해 처음 본 시간문으로 돌아가기','철판이 걸리자 북쪽 통로에서도 소리가 났어.','정비교 동쪽 손잡이에서 북쪽 계단으로 가.',20,4]:['끊어진 정비교를 건너 손잡이 돌리기','양쪽의 황동못이 마주 보는 한 줄만 턱이 온전해.','서쪽 끝 황동못에서 오른쪽을 보고 활로 질주한 다음 손잡이를 조사해.',s.p.x<13?9:15,s.p.x<13?8:9];
 if(s.scene==='falls'){
  if(!bow)return ['흰 여울을 기억하고 모나티엄에서 활 찾기','멀리 뛰어야겠어. 모나티엄에서 느낀 보물의 기척부터 찾아보자.','발굴구 계단이 공사장과 이어져 있어.',23,10];
  const row=FORD.rows.reduce((a,b)=>Math.abs(s.p.y-a)<Math.abs(s.p.y-b)?a:b);
  return s.p.x>=FORD.east?['폭포의 흰 여울을 활로 건너기','물보라 사이로 마주 보는 흰 돌이 보여. 위아래 두 줄 모두 맞은편까지 닿아.','가까운 흰 턱에서 서쪽을 바라보고 활로 질주해.',FORD.east,row]:['폭포 서쪽 길에서 정령호수로 들어가기','흰 바위 너머 낮은 숲길에서 물안개가 흘러 와.','서쪽 바위 사이 통로로 나가.',1,6];
 }
 if(s.scene==='lake'){
  if(!s.water.spring)return ['정령호수의 바위굴 입구 찾기','선착장에 나이아가 보여. 물고기들은 저쪽 바위굴로 가네.','나이아에게 길을 묻거나, 북서쪽 바위굴 앞에서 안개 너머 길을 조사해.',19,9];
  if(!sword)return ['북서쪽 가비아의 동굴로 들어가기','물안개가 걷히자 바위틈에 작은 돌얼굴들이 보여.','호숫가 북서쪽 길 끝에서 동굴로 들어가 가비아를 만나.',7,3];
  if(freeWater(s,'lake'))return ['열린 서쪽 수문으로 정령산 기슭에 가기','물이 빠지고 서쪽에 자갈길이 드러났어.','돌추에서 서쪽 수문을 지나 고개로 가.',1,11];
  return weightLead(s);
 }
 if(s.scene==='hearth'){
  if(!sword)return ['불빛을 따라 이프리트에게 검 받기','따뜻한 빛은 동쪽 용암 선반에서 나.','북쪽 걸음길을 따라가 이프리트 곁에서 말을 걸어.',16,5];
  if(freeWater(s,'hearth'))return ['들어 올린 물막이 아래로 호수에 돌아가기','남쪽 물길에 햇빛이 들어와.','돌추 바로 남쪽 출구로 나가.',17,13];
  return weightLead(s);
 }
 return freeWater(s,'lake')?['버드나무 고개로 에르피엔에 돌아가기','고개 동쪽 내리막 끝에 청록색 지붕이 보여.','동쪽 돌계단을 내려가 광장에서 서쪽 마녀 왕국 입구로 가.',22,9]:['수문을 기억하고 에르피엔을 거쳐 모나티엄으로 가기','이쪽 물살은 호수에서 조절할 수 있대.','동쪽으로 돌아나가 에르피엔 광장에서 남쪽 길을 찾아.',22,9];
}
export function localTask(s){const [title,observe,detail,x,y]=lead(s);return {title,observe,detail,x,y};}
export const objective=s=>lead(s)[0];
export const hint=(s,detail=false)=>lead(s)[detail?2:1];
export function clue(s){if(s.expedition)return null;const l=lead(s);return {x:l[3],y:l[4]};}
