import {friendPainter,homePin} from './worldtree-friend-art.js?v=promise407';
import {handoffMotion} from './worldtree-handoff.js?v=lantern406';
import {conversationDetail} from './worldtree-apostle-art.js?v=cast396';
import {picnic} from './worldtree-watch-art.js?v=watch390';
import {sidestep,actionStroke} from './worldtree-action-motion.js?v=foot386';
import {chainMark,chainWake,chainFlick} from './worldtree-chain-art.js?v=chain395';
import {dodgePose,dodgeWake,dodgeSlip,dodgeFooting} from './worldtree-dodge-art.js?v=tempo385';
import {staffCue} from './worldtree-gear-light.js?v=ink368';
import {groundResponse,swordContact} from './worldtree-device-art.js?v=ink368';
import {dropPose,fieldCoin,receipt,provision,chestPrize,grassLeaves} from './worldtree-reward-art.js?v=ink368';
import {butterExpression} from './worldtree-butter-expression.js?v=smile364';
import {fragments} from './worldtree-interior-details.js?v=bloom337';
import {miniature} from './worldtree-field-miniatures.js?v=petal334';
import {cargoLayer,cargoPrize,docket} from './worldtree-cargo-art.js?v=bloom337';
import {apple,fruitStand,harvestEffect} from './worldtree-orchard-art.js?v=lane336';
import {roomBackdrop} from './worldtree-room-backdrop.js?v=vault360';
import {relicBossPosition,relicUseTool} from './worldtree-relic-dungeons.js?v=vault360';
import {relicDuelAir} from './worldtree-relic-duel-effects.js?v=vault360';
import {relicFloor,relicDoor,relicProp,relicUnder,relicBossArt} from './worldtree-relic-dungeon-art.js?v=vault360';
import {grassReward} from './worldtree-journey-forage.js?v=gather341';
import {openFieldProp} from './worldtree-openfield-art.js?v=gather341';
import {pebble,pebblePile} from './worldtree-pebble-art.js?v=petal334';
import {secretFloor,secretDoor,secretProp,secretUnder,secretActors,secretOver} from './worldtree-secret-art.js?v=bow343';
import {stallGoods,shelterWeather} from './worldtree-return-art.js?v=bloom337';
import {ropeLootPosition} from './worldtree-rope-loot.js?v=gather341';
import {petalRush} from './worldtree-rally-flower.js?v=cup394';
import {spiritEffects} from './worldtree-spirit-art.js?v=spirits397';
import {acornAir,homeRun} from './worldtree-acorn-art.js?v=rally393';
import {linkTrial} from './worldtree-link-practice.js?v=links391';
import {practiceView} from './worldtree-practice-view.js?v=alert401';
import {prizeArc} from './worldtree-acorn.js?v=rally393';
import {bellPosition} from './worldtree-bell.js?v=bag390';
import {knotSignal} from './worldtree-charm-art.js?v=bag390';
import {archiveRooms} from './worldtree-archive.js?v=dungeons293';
import {archiveFloor,archiveDoor,archiveProp,archiveUnder,archiveActor,archiveEffects} from './worldtree-archive-art.js?v=bounce356';
import {stepMark} from './worldtree-footfall.js?v=lantern406';
import {expeditionFloor} from './worldtree-expedition-art.js?v=grove367';
import {roadMarks,leadingRoad,roadPhase} from './worldtree-waymarks.js?v=bounce356';
import {drawSignpost,destinationMemory} from './worldtree-waymark-art.js?v=vault360';
import {localBearings,nearbyToolMark,toolRubbing,lampFootsteps,inspectCorners} from './worldtree-landmark-art.js?v=gather341';
import {wickPainter,firelight} from './worldtree-wick-art.js?v=promise407';
import {lanternLighting,lanternFixtures} from './worldtree-lantern-art.js?v=weave339';
import {attackAlerts,windingUp} from './worldtree-attack-alert.js?v=alert401';
import {SLING_POSE_DURATION} from './worldtree-strikes.js?v=gale327';
import {foeInvulnerable,contactLift} from './worldtree-foe-hurt.js?v=combat201';
import {foeImpact,rushWake,hitRays,partingPose} from './worldtree-impact-art.js?v=weave339';
import {returnedHit} from './worldtree-link-response.js?v=synergy392';
import {bossOpening} from './worldtree-boss-cycle-art.js?v=break398';
import {bossImpact,bossPoint} from './worldtree-boss-impact-art.js?v=weave339';
import {bossCameraKick,bossContact} from './worldtree-boss-feedback.js?v=weave339';
import {isArena,arenaSpace,createRoomCamera,unobstructedFrame,createLightFrame} from './worldtree-camera.js?v=lane336';
import {warmWrap,milkBread} from './worldtree-pantry-art.js?v=crag76';
import {tiedBarrier,crossingFloor,wrappedCandy,tumblePose,splinters,sinkPose,splash,wallBurst} from './worldtree-rebound-art.js?v=bloom337';
import {WINDOWS} from './worldtree-crown.js?v=dungeons293';
import {passFloor,passDoor,passProp,passUnder,packEffects,cragActor} from './worldtree-highpass-art.js?v=bounce356';
import {pharmacyDoor,pharmacyFloor,pharmacyProp,reliefCart,pharmacyEffects} from './worldtree-apothecary-art.js?v=bloom337';
import {aidPosition,delivered} from './worldtree-relief.js?v=dungeons293';
import {movingFrame,mireBackdrop} from './worldtree-mire-art.js?v=gather341';
import {yardScene,INSPECTOR} from './worldtree-yard.js?v=circuit142';
import {yardPaving,yardFloor,yardDoor,yardUnder,yardProp,yardPiece} from './worldtree-yard-art.js?v=gather341';
import {groundPixel} from './worldtree-patrol.js?v=volley252';
import {patrolEffects} from './worldtree-patrol-art.js?v=bounce356';
import {createArtLibrary,treasureBounds as bounds} from './worldtree-art-library.js?v=carry358';
export {createArtLibrary};
import {CAVES} from './worldtree-cave.js?v=dungeons293';
import {cavernFloor,cavernDoor,cavernUnder,cavernProp} from './worldtree-cave-art.js?v=bloom337';
import {knownRegion} from './worldtree-atlas.js?v=vault360';
import {foundryDoor,pressureGate} from './worldtree-foundry-art.js?v=gather341';
import {acquiredTreasure} from './worldtree-relic-art.js?v=gather341';
import {slingRecoil,firingSling,slingFlight,slingImpact,sightLine,heardImpact,openingGlint,incomingHit} from './worldtree-sling-art.js?v=grip352';
import {trailFloor,trailBeyond,trailDoor,trailProp,trailUnder} from './worldtree-trail-art.js?v=gather341';
import {TRAILS} from './worldtree-journey-trails.js?v=gather341';
import {bakeryFloor,villageDoor,bakeryProp,streetFront} from './worldtree-village-art.js?v=bloom337';
import {strata} from './worldtree-strata.js?v=petal334';
import {rootScene,rootFloor,rootBeyond,rootDoor,rootUnder,rootProp,drawUros,forkActor,rootOver} from './worldtree-roots-art.js?v=bounce356';
import {urosPosition} from './worldtree-uros.js?v=gather341';
import {bellPair,witchScene,witchFloor,witchDoor,witchUnder,witchPerson,gatherUnder,lineInHand} from './worldtree-witch-art.js?v=carry358';
import {shroudScene,shroudFloor,shroudDoor,shroudUnder,shroudProp,shroudOver,yarnSpool} from './worldtree-shroud-art.js?v=gather341';
import {courtScene,courtFloor,courtDoor,courtUnder,courtProp,prismActor,courtLight,facetLight} from './worldtree-court-art.js?v=bow343';
import {environmentProp} from './worldtree-environment-art.js?v=petal334';
import {marshPaths} from './worldtree-marsh-paths.js?v=polish373';
import {materialFill,materialPattern} from './worldtree-environment-tiles.js?v=petal334';
import {fieldProp,craft} from './worldtree-fieldcraft-art.js?v=bloom337';
import {WIDTH,HEIGHT,DIRECTIONS,same} from './worldtree-world.js?v=relic23';
import {drawButter} from './worldtree-sprites.js?v=bounce356';
import {BUTTER_WORLD_SIZE,BUTTER_SCALE} from './worldtree-actor-density.js?v=focus187';
import {carryItem,drawCarry} from './worldtree-carry.js?v=carry358';
import {greetingCarryScale,residentDepth,NPC_ROWS} from './worldtree-npc-art.js?v=duels295';
import {drawEquipped,strokePose,visibleMelee} from './worldtree-butter-equipment.js?v=bounce356';
import {swingMotion} from './worldtree-swing-motion.js?v=swing369';
import {frames,hands} from './worldtree-butter-model.js?v=bounce356';
import {bladeTrail,staffExtension} from './worldtree-combat-fx.js?v=secrets194b';
import {towards} from './worldtree-facing.js?v=turn11';
import {lightAim,position,gait,gateOpen,exitLocked,has,activeProp,DOOR_SECONDS,DASH_TILES,slingSight} from './worldtree-journey.js?v=vault360';
import {SCENES,ATLAS,CONNECTIONS,TREASURES,SLUICES,roadKey} from './worldtree-journey-world.js?v=gather341';
import {riverScene,riverFloor,lakeBeyond,riverDoor,riverUnder,groove,riverProp,stonePosition,stoneArt,fieldFoe,warnTiles} from './worldtree-river-art.js?v=bounce356';
import {restMarker,restEffect} from './worldtree-rest-art.js?v=gather341';
import {carriedLight,strikeLight} from './worldtree-crown-fx.js?v=ink368';
import {cloakWake,veilUnder,flankMark,carriedWind} from './worldtree-link-air.js?v=synergy392';
import {shadowTarget} from './worldtree-treasure-links.js?v=links391';
import {bindingFor,bindWaist,waist,drawBridle,braceCel} from './worldtree-link-cord.js?v=synergy392';
import {foePosition,prizeFor,slingOpening} from './worldtree-journey-combat.js?v=gather341';
import {screenDensity,worldSurface,uiSurface,WORLD_CACHE_BUDGET} from './worldtree-render-density.js?v=quality314';
import {CROWN_TRIAL} from './worldtree-secret-fields.js?v=secrets313';
import {GLASS_RAIL} from './worldtree-glass.js?v=reflect247';
import {floorWidth,lightStrip,moveArena,walkFloor,walkingView} from './worldtree-floor-strip.js?v=ink368';

import {netiFloor,netiDoor,netiProp} from './worldtree-neti-art.js?v=gather341';
import {mineFloor,mineUnderlay,machineProp} from './worldtree-mine-art.js?v=gather341';
import {outsideRoom,roadExtensions,surfaceFloor,surfaceBeyond,beyondCrowns,scenery,slingshot,mistletoe,erpin,threshold,overhangingLeaves} from './worldtree-journey-scenery.js?v=gather341';
import {sentryUnder,sentryDoor,sentryPlaque} from './worldtree-sentry-art.js?v=bloom337';
import {drawFinisher,finisherMark,finisherPose} from './worldtree-finisher-art.js?v=bounce356';
import {combatCell} from './worldtree-butter-combat-poses.js?v=bounce356';
import {hoodedArt,wearingHood,hoodRelease,rollHood,looseCloth} from './worldtree-hood.js?v=bounce356';
import {eyeReturn,tiltReturningHero} from './worldtree-eye-return.js?v=return371';
import {butterWalk} from './worldtree-walk-motion.js?v=step349';
import {HERO_PLANT,leapHeight,heroGroundShadow} from './worldtree-hero-ground.js?v=ground205';
import {awarenessMark,stunMark} from './worldtree-foe-awareness-art.js?v=field206';
const T=32,TAU=2*Math.PI,clamp=(x,min,max)=>Math.max(min,Math.min(max,x));
const emptyPoses=[3,4,2];
const rect=(c,x,y,w,h,color)=>{c.fillStyle=color;c.fillRect(Math.round(x),Math.round(y),w,h);};
export function drawTreasure(c,art,id,x,base,extent){
 const i=TREASURES.findIndex(item=>item.id===id);if(i<0)return;
 const [l,t,w,h]=bounds[i],scale=extent/Math.max(w,h),width=Math.round(w*scale),height=Math.round(h*scale);
 const fine=art.studies?.naturalWidth===768,source=fine?art.studies:art.treasures,k=fine?2:1;
 c.save();c.imageSmoothingEnabled=true;c.imageSmoothingQuality='high';
 c.drawImage(source,(64*i+l)*k,t*k,w*k,h*k,Math.round(x-width/2),Math.round(base),width,height);c.restore();
}
// Standalone renderers can request the complete atlas set in one call.
export async function assets(){
 const art=createArtLibrary();await art.prepareAll();return art;
}
function treasureAt(c,art,id,x,feet,extent,centered=false){
 const i=TREASURES.findIndex(v=>v.id===id);if(i<0)return;
 const [, ,w,h]=bounds[i],height=Math.round(extent*h/Math.max(w,h));
 drawTreasure(c,art,id,x,feet-(centered?height/2:height),extent);
}
const inventoryScale={crown:.98,staff:.95,sword:.99,bow:.84,rope:.76,shroud:.76};
export function icon(canvas,art,id,inventory=false){
 const {c,width:w,height:h}=uiSurface(canvas);
 if(id==='dropHeart'){miniature(c,id,w/2,h*.9,Math.min(w,h)/17);return;}
 if(id==='warmWrap'){warmWrap(c,w/2,h/2,Math.min(w,h)*.9);return;}
 if(id==='thread'){yarnSpool(c,w/2,h/2,Math.min(w,h)*.9);return;}
 if(id==='flask'){
  if(environmentProp(c,art,'phial',w/2,h*.94,Math.min(w,h)/35))return;
  const k=Math.min(w/25,h/37);
  if(art.apothecary)c.drawImage(art.apothecary,324,234,25,37,(w-25*k)/2,(h-37*k)/2,25*k,37*k);return;
 }
 if(id==='pebble'){pebble(c,w/2,h/2,Math.min(w,h)*.74);return;}
 if(id==='coin'){craft(c,art,'coinFace',w/2,h*.9,Math.min(w,h)/(art.eliasAtlas?23:64)*.9);return;}
 if(id==='sling'){slingshot(c,art,w/2,h-2,h-4);return;}
 if(id==='apple'){apple(c,art,w*.45,h*.94,Math.min(w,h)/31);return;}
 if(id==='bun'){milkBread(c,w*.5,h*.53,Math.min(w,h)*1.04);return;}
 const i=TREASURES.findIndex(v=>v.id===id);if(i<0)return;
 const [, ,sw,sh]=bounds[i],size=inventory?Math.min(w,h)*inventoryScale[id]:Math.min(w,h)-4;
 if(inventory&&id==='crown'){
  c.save();c.translate(w/2,h/2);c.scale(1,1.25);
  drawTreasure(c,art,id,0,-size*sh/Math.max(sw,sh)/2,size);c.restore();return;
 }
 drawTreasure(c,art,id,w/2,(h-size*sh/Math.max(sw,sh))/2,size);
}
export function illustrateTreasure(canvas,art,id){
 const {c,width:side}=uiSurface(canvas),i=TREASURES.findIndex(t=>t.id===id);
 const [left,top,w,h]=bounds[i],size=side-18,k=size/Math.max(w,h);
 const width=Math.round(w*k),height=Math.round(h*k),x=Math.round((side-width)/2),y=Math.round((side-height)/2)-2;
 c.clearRect(0,0,side,side);
 c.fillStyle='#866c5025';c.beginPath();c.ellipse(side/2,side-7,Math.max(10,width*.28),3,0,0,TAU);c.fill();
 const source=art.studies||art.treasures,res=art.studies?2:1;
 c.drawImage(source,(64*i+left)*res,top*res,w*res,h*res,x,y,width,height);
}
function backdrop(map,art,alive){
 const cv=worldSurface(WIDTH*T,HEIGHT*T),c=cv.getContext('2d');
 if(relicFloor(c,map,art)||secretFloor(c,map,art)||netiFloor(c,map,art))return cv;
 if(archiveRooms.has(map.id))archiveFloor(c,map,art);
 else if(map.id==='highpass')passFloor(c,map,art);
 else if(map.id==='dispensary')pharmacyFloor(c,map,art,alive);
 else if(CAVES[map.id]||map.id==='hearth'){cavernFloor(c,map,art);if(map.id==='hearth')groove(c,SLUICES.hearth);}
 else if(yardScene(map.id))yardFloor(c,map,art);else if(map.trail)trailFloor(c,map,art);else if(map.id==='bakery')bakeryFloor(c,map,art);else if(rootScene(map.id))rootFloor(c,map,art,alive);else if(courtScene(map.id))courtFloor(c,map,art);else if(shroudScene(map.id))shroudFloor(c,map,art);else if(witchScene(map.id))witchFloor(c,map,art);else if(map.region==='dig')mineFloor(c,map,art);else if(riverScene(map.id))riverFloor(c,map,art);else{surfaceFloor(c,map,art);cv.surface=true;}
 // Low foliage ties a group of cuttable plants to the same bed.
 // The ground layer stays still and never changes a harvest mask.
 for(const {x,y,kind} of map.props){
  if(kind!=='grass')continue;
  const a=(x+.5)*T,b=(y+.76)*T;
  c.save();c.translate(a,b);
  c.fillStyle='#487a4922';c.beginPath();c.ellipse(0,-2,18,8,(x+y)%2?.16:-.14,0,TAU);c.fill();
  c.fillStyle='#749f4828';c.beginPath();c.ellipse(3,-4,14,7,.23,0,TAU);c.fill();
  for(const [dx,dy] of [[-12,-6],[13,0],[7,6]]){
   if((x*3+y+dx)%3===0)continue;
   c.fillStyle='#638f4ca3';c.beginPath();c.ellipse(dx,dy,3.9,1.5,.58,0,TAU);
   c.ellipse(dx+4,dy-1,3,1.4,-.91,0,TAU);c.fill();
   c.fillStyle='#deea81';c.beginPath();c.ellipse(dx-1,dy-1,1.6,.82,.39,0,TAU);c.fill();
  }
  c.restore();
 }
 return cv;
}
// Centring a road can expose the strip beyond a cached outdoor room.
// Surface and trail maps already extend their own scenery and paths.
function fieldBeyond(c,map,left,top,width,height,art){
 // Continue the cached surface in the same world coordinates.
 if(map.id==='palaceGarden'||map.id==='rainStacks')return outsideRoom(c,map,left,top,width,height,({x,y,w,h})=>{
  const wet=map.id==='rainStacks';
  if(!materialFill(c,art,wet?'mire':'grass',x,y,w,h)&&wet){
   c.fillStyle='#34617a';c.fillRect(x,y,w,h);
  }
 });
 if(!map.exits.some(e=>e.road))return;
 const id=map.id,yard=yardScene(id),pass=id==='highpass',river=riverScene(id);
 const lakeside=id==='lake'||id==='falls';
 if(lakeside)lakeBeyond(c,left,top,width,height,id);
 outsideRoom(c,map,left,top,width,height,view=>{
  const {x,y,w,h}=view;
  if(yard)yardPaving(c,view);
  else if(pass||id==='foot'){
   c.fillStyle=pass?'#87cada':'#779682';c.fillRect(x,y,w,h);
  }else if(!river&&!materialFill(c,art,'mire',x,y,w,h))mireBackdrop(c,map,x,y,w,h);
  const routes=roadExtensions(map,Math.ceil(Math.max(width,height))+1);
  if(!yard&&!pass&&!river){
   const trails=routes.map(([,line])=>[id==='reedgate'?(line[1][0]<0?34:30):23,line.map(([x,y])=>[(x+.5)*T,(y+.5)*T])]);
   return marshPaths(c,art,trails,{details:false});
  }
  const ink=materialPattern(c,art,pass?'haul':'dirt')??'#edc370';
  for(const [,line] of routes){
   const size=yard?60:pass?33:T;
   // Outside the room, the road centre can lie beyond the field while
   // its outer shoulder is still visible. These continuations are axial.
   const [[x,y],[u,v]]=line.map(([a,b])=>[(a+.5)*T,(b+(yard?.68:.5))*T]);
   if(lakeside&&y===v){
    // The last bank is one tile wide. Keep the cut soil, grass lip
    // and reflection continuous under the causeway on either shore.
    const start=Math.min(x,u),end=Math.max(x,u);
    c.save();c.lineCap='round';
    for(const [dy,h,color] of [[8,size,'#493956'],[7,size,id==='lake'?'#86605a':'#966755'],[-.5,size+2,'#efbd77']]){
     c.fillStyle=color;c.fillRect(start,y-size/2+dy,end-start,h);
    }
    c.strokeStyle='#b1e5d8';c.lineWidth=1;
    for(let i=Math.ceil(start/39);i*39<end;i++){
     const a=i*39,b=y+size/2+12+i%3;
     c.beginPath();c.moveTo(a-7,b);c.quadraticCurveTo(a-4,b+1.6,a+6,b);c.stroke();
    }
    c.restore();
   }
   c.fillStyle=ink;
   if(x===u)c.fillRect(x-size/2,y,size,v-y);
   else c.fillRect(x,y-size/2,u-x,size);
  }
 });
}
// An outward step from the grassy verge lands on the next path's centre.
// Ease the outer lip of the departing road onto that lane in the slide capture.
function vergeJoin(c,exit,p,left,top,width,height,art){
 const [dx,dy]=DIRECTIONS[exit.face];
 if(Math.abs(dx?p.y-exit.y:p.x-exit.x)<.5)return;
 const edge=dx?(dx<0?left:left+width):(dy<0?top:top+height);
 const axis=dx||dy,across=(dx?p.y:p.x)+.5,center=(dx?exit.y:exit.x)+.5;
 const pt=(along,cross)=>dx?[along*T,cross*T]:[cross*T,along*T];
 c.save();c.lineCap='round';c.lineJoin='round';
 c.beginPath();c.moveTo(...pt(edge-axis*1.75,center));
 c.bezierCurveTo(...pt(edge-axis*.9,center),...pt(edge-axis*.95,across),...pt(edge,across));
 c.strokeStyle=materialPattern(c,art,'dirt')??'#edc370';c.lineWidth=T;c.stroke();
 c.restore();
}
function mechanism(c,s,map,art){
 const g=map.gate;if(!g)return;
 const latched=s.latches.has(g.id),onPlate=!s.motion&&same(s.p,g.plate),open=gateOpen(s);
 const fraction=latched||open&&onPlate?1:open?clamp((s.doorUntil-s.clock)/(g.seconds??DOOR_SECONDS),0,1):0;
 pressureGate(c,s,art,g,fraction,latched,open);
}
function object(c,s,art,o,quiet,lead,p){
 // Keep the pushcart's left wheel clear of the post beside the bakery.
 const shift=o.kind==='breadCart'&&s.scene==='hub'&&!s.watch?10:0;
 const x=o.x*T+16+shift,y=o.y*T+27;
 if(openFieldProp(c,s,art,o,x,y))return;
 if(relicProp(c,s,SCENES[s.scene],o,x,y,art,treasureAt)||secretProp(c,s,art,o,x,y,treasureAt))return;
 if(o.kind==='workTicket'){docket(c,s,x,y);return;}
 if(o.kind==='roadSign'){drawSignpost(c,o,lead,x,y,s.scene);return;}
 if(sentryPlaque(c,s,o,x,y))return;
 if(archiveProp(c,s,art,o,x,y,quiet))return;
 if(o.kind==='shoveBarrier'){tiedBarrier(c,s,o,x,y,quiet);return;}
 if(o.kind==='grass'){
  // The bed remains when cut. The springy leaf tuft belongs to this cell.
  let pressure=0,direction=0;
  const foot=(at,face)=>{
   const amount=clamp(1-Math.hypot(at.x-o.x,at.y-o.y)/.9,0,1);
   if(amount>pressure){pressure=amount;direction=DIRECTIONS[face]?.[0]??0;}
  };
  if(!s.leap)foot(p,s.motion?.face??s.face);
  for(const e of s.foes){
   if(!e.hp||e.shove||['drone','drop'].includes(e.kind)||['fork','pumpkin'].includes(e.kind)&&(e.phase==='strike'||e.phase==='resting'&&!e.warden))continue;
   foot(foePosition(e,s.clock),e.face);
  }
  const contact=s.events.findLast(e=>e.type==='grassBrush'&&e.id===o.id),phase=contact?(s.clock-contact.t)/contact.life:1;
  const brush=phase>=0&&phase<1?Math.sin(phase*Math.PI)*.9:0;
  const footShift=Math.round(direction*pressure*(quiet?0:2));
  pressure=Math.max(pressure,brush);
  // Keep the whole source patch rooted. A real blunt contact briefly bends
  // it without creating stubble, drops, or a saved harvest state.
  c.save();c.translate(x+footShift,y);c.scale(1,1-.24*pressure);
  if(brush)c.transform(1,0,-DIRECTIONS[contact.face][0]*brush*.26,1,0,0);
  const seed=((o.x*37+o.y*59+o.x*o.y*7)>>>0);
  c.translate(seed%9-4,(seed>>3)%11-5);
  const gust=quiet?0:Math.max(0,Math.sin(1.5*s.clock-o.x*.48+o.y*.23))**4;
  c.rotate(.058*gust*(1-pressure));
  c.scale((seed&4?-1:1)*(.92+seed%5*.043),.87+(seed>>2)%6*.05);
  c.transform(1,0,(seed%9-4)*.04,1,0,0);
  craft(c,art,'grass'+o.variant,0,0,.91);c.restore();return;
 }
 if(o.kind==='rubble'){fragments(c,x,y,1.2);return;}
 if(fieldProp(c,s,art,o.kind,x,y)){if(o.kind==='breadCart')stallGoods(c,s,art,x,y,quiet);return;}
 if(machineProp(c,s,o,art))return;
 const face=towards(s.p.x-o.x,s.p.y-o.y,'down');
 if(netiProp(c,s,art,o,x,y,quiet,treasureAt,p)||passProp(c,art,o,x,y)||pharmacyProp(c,s,art,o,x,y,quiet)||yardProp(c,s,art,o,x,y)||cavernProp(c,s,art,o,x,y,face)||trailProp(c,s,art,o,x,y)||bakeryProp(c,s,art,o,x,y,face)||rootProp(c,s,art,o,x,y)||courtProp(c,s,art,o,x,y,face,p)||shroudProp(c,s,art,o,x,y,face,quiet)||witchPerson(c,s,art,o,x,y,face,treasureAt,quiet)||riverProp(c,s,art,o,x,y,face))return;
 if(o.kind==='erpin'){erpin(c,art,x,y,44,face,s.clock);return;}
 if(o.kind==='mistletoe'){
  mistletoe(c,art,x,y,47,face,s.clock,!has(s,'staff'));
  return;
 }
 scenery(c,art,o.kind,x,y,o.sceneryScale??1);
}

function butter(c,s,art,p,quiet,offered,flight,props,cart,foreground,under=c,wick=null){
 const airborne=flight?.active&&flight.after<0;
 const slip=!offered&&!flight?.active&&dodgePose(s,quiet);
 const drawingSeed=s.lastMelee?.seed&&s.lastMelee.start===s.shotAt&&s.clock<s.attackReady&&!s.motion&&!slip;
 const caught=flight?.event.home?flight.event.t:-Infinity;
 const age=s.aimFace?0:s.shotAt<caught?Infinity:s.clock-s.shotAt,shooting=!!s.aimFace||drawingSeed||age<SLING_POSE_DURATION&&(!slip||s.shotAt>s.dodge.start),casting=s.castAt>=caught&&s.clock-s.castAt<.23,tool=relicUseTool(s);
 // Keep the weapon in hand through the step, even with a rope in the
 // item slot. Do not show the previous swing facing away from the run.
 const swing=s.motion?.chain?null:visibleMelee(s);
 const keyed=art.butterLayout.design==='G'&&art.action&&(!s.motion||art.actionSteps);
 const footwork=keyed&&!s.hook&&!s.tether;
 const planted=footwork&&slip;
 const face=s.aimFace??s.finisher?.face??swing?.face??(shooting?s.slingFace:s.face);
 const [aimX,aimY]=DIRECTIONS[face],kick=shooting?slingRecoil(age)*(quiet?.25:1):0;
 const ground=groundPixel(p),air=leapHeight(s,p)+(flight?.lift??0),x=ground.x-aimX*kick,y=ground.y+HERO_PLANT-aimY*kick-air;
 const dh=s.motion?.dash;
 const veiled=!!s.veilRush&&(dh&&!s.motion.impact&&!s.motion.exit||!!shadowTarget(s));
 if(dh&&!s.motion.recoil){
  const phase=(DASH_TILES-1-s.dashLeft+(s.clock-s.motion.start)/s.motion.duration)/DASH_TILES;
  if(veiled)cloakWake(c,x,y,s.motion.face,phase,quiet);
  else if(art.rallyLook)petalRush(c,x,y,s.motion.face,phase,quiet,art.rallyLook);
  else rushWake(c,x,y,s.motion.face,phase,quiet);
 }
 heroGroundShadow(under,ground.x,ground.y,s.finisher?finisherPose(s.finisher,s.clock).lift+air:air+(planted?0:slip?.lift??0));
 if(slip)dodgeWake(c,ground.x,ground.y,slip,quiet);
 const stride=gait(s);
 const step=!airborne&&butterWalk(s,stride,!!(art.swingSteps&&art.passing&&art.stroke));
 c.save();
 if(slip&&!planted){c.translate(x+slip.x,y-slip.lift);c.rotate(slip.angle);c.translate(-x,-y);}
 if(flight?.active)tiltReturningHero(c,x,y,flight);
 if(step){c.translate(x+step.x,y+step.y);c.rotate(step.angle);c.translate(-x,-y);}
 try{
 const options={size:BUTTER_WORLD_SIZE,sourceLayout:art.butterLayout,wick,quiet,focus:s.focus,moving:stride.moving&&!step?.settling,walkPhase:step?.phase??stride.phase,walkWeight:step?.weight??0,attack:shooting?SLING_POSE_DURATION-age:casting?.23-(s.clock-s.castAt):0,attackFrames:emptyPoses};
 if(tool==='staff'||swing?.weapon==='staff')options.staffCue=staffCue(s,SCENES[s.scene]?.relicDungeon);
 options.expression=butterExpression(s,{offered,action:swing||shooting||casting,moving:stride.moving});
 // Fade the whole pose once, including the item and facial layer. A steady
 // silhouette under the hood stays visible even during recovery.
 if((s.worn||flight?.unfold||veiled)&&s.dungeons)c.globalAlpha*=.79;
 else if(s.clock<s.immuneUntil){
  const left=s.immuneUntil-s.clock;
  c.globalAlpha*=1-(quiet?.13:.16+.055*Math.sin(13*left))*Math.min(1,left/.18);
 }
 if(flight?.active&&!swing&&!shooting&&!casting&&!s.worn&&!offered&&!s.finisher&&!dh&&!s.hook){
  options.expression=flight.braced?'ouch':airborne?'wow':'worried';
  if(flight.unfold){
   const wrapped=hoodedArt(art);
   return drawButter(c,wrapped.butter,x,y,flight.face,s.clock,{...options,sourceLayout:wrapped.butterLayout,moving:false});
  }
  if(airborne||flight.braced&&!s.motion){
   options.moving=false;
   return drawCarry(c,art,x,y,flight.face,s.clock,options,carryItem(s,tool),frames.guard+(flight.braced?1:0));
  }
 }
 if(planted?.airborne&&!swing&&!shooting){
  const weapon=s.dodge.cut?.weapon??carryItem(s,tool);
  const stroke=sidestep(face,weapon,slip.age,s.dodge);
  options.expression=slip.hit<Infinity?'focus':'brace';
  options.attack=0;options.moving=true;
  options.swingStep=step&&!step.settling?step.phase:null;
  if(weapon!=='staff'&&weapon!=='sword'){
   options.slipCel=stroke.cel;
   return drawCarry(c,art,x,y,face,s.clock,options,weapon);
  }
  return drawEquipped(c,art,x,y,face,s.clock,{...options,stroke},weapon,stroke.pose);
 }
 if(slip?.airborne&&!swing&&!shooting&&!s.motion){
  options.expression=slip.hit<Infinity?'focus':'brace';
  options.attack=0;
  if(tool==='staff'){
   const beat=slip.age<.04?0:slip.age<.10?1:slip.age<.165?2:3;
   return drawEquipped(c,art,x,y,face,s.clock,options,'staff',frames.guard+beat);
  }
  return drawCarry(c,art,x,y,face,s.clock,options,carryItem(s,tool));
 }
 if(!offered&&s.finisher){drawFinisher(c,s,art,p,x,y,{...options,quiet});return;}
 const release=!offered&&hoodRelease(s);
 if(release){
  const at=groundPixel(release.at);
  looseCloth(c,release,at.x,at.y+HERO_PLANT,options.size,quiet);
 }
 const hood=!offered&&!shooting&&!release&&(veiled||wearingHood(s))?hoodedArt(art):null;
 const special=!offered&&!shooting&&combatCell(s,!!(keyed&&swing?.sequence?.counter&&art.passing&&art.stroke));
 const shield=keyed&&swing&&special?.action==='guard'&&art.passing&&art.stroke;
 if(special&&!shield){
  drawEquipped(c,art,x,y,face,s.clock,options,special.action==='guard'?'staff':null,frames[special.action]+special.frame);
  return;
 }
 if(!offered&&swing){
  const dressed=hood??art;
  const full=dressed.passing&&dressed.stroke&&dressed.butterLayout.design==='G';
  const boss=s.relicBoss??s.uros;
  const near=boss?.hp>0&&Math.hypot(boss.p.x-p.x,boss.p.y-p.y)<1.25;
  const close=near?(aimX?22:face==='up'?16:3):0;
  const focused=!!(swing.lit||swing.light&&!swing.hit&&lightAim(s,swing.light,face));
  const stroke=!full?null:keyed&&!hood?actionStroke(swing,s.clock,tool,s.dodge,special?.contactAt,close,focused):swingMotion(swing,s.clock,tool);
  const pose=stroke?.pose??strokePose(swing,s.clock,!!dressed.stroke);
  const forward=keyed&&face==='down'&&stroke;
  const thread=swing.shade||swing.behind?'silk':swing.reel?.size||swing.pursuit?.size?'wind':null;
  drawEquipped(c,dressed,x,y,face,s.clock,{...options,stroke,thread,strokeAge:s.clock-swing.start,
   foreground:forward?foreground:null,
   swingStep:step&&!step.settling?step.phase:null},swing.weapon,pose);
  if(release&&swing.fromShroud)rollHood(c,art,x,y,options,swing,release.fold,pose);
  return;
 }
 // Actions have their own whole-body poses. Only normal travel and its
 // short final plant use the optional in-betweens.
 if(step&&!shooting&&!casting){
  options.stepSheet=(hood??art).steps;
  if(options.stepSheet&&step.settling){
   options.moving=true;options.settle=1-step.weight;
  }else if(options.stepSheet&&s.motion&&s.motion.start-s.walkEnded>.065){
   // Ease out of the idle silhouette only on the first step after a pause.
   // Normal tile boundaries carry the preceding footfall through untouched.
   options.settle=Math.max(0,1-(s.clock-s.motion.start)/.041);
  }
 }
 if(hood){
  drawButter(c,hood.butter,x,y,face,s.clock,{...options,sourceLayout:hood.butterLayout,attack:0});
  return;
 }
 if(offered)return drawButter(c,art.butter,x,y,face,s.clock,options);
 if(shooting||dh){
  const progress=shooting?age/SLING_POSE_DURATION:
   (DASH_TILES-1-s.dashLeft+(s.clock-s.motion.start)/s.motion.duration)/DASH_TILES;
  const beat=Math.min(2,Math.max(0,Math.floor(progress*3)));
  if(dh&&!shooting){
   const brace=keyed?braceCel(s):null;
   if(brace!=null)return drawCarry(c,art,x,y,face,s.clock,{...options,slipCel:brace,moving:true},'rope');
   drawCarry(c,art,x,y,face,s.clock,options,'bow',frames.dash+beat);
   return;
  }
  const pose=frames.sling+beat;
  const {design,unit,center,foot}=art.butterLayout;
  const hand=hands(face,pose,design),k=BUTTER_WORLD_SIZE/unit;
  const palm=[Math.round(x-center*k)+hand.x*k,Math.round(y-foot*k)+hand.y*k];
  const fire=()=>firingSling(c,x,y,face,age,BUTTER_SCALE,palm);
  if(face==='up')fire();
  drawEquipped(c,art,x,y,face,s.clock,options,null,pose);
  if(face!=='up')fire();
  return;
 }
 const chasing=art.chainCue||s.buffer?.chain||s.motion?.chain||s.melee?.chain;
 const id=carryItem(s,chasing?s.lastMelee?.weapon??tool:tool);
 // Movement, attack and item-use poses keep their original grips and clocks.
 // Only the carried item retracts toward the palm on approaching a speaker.
 if(props&&!casting&&!s.leap&&!s.glide&&(id==='staff'||id==='sword'||id==='bow')){
  const k=greetingCarryScale(props,cart,p,face);
  if(k===0)return drawCarry(c,art,x,y,face,s.clock,options,null);
  if(k<1)options.carryScale=k;
 }
 const palm=drawCarry(c,art,x,y,face,s.clock,options,id);
 if(id==='rope'&&palm){
  if(!step)return palm;
  const dx=palm[0]-x,dy=palm[1]-y;
  return [x+step.x+dx*Math.cos(step.angle)-dy*Math.sin(step.angle),
          y+step.y+dx*Math.sin(step.angle)+dy*Math.cos(step.angle)];
 }
 }finally{c.restore();}
}
// A single step behind a charging boss can conceal even the top of Butter's
// head. Keep the original depth and fade only the foreground over her pose.
// The floor, the lifted weapon, and warnings above the actors never enter it.
export function bossPainter(){
 let layer;
 return (c,front,hero,paint,id)=>{
  const dx=hero?Math.abs(front.x-hero.x):Infinity,dy=hero?front.y-hero.y:0;
  if(dy<=0||dx>=1.62||dy>=2.95||!c.getTransform)return paint(c);
  const {a:scale,e:tx,f:ty}=c.getTransform();
  // Keep the camera's native sampling grid, including fractional hit kicks.
  // Keep one shape per encounter. At full elevation Ifrit's 58-unit jump
  // and 51-unit raised sword are both scaled by 1.5. Trade unused width for
  // headroom without growing the layer or reallocating during the jump.
  const high=id==='sword',span=high?124:156,above=high?172:126;
  const width=Math.ceil(span*scale),height=Math.ceil((high?196:156)*scale);
  if(!(width>0&&width*height<=1024**2))return paint(c);
  try{
   if(!layer||layer.isContextLost?.())layer=document.createElement('canvas').getContext('2d');
   if(layer){
    if(layer.canvas.width!==width||layer.canvas.height!==height){
     layer.canvas.width=width;layer.canvas.height=height;
    }else layer.clearRect(0,0,width,height);
   }
  }catch{layer=null;}
  if(!layer||layer.isContextLost?.())return paint(c);
  const foot=groundPixel(front),at=groundPixel(hero);
  const left=Math.floor((foot.x-span/2)*scale+tx),top=Math.floor((foot.y-above)*scale+ty);
  const edge=Math.min(1,(1.62-dx)*2.3)*Math.min(1,(2.95-dy)*1.6);
  layer.save();
  layer.setTransform(scale,0,0,scale,tx-left,ty-top);layer.imageSmoothingEnabled=false;
  paint(layer);
  // A little of the existing plum ink separates the two light hair colors.
  layer.translate(at.x,at.y-24);
  layer.globalCompositeOperation='source-atop';layer.globalAlpha=.26*edge;
  const shade=layer.createRadialGradient(0,3,12,0,3,34);
  shade.addColorStop(0,'#57384a');shade.addColorStop(1,'#57384a00');layer.fillStyle=shade;
  layer.fillRect(-34,-31,68,68);
  layer.scale(.88,.93);
  layer.globalCompositeOperation='destination-out';layer.globalAlpha=.90*edge;
  const fade=layer.createRadialGradient(0,0,13,0,0,29);
  fade.addColorStop(0,'#000');fade.addColorStop(.4,'#000a');fade.addColorStop(1,'#0000');
  layer.fillStyle=fade;layer.fillRect(-29,-29,58,58);
  layer.restore();
  if(layer.isContextLost?.())return paint(c);
  c.save();c.setTransform(1,0,0,1,0,0);c.drawImage(layer.canvas,left,top);c.restore();
 };
}
function fieldRect(element,origin){
 const r=element?.getBoundingClientRect();
 return r&&r.width&&r.height?{left:r.left-origin.left,right:r.right-origin.left,top:r.top-origin.top,bottom:r.bottom-origin.top,width:r.width}:null;
}
export function renderer(canvas,art){
 const paintBoss=bossPainter(),paintFriends=friendPainter(),litActor=wickPainter();
 const inspect=canvas.ownerDocument?.getElementById('inspect');
 const roomBackground=roomBackdrop();
 const c=canvas.getContext('2d',{alpha:false}),cache=new Map(),motionPreference=globalThis.matchMedia?.('(prefers-reduced-motion: reduce)'),lighting=lanternLighting();
 let cacheBytes=0,currentMap,ground,viewClock=0,routeState,routeRevision=-1,phase,lead,frameSize='',frameSpace;
 const camera=createRoomCamera(),readLight=createLightFrame(),coarse=globalThis.matchMedia?.('(any-pointer:coarse)');
 // Keep a single native-resolution view of the *static* floor, sharing
 // the existing room budget. Start on the second frame of a room.
 let still,lastView,paintedView,strip,walk;
 function releaseStill(){
  if(still)still.width=still.height=0;
  paintedView=null;
 }
 function loadRoom(m,key,renewed){
  if(ground&&!ground.width)releaseStill();
  ground=cache.get(key);
  if(!ground){ground=backdrop(m,art,renewed);cacheBytes+=ground.width*ground.height*4;}
  cache.delete(key);cache.set(key,ground);currentMap=key;
  trimRooms();
 }
 function trimRooms(){
  const extra=still?still.width*still.height*4:0;
  while(cache.size>1&&(cache.size>4||cacheBytes+extra>WORLD_CACHE_BUDGET)){
   const [old,surface]=cache.entries().next().value;cache.delete(old);
   cacheBytes-=surface.width*surface.height*4;surface.width=surface.height=0;
  }
 }
 function steadyView(key,width,height,capture){
  if(lastView!==key){lastView=key;if(!strip)return null;}
  if(!width||!height)return null;
  if(!still){
   still=document.createElement('canvas');
   still.addEventListener('contextrestored',()=>{paintedView=null;});
  }
  const context=still.getContext('2d',{alpha:false});
  if(!context||context.isContextLost?.()||c.isContextLost?.())return null;
  if(capture){
   // On a wide fixed arena the room and its native view may not both
   // fit. Paint the floor alone on the field, free the source pixels
   // (retaining their scenery metadata), then keep the full-size view.
   capture();
   for(const surface of cache.values())surface.width=surface.height=0;
   cache.clear();cacheBytes=0;
  }
  if(still.width!==width||still.height!==height){
   // Avoid a full square allocation while rotating a tall phone.
   still.height=0;still.width=width;still.height=height;paintedView=null;trimRooms();
  }
  if(context.isContextLost?.())return null;
  if(capture){
   context.setTransform(1,0,0,1,0,0);context.drawImage(canvas,0,0);
   paintedView=key;
  }
  return context;
 }
 function paintFloor(base,m,scale,px,py,x,y,columns,rows){
  base.setTransform(1,0,0,1,0,0);
  base.fillStyle=m.id==='loomhouse'?'#514b54':m.id==='highpass'?'#9dc5c2':m.id==='lake'?'#7bb8b2':WINDOWS[m.id]?m.id==='palaceGarden'?'#9cac87':'#9ba4a8':'#353745';
  base.fillRect(0,0,base.canvas.width,base.canvas.height);
  base.setTransform(scale,0,0,scale,px,py);base.imageSmoothingEnabled=false;
  if(ground.surface)surfaceBeyond(base,m,x,y,columns,rows,art);
  else if(m.trail)trailBeyond(base,m,x,y,columns,rows,art);
  else if(rootScene(m.id))outsideRoom(base,m,x,y,columns,rows,view=>rootBeyond(base,m,art,view,ground.rootAlive));
  else if(ground.stratum)outsideRoom(base,m,x,y,columns,rows,view=>strata(base,art,m,ground.stratum,view));
  else fieldBeyond(base,m,x,y,columns,rows,art);
  roomBackground(base,m,x*T-2,y*T-2,columns*T+4,rows*T+4);
  base.save();base.imageSmoothingEnabled=scale!==(ground.worldDensity??1);base.imageSmoothingQuality='high';
  beyondCrowns(base,m,ground,x,y,columns,rows,art);
  base.drawImage(ground,0,0,ground.width,ground.height,0,0,WIDTH*T,HEIGHT*T);base.restore();
 }
 const draw=(s,trial=null,options={})=>{
  const w=canvas.clientWidth,h=canvas.clientHeight,dpr=screenDensity(w,h,devicePixelRatio||1);
  if(canvas.width!==Math.round(w*dpr)||canvas.height!==Math.round(h*dpr)){canvas.width=Math.round(w*dpr);canvas.height=Math.round(h*dpr);}
  const m=SCENES[s.scene];
  const renewed=s.root.defeated&&rootScene(m.id)||m.id==='dispensary'&&delivered(s),mapKey=renewed?m.id+'-spring':m.id;
  if(mapKey!==currentMap){
   viewClock=s.clock;loadRoom(m,mapKey,renewed);
   if(s.scene==='heartwell'&&!s.root.defeated)art.ensureUros();
   lastView=paintedView=strip=walk=null;
  }
  const quiet=!!motionPreference?.matches,live=position(s),touch=!!coarse?.matches;
  const flight=eyeReturn(s,live,quiet),p=flight?.point??live;
  art.actorClock=s.clock;art.actorQuiet=quiet;
  const lesson=trial?linkTrial(trial):null;
  const course=lesson?.scene===s.scene&&(lesson.interrupt||touch&&(lesson.chain||lesson.move||lesson.id==='light'));
  const size=w+','+h+','+touch+','+isArena(m)+','+(lesson?trial:'');
  if(size!==frameSize){
   const origin=canvas.getBoundingClientRect(),rect=selector=>fieldRect(document.querySelector(selector),origin);
   const hud=rect('.hud'),start=rect('.start');
   // A transient reading layout can move the controls to the left thumb.
   // Rotating while reading must still frame the room from the resting HUD.
   if(touch&&hud&&start&&!course&&!isArena(m)){
    const height=parseFloat(getComputedStyle(document.querySelector('.hud')).getPropertyValue('--field-header-height'));
    if(height>0){hud.top=start.top;hud.bottom=start.top+height;}
   }
   frameSpace=unobstructedFrame(w,h,{hud,start,pad:rect('.pad'),thumb:rect('.thumb')});
   if(touch&&isArena(m))frameSpace=arenaSpace(frameSpace);
   if(lesson)frameSpace.score=rect('#linkDrill');
   if(touch)frameSpace.swap=rect('#previousGear');
   frameSize=size;
  }
  const frameDt=clamp(s.clock-viewClock,0,.1);viewClock=s.clock;
  const light=options.view?null:readLight(s,p);
  const view=options.view??camera.read(m,p,w,h,frameSpace,frameDt,light);
  const {tile,left,top}=course&&!options.view?practiceView(view,lesson,p,frameSpace):view;
  const viewW=w/tile,viewH=h/tile,window=WINDOWS[s.scene];
  // A contextual view may extend beyond the 25×17 room on a tall screen.
  // Clear every pixel first; the marsh wash and the mill's wall continue there.
  const kick=bossCameraKick(s,quiet),offsetX=-Math.round(left*tile*dpr)/dpr+kick.x,offsetY=-Math.round(top*tile*dpr)/dpr+kick.y;
  const scale=tile*dpr/T,tx=offsetX*dpr,ty=offsetY*dpr;
  const mirror=window??(s.scene==='secretCrown'?CROWN_TRIAL:null);
  const arena=isArena(m)&&canvas.width*canvas.height*4<=WORLD_CACHE_BUDGET;
  const baseX=arena?-Math.round(left*tile*dpr):tx,baseY=arena?-Math.round(top*tile*dpr):ty;
  const viewKey=[canvas.width,canvas.height,scale,baseX,baseY,left,top,viewW,viewH].join(',');
  if(!ground.width&&viewKey!==paintedView)loadRoom(m,mapKey,renewed);
  const available=WORLD_CACHE_BUDGET-ground.width*ground.height*4;
  const atMirror=light&&mirror&&same(p,mirror.inlay);
  if(atMirror){
   const panes=mirror.sockets??(mirror===WINDOWS.palaceGarden?[mirror.socket,GLASS_RAIL.leaf]:[mirror.socket]);
   // Rotation can reset the lens in mid-pan. Let it come to rest before
   // reserving a new strip, including the ease back after the last light.
   const settled=draw.view?.tile===tile&&draw.view.offsetX===offsetX&&draw.view.offsetY===offsetY;
   strip=lightStrip(strip,{width:canvas.width,height:canvas.height,scale,tx,ty,dpr},frameSpace,panes,
    available,!settled||light.length>0);
  }else strip=null;
  if(arena||options.view||strip||light?.length||atMirror||kick.x||kick.y)walk=null;
  else if(walk?.scale!==scale||walk.width!==canvas.width||walk.height!==canvas.height)
   walk=walkingView(scale,canvas.width,canvas.height,available);
  const key=strip??walk??viewKey;
  const capture=arena&&canvas.width*canvas.height*4>available?
   ()=>paintFloor(c,m,scale,baseX,baseY,left,top,viewW,viewH):null;
  const width=strip?.w??walk?.w??(arena?canvas.width:floorWidth(canvas.width,canvas.height,available));
  const buffer=steadyView(key,width,strip?.h??walk?.h??canvas.height,capture);
  if(!buffer){
   if(!ground.width)loadRoom(m,mapKey,renewed);
   paintFloor(c,m,scale,tx,ty,left,top,viewW,viewH);
  }
  else{
   if(!walk&&key!==paintedView){
    if(strip){
     const size=scale*T;
     paintFloor(buffer,m,scale,strip.tx,strip.ty,-strip.tx/size,-strip.ty/size,strip.w/size,strip.h/size);
    }else paintFloor(buffer,m,scale,baseX,baseY,left,top,viewW,viewH);
    paintedView=key;
   }
   const x=strip?Math.round(tx-strip.tx):0,y=strip?Math.round(ty-strip.ty):0;
   c.setTransform(1,0,0,1,0,0);
   if(x>0||x+still.width<canvas.width){
    const start=x>0?0:x+still.width;
    c.save();c.beginPath();c.rect(start,0,x>0?x:canvas.width-start,canvas.height);c.clip();
    paintFloor(c,m,scale,tx,ty,left,top,viewW,viewH);
    c.restore();
   }
   if(arena&&(kick.x||kick.y))moveArena(c,still,Math.round(tx-baseX),Math.round(ty-baseY));
   else if(walk){
    const size=scale*T;
    walkFloor(walk,c,buffer,tx,ty,(px,py)=>{
     paintFloor(buffer,m,scale,px,py,-walk.tx/size,-walk.ty/size,walk.w/size,walk.h/size);
    },key!==paintedView);
    paintedView=key;
   }else c.drawImage(still,x,y);
   // A curved path can start outside the clip of a recycled column.
   // Redraw its narrow continuation with the full centreline in view,
   // including the single subpixel seam where the room texture ends.
   if(walk&&m.trail&&!m.openField){
    const x2=Math.floor(tx+WIDTH*T*scale),y2=Math.floor(ty+HEIGHT*T*scale);
    if(tx>0||ty>0||x2<canvas.width||y2<canvas.height){
     c.save();c.beginPath();c.rect(0,0,canvas.width,canvas.height);
     c.rect(tx,ty,x2-tx,y2-ty);c.clip('evenodd');
     paintFloor(c,m,scale,tx,ty,left,top,viewW,viewH);
     c.restore();
    }
   }
   c.setTransform(scale,0,0,scale,tx,ty);c.imageSmoothingEnabled=false;
  }
  if(options.exit?.road)vergeJoin(c,options.exit,p,left,top,viewW,viewH,art);
  fruitStand(c,s,art,m,scenery,quiet);
  const peekWisp=relicUnder(c,s,m,quiet,art,options.hidePlayer&&isArena(m)?null:p,tile);
  if(m.returnMark)craft(c,art,'trackInlay',(m.returnMark.x+.5)*T,(m.returnMark.y+.73)*T,.92);
  for(const e of m.exits){if(e.trail==='oreChute')continue;const locked=exitLocked(s,e);if(!relicDoor(c,m,e,locked,art)&&!secretDoor(c,s,e,locked,art,treasureAt)&&!sentryDoor(c,s,e,locked)&&!netiDoor(c,s,e,locked,quiet)&&!archiveDoor(c,s,e,locked,quiet,art)&&!passDoor(c,s,art,e,locked)&&!pharmacyDoor(c,s,art,e,locked)&&!yardDoor(c,s,e,locked)&&!cavernDoor(c,s,art,e,locked)&&!foundryDoor(c,s,art,e,locked)&&!trailDoor(c,s,art,e,locked)&&!villageDoor(c,s,art,e)&&!rootDoor(c,s,art,e,locked)&&!courtDoor(c,s,art,e,locked)&&!shroudDoor(c,s,art,e,locked)&&!witchDoor(c,s,art,e,locked)&&!riverDoor(c,s,art,e,locked,quiet))threshold(c,m,e,locked);}
  passUnder(c,s,art,quiet);yardUnder(c,s,quiet);cavernUnder(c,s,art,quiet);trailUnder(c,s,art);witchUnder(c,s,art,quiet);riverUnder(c,s,art,quiet);shroudUnder(c,s,art);courtUnder(c,s);rootUnder(c,s,quiet,options.hidePlayer?null:p,tile,art.attackRanges);
  if(archiveRooms.has(s.scene))archiveUnder(c,s,quiet,m,art.attackRanges);
  mineUnderlay(c,s,art,quiet);sentryUnder(c,s);
  crossingFloor(c,s);secretUnder(c,s,m,quiet);mechanism(c,s,m,art);localBearings(c,s,quiet);
  const liftingGate=s.scene==='lake'&&s.events.some(e=>e.type==='push'&&e.seated);
  if(!s.expedition&&roadMarks[s.scene]&&(routeState!==s||routeRevision!==s.revision||liftingGate)){
   const current=roadPhase(s);
   if(routeState!==s||phase!==current){lead=leadingRoad(s);phase=current;}
   routeState=s;routeRevision=s.revision;
  }
  const memory=s.events.findLast(e=>e.type==='roadMemory'&&e.steps);
  if(memory&&s.clock>=memory.t+memory.delay)lampFootsteps(c,memory.steps,s.clock-memory.t-memory.delay,quiet);
  expeditionFloor(c,s,quiet);
  if(!quiet&&!options.hidePlayer)stepMark(c,s,art.foot);
  firelight(c,s,m,quiet);
  gatherUnder(c,s,p,quiet,art.butterLayout.design);
  const slip=s.events.findLast(e=>e.type==='veilPass');
  if(slip)veilUnder(c,slip,p,s.clock-slip.t,quiet);
  const behind=s.veilRush?shadowTarget(s)?.id:!s.melee?.hit&&s.melee?.behind;
  const props=m.props.filter(o=>activeProp(s,o)&&!(s.watch&&o.kind==='coinChest'));
  const target=art.inspectTarget;
  if(!options.hidePlayer&&target&&inspect&&!inspect.hidden&&props.some(o=>same(o,target)))
   inspectCorners(c,s,target,inspect.dataset.direct==='true');
  const shoulder=!options.hidePlayer&&!s.melee&&!s.finisher&&!s.leap&&!s.glide&&!flight?.active&&!s.motion?.dash;
  const stack=props.map(o=>({y:shoulder?residentDepth(o,p):o.y,paint:()=>{
   if(Object.hasOwn(NPC_ROWS,o.kind)){
    litActor(c,s,m,o,quiet,layer=>{
     object(layer,s,art,o,quiet,s.expedition?null:lead,p);
     if(s.promises)homePin(layer,s,o,s.p);
    });
   }else{
    object(c,s,art,o,quiet,s.expedition?null:lead,p);
    if(s.promises)homePin(c,s,o,s.p);
   }
   restMarker(c,s,o);
  }}));
  if(s.watch){
   picnic(c,s.p);
   const cart={kind:'breadCart',x:s.p.x+1.45,y:s.p.y-1.15};
   stack.push({y:cart.y,paint:()=>object(c,s,art,cart,quiet,null,p)});
  }
  paintFriends(c,s,m,p,art,stack,quiet,options.hidePlayer||!!trial,litActor);
  cargoLayer(c,s,art,stack,quiet);
  stack.push(...secretActors(c,s,art,quiet));
  const rolling=cragActor(c,s,art,quiet);if(rolling)stack.push(rolling);
  stack.push(...lanternFixtures(c,s,quiet));
  const press=archiveActor(s,p,quiet);if(press)stack.push({y:press.y,paint:()=>press.paint(c)});
  const prism=prismActor(c,s,art,quiet);if(prism)stack.push(prism);
  const aid=aidPosition(s);if(aid)stack.push({y:aid.y+.02,paint:()=>reliefCart(c,s,art,quiet)});
  if(s.scene==='dyeYard')stack.push({y:7,paint:()=>movingFrame(c,s,art,quiet)});
  for(const o of m.props){
   if(s.watch||o.kind!=='grass'||!s.purse.cut.has(o.id)||o.extraPatch&&!s.dungeons)continue;
   const x=(o.x+.5)*T,y=(o.y+.85)*T;craft(c,art,'stubble',x,y,.82);
   if(s.purse.gathered.has(o.id)||s.purse.emptyGrass.has(o.id))continue;
   const cut=s.events.findLast(e=>e.type==='snip'&&same(e.at,o)),age=cut?s.clock-cut.t:1;
   const {hop}=dropPose(age,quiet);
   stack.push({y:o.y,paint:()=>{
    const reward=grassReward(s,o),py=y-2-hop-(quiet?0:Math.sin(s.clock*3));
    if(reward==='heart'){
     miniature(c,'dropHeart',x,py+1);
    }else if(reward==='stone'){
     pebblePile(c,x,py);
    }else fieldCoin(c,x,py,s.clock,age,quiet);
   }});
  }
  for(const [id,at] of s.purse.drops){
   const prize=prizeFor(id);if(prize.scene!==s.scene)continue;
   const drawn=prizeArc(s,id,bellPosition(s,id,ropeLootPosition(s,id,at,p),p,quiet),p,quiet);
   const fallen=s.events.findLast(event=>event.type==='foeDown'&&event.id===id),age=fallen?s.clock-fallen.t:1;
   const pose=dropPose(age,quiet),x=(drawn.x+.5)*T,y=(drawn.y+.8)*T;
   const scale=pose.scale*(1-.62*(drawn.tuck??0)),hop=drawn.tuck==null?pose.hop:0;
   if(scale>0)stack.push({y:drawn.y+.04,paint:()=>{
    c.save();c.translate(x,y-hop-(drawn.lift??0));c.scale(scale,scale);
    if(id===INSPECTOR){
     yardPiece(c,art,'battery',3,0,.73);craft(c,art,'coinFace',-6,2,.6);
    }else{
     if(prize.gold>1)craft(c,art,'coinFace',4,-1,.7);
     fieldCoin(c,prize.gold>1?-3:0,0,s.clock,age,quiet);
     if(s.dungeons)pebble(c,7,-4,8.5);
     if(s.purse.treats.has(id))wrappedCandy(c,5,-7);
    }
    c.restore();
   }});
  }
  const stone=stonePosition(s);if(stone)stack.push({y:stone.y,paint:()=>stoneArt(c,s,art,stone,quiet)});
  const foeMarks=[],tells=[],brace=art.butterLayout.design==='G'&&art.action?braceCel(s):null;
  if(!options.hidePlayer)for(const e of s.events)if(e.type==='chainStep')chainWake(c,e,s.clock-e.t,quiet);
  for(const e of s.foes){
   const where=foePosition(e,s.clock),bound=bindingFor(s,e);
   if(bound)drawBridle(c,s,p,e,where,bound,quiet,brace);
   else if(e.shove)carriedWind(c,e,where,s.clock,quiet);
   if(e.kind!=='drone')warnTiles(c,s,e,quiet);
   stack.push({y:where.y,paint:()=>{
    let top;
    if(e.sunk){
     if(s.clock-e.hitAt<.27){
      c.save();sinkPose(c,where,s.clock-e.hitAt);fieldFoe(c,s,art,e,quiet);c.restore();
     }
     return;
    }
    if(!e.hp&&homeRun(c,s,art,e,quiet))return;
    const flying=e.phase==='tumble';
    if(flying){c.save();tumblePose(c,e,where,s.clock,quiet);}
    const fall=!flying&&!e.hp&&partingPose(e,s.clock,quiet);
    if(fall){
     const x=(where.x+.5)*T,y=(where.y+.86)*T;
     c.save();c.translate(x+fall.x,y+fall.y);c.rotate(fall.roll);c.translate(-x,-y);
    }
    const head=fieldFoe(c,s,art,e,quiet);
    if(fall)c.restore();
    // The barrels sit inside the hull. A charge painted on the floor
    // is completely hidden by the opaque drone.
    if(e.kind==='drone')warnTiles(c,s,e,quiet);
    if(bound){
     const at=waist(where,e.kind==='drone',s.clock,quiet);
     bindWaist(c,at.x,at.y,bound,1,quiet);
    }
    if(e.hp&&e.id===behind){
     const at=waist(where,e.kind==='drone',s.clock,quiet);
     flankMark(c,at.x,at.y,s.melee?.face??s.face,s.clock-e.since,quiet);
    }
    if(flying)c.restore();else top=head;
    if(e.hp&&Number.isFinite(top))foeMarks.push({e,where,top});
    if(!windingUp(e,s.clock))awarenessMark(c,s,e,where,top,quiet,p);
    if(slingOpening(e)&&!foeInvulnerable(e,s.clock)&&e.phase!=='stun'){
     openingGlint(c,groundPixel(where),groundPixel(p),(s.clock-e.since)/(e.until-e.since),quiet);
    }
   }});
  }
  if(s.uros){
   const front=urosPosition(s);
   stack.push({y:front.y,paint:()=>paintBoss(c,front,options.hidePlayer?null:p,layer=>drawUros(layer,s,art,quiet))});
   const thrown=forkActor(c,s,art,p,quiet);if(thrown)stack.push(thrown);
  }
  if(m.relicDungeon&&s.relicBoss){
   const front=relicBossPosition(s);
   stack.push({y:front.y,paint:()=>paintBoss(c,front,options.hidePlayer?null:p,layer=>relicBossArt(layer,s,m,art,treasureAt,quiet),s.relicBoss.id)});
  }
  const gift=s.clock-s.pickupAt<2&&s.events.findLast(e=>e.type==='acquire');
  const offered=gift&&gift.id===s.equipped&&handoffMotion(gift,s.clock-gift.t)?gift:null;
  let ropePalm,toolLayer;
  if(!options.hidePlayer){
   // A high return crosses the top of the drying line and the low screens.
   const order=flight?.event.home&&flight.after<0?p.y+flight.lift/T:p.y;
   stack.push({y:order,paint:()=>{
    const body=(layer,front=paint=>paint,wick)=>butter(layer,s,art,p,quiet,offered,flight,props,aid,paint=>{toolLayer=front(paint);},c,wick);
    // Long airborne trails and handovers can extend beyond an actor cell.
    ropePalm=flight?.active||s.finisher||s.motion?.dash||offered?body(c):litActor(c,s,m,p,quiet,body,true);
   }});
   if(s.melee?.face==='down')stack.push({y:p.y+1.42,paint:()=>toolLayer?.()});
  }
  stack.sort((a,b)=>a.y-b.y);for(const actor of stack)actor.paint();
  peekWisp?.();
  if(!options.hidePlayer&&art.conversation)conversationDetail(c,s,art,props,p,quiet);
  if(s.relicBoss)relicDuelAir(c,s,m.relicDungeon,quiet,art,p,tile,tells);
  // Keep the actionable dash-finish cue above bodies, without an HP display.
  for(const body of foeMarks){
   const {e,where,top}=body;
   if(e.hurtUntil>s.clock)hitRays(c,body,foeMarks,p,s.clock,quiet);
   stunMark(c,s,e,where,top,quiet,p);
   if(e.hp===1)finisherMark(c,s,e,where,top);
   if(e.knotUntil)knotSignal(c,s,body,p,quiet);
  }
  shelterWeather(c,s,quiet);
  if(archiveRooms.has(s.scene)||s.scene==='refuge'&&s.events.some(e=>e.type==='shelfUnroll'))archiveEffects(c,s,quiet,options.hidePlayer?null:p,tile,tells);
  secretOver(c,s,quiet,art,treasureAt,flight);courtLight(c,s,p,quiet);pharmacyEffects(c,s,art,p,quiet);
  overhangingLeaves(c,art,ground,p);
  packEffects(c,s,quiet);patrolEffects(c,s,quiet,tile);lineInHand(c,s,p,quiet,art.butterLayout.design,ropePalm);shroudOver(c,s,p,quiet,flight);facetLight(c,s,p,quiet);if(rootScene(s.scene))rootOver(c,s,quiet,p,ropePalm,tile,tells);
  const gleam=s.gleam??(!s.melee?.hit&&s.melee?.light),aim=s.melee?.face??s.face;
  if(gleam&&!s.motion?.dash&&lightAim(s,gleam,aim))carriedLight(c,p,aim,s.clock-gleam.start,gleam.until-s.clock,quiet,tile);
  const picked=s.events.findLast(e=>e.type==='coin'||e.type==='supplyPickup'||e.type==='weigh');
  const response=s.events.findLast(bossContact);
  let avoided;
  for(const e of s.events){
   const age=s.clock-e.t;
   if(e.type==='lightStrike'){
    const hit=returnedHit(s.events,e);
    if(hit)strikeLight(c,e,age,quiet,tile,e.boss?bossPoint(hit):waist(hit.at,s.foes.some(f=>f.id===hit.id&&f.kind==='drone'),hit.t,quiet));
   }
   if(e.type==='dodgeSlip'&&e.t===s.dodge?.hit)avoided=e;
   if(e.type==='restHeal')restEffect(c,s,e,quiet);
   if(e.type==='foeDown'&&e.surface==='water'){splash(c,e,age,quiet);continue;}
   if(e.type==='bodyImpact'&&e.wall)wallBurst(c,e,age,quiet);
   else if(e.type==='breakBarrier'||e.type==='bodyImpact'||e.type==='rebound')splinters(c,e,age,quiet);
   if(e===picked)receipt(c,p,e,age,quiet,(x,y)=>yardPiece(c,art,'battery',x,y,.62));
   if(e.type==='shakeTree')harvestEffect(c,art,e,age,quiet,p);
   if(e.type==='cargoPouch'||e.type==='cargoFruit')cargoPrize(c,s,art,p,e,age,quiet);
   if(e.type==='vigor'||e.type==='eatBread'||e.type==='eatApple'||e.type==='bread')
    provision(c,p,e,age,quiet,(x,y)=>craft(c,art,'bun',x,y,.85));
   if(e.type==='relicSpark')chestPrize(c,(e.at.x+.5)*T,(e.at.y+.85)*T,e.at.kind,age,quiet);
   if(e.type==='snip'||e.type==='grassBrush'){
    const cut=e.type==='snip',u=age/(cut?.38:.28),[dx,dy]=DIRECTIONS[e.face];
    if(u>=0&&u<1)grassLeaves(c,(e.at.x+.5)*T,(e.at.y+.5)*T,dx,dy,u,quiet,cut);
   }
   if(e.type==='shot')slingFlight(c,e,age,quiet);
   if(e.type==='slingImpact'&&!(e.boss&&e.surface==='shield'&&s.relicBoss))slingImpact(c,e,age,quiet);
   if(e.type==='staffSurface')slingImpact(c,e,age,quiet);
   if(e.type==='listen')heardImpact(c,e,age,quiet,foeMarks);
   if(e.type==='hurt')incomingHit(c,e,age,quiet);
   groundResponse(c,e,age,quiet);
   if(e.type==='swing'){
    if(!art.stroke)bladeTrail(c,art.combatFx,e,age,quiet);
    swordContact(c,s.events,e,age,quiet);
   }
   if(e.type==='staffSwing')staffExtension(c,e,age,quiet);
   if(e.type==='chainHit')chainFlick(c,e,age,quiet,contactLift(s.foes,e.id,e.t));
   foeImpact(c,e,age,quiet,s.foes);
   if(e===response){
    const answered=art.action&&s.melee?.sequence?.counter&&e.t>=s.melee.start;
    bossImpact(c,e,age,quiet,answered,tile);
   }
   if(e===offered)acquiredTreasure(c,art,e,p,s.face,age,quiet,treasureAt);
  }
  if(!s.expedition&&!s.motion&&!s.events.some(e=>e.type==='acquire'))toolRubbing(c,art,nearbyToolMark(s),treasureAt,slingshot);
  destinationMemory(c,s,p,quiet);
  if(s.aimFace)sightLine(c,slingSight(s,s.aimFace),{left:left*T,top:top*T,right:(left+viewW)*T,bottom:(top+viewH)*T});
  lighting(c,s,m,p,quiet);
  if(!options.hidePlayer&&art.chainCue)chainMark(c,s,p,art.chainCue,foeMarks,quiet);
  if(!options.hidePlayer){
   const holdOff=trial==='link-parry-cross'&&s.acorn?.beat===1||s.stoneWard&&linkTrial(trial)?.spirit==='gabia';
   const keyed=art.action&&art.butterLayout.design==='G';
   // The interaction label can change between tiles without a resize.
   // Keep it out of the camera calculation and leave its touch target fixed.
   if(foeMarks.some(({e})=>windingUp(e,s.clock))){
    const prompt=inspect&&!inspect.hidden?fieldRect(inspect,canvas.getBoundingClientRect()):null;
    attackAlerts(c,foeMarks,p,s.clock,art.slingTarget,quiet,{tile,offsetX,offsetY,frame:frameSpace,prompt,tells});
   }
   acornAir(c,s,p,quiet,foeMarks,art.rallyLook,holdOff,keyed,tile);
  }
  if(!options.hidePlayer&&(s.relicBoss||s.uros))bossOpening(c,s.relicBoss??s.uros,s.clock,groundPixel(p),quiet,tile);
  if(!options.hidePlayer&&s.spirit)spiritEffects(c,s,p,quiet);
  // In the flank drill a successful dodge can freeze on the next
  // input. Never leave a second "dodge" instruction over the attacker.
  const reply=s.dodge?.answer??(trial==='link-parry-cross'?null:avoided);
  if(art.dodgeTell&&!options.hidePlayer)dodgeFooting(c,p,art.dodgeTell,quiet,tile);
  if(reply&&!options.hidePlayer)dodgeSlip(c,reply,s.clock-reply.t,p,quiet,{tile,offsetX,offsetY,frame:frameSpace});
  c.setTransform(1,0,0,1,0,0);
  if(s.clock<s.recoveryUntil){
   c.save();c.globalAlpha=.48*Math.min(1,(s.recoveryUntil-s.clock)/.65);
   c.fillStyle='#51434e';c.fillRect(0,0,canvas.width,canvas.height);c.restore();
  }
  // DOM speech uses this same rounded camera transform, in CSS pixels.
  draw.view={tile,offsetX,offsetY,tells};return draw.view;
 };
 // Two different sessions can use the same room. A new practice position
 // must already be touchable in its final place on the first frame.
 draw.resetCamera=()=>camera.reset();
 // Travel uses this same whole-body painter and the existing two-step gait.
 // The preview clock belongs only to this temporary copy, never the campaign.
 draw.travelPlayer=(context,state,at,seconds)=>{
  const steps=seconds/.15,part=steps%1;
  const preview={...state,clock:state.clock+seconds,strides:(state.strides+Math.floor(steps))%2,
   motion:{from:{x:0,y:0},to:{x:0,y:0},face:state.face,start:state.clock+seconds-part*.15,duration:.15,dash:false}};
  context.save();context.translate(at.x-at.tile*.5,at.y-at.tile*.88);context.scale(at.tile/T,at.tile/T);
  butter(context,preview,art,{x:0,y:0},!!motionPreference?.matches,null);context.restore();
 };
 return draw;
}
const chartIcons={hub:'orchard',works:'tank',palace:'palace',chapel:'chapel',belitien:'witchspire',witchpalace:'witchspire',root:'oak'};
const trailMarks={witch:'witchGate',dig:'winchSpool',cellar:'gearbox',falls:'fordGauge',foot:'ridgeCairn',marsh:'ferryGlow'};
function chartLandmark(c,art,id,x,y){
 if(trailMarks[id]){craft(c,art,trailMarks[id],x,y+.5,.39);return;}
 if(id==='palace'||id==='chapel'){streetFront(c,art,id==='palace'?0:1,x,y,.18,.205);return;}

 if(id==='lake'){
  c.beginPath();c.ellipse(x,y-3,11,5,-.18,0,TAU);c.fillStyle='#8ab3a6';c.fill();
  rect(c,x-6,y-4,7,1,'#e0e4bf');rect(c,x+1,y-2,5,1,'#c3d6be');return;
 }
 if(id==='witchpalace')for(const dx of [-5,5])scenery(c,art,'witchspire',x+dx,y,.2);
 const building=['palace','chapel','witchpalace'].includes(id);
 scenery(c,art,chartIcons[id],x,y,building?.25:id==='dig'||id==='cellar'?.4:.29);
}
// Use the same landmark silhouette on every scale of the journal map.
export function regionStamp(canvas,art,id){
 if(!art||!canvas||canvas.dataset.region===id)return;
 const {c,width,height}=uiSurface(canvas);
 chartLandmark(c,art,id,width/2,height-3);
 canvas.dataset.region=id;
}
function cartography(c,w,h){
 c.fillStyle='#f4e7c5';c.fillRect(0,0,w,h);
 // The river drains to the southwest; the pale lower contour follows the subterranean route.
 c.save();c.lineCap='round';c.lineJoin='round';c.strokeStyle='#ded3af';c.lineWidth=1;
 for(const k of [0,6,13]){
  c.beginPath();c.moveTo(0,28+k);c.bezierCurveTo(32,17+k,50,21+k,68,10+k);c.quadraticCurveTo(83,k,111,2+k);c.stroke();
  c.beginPath();c.moveTo(w-6,85+k);c.bezierCurveTo(w-40,109+k,w-23,126+k,w-51,143+k);c.stroke();
  c.beginPath();c.moveTo(6,187+k);c.bezierCurveTo(59,153+k,87,155+k,116,166+k);c.bezierCurveTo(149,178+k,150,189+k,175,192+k);c.stroke();
 }
 c.strokeStyle='#bfd0bc';c.lineWidth=3;c.beginPath();c.moveTo(43,97);c.bezierCurveTo(20,114,22,120,34,132);c.bezierCurveTo(47,145,27,150,12,152);c.stroke();
 c.fillStyle='#c5d5c1';c.beginPath();c.ellipse(43,95,16,8,-.2,0,TAU);c.fill();
 c.strokeStyle='#d6cba7';c.lineWidth=1;
 for(const [x,y] of [[29,48],[36,44],[22,54],[78,31],[252,109],[281,119]]){
  c.beginPath();c.moveTo(x-4,y+2);c.lineTo(x,y-3);c.lineTo(x+5,y+2);c.stroke();
 }
 c.restore();c.strokeStyle='#d6c49e';c.lineWidth=1;c.strokeRect(3.5,3.5,w-7,h-7);
}
export function atlas(canvas,s,art){
 const c=canvas.getContext('2d'),w=canvas.width,h=canvas.height;
 const nodes=new Map(ATLAS.map(([id,name,x,y])=>[id,{name,x:Math.round(x*1.14+22),y:y+17}]));
 c.imageSmoothingEnabled=false;cartography(c,w,h);
 const visited=new Set([...s.seen].map(id=>SCENES[id].region)),here=SCENES[s.scene].region;
 for(const [a,b,below] of CONNECTIONS){
  const u=nodes.get(a),v=nodes.get(b),past=s.roads.has(roadKey(a,b));
  if(!knownRegion(a,visited)||!knownRegion(b,visited)||below==='return'&&!s.root.ending)continue;
  if(below==='bells'){
   // A straight line would cross the whole atlas and disclose a hidden connection.
   if(past)for(const n of [u,v])bellPair(c,n.x+14,n.y-13,true,true,.58);
   continue;
  }
  c.strokeStyle=past?'#618a70':'#b38751';c.lineWidth=2.6;c.setLineDash(below?[3,4]:[]);
  c.beginPath();c.moveTo(u.x,u.y);c.quadraticCurveTo((u.x+v.x)/2+3,(u.y+v.y)/2-4,v.x,v.y);c.stroke();
 }
 // The cartographer's small stops show where the player really walked between
 // neighbouring regions. Visiting both ends alone cannot fill in a missing leg.
 c.setLineDash([]);
 for(const path of TRAILS){
  const u=nodes.get(path.ends[0]),v=nodes.get(path.ends[1]),count=path.stops.length-1;
  const point=i=>{const t=i/count,bend=2*t*(1-t);return [u.x+(v.x-u.x)*t+3*bend,u.y+(v.y-u.y)*t-4*bend];};
  for(let i=0;i<count;i++){
   if(!s.trails.steps.has(roadKey(path.stops[i],path.stops[i+1])))continue;
   c.beginPath();c.moveTo(...point(i));c.lineTo(...point(i+1));c.lineWidth=2.8;c.strokeStyle='#618a70';c.stroke();
  }
  for(let i=1;i<count;i++){
   const [x,y]=point(i),id=path.stops[i],active=id===s.scene;
   c.beginPath();c.arc(x,y,active?4.5:2.7,0,TAU);c.fillStyle=active?'#ebbe83':s.seen.has(id)?'#8da78a':'#efe2bb';c.fill();
   c.strokeStyle=active?'#946643':'#9a8968';c.lineWidth=1;c.stroke();
  }
 }
 c.setLineDash([]);c.textAlign='center';c.font='11px pop, system-ui, sans-serif';
 for(const [id,n] of nodes){
  if(!knownRegion(id,visited))continue;
  const active=id===here&&!SCENES[s.scene].trail,known=visited.has(id);
  if(active){
   c.beginPath();c.ellipse(n.x,n.y,12,5,0,0,TAU);c.fillStyle='#e5bd83';c.fill();c.strokeStyle='#b77d51';c.lineWidth=1;c.stroke();
  }
  c.save();c.globalAlpha=known?1:.66;
  chartLandmark(c,art,id,n.x,n.y+1);c.restore();
  const labelWidth=Math.ceil(c.measureText(n.name).width);
  rect(c,n.x-labelWidth/2-2,n.y+3,labelWidth+4,13,'#f4e7c5');c.fillStyle=active?'#865539':known?'#426a52':'#756a54';c.fillText(n.name,n.x,n.y+13);
 }
}
export {prologueArt} from './worldtree-opening-art.js?v=bounce356';
