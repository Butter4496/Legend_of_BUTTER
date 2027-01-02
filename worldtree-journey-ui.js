import {arenaReady} from './worldtree-arena-ready.js?v=ready405';
import {ringPress} from './worldtree-witch.js?v=gather341';
import {castBook} from './worldtree-cast-book.js?v=cast396';
import {pairWith,swapTarget} from './worldtree-quick-pair.js?v=swap391';
import {canBat,sweetSpot,LAST_RETURN,slingReturn,canInterrupt} from './worldtree-acorn.js?v=sling399';
import {linkCue,returnedHit} from './worldtree-link-response.js?v=synergy392';
import {linkPanel} from './worldtree-link-panel.js?v=sling399';
import {linkRun,linkTrial} from './worldtree-link-practice.js?v=links391';
import {canReel,linedCord} from './worldtree-rope-combat.js?v=gather341';
import {windOpening,shadowTarget,tiedReach} from './worldtree-treasure-links.js?v=links391';
import {beginGauntlet,settleGauntlet} from './worldtree-gauntlet.js?v=duels390';
import {gauntletPanel} from './worldtree-gauntlet-panel.js?v=duels390';
import {startWatch,turnWatch,watchTempo,advanceWatch,finishWatch} from './worldtree-bread-watch.js?v=watch390';
import {watchPanel} from './worldtree-watch-panel.js?v=duels390';
import {isArena} from './worldtree-camera.js?v=lane336';
import {DODGE,dodge,dodgeState,dodgeSuccess,counterReady} from './worldtree-dodge.js?v=tempo385';
import {attackIcon,chainIcon,dashIcon,dodgeIcon,toolIcon} from './worldtree-command-art.js?v=polish373';
import {CHAIN} from './worldtree-follow-through.js?v=hold396';
import {puzzleId,nextPuzzle,puzzleNames} from './worldtree-relic-trials.js?v=vault360';
import {APPLE_CAPACITY} from './worldtree-orchard.js?v=lane336';
import {screenTravel} from './worldtree-screen-travel.js?v=passage359';
import {RELIC_DUNGEONS,relicBossView,relicTrialId,relicUseTool,forcedRelicTool,campaignDungeons} from './worldtree-relic-dungeons.js?v=vault360';
import {dashRecovery,REFINEMENTS} from './worldtree-treasure-growth.js?v=weave339';
import {bossHitKind,bossContact,showSeals} from './worldtree-boss-feedback.js?v=weave339';
import {meleeReady} from './worldtree-melee-links.js?v=duel390';
import {maxHealth} from './worldtree-health.js?v=dungeons293';
import {sentryOf} from './worldtree-sentry.js?v=foundry68';
import {sluiceStone} from './worldtree-sluice.js?v=sluice82';
import {wardenOf} from './worldtree-mist-warden.js?v=hop244';
import {SLING_RECOVERY,STAFF} from './worldtree-strikes.js?v=gale327';
import {oldHome} from './worldtree-neti.js?v=home100';
import {speechBubbles,speechLine} from './worldtree-speech.js?v=shed342';
import {eyeReturnTiming} from './worldtree-eye-return.js?v=return371';
import {fieldNotices} from './worldtree-field-notices.js?v=bag390';
import {charmShop} from './worldtree-charm-shop.js?v=bag390';
import {homeLetter} from './worldtree-letter.js?v=letter390';
import {sumpActionLabel} from './worldtree-sump-view.js?v=cycles308';
import {freightActionLabel} from './worldtree-freight-status.js?v=gather341';
import {scoreFor} from './worldtree-score.js?v=audio232';
import {chapterMemory,winterReply} from './worldtree-return.js?v=voices189';
import {notebookSeal} from './worldtree-waymark-art.js?v=vault360';
import {quickGear} from './worldtree-quick-gear.js?v=touch388';
import {controlGuide,treasureUse} from './worldtree-control-guide.js?v=touch388';
import {bindTouchControls} from './worldtree-touch.js?v=touch407';
import {pantryShop} from './worldtree-pantry.js?v=gather341';
import {breadHealing,breadCount,breadCapacity} from './worldtree-journey-forage.js?v=gather341';
import {delivered,flaskStatus} from './worldtree-relief.js?v=dungeons293';
import {journalEntry} from './worldtree-itinerary.js?v=bounce356';
import {mountPracticeNote} from './worldtree-practice-note.js?v=slip407';
import {practiceIndex,chapterIllustration} from './worldtree-notebook.js?v=vault360';
import {mapBook} from './worldtree-map-book.js?v=vault360';
import {supplyPlaces} from './worldtree-resupply.js?v=bounce356';
import {SAVE,game,loadCampaign,lightAim,veilLane,progress,takeOuting,position,dodgeTell,pressDirection,tick,use,groundRush,quickBowState,quickBow,interact,nearby,chainTarget,pressAttack,primaryWeapon,toggleLantern,pressSling,slingInput,slingOpeningNow,slingOpeningTarget,canAim,aimedShot,equip,previousTreasure,nextIntro,has,snack,quickFood,buySupply,exitLocked} from './worldtree-journey.js?v=sling399';
import {bindAim} from './worldtree-aim.js?v=aim390';
import {SCENES,PROLOGUE,TREASURES,relic,countered} from './worldtree-journey-world.js?v=gather341';
import {prepareHood} from './worldtree-hood.js?v=bounce356';
import {createArtLibrary,renderer,atlas,regionStamp,icon,illustrateTreasure,prologueArt} from './worldtree-journey-art.js?v=vault360';
import {screenDensity} from './worldtree-render-density.js?v=quality314';
import {footfall} from './worldtree-footfall.js?v=lantern406';
import {visitBeats} from './worldtree-visit-beats.js?v=promise407';
import {visitSound,musicFrame,paperSound,stepSound,binderySound,prepareSound,unlockSound,attuneSound,swapSound,toolSound,slingSound,combatSound,foeSound,ropeSound,clothSound,glassSound,rootSound,mineSound,stoneSound,patrolSound,phialSound,passSound,thornSound} from './worldtree-sound.js?v=weave339';
import {bindFieldPress,fieldHitTarget} from './worldtree-field-press.js?v=field387';
import {secondaryButtons,standaloneClick} from './worldtree-secondary-press.js?v=touch388';
import {contactPause} from './worldtree-finisher.js?v=weave339';
import {finisherBearing} from './worldtree-finisher-art.js?v=bounce356';
import {foePosition} from './worldtree-journey-combat.js?v=sling399';
import {bossContactPosture} from './worldtree-contact-feedback.js?v=weave339';
import {urosBossView} from './worldtree-uros.js?v=gather341';
import {bossWhisperId,bossWhispers} from './worldtree-boss-whispers.js?v=weave339';
import {fieldCues,dodgeBreath,blowCue} from './worldtree-field-cues.js?v=polish373';
import {duelRelease,bossSound,deviceSound,linkSound,acornSound,chainSound,spiritSound} from './worldtree-sound.js?v=weave339';
import {bowMovesSlab} from './worldtree-cave.js?v=dungeons293';
const $=id=>document.getElementById(id),cv=$('field'),book=$('book'),intro=$('intro');
const dashCaption=$('thumbDash').querySelector('span');
const coarseInput=matchMedia('(any-pointer:coarse)'),fingerSwap=coarseInput.matches;
const exchange=$('previousGear'),swapCaption=exchange.querySelector('span');
if(fingerSwap){
 // One physical target, wholly inside the right-hand pointer capture.
 exchange.dataset.command='previous';swapCaption.textContent='교체';
 document.querySelector('.thumb').prepend(exchange);
 $('swap').querySelector('span').textContent='보물 선택';
}
secondaryButtons(document.body,'.touch button',[$('linkDrill'),$('quickGear'),$('journal'),$('chartZoom')]);
const maps=mapBook($('atlas'),atlas,regionStamp);
const tabs=[...book.querySelectorAll('[role=tab]')],held=new Map(),firing=new Set(),captured=new Set();
let touchControls=null,slingGrip=null;
function dropSling(id){
 if(slingGrip?.id===id)slingGrip=null;
}
const arrows={ArrowLeft:'left',KeyA:'left',ArrowRight:'right',KeyD:'right',ArrowUp:'up',KeyW:'up',ArrowDown:'down',KeyS:'down'};
let raw,sound=true,music=true,meleeAssist=true,holdLinks=true;
try{meleeAssist=localStorage.getItem('worldtree-melee-assist')!=='off';}catch{}
try{holdLinks=localStorage.getItem('worldtree-hold-links')!=='off';}catch{}
try{raw=JSON.parse(localStorage.getItem(SAVE));sound=localStorage.getItem('worldtree-sfx')!=='off';const stored=localStorage.getItem('worldtree-music');music=stored===null?sound:stored==='on';}catch{}
// Only the launcher's disposable practice sessions mount this button.
const restartPractice=$('restartPractice'),practiceSeed=restartPractice&&JSON.stringify(raw);
// These launcher portraits start an isolated outing in a real town. Keep
// scored drills and battle rehearsals free of invitations.
const practiceCast=()=>!!trial||!!restartPractice&&!/^(talk-(erpin|naia|gabia|ifrit)|(?:cake|ripple|pebble|toast|lily|hush|ember|share)407)$/.test(restartPractice.dataset.launch);
let campaign=loadCampaign(raw);
function trialRun(chapter){
 const link=linkTrial(chapter);if(link)return linkRun(link);
 if(chapter==='hook'||chapter==='ambush'){
  const rope=chapter==='hook',owned=TREASURES.slice(0,5).map(t=>t.id);
  const run=game({v:1,intro:3,scene:rope?'works':'southwall',p:rope?{x:13,y:7}:{x:18,y:8},
   face:'right',owned,equipped:rope?'rope':'shroud',dungeons:{cleared:owned}},{campaign:true});
  if(rope){
   const spots={yard:[11,7],'yard-drone':[16,7],'yard-guard':[13,9]};
   run.foes=run.foes.filter(e=>spots[e.id]);
   for(const e of run.foes){
    const [x,y]=spots[e.id];e.p={x,y};e.ends=[{x,y},{...e.ends[1]}];
   }
  }else run.foes=run.foes.filter(e=>e.id==='apple-bear');
  for(const e of run.foes)e.until=run.clock+6;
  run.message=rope?'주변 적을 앞으로 모아 한 번에 공격 · 도구 → 공격':'수의를 여미고 첫 타격을 두 배로 · 도구 → 공격';
  run.messageUntil=4;return run;
 }
 const puzzle=puzzleId(chapter);
 if(puzzle){
  const ids=TREASURES.map(t=>t.id),owned=ids.slice(0,ids.indexOf(puzzle)+1);
  const scene='relic-'+puzzle+'-east',down=[scene+'-patrol'];
  const run=game({v:1,intro:3,scene,owned,equipped:puzzle,face:'right',p:{x:6,y:10},
   cleared:down,patrolDown:down,lanternOn:true,seen:[scene],
   dungeons:{keys:[puzzle],earned:[puzzle],seals:[puzzle+'-west',puzzle+'-practice']}
  },{campaign:true});
  run.nextPuzzleName=puzzleNames[puzzleId(nextPuzzle(chapter))];
  run.message=puzzleNames[puzzle];run.messageUntil=1.6;
  return run;
 }
 const trialRelic=relicTrialId(chapter);
 if(trialRelic){
  const tools=TREASURES.map(item=>item.id);
  const owned=tools.slice(0,tools.indexOf(trialRelic)+1);
  return game({
   v:1,scene:'relic-'+trialRelic+'-boss',p:{x:12,y:13},face:'up',owned,equipped:trialRelic,lanternOn:trialRelic!=='staff',
   dungeons:{keys:[trialRelic],master:[trialRelic],seals:[trialRelic+'-west',trialRelic+'-east']},
   rig:{open:true,docked:true,compass:true},water:{spring:true}
  },{campaign:true});
 }
 if(chapter==='sluice'){
  const run=game({v:1,scene:'lake',p:{x:12,y:12},face:'up',owned:['staff','bow','sword'],equipped:'sword',water:{spring:true,hearth:1},latches:['practice','main'],returned:true,seen:['lake','hearth','foot'],heard:['lake']});
  run.message='돌추가 돌수문 동석 쪽을 향해 있다. 북쪽 동전함에도 같은 문양이 보인다.';run.messageUntil=4;return run;
 }
 if(chapter==='sentry'){
  return game({v:1,scene:'serviceHall',p:{x:6,y:11},face:'up',owned:['staff','bow'],equipped:'bow',lanternOn:true,rig:{open:true,docked:true},heard:['dig'],seen:['entry','gallery','serviceHall']});
 }
 if(chapter==='chute'){
  const run=game({v:1,scene:'gallery',p:{x:18,y:8},face:'right',owned:['staff','bow'],equipped:'bow',seen:['witch','hub','works','entry','cache','netiHut','netiStore','gallery'],heard:['dig']});
  run.message='오른쪽 레일에 낡은 판자가 걸려 있다. 그 뒤로 돌추가 비친다.';run.messageUntil=3.2;return run;
 }
 if(chapter==='library'||chapter==='folio'){
  const fight=chapter==='folio',scene=fight?'firstLeaf':'archiveHall';
  return game({v:1,scene,p:{x:12,y:13},face:'up',owned:['staff','bow','sword'],equipped:fight?'staff':'sword',returned:true,latches:['main','practice'],water:{spring:true,lake:3,hearth:1,rubble:true},witch:{shelf:'right'},archive:{water:fight,print:fight,high:fight},seen:['witch','hub','stackroom','refuge','archiveHall',scene]});
 }
 if(chapter==='oldhome'){
  const run=game({v:1,scene:'netiCave',p:{x:13,y:10},face:'up',owned:['staff'],rig:{open:true,docked:true,track:'receiving'},seen:['witch','hub','works','entry','cache','netiCave'],heard:['dig']});
  run.message='엘드르와 초대 인간이 머물던 집이다. 흙 사이로 드러난 현관까지 발자국이 이어진다.';run.messageUntil=5;return run;
 }
 if(chapter==='trailhead'){
  const run=game({v:1,scene:'hub',p:{x:2,y:8},face:'right',owned:['staff'],equipped:'staff',seen:['witch','hub']});
  run.events.push({type:'roadMemory',t:run.clock,life:3});return run;
 }
 if(chapter==='staff'){
  const run=game({v:1,scene:'netiCave',p:{x:4,y:10},face:'right',owned:['staff'],equipped:'staff',lanternOn:false,rig:{open:true,docked:true,track:'receiving'},heard:['dig']});
  run.message='묻힌 옛집으로 가는 동굴 · 지팡이로 등불 켜기';run.messageUntil=3.5;return run;
 }
 if(chapter==='orchard'){
  const run=game({v:1,scene:'southwall',p:{x:5,y:10},checkpoint:{x:5,y:10},hp:4,face:'right',owned:['staff'],equipped:'staff'});
  run.message='널다리 말뚝의 금 간 부분을 밀어 보자. 라쿤아치에게 빨간 느낌표 두 개가 뜰 때 지팡이로 받아쳐 보자!';run.messageUntil=4.7;return run;
 }
 if(chapter==='crag'){
  return game({v:1,scene:'highpass',p:{x:6,y:8},face:'right',owned:['staff','bow','sword'],equipped:'staff',hp:5,water:{spring:true,hearth:1,lake:3},latches:['main','practice'],seen:['foot','highpass','basaltRun'],heard:['lake','foot']});
 }
 if(chapter==='pass'){
  const run=game({v:1,scene:'highpass',p:{x:13,y:8},face:'left',owned:['staff','bow','sword'],equipped:'sword',hp:4,water:{spring:true,hearth:1,lake:3},latches:['main','practice'],seen:['foot','highpass','basaltRun'],heard:['lake','foot']});
  run.message='광전사가 도끼를 고쳐 쥔다. 등 뒤 고갯돌에 하얀 금이 보인다.';run.messageUntil=4;return run;
 }
 if(chapter==='relief'){
  const run=game({v:1,scene:'stackroom',p:{x:7,y:8},face:'up',owned:['staff','bow','sword','rope'],equipped:'rope',water:{spring:true,rubble:true,letter:true},witch:{shelf:'up',medicine:true,ties:['bell']},heard:['belitien','witchpalace'],seen:['refuge','ashmarket','stackroom','belfry','witchCourt']});
  run.message='포셔가 보자기를 폈다. 북쪽 약장에서 챙긴 병을 올려 보자.';run.messageUntil=4;return run;
 }
 if(chapter==='yard'){
  const run=game({v:1,scene:'switchyard',p:{x:6,y:7},face:'up',owned:['staff','bow'],equipped:'bow',seen:['works','switchyard','freightCut']});
  run.message='검수반의 계기 두 개가 가라앉았다. 수로 위에 철교가 반쯤 접혀 있다.';run.messageUntil=4.1;return run;
 }
 if(chapter==='patrol'){
  const run=game({v:1,intro:3,scene:'works',p:{x:15,y:7},face:'right',owned:['staff','bow','sword'],equipped:'bow',water:{spring:true},latches:['practice','main'],returned:true,
   cleared:['yard'],patrolDown:['yard'],seen:['hub','works','freightCut','falls','lake']},{campaign:true});
  const drone=run.foes.find(e=>e.id==='yard-drone');if(drone)drone.until=2.6;
  run.message='조준이 멎는 순간 새총을 쏘자. 금빛이 뜨면 가까이서 공격!';run.messageUntil=4.7;return run;
 }
 if(chapter==='cave'){
  const run=game({v:1,scene:'gabiaHall',p:{x:5,y:11},face:'up',owned:['staff','bow'],equipped:'bow',water:{spring:true},latches:['practice','main'],returned:true,
   heard:['lake','dig'],seen:['witch','hub','works','entry','gallery','falls','lake']});
  run.message='바닥에 넓고 납작한 돌이 떠 있다. 곁에 가비아가 서 있다.';run.messageUntil=4.3;return run;
 }
 if(chapter==='freight'){
  const run=game({v:1,scene:'cache',p:{x:16,y:10},face:'right',owned:['staff','bow'],equipped:'bow',
   rig:{open:true,docked:true,track:'receiving'},latches:['practice','main'],returned:true,heard:['dig'],seen:['cache','entry','gallery','works','freightCut']});
  run.message='하역대에 빈 광차가 섰다. 위쪽 광석통과 왼쪽 승강기가 같은 저울에 물려 있다.';run.messageUntil=4.5;return run;
 }
 if(chapter==='roads'){
  const run=game({v:1,scene:'freightCut',p:{x:10,y:5},face:'right',owned:['staff','bow'],equipped:'bow',
   latches:['main','practice'],returned:true,trails:{},heard:['hub','works','dig'],seen:['hub','southwall','freightCut','works']});
  run.message='수로 맞은편에 황동 턱이 보인다. 활을 쥐고 건너면 샛문의 돌림통까지 닿는다.';run.messageUntil=4;return run;
 }
 if(chapter==='roots'||chapter==='uros'||chapter==='thorn'){
  const thorn=chapter==='thorn',boss=thorn||chapter==='uros',owned=TREASURES.map(t=>t.id);
  const run=game({v:1,scene:boss?'heartwell':'nave',p:{x:thorn?11:12,y:thorn?10:boss?12:4},face:'up',owned,equipped:thorn?'rope':'crown',battleHp:thorn?4:null,
   water:{spring:true,hearth:1,lake:3,rubble:true,letter:true},witch:{shelf:'right',ties:['bell','west','east','reeds',...(boss?['rootspan']:[])],ring:true},
   veil:{stitches:3,hemmed:true,reached:true,latch:true},court:{met:true,inside:true,glass:true,procession:true},
   root:boss?{altar:true,shown:true,valve:'north',cooled:true,crossed:true,marks:thorn?1:0}:null,
   latches:['practice','main'],returned:true,heard:['hub','works','dig','lake','marsh','belitien','witchpalace','palace','chapel']});
  if(thorn)run.uros.turn=3;
  run.message=thorn?'우로스가 하얀 갈래를 들어 올렸다. 박힌 지팡이에는 권리의 밧줄을 걸 수 있다.':boss?'갈래 사이에 금빛 탄환이 걸렸다. 왕관의 보석에 같은 빛이 맺힌다.':'제단에 여섯 문양이 떠 있다. 돌 틈 아래에서 물소리가 난다.';run.messageUntil=4;return run;
 }
 if(chapter==='glass'){
  const run=game({v:1,scene:'palaceGarden',p:{x:17,y:10},face:'right',owned:TREASURES.map(t=>t.id),equipped:'crown',
   court:{met:true,inside:true,glass:true},seen:['hub','palaceGarden','throneHall','sunPorch','nave']});
  run.message='볕이 연잎 채광기에서 흘러온다. 수레에 달린 겹유리 너머로 작은 잎 창과 큰 씨앗 창이 보인다.';run.messageUntil=4;return run;
 }
 if(chapter==='palace'){
  const run=game({v:1,scene:'hub',p:{x:12,y:4},face:'up',owned:['staff','bow','sword','rope','shroud'],equipped:'shroud',veil:{stitches:3,hemmed:true,reached:true,latch:true},court:{met:true},water:{spring:true,hearth:1,lake:3,rubble:true,letter:true},witch:{shelf:'right',ties:['bell','west','east','reeds'],ring:true},latches:['practice','main'],returned:true,heard:['hub','works','dig','falls','lake','belitien','witchpalace','marsh']});
  run.message='물문 뒤로 보이던 청록 지붕이다. 정문을 지나 에르핀을 만나러 가자.';run.messageUntil=4;return run;
 }
 if(chapter==='marsh'){
  const run=game({v:1,scene:'reedgate',p:{x:20,y:7},face:'up',owned:['staff','bow','sword','rope'],equipped:'rope',water:{spring:true,hearth:1,lake:3,rubble:true,letter:true},witch:{shelf:'right',ties:['west','east','bell','reeds'],ring:true},latches:['practice','main'],returned:true,heard:['hub','dig','works','falls','lake','belitien','witchpalace','marsh']});
  run.message='작은 종이 그쳤다. 열린 나무문 너머로 물레 도는 소리가 난다.';run.messageUntil=4;return run;
 }
 if(chapter==='witch'){
  const run=game({v:1,scene:'refuge',p:{x:16,y:6},face:'up',owned:['staff','bow','sword'],equipped:'sword',water:{spring:true,hearth:1,lake:3,rubble:true,letter:true},latches:['practice','main'],returned:true,heard:['hub','dig','falls','works','lake','belitien']});
  run.message='등잔 오른쪽 문틈에서 마녀들의 목소리가 들린다.';run.messageUntil=4;return run;
 }
 if(chapter==='field'){
  const run=game({v:1,scene:'hub',p:{x:16,y:6},face:'up',owned:['staff','bow','sword'],equipped:'sword',hp:3,water:{spring:true,hearth:1,lake:3},latches:['practice','main'],returned:true});
  run.message='칼끝 앞에 짧은 풀이 자랐다. X로 베고 동전을 주워 보자.';run.messageUntil=4.6;return run;
 }
 if(chapter==='lake'){
  const run=game({v:1,scene:'falls',p:{x:15,y:10},face:'left',owned:['staff','bow'],equipped:'bow',latches:['practice','main'],returned:true,seen:['witch','hub','works','entry','cache','gallery','falls'],heard:['hub','works','dig','falls']});
  run.message='대폭포 여울 · 맞은편으로 건너기';run.messageUntil=4;return run;
 }
 const run=game({v:1,scene:'entry',p:{x:12,y:11},face:'up',owned:['staff'],equipped:'staff',heard:['dig']});
 run.message='지하 유적 · 기계 소리가 난다.';run.messageUntil=4;
 return run;
}
const demo=restartPractice?.dataset.launch;
const comboDemo=demo==='spirit'||demo==='chain'||demo==='combo'||demo==='rally'||demo==='cup'||demo==='parry'||demo==='reply';
const trialQuery=$('toTitle')?restartPractice?.dataset.trial??null:new URLSearchParams(location.search).get('trial');
const chapter=comboDemo?({spirit:linkTrial(trialQuery)?.spirit?trialQuery:'link-chain-help-ifrit',
 chain:linkTrial(trialQuery)?.chain&&!linkTrial(trialQuery).spirit?trialQuery:'link-chain',rally:'link-rally',cup:'link-rally-cup',
 parry:linkTrial(trialQuery)?.interrupt?trialQuery:'link-parry',combo:'link-silk',
 reply:linkTrial(trialQuery)?.reply?trialQuery:'link-reply'})[demo]:trialQuery;
// A deep link or reload always enters the first lane of an unbroken run.
const trialParam=linkTrial(chapter)?.pitch?'link-rally-cup':chapter;
const requestedTrial=trialParam==='neti'?'oldhome':trialParam;
let trial=linkTrial(requestedTrial)||puzzleId(requestedTrial)||relicTrialId(requestedTrial)||['hook','ambush','sentry','oldhome','chute','library','folio','trailhead','mine','lake','field','witch','marsh','palace','roots','uros','roads','freight','cave','patrol','yard','relief','pass','crag','thorn','glass','orchard','staff','sluice'].includes(requestedTrial)?requestedTrial:null;
let s=trial?trialRun(trial):campaign;
const arena=arenaReady();
const waitingAtGate=()=>!trial&&arena.waiting(s);
let shownPrimary,shownRelic,lastReceipt;
let selectedItem,hintDepth=0,hpShown=-1,maxShown=-1,lastWound=null,flaskShown,chargeShown=-1,lastRecovery=null,lastCrownRest=null;
const art=createArtLibrary(new URLSearchParams(location.search).get('butter')??'G'),fieldStage=cv.parentElement,arrival=$('arrival');
// The optional range overlay belongs to this device, never to a save slot.
art.attackRanges=false;
try{art.attackRanges=localStorage.getItem('worldtree-attack-ranges')==='on';}catch{}
const fieldBlockers=[...document.querySelectorAll('.hud,.start,.pad,.thumb,#previousGear,#inspect,#bossStatus,#cheerInvite,#promiseInvite,#spiritNote')];
const speech=speechBubbles($('speech'),cv,fieldBlockers,art);
const toolNames={staff:'등불',bow:'활',sword:'검',rope:'밧줄',shroud:'수의',crown:'왕관'};
const hud=document.querySelector('.hud');
const controlLabels=()=>document.body.dataset.inputDevice==='gamepad'?{Z:'A',X:'X',V:'LT',E:'B'}:document.body.dataset.inputDevice==='keyboard'?null:coarseInput.matches?{Z:'공격',X:toolNames[relicUseTool(s)]??'도구',V:bowMovesSlab(s)?'돌판 밀기':'돌진',E:'조사'}:null;
const practiceLinks=linkPanel($,rehearse,controlLabels,!!linkTrial(requestedTrial),art);
practiceLinks.select(trial,campaign);
const notices=fieldNotices($('fieldNotice'),(canvas,id)=>icon(canvas,art,id),cv,fieldBlockers,$('speechLayer'),()=>controlLabels()?.V??'V',controlLabels);
let requestId=0,failed=false,arrivalTimer,restoreNotebook=false;
let draw,last=0,saved=-1,savedClock=0,equipment,lastGear,tabIndex=0,ready=false,padIndex=null,padId='',nextPadProbe=0,buttons=[],padFace=null,neutral=true;
const motionSetting=matchMedia('(prefers-reduced-motion: reduce)');
const shop=charmShop(()=>s,bought=>{
 save();supplies();refresh();
 if(sound)combatSound(bought?'coin':'foliage');
});
function changeField(next){
 clear();s=next;equipment=undefined;impactPause=0;last=0;
 draw?.resetCamera();
 delete fieldStage.dataset.coach;delete fieldStage.dataset.duelEnd;
 prepareView();
}
const watch=watchPanel({
 state:()=>s,story:()=>campaign,art:()=>art,
 launch:step=>changeField(startWatch(game,step)),
 leave:()=>changeField(campaign)
});
const league=gauntletPanel({
 state:()=>s,story:()=>campaign,art:()=>art,
 launch:()=>changeField(beginGauntlet(campaign,progress,game)??campaign),
 leave:()=>changeField(campaign)
});
const activity=()=>watch.open?watch:league.open?league:null;
function checkGauntlet(){
 const run=s.gauntlet;
 if(settleGauntlet(campaign,s)){
  clear();fieldStage.dataset.duelEnd=run.done;
  save();
 }
 if(run.done&&(run.done==='loss'||s.clock-run.end>=1.32))journal();
}
function checkWatch(){
 const w=s.watch;
 if(!w.result&&advanceWatch(s)){
  clear();
  w.tip=finishWatch(campaign,s);
  if(sound&&w.result==='win')combatSound(w.tip?'coin':'chest');
 }
 if(!w.result)return;
 if(w.result==='win'||w.result==='lost'){
  if(s.clock-w.clearedAt>=.85)journal();
 }else if(s.clock-w.clearedAt>=1.55){
  changeField(startWatch(game,w.lesson,w.retries+1));
 }
}
let lastHomecoming;
const letter=homeLetter({
 state:()=>s,art:()=>art,scenes:SCENES,
 leave:(id,close)=>{
  if(trial||!ready||travel.active)return;
  const departure=travel.fallback(s.scene,{...s.p});
  if(!takeOuting(s,id))return;
  close();clear();save();
  if(sound)combatSound('foliage');
  prepareView({departure});
 }
});
const travel=screenTravel(cv,()=>draw,{scene:id=>SCENES[id],point:position,quiet:()=>motionSetting.matches});
let readingTime=0,paintedStory=-1,paintedArcher=null,fieldSize='';
const storyLink=new URLSearchParams(location.search).get('story')==='opening';
let memoryPage=storyLink&&s.intro>=PROLOGUE.length?0:null,returnToBook=false;
const storyPage=()=>memoryPage??s.intro;
let linkedLeaf=({pack:2,map:1,notes:0,cast:4})[restartPractice?.dataset.book??new URLSearchParams(location.search).get('book')];
// These launch directly into a practice page only when its disposable
// store is already mounted. A query string cannot unlock a real campaign.
const activityPage=()=>({watch:'startWatch',run:'openGauntlet',bag:'bagButton'})[restartPractice?.dataset.launch];
let linkedActivity=activityPage();
function openLinkedBook(){
 if(linkedActivity&&ready&&!intro.open&&!book.open){
  const trigger=$(linkedActivity);linkedActivity=null;
  journal();
  if(book.open&&!trigger.hidden)trigger.click();
  return;
 }
 if(!Number.isInteger(linkedLeaf)||intro.open||pantry.isOpen()||!ready)return;
 const tab=linkedLeaf;linkedLeaf=null;
 const url=new URL(location.href);url.searchParams.delete('book');history.replaceState(null,'',url);
 if(!book.open)journal();selectTab(tab,true);
}
const set=(id,v)=>{if($(id).textContent!==v)$(id).textContent=v;};
// Reassigning reflected attributes invalidates the HUD's CSS on every tick.
function reflect(el,key,value){if(el[key]!==value)el[key]=value;}
const describeControl=(element,text)=>{
 if(element.title!==text)element.title=text;
 if(element.getAttribute('aria-label')!==text)element.setAttribute('aria-label',text);
};
function inputDevice(kind){
 if(document.body.dataset.inputDevice===kind)return;
 document.body.dataset.inputDevice=kind;
 if(book.open&&selectedItem&&!$('pack').hidden)itemControls(relic(selectedItem));
}
// The save is already on the far bank or through the door while the
// camera is still travelling. Launch the step and action together at
// the feet, never from an invisible square.
let landingInput=null;
function returningToBank(){
 if(!(s.clock-s.spottedAt<.75))return;
 const flight=eyeReturnTiming(s);
 if(flight?.event.home&&flight.after<0)return flight.event;
}
function onLanding(request){
 const flight=returningToBank();
 if(!flight)return false;
 flight.resume??=s.clock;
 landingInput={...landingInput,...request};
 return true;
}
function playLanding(){
 if(!landingInput||travel.active||returningToBank())return;
 const {step,action}=landingInput;landingInput=null;
 if(step){arena.start(s);pressDirection(s,step.face,step.id);}
 if(action&&action.tool===s.equipped)act(action.command,action.press);
}
addEventListener('pointerdown',()=>inputDevice('pointer'),true);
const resetFieldPress=bindFieldPress(cv,$('inspect'),(x,y)=>{
 if(s.watch||!ready||travel.active||book.open||intro.open||quick.isOpen()||pantry.isOpen())return null;
 return fieldHitTarget(s,nearby(s),draw.view,x,y);
},()=>act('inspect'));
const aim=bindAim(cv,{
 state:()=>s,view:()=>draw?.view,
 enabled:()=>!practiceLinks.followup&&ready&&!travel.active&&!book.open&&!intro.open&&!pantry.isOpen()&&!quick.isOpen()&&!document.hidden&&
  !held.size&&!firing.size&&!s.watch?.result&&!s.gauntlet?.done&&!returningToBank()&&canAim(s),
 fire:face=>{
  practiceLinks.start(s,'shoot');
  arena.start(s);
  // Releasing an aimed shot shares the gold window but ends the gesture.
  if(aimedShot(s,face,newSlingGrip())){
   slingGrip=null;
   if(sound)slingSound('release');
  }
  refresh();cv.focus({preventScroll:true});
 }
});
// keepHeld decides which old contacts survive an exit. A NEW hold is
// independent of those contacts, even after a single tap through a door.
// The room clock stays paused until both decode and travel have finished.
const crossing=()=>travel.active&&!failed;
function clear({keepHeld=false,keepPad=false}={}){
 slingGrip=null;
 landingInput=null;
 resetFieldPress();aim.reset();
 const pointers=new Set([...captured,...held.keys(),...firing].filter(id=>typeof id==='number'));
 const kept=touchControls?.reset({keepHeld,keepPad})??new Set();
 if(keepHeld){for(const id of held.keys())kept.add(id);for(const id of firing)kept.add(id);}
 else{held.clear();firing.clear();padFace=null;buttons=[];neutral=true;}
 for(const id of captured)if(!kept.has(id))captured.delete(id);
 s.buffer=null;s.turn=null;
 for(const id of pointers)if(!kept.has(id))for(const target of [pad,$('attack'),$('thumbAttack')])if(target.hasPointerCapture(id))target.releasePointerCapture(id);
}
function bossTimersRunning(){
 // Sparring owns its clock. Only the campaign guardian can have an
 // open window that needs to be persisted between ordinary autosaves.
 if(s.gauntlet||s.watch)return false;
 const b=s.relicBoss??s.uros;
 return b?.hp>0&&b.duel?.saved&&Math.max(b.duel.openUntil,b.duel.reformUntil,b.hurtUntil??0)>s.clock;
}
let writeFailed=false;
function save(force=false){
 const timerDue=bossTimersRunning()&&(s.clock<savedClock||s.clock-savedClock>=.5);
 // Sparring never overwrites the campaign with a training field, even
 // through a visibility change, autosave, mid-retry reload or manual pause.
 const owner=s.watch||s.gauntlet?campaign:s;
 if(trial||!force&&saved===owner.revision&&!timerDue)return;
 try{localStorage.setItem(SAVE,JSON.stringify(progress(owner)));writeFailed=false;set('saveStatus','');}
 catch(error){
  writeFailed=true;
  const backup=$('exportPlaying');
  const reason=error?.name==='InvalidStateError'?'다른 창에서 기록이 바뀌었어요.':'이 브라우저에서는 저장할 수 없어요.';
  set('saveStatus',reason+(backup?' 모험수첩에서 파일로 저장해 주세요.':''));
 }
 // A blocked write must not serialize the same field on every frame.
 // The next change, or an explicit save on suspend, retries it.
 saved=owner.revision;savedClock=owner.clock;
}

function wearTreasure(id){
 const before=s.equipped;
 if(!equip(s,id))return false;
 if(sound&&before!==id)swapSound();
 return true;
}
const quick=quickGear({
 dialog:$('quickGear'),trigger:$('swap'),choices:$('quickChoices'),close:$('quickClose'),state:()=>s,icon:(canvas,id)=>icon(canvas,art,id),
 canOpen:()=>ready&&!s.watch&&!s.gauntlet?.done&&!book.open&&!intro.open&&!pantry.isOpen()&&!document.hidden,
 pause:()=>{clear({keepPad:true});last=0;save(bossTimersRunning());},
 resume:()=>{
  // Honour the thumb's current position, including a turn or release made
  // in the tray. Restoring a hold never queues an extra step or attack.
  const contact=touchControls?.heldPad();
  if(contact&&!held.size)held.set(contact.id,contact.face);
  resume();
 },
 // Unpinning leaves the tray open, so persist the change right away.
 pin:id=>{if(pairWith(s,id))refresh();},
 wear:id=>{wearTreasure(id);refresh();}
});
const pantry=pantryShop($('pantry'),{
 state:()=>s,buy:item=>buySupply(s,item),icon:(canvas,id)=>icon(canvas,art,id),
 canOpen:()=>ready&&!s.watch&&!book.open&&!intro.open&&!quick.isOpen()&&!document.hidden,
 pause:()=>{clear();last=0;save(bossTimersRunning());},resume,
 changed:(item,bought)=>{if(bought&&sound)combatSound(item==='wrap'?'chest':'coin');refresh();}
});
const anticipate=dodgeBreath(combatSound);
const playCues=fieldCues({combat:combatSound,boss:bossSound,device:deviceSound,rope:ropeSound});
const whispers=bossWhispers((id,run)=>{
 const page=RELIC_DUNGEONS[id];
 // Only the actual combatant speaks. The bound archer still needs
 // Mistletoe's distant voice. Her observations also remain in the book.
 if(page&&id!=='staff'&&run.relicBoss?.hp&&!run.gauntlet)return page.boss+'　“'+page.greeting+'”';
});let weaponStudyRequested=false;
function recoveryRim(button,wait,duration){
 const value=String(Math.ceil(Math.min(1,Math.max(0,wait/duration))*32)/32);
 if(button.style.getPropertyValue('--wait')!==value)button.style.setProperty('--wait',value);
}
// Keep the lost segment in place during hit stop. Comparing the same
// actor's two samples also handles a partly depleted final boss seal.
function lossTrail(bar){
 let owner,previous,maximum,strike;
 return (actor,hp,total,clock,contact)=>{
  if(owner!==actor||maximum!==total||hp>previous)strike=null;
  else if(hp<previous){
   strike=contact&&(contact.type==='hurt'||bossHitKind(contact))?contact:null;
   if(strike){
    bar.style.setProperty('--loss-start',100*hp/total+'%');
    bar.style.setProperty('--loss-width',100*(previous-hp)/total+'%');
   }
  }
  owner=actor;previous=hp;maximum=total;
  if(strike){
   const age=clock-strike.t;
   if(age<0||age>=.30||contact&&contact!==strike)strike=null;
   else bar.style.setProperty('--loss-alpha',String(Math.min(1,(.30-age)/.13)));
  }
  if(bar.hasAttribute('data-loss')!==!!strike)bar.toggleAttribute('data-loss',!!strike);
 };
}
const heroLoss=lossTrail($('hpFill').parentElement);
const bossLoss=lossTrail($('bossStatus').querySelector('.bossHealth'));
// The rally clock stops while reading the opener or waiting for a
// retry. Keep listening for input without repainting a paused field.
let rallyPainted=false,shownAttackHold=false;
function invalidateRally(){rallyPainted=false;}
motionSetting.addEventListener('change',invalidateRally);
cv.addEventListener('contextrestored',invalidateRally);
function refresh(frame=1/60){
 invalidateRally();
 aim.update();if(s.watch||fieldStage.hasAttribute('data-watch'))watch.fieldNote();
 playCues(s,SCENES[s.scene].relicDungeon,sound);
 save();if(!ready)return;
 shownAttackHold=firing.size>0;
 const canHold=holdHere()&&(!held.size||!!s.acorn||!!practiceLinks.lesson?.interrupt),sustained=canHold&&shownAttackHold;
 const step=dodgeState(s),arrival=art.dodgeTell=dodgeTell(s,step,frame);
 anticipate(s,arrival,sound&&!document.hidden&&!travel.active&&!book.open&&!intro.open&&!quick.isOpen()&&!pantry.isOpen());
 // Keep the cue steady for the few frames the stone is travelling.
 // Only a confirmed interruption can trigger an actual swing in tick().
 const receiving=slingReturn(s,slingGrip)||!!(slingGrip?.opening&&s.pellet?.grip===slingGrip)||
  !!(s.buffer?.draw&&slingGrip&&s.buffer.grip===slingGrip);
 practiceLinks.render(s,shownAttackHold,canHold,arrival,receiving);
 // Mistletoe has the staff in hand before the player receives it.
 if((s.scene==='witch'||has(s,'staff'))&&!art.studies&&!weaponStudyRequested){
  weaponStudyRequested=true;
  // Reuse the existing larger treasure drawing. A failed optional decode keeps
  // the working small sheet; it never interrupts combat or starts a retry loop.
  art.ensureStudies().then(loaded=>{if(loaded)fieldSize='';});
 }
 const weapon=primaryWeapon(s),tool=relicUseTool(s);
 const chain=art.chainCue=assistHere()&&chainTarget(s,sustained);
 const iconKey=chain?chain.beat:weapon;
 if(iconKey!==shownPrimary&&art.treasures){
  shownPrimary=iconKey;
  for(const id of ['staffIcon','thumbWeaponIcon']){
   if(chain)chainIcon($(id),chain.beat);
   else attackIcon($(id),art,weapon);
  }
 }
 const lamp=$('lanternToggle'),noStaff=!has(s,'staff');
 reflect(lamp,'hidden',!s.dungeons||noStaff);
 if(lamp.getAttribute('aria-pressed')!==String(s.lanternOn)){
  lamp.setAttribute('aria-pressed',String(s.lanternOn));
  if(fingerSwap)toolIcon($('lampIcon'),art,s.lanternOn?'lampOn':'lampOff');
 }
 const dash=quickBowState(s),slipped=dodgeSuccess(s);
 const dodgePhase=slipped?'counter':step.remaining>DODGE.cooldown-DODGE.window?'active':'';
 for(const id of ['dodge','thumbDodge']){
  const b=$(id);
  reflect(b.dataset,'approach',art.dodgeTell?art.dodgeTell.now?'now':'near':'');
  reflect(b,'hidden',noStaff);reflect(b,'disabled',!step.enabled);
  reflect(b.dataset,'blocked',step.enabled||dodgePhase?'':step.remaining>1e-8?'wait':'lock');
  recoveryRim(b,step.remaining,DODGE.cooldown);
  reflect(b.dataset,'feather',s.dodge?.returnedAt!=null&&s.clock-s.dodge.returnedAt<.5?'true':'');
  reflect(b.dataset,'state',dodgePhase);
  describeControl(b,(slipped?'회피 성공':'회피')+' · Shift / R3'+(step.remaining?' · '+(Math.ceil(step.remaining*10)/10).toFixed(1)+'초':''));
 }
 // A slip confirms what just happened. The attack button describes what a
 // fresh press can do. An already queued swipe often spends the counter on
 // the exact frame that opened it, so it must not invite a second attack.
 const queuedHit=s.buffer?.rush||s.buffer?.attack||s.buffer?.chain||s.buffer?.follow||s.lastMelee?.follow||
  s.buffer?.combat&&s.buffer.combat!=='sling';
 const answering=counterReady(s)&&!queuedHit&&!s.worn&&!s.hook&&!s.finisher&&!s.glide&&!s.dashLeft&&
  !s.motion?.dash&&!s.motion?.exit&&s.clock+1e-8>=s.attackReady;
 const sliding=s.buffer?.combat&&s.dodge&&s.clock<s.dodge.start+DODGE.landing;
 const bound=s.gathered?.until>s.clock&&s.gathered.home.x===s.p.x&&s.gathered.home.y===s.p.y&&s.gathered.face===s.face;
 const pulled=tool==='rope'&&(s.hook||bound);
 const silk=!!(s.hook?.shade||bound&&s.gathered.shade);
 const lined=tool==='rope'&&linedCord(s);
 const partner=swapTarget(s);
 const passCord=s.worn&&partner==='rope'&&s.dungeons&&s.foes.some(e=>e.hp&&!e.guardian&&!e.warden&&!e.sentry);
 reflect(exchange.dataset,'lined',passCord?'ready':'');
 reflect(exchange.dataset,'pinned',s.quickPair?'yes':'');
 if(!fingerSwap)reflect(swapCaption,'textContent',controlLabels()?.Z==='A'?'RB':'Q');
 const tied=s.dashTargets?.size&&s.foes.some(e=>e.hp&&e.shove&&s.dashTargets.get(e.id)===e.shove&&tiedReach(s,e.shove,s.face));
 const wind=!s.motion&&s.dashTargets?.size&&s.foes.some(e=>windOpening(s,e,s.face));
 const combo=s.gleam&&lightAim(s)?'빛반격':shadowTarget(s)||silk?'기습 ×2':tied?'몰아베기':pulled?'모아치기':wind?'추격':'';
 const nextHit=combo||(s.worn&&s.dungeons&&!s.relicBoss&&!s.uros?'기습 ×2':
  answering?'반격':groundRush(s)?'연계':s.melee?.pursuit&&!s.melee.hit?'추격':'');
 const result=practiceLinks.followup;
 const shieldLesson=practiceLinks.lesson?.spirit==='gabia'&&s.stoneWard;
 // A held button still auto-attacks. Keep the lift prompt stable while
 // that swing recovers, without advertising a second hit during a volley.
 const lift=!sustained&&firing.size&&s.acorn?.chimed&&s.acorn.press==null&&!s.acorn.flight&&
  (s.melee?.returnTap==null||s.melee.hit)&&s.buffer?.returnTap==null;
 const evadeLesson=practiceLinks.lesson?.cross&&s.acorn?.beat===1;
 const volley=result||(!shieldLesson&&!nextHit&&!queuedHit&&!receiving&&!evadeLesson&&(lift||canBat(s))?
  lift?'떼기':!s.acorn.target?'줍기':s.acorn.beat===LAST_RETURN-1?'홈런':'튕겨':'');
 const paw=chain?(shownAttackHold&&!sustained?'떼기':chain.beat===1?sustained?'연사':'잇기':'끝타'):'';
 const chase=volley||paw||(shieldLesson&&shownAttackHold?'떼기':queuedHit&&!sliding?'예약':nextHit);
 const label=(volley||paw||combo||(answering?'반격':weapon==='sword'?'이프리트의 검 내려찍기':'지팡이 휘두르기'))+' · Z';
 set('thumbAttackHint',chase);
 for(const id of ['attack','thumbAttack']){
  const b=$(id);
  reflect(b,'disabled',noStaff);
  describeControl(b,label);
  reflect(b.dataset,'chain',chase?'rush':'');
  reflect(b.dataset,'counter',answering?'ready':'');
  reflect(b.dataset,'volley',volley);
  reflect(b.dataset,'paw',paw);
  reflect(b.dataset,'sweet',volley&&!result&&!lift&&sweetSpot(s.acorn,s.clock)?'on':'');
  if(result)recoveryRim(b,0,1);
  else if(chain)recoveryRim(b,chain.start+CHAIN.until-s.clock,CHAIN.until-CHAIN.opens);
  else if(volley)recoveryRim(b,s.acorn.until-s.clock,s.acorn.until-s.acorn.opens);
  else if(answering)recoveryRim(b,s.dodge.hit+DODGE.counter-s.clock,DODGE.counter);
  else recoveryRim(b,meleeReady(s,weapon,s.turn?.face??s.face)-s.clock,STAFF.recovery);
 }
 const slab=bowMovesSlab(s),bowCaption=slab?'돌판':'돌진';
 if(dashCaption.textContent!==bowCaption)dashCaption.textContent=bowCaption;
 const finishReady=!slab&&s.foes.some(e=>e.hp===1&&finisherBearing(s,e,foePosition(e,s.clock))==='aligned');
 const canBend=s.upgrades.has('bow')&&s.motion?.dash&&!s.motion.impact&&!s.dashAirborne&&!s.dashBendUsed&&s.dashLeft>0;
 const linkDash=!slab&&dash.kind==='ready'?(pulled?'밀기':veilLane(s)?'뒤잡기':''):'';
 set('thumbDashHint',linkDash||(dash.kind==='queued'?'예약':dash.remaining?((Math.ceil(dash.remaining*10)/10).toFixed(1)+'초'):canBend?'방향 꺾기':dash.kind==='active'?'이동 중':slab?'밀기':finishReady?'내려찍기':''));
 for(const id of ['dash','thumbDash']){
  const control=$(id);reflect(control,'hidden',!has(s,'bow'));reflect(control,'disabled',false);
  reflect(control.dataset,'refined',String(s.upgrades.has('bow')));reflect(control.dataset,'state',dash.kind);
  recoveryRim(control,dash.remaining,dashRecovery(s));
  const action=['ready','step'].includes(dash.kind)?(slab?'돌판 밀기':'총 돌진'):slab&&dash.kind==='queued'?'돌판 밀기 예약':dash.label;
  reflect(control.dataset,'link',linkDash);
  const label=(linkDash||(finishReady?'내려찍기 가능':action))+(dash.remaining?' · '+dash.remaining.toFixed(1)+'초':'')+(!slab&&dash.kind==='ready'&&!finishReady?' · 접촉 타격 · 마무리 표시의 적은 내려찍기':'')+(!slab&&s.upgrades.has('bow')?' · 강한 밀치기 · 지상 돌진 중 방향키로 한 번 꺾기':'')+' · V / LT';
  if(control.title!==label){control.title=label;control.setAttribute('aria-label',label);}
 }
 const sling=slingInput(s),reload=sling.wait,reloading=reload>0;
 const limited=!!s.dungeons,stones=s.purse.stones;
 const assist=slingAssist();
 const cut=sling.enabled&&!reloading&&!receiving?slingOpeningTarget(s,assist):null;
 art.slingTarget=cut;
 // An empty pouch should not promise a shot at the end of a cooldown.
 // Keep a buffered shot and the assisted hold in their own colours.
 const empty=limited&&!stones;
 const blocked=sling.enabled||sling.queued||receiving||s.aimFace?'':empty?'empty':reloading?'wait':'lock';
 for(const id of ['ranged','thumbRanged']){
  reflect($(id),'disabled',!sling.enabled);
  reflect($(id).dataset,'blocked',blocked);
  recoveryRim($(id),empty?0:reload,SLING_RECOVERY);
  reflect($(id).dataset,'cut',receiving?'hold':cut?'open':'');
  const note=$(id).querySelector('.slingReply'),word=receiving||cut&&assist?'꾹':'톡';
  if(note.textContent!==word)note.textContent=word;
  reflect($(id).dataset,'state',s.aimFace?'aim':sling.queued?'queued':sling.enabled&&reloading?'buffer':'');
 }
 set('stoneCount',limited?String(stones):'');
 set('thumbStoneCount',limited?String(stones):'');
 const touchSling=(receiving?'계속 눌러 받아치기 · ':cut?(assist?'공격 끊기 · 꾹 눌러 받아치기 · ':'공격 끊기 · '):'')+(limited?'새총 · 짱돌 '+stones+'개':'새총 한 발')+(sling.queued?' · 예약':reloading&&sling.enabled?' · 연계 가능':'');
 if($('thumbRanged').getAttribute('aria-label')!==touchSling)$('thumbRanged').setAttribute('aria-label',touchSling);
 const slingLabel=touchSling+' · Space / 마우스 오른쪽 · 제자리 조준 F + 방향';
 if($('ranged').getAttribute('aria-label')!==slingLabel)$('ranged').setAttribute('aria-label',slingLabel);
 const o=nearby(s),sentry=sentryOf(s),guardian=sluiceStone(s),warden=wardenOf(s),elite=sentry||guardian||warden,boss=$('bossStatus'),relicBoss=relicBossView(s)??urosBossView(s),visible=!!(s.uros||s.compositor?.book||elite||relicBoss)&&!book.open&&!intro.open&&!pantry.isOpen();
 if(boss.hidden===visible)boss.hidden=!visible;
 const bossHealth=boss.querySelector('.bossHealth');
 reflect(bossHealth,'hidden',!relicBoss);
 bossLoss(s.relicBoss??s.uros,relicBoss?.hp,relicBoss?.maxHp,s.clock,relicBoss&&s.events.findLast(bossContact));
 if(relicBoss){
  showSeals(bossHealth,s.relicBoss??s.uros,s.clock,relicBoss.hp,relicBoss.maxHp);
  const total=String(relicBoss.maxHp),hp=String(relicBoss.hp);
  if(bossHealth.getAttribute('aria-valuemax')!==total)bossHealth.setAttribute('aria-valuemax',total);
  if(bossHealth.getAttribute('aria-valuenow')!==hp){
   bossHealth.setAttribute('aria-valuenow',hp);
   bossHealth.querySelector('i').style.width=(relicBoss.hp/relicBoss.maxHp*100)+'%';
  }
 }
 if(visible){
  const name=relicBoss?.name??(s.uros?'프론티어 우로스':elite?elite.spec.name:'꺼지지 않는 소환서');
  const waiting=waitingAtGate(),label=waiting?name+' · 조작하면 시작':name;
  if(boss.getAttribute('aria-label')!==label){
   boss.querySelector('span').textContent=waiting?'조작하면 시작':name;
   boss.setAttribute('aria-label',label);
   boss.toggleAttribute('data-waiting',waiting);
  }
 }
 const ring=o?.kind==='deckRing'?(o.aligned?'lit':'moving'):o?.kind==='tiePost'?'tie':'';
 const inspect=$('inspect');
 reflect(inspect.dataset,'ring',ring);
 reflect($('thumbUse').dataset,'ring',tool==='rope'?ring:'');
 reflect(inspect,'hidden',!!s.watch||!o||pantry.isOpen()||!!bossWhisperId(s));
 if((inspect.hidden||s.motion)&&(inspect.dataset.direct||cv.style.cursor))resetFieldPress();
 if(o){
  let label=freightActionLabel(s,o)??sumpActionLabel(s,o);
  if(o.kind==='mistletoe'&&!has(s,'staff'))label='겨우살이에게 지팡이 받기';
  if(o.kind==='bowShelf'&&has(s,'bow'))label='빈 선반 살피기';
  if(o.kind==='veroo'&&s.veil.hemmed&&!has(s,'shroud'))label='베루에게 수의 받기';
  if(o.kind==='royalErpin'&&s.calm>=1&&!has(s,'crown'))label='에르핀에게 왕관 받기';
  if(o.kind==='wardPosher'&&delivered(s)&&!flaskStatus(s))label='포셔에게 비상약 받기';
  if(o.kind==='still'&&flaskStatus(s)==='empty')label='증류기에서 비상약 채우기';
  if(o.kind==='breadCart')label='빵수레 가격표 보기';
  if(o.kind==='breadDisplay')label='우유빵 가격표 보기';
  const dungeon=campaignDungeons.find(([id,d])=>d.source[0]===s.scene&&d.source[1]===o.kind&&!has(s,id));
  if(s.dungeons&&dungeon&&(['bowShelf','ifrit','belita'].includes(o.kind)||o.kind==='veroo'&&s.veil.hemmed||o.kind==='royalErpin'&&s.calm>=1))label=dungeon[1].title+' 들어가기';
  reflect(inspect.querySelector('span'),'textContent',label);
  const key=controlLabels()?.E??'E';
  reflect(inspect.querySelector('kbd'),'textContent',key);
  if(inspect.getAttribute('aria-label')!==key+' '+label)inspect.setAttribute('aria-label',key+' '+label);
 }
 for(const id of ['use','thumbUse'])reflect($(id),'hidden',!tool);
 const swap=$('swap');
 reflect(swap,'hidden',s.owned.length<2);
 if(!swap.hidden&&s.equipped&&s.equipped!==shownRelic&&art.treasures){
  shownRelic=s.equipped;
  if(fingerSwap)icon($('wornIcon'),art,shownRelic,true);
  swap.setAttribute('aria-label','보물 바로 고르기 · '+relic(shownRelic).name+' 장착 중');
 }
 // Some guardians temporarily own the X slot. Do not promise a swap
 // there or under a cutscene. The player's pinned pair stays intact.
 reflect(exchange,'hidden',!partner||!!s.watch||!!forcedRelicTool(s)||!!s.thread||noStaff);
 if(partner!==lastGear){
  lastGear=partner;
  if(partner){
   icon($('previousIcon'),art,partner);
   const name=relic(partner).name;
   exchange.title=name+' 교체 · Q / C / RB';
   exchange.setAttribute('aria-label',name+' 교체'+(fingerSwap?' · 아래 보물 버튼까지 밀면 즉시 사용':''));
  }
 }
 shop.field(s);cast.field(s);
 const gold=String(s.purse.gold);
 // Play once per credited pickup, not on a saved balance or a purchase.
 const credited=s.events.findLast(e=>e.type==='coin');
 if(credited&&credited!==lastReceipt){
  lastReceipt=credited;
  if(!motionSetting.matches&&s.clock-credited.t<.12){
   const praise=id=>{
    const el=$(id);
    if(!el.offsetWidth)return;
    el.animate?.([{translate:'0 0',scale:1},{translate:'0 -3px',scale:1.2,offset:.35},
     {translate:'0 0',scale:1}],{duration:235,easing:'ease-out'});
   };
   if(credited.gold)praise('coinIcon');
   if(credited.ammo)praise(fingerSwap?'thumbStoneCount':'stoneCount');
   if(credited.health)praise('heartIcon');
  }
 }
 if($('fieldGold').dataset.amount!==gold){
  $('fieldGold').dataset.amount=gold;$('fieldGold').setAttribute('aria-label','보유 골드 '+gold);
  set('goldCount',gold);
 }
 const flask=flaskStatus(s);
 if(flaskShown!==flask){
  flaskShown=flask;const bottle=$('flaskStatus'),health=$('hp');
  bottle.hidden=!flask;health.classList.toggle('hasFlask',!!flask);
  if(flask){
   const description=flask==='full'?'포셔의 비상약 · 치명상을 한 번 막고 체력 2칸 회복':'빈 비상약병 · 임시 약방의 증류기에서 충전';
   icon(bottle,art,'flask');bottle.dataset.full=String(flask==='full');bottle.setAttribute('aria-label',description);health.setAttribute('aria-description',description);health.title=description;
  }else{health.removeAttribute('aria-description');health.removeAttribute('title');}
 }
 const limit=maxHealth(s),wound=s.hp<limit?s.events.findLast(e=>e.type==='hurt'&&e.attacker&&s.clock-e.t<.8):null;
 heroLoss(s,s.hp,limit,s.clock,s.events.findLast(e=>e.type==='hurt'));
 if(hpShown!==s.hp||maxShown!==limit||wound!==lastWound){
  lastWound=wound;const attacker=wound?.attacker;
  hpShown=s.hp;maxShown=limit;$('hp').setAttribute('aria-valuemax',limit);$('hp').style.setProperty('--heart-step',100/limit+'%');$('hpFill').style.width=(s.hp/limit*100)+'%';$('hp').setAttribute('aria-valuenow',s.hp);
  $('hp').setAttribute('aria-valuetext',(attacker?attacker+'에게 피격. ':'')+'체력 '+limit+'칸 중 '+s.hp+'칸');
 }
 const food=$('snack'),kind=quickFood(s),isApple=kind==='apple';
 const count=isApple?s.orchard.count:breadCount(s),foodName=isApple?'사과':'우유빵';
 if(food.dataset.item!==kind){icon($('snackIcon'),art,kind);food.dataset.item=kind;}
 reflect(food,'hidden',!count);reflect(food,'disabled',s.hp>=maxHealth(s)||s.clock<s.recoveryUntil);
 reflect(food.dataset,'needed',String(s.hp<=2));
 const gain=Math.min(isApple?1:breadHealing(s),maxHealth(s)-s.hp);
 const foodLabel=gain?foodName+' 먹기 · 체력 +'+gain+' · '+count+'개 (H)':'체력이 가득 찼다 · '+foodName+' '+count+'개';
 if(food.title!==foodLabel){food.title=foodLabel;food.setAttribute('aria-label',foodLabel);}
 set('snackCount',String(count));
 // The touch HUD loses a whole row when only the staff is available.
 reflect(hud.dataset,'layout',[noStaff,!!count,s.owned.length>1,!!s.previous,!!s.dungeons,gold.length].join('-'));
 const dropYarn=!!s.thread&&tool!=='staff',shownTool=dropYarn?'thread':tool;
 const charge=!dropYarn&&tool==='bow'?Math.round(Math.max(0,(s.dashReady-s.clock)/dashRecovery(s))*16):0;
 if(charge!==chargeShown){chargeShown=charge;$('use').style.setProperty('--wait',charge/16);}
 const picture=shownTool==='staff'?(s.lanternOn?'lampOn':'lampOff'):shownTool;
 if(art&&equipment!==picture){
  equipment=picture;
  for(const id of ['toolIcon','thumbToolIcon'])toolIcon($(id),art,picture);
 }
 const toggle=dropYarn?null:tool==='staff'?s.lanternOn:tool==='shroud'?s.worn:tool==='crown'?s.focus:null;
 const isLamp=!dropYarn&&tool==='staff';
 const toolDescription=dropYarn?'수선 잠시 멈추기':isLamp?'지팡이 · 등불 '+(s.lanternOn?'켜짐':'꺼짐'):tool?relic(tool).name:'';
 describeControl($('use'),toolDescription?toolDescription+' (X)':'보물 사용 (X)');
 for(const id of ['use','thumbUse']){
  reflect($(id).dataset,'stance',!isLamp&&toggle?'on':'');
  const control=$(id);reflect(control.dataset,'refined',String(s.upgrades.has(tool)));if(toggle===null){if(control.hasAttribute('aria-pressed'))control.removeAttribute('aria-pressed');}
  else if(control.getAttribute('aria-pressed')!==String(toggle))control.setAttribute('aria-pressed',String(toggle));
 }
 const touchTool=$('thumbUse'),canChoose=s.owned.length>1;
 const knotAction=tool==='rope'&&s.dungeons&&s.tether?(ring==='tie'?'묶기':'거두기'):'';
 const reeling=!ring&&tool==='rope'&&s.dungeons&&!s.tether&&!s.hook&&s.clock>=(s.hookReady??0)&&s.foes.some(canReel);
 const caption=touchTool.querySelector('span'),touchCaption=knotAction||(lined?'그늘줄':reeling?'회수':toolNames[!dropYarn&&tool]??'도구');
 for(const id of ['use','thumbUse']){
  reflect($(id).dataset,'cast',s.buffer?.coil||s.buffer?.veil!=null?'pending':'');
  reflect($(id).dataset,'reel',reeling?'ready':'');
  reflect($(id).dataset,'lined',lined?'ready':'');
 }
 if(caption.textContent!==touchCaption)caption.textContent=touchCaption;
 const touchLabel=knotAction?'밧줄 '+knotAction:isLamp?toolDescription+' · 탭해서 '+(s.lanternOn?'끄기':'켜기'):dropYarn?toolDescription:toolDescription?toolDescription+' 사용':'보물 사용';
 describeControl(touchTool,(lined?'수의 자락을 맨 밧줄 사용':touchLabel)+(canChoose?' · 길게 누르거나 위로 밀어 보물 선택':''));
 let text=s.clock<s.messageUntil?s.message:'';
 // Keep the firing lane clear as soon as the first drag begins. In a
 // short landscape the old two-line instruction didn't fit between thumbs.
 if(demo==='share407'&&!trial&&!text&&!s.notice&&s.clock<6&&s.scene==='refuge'&&s.p.x===8&&s.p.y===7&&
    !s.motion&&s.purse.bun&&s.hp===1){
  text=document.body.dataset.inputDevice==='gamepad'?'LB · 빵 나누기':coarseInput.matches?'왼쪽 위 우유빵 톡':'H · 우유빵 나누기';
 }
 if(demo==='lure407'&&!trial&&!text&&!s.notice&&s.clock<6&&s.scene==='falls'&&s.p.x===5&&s.p.y===7&&
    !s.motion&&!s.aimFace&&s.shotAt<0){
  text=document.body.dataset.inputDevice==='gamepad'?'오른쪽 스틱을 아래로':coarseInput.matches?'버터를 아래로 쓸기':'F로 조준하고 놓기';
 }
 if(/^(돌진 준비 중|피격에서 회복 중|지팡이 내려찍기 준비|내려찍기 회수 중|돌진 중|돌판이 움직이는 중|다음 길로 이동 중)$/.test(text)){
  text=dash.kind==='waiting'||dash.kind==='active'?dash.label:dash.kind==='queued'?'돌진 예약':'';
 }
 const paused=book.open||intro.open||quick.isOpen()||pantry.isOpen()||!ready;
 const fighting=bossWhisperId(s),voice=practiceLinks.lesson?null:whispers(s,paused),spoken=speechLine(text);
 const dialogue=spoken?text:voice?.text??'';
 // Keep the painted selection and the actual Inspect button on the same
 // nearby() result. Release it while reading, travelling or in a drill.
 art.inspectTarget=paused||trial||inspect.hidden||dialogue||s.motion?null:o;
 cast.greeting(s,spoken,practiceCast());
 cast.letters.field(s,spoken,practiceCast(),paused||travel.active);
 // The saved tile is already the refuge while the sprite is in the air.
 const returning=eyeReturnTiming(s);
 // Timed drills own the feedback line. Skip measuring and placing a second
 // notice behind the score. A pitch selection still has its field hints.
 const score=practiceLinks.lesson&&$('linkDrill').dataset.rally;
 if(score&&score!=='pitch'){
  const note=$('fieldNotice');
  if(!note.hidden)note.hidden=true;
 }else notices.show(s,fighting?'':text,paused||!!fighting||returning?.after<.11);
 speech.say(s,fighting?dialogue:text,paused,fighting&&!spoken&&voice?voice:{});
}
const cast=castBook($,art,id=>{
 save();
 if(sound)combatSound(id?'coin':'foliage');
},rehearse,room=>{selectTab(1);maps.visit(room);});
const showControls=controlGuide($('keys'),()=>{
 const lesson=practiceLinks.lesson,boss=!!(s.relicBoss?.hp||s.uros?.hp);
 return {boss,tool:relic(relicUseTool(s)),assist:meleeAssist||!!lesson?.chain,hold:holdHere(),guided:!!lesson?.spirit,
  sling:!boss&&!s.watch&&!s.gauntlet&&slingSetting(),lesson:!!lesson};
});
const scenePaper=restartPractice&&mountPracticeNote($,art,demo,(actor,key)=>{
 selectTab(tabs.findIndex(b=>b.getAttribute('aria-controls')==='cast'),true);
 if(key)cast.letters.show(actor,key);
 else if(!actor)$('cheerOpen').click();
 else $('castNames').querySelector('[data-actor="'+actor+'"]')?.click();
});
function selectTab(i,focus=false){
 const next=(i+tabs.length)%tabs.length;
 if(focus&&book.open&&next!==tabIndex&&sound)paperSound();
 tabIndex=next;
 tabs.forEach((button,n)=>{const active=n===tabIndex;button.setAttribute('aria-selected',String(active));button.tabIndex=active?0:-1;$(button.getAttribute('aria-controls')).hidden=!active;});
 if(!next&&scenePaper)scenePaper(s,!trial||comboDemo,practiceLinks.lesson);
 if(tabIndex===1)maps.show();
 if(!$('cast').hidden)cast.show(s,holdLinks&&meleeAssist,practiceCast());
 if(!$('keys').hidden)showControls(document.body.dataset.inputDevice);
 if(!$('pack').hidden&&selectedItem)itemControls(relic(selectedItem));
 if(!$('pack').hidden&&!art.studies){
  art.ensureStudies().then(loaded=>{if(loaded&&book.open&&!$('pack').hidden)illustrateTreasure($('study'),art,selectedItem);});
 }
 if(focus)tabs[tabIndex].focus();
}
const hasVisitor=()=>!$('cheerInvite').hidden||!$('promiseInvite').hidden;
function visitHelper(){
 const visit=cast.letters.pending();
 if(!hasVisitor()||!ready||book.open||intro.open||pantry.isOpen()||quick.isOpen()||travel.active)return;
 journal();
 if(!book.open)return;
 selectTab(tabs.findIndex(b=>b.getAttribute('aria-controls')==='cast'),true);
 if(visit)cast.letters.show(visit.id,visit.key);
 else cast.acceptInvite();
}
$('promiseInvite').onclick=$('cheerInvite').onclick=visitHelper;
function moveBookFocus(direction){
 const active=document.activeElement,items=[...book.querySelectorAll('button:not(:disabled),select:not(:disabled),summary,a')].filter(el=>el.offsetWidth);
 const index=items.indexOf(active);
 if(index>=0){items[(index+direction+items.length)%items.length]?.focus();return;}
 // The selected route deliberately focuses its canvas. Continue below/above
 // that position instead of restarting at the notebook's first button.
 const ordered=direction<0?[...items].reverse():items,relation=direction<0?Node.DOCUMENT_POSITION_PRECEDING:Node.DOCUMENT_POSITION_FOLLOWING;
 (ordered.find(el=>active.compareDocumentPosition(el)&relation)??ordered[0])?.focus();
}
const origins={
 staff:'벨리티엔 탈출구 · 겨우살이',bow:oldHome+' · 창고',
 sword:'정령호수 · 이프리트의 보금자리',rope:'벨리티엔 · 마녀 왕궁',
 shroud:'유령 늪 · 유령들의 베틀',crown:'에르피엔 왕궁 · 에르핀'
};
function itemControls(item){
 const labels=controlLabels(),forced=forcedRelicTool(s);
 const use=treasureUse(item,{labels,forced,primary:primaryWeapon(s),boss:!!bossWhisperId(s),tool:relic(relicUseTool(s))});
 set('wear',forced?'전투 후 쓸 보물로 장착':labels?.Z==='공격'?'장착하기':'X에 장착');
 set('itemUse',use+(s.upgrades.has(item.id)?'\n강화 · '+REFINEMENTS[item.id].effect:''));
}
function selectItem(id,focus=false){
 selectedItem=id;
 const item=relic(id),owned=has(s,id),carried=s.equipped===id,remedy=relic(item.remedy);
 for(const cell of $('gearList').children){
  const chosen=cell.dataset.item===id;
  cell.setAttribute('aria-pressed',String(chosen));cell.tabIndex=chosen?0:-1;
  if(focus&&chosen)cell.focus({preventScroll:true});
 }
 $('itemPage').dataset.study=id;
 itemControls(item);
 practiceLinks.describe(id,!trial&&!s.watch&&!s.gauntlet&&!restartPractice,s.owned,holdLinks&&meleeAssist);
 set('itemPlace',origins[id]);set('itemName',item.name);
 const lore=owned&&item.lore;set('itemLore',lore||'');$('itemLore').hidden=!lore;
 set('itemState',forcedRelicTool(s)===id?'보스전에서 사용 중':carried?'장착 중':owned?'가방에 소지 중':'아직 찾지 못했다');
 set('balances',item.curse+' · '+(owned&&countered(s.owned,id)?remedy.name+'의 힘으로 상쇄됨':'상쇄할 보물은 '+remedy.name));
 set('remedy',remedy.short+' 살펴보기');$('remedy').setAttribute('aria-label',remedy.name+' 살펴보기');
 $('wear').hidden=!owned||carried;illustrateTreasure($('study'),art,id);icon($('remedyIcon'),art,remedy.id);
}
function inventory(){
 const buttons=TREASURES.map((item,i)=>{
  const b=document.createElement('button'),cell=document.createElement('canvas'),name=document.createElement('span');
  cell.width=cell.height=64;cell.setAttribute('aria-hidden','true');icon(cell,art,item.id,true);
  const state=s.equipped===item.id?'장착 중':has(s,item.id)?'소지':'미획득';
  b.setAttribute('aria-label',(i+1)+' · '+item.name+' · '+state);
  b.dataset.item=item.id;b.dataset.owned=String(has(s,item.id));b.dataset.equipped=String(s.equipped===item.id);
  name.textContent=item.short+(s.upgrades.has(item.id)?' +':'');b.append(cell,name);b.onclick=()=>selectItem(item.id);return b;
 });
 $('gearList').replaceChildren(...buttons);selectItem(s.equipped||'staff');
}
$('remedy').onclick=()=>selectItem(relic(selectedItem).remedy,true);
$('gearList').onkeydown=e=>{
 const i=TREASURES.findIndex(t=>t.id===selectedItem);
 const next={ArrowLeft:(i+5)%6,ArrowRight:(i+1)%6,Home:0,End:5}[e.key];
 if(next!==undefined){e.preventDefault();e.stopPropagation();selectItem(TREASURES[next].id,true);}
};
function supplies(){
 const bag=s.purse,flask=flaskStatus(s),places=supplyPlaces(s);$('supplies').hidden=!s.orchard.count&&!bag.gold&&!bag.gathered.size&&!bag.paid.size&&!bag.bun&&!bag.wrap&&!flask&&!places.length;
 const count=breadCount(s),capacity=breadCapacity(s);
 set('walletText',bag.gold+'골드 · 사과 '+s.orchard.count+' / '+APPLE_CAPACITY+'개 · 우유빵 '+count+' / '+capacity+'개'+(s.archive.stair?' · 두 칸 보자기':''));
 $('keptWrap').hidden=!bag.wrap;set('wrapName',bag.wrap?'보온 보자기':'');
 if(bag.wrap)icon($('keptWrap').querySelector('canvas'),art,'warmWrap');
 set('walletMedicine',flask?' · '+(flask==='full'?'비상약 1회분':'빈 비상약병'):'');
 $('supplyMap').hidden=!places.length;
 $('flaskHelp').hidden=!flask;if(flask)set('flaskHelp',flask==='full'?'치명상을 입으면 자동으로 마셔 체력 2칸을 회복한다. 한 번 쓰면 빈 병이 남는다.':'벨리티엔 임시 약방의 증류기에서 한 회분을 다시 담을 수 있다.');
 $('eatApple').hidden=!s.orchard.count;$('eatApple').disabled=s.hp>=maxHealth(s);
 $('eat').hidden=!bag.bun;$('eat').disabled=s.hp>=maxHealth(s);set('eat',s.hp>=maxHealth(s)?'체력이 가득 찼다':'우유빵 먹기 · 체력 +'+Math.min(breadHealing(s),maxHealth(s)-s.hp));
}
for(const [id,food] of [['eat','bun'],['eatApple','apple']])$(id).onclick=()=>{if(snack(s,food)){if(sound)combatSound('heal');book.close();}supplies();refresh();};
const rehearsals=practiceIndex($,rehearse);
let entry=null;
function markTask(task,side=false){
 if(!task)return;selectTab(1,true);maps.pin(task,side);
}
$('taskMap').onclick=()=>markTask(entry.task);
$('sideMap').onclick=()=>markTask(entry.side,true);
$('supplyMap').onclick=()=>{selectTab(1,true);maps.supplies();};
function journal(){
 if(intro.open||quick.isOpen()||pantry.isOpen()||!ready)return;
 if(book.open){book.close();return;}
 if(s.watch||s.gauntlet){
  musicFrame(null);clear();save();if(s.watch)watch.pause();else league.board();return;
 }
 // The arrival has already committed. Do not pause its final fade underneath
 // an interactive book: the next outing could otherwise never depart.
 if(travel.active){travel.cancel();draw(s,trial);}
 musicFrame(null);if(sound&&!document.hidden)paperSound(true);
 clear();save(bossTimersRunning());entry=journalEntry(s,trial);
 const l=practiceLinks.lesson;
 const heading=l?{title:l.title,place:'보물 연계 연습',image:l.tool}:rehearsals.leaf(trial)??entry.leg;
 // Keep a separator with the preceding word when a long room name wraps.
 set('location',SCENES[s.scene].name.replaceAll(' · ','\u00a0· '));
 set('chapterPlace',heading.place);set('chapterTitle',heading.title);
 $('chapterPlace').hidden=SCENES[s.scene].name.split(' · ').includes(heading.place);
 for(const [index,inlay] of Array.from($('inlays').children).entries()){
  inlay.classList.toggle('filled',index<s.owned.length);
 }
 set('mission',l?l.hint:trial?'구간 체험 중 · 원래 모험은 수첩에서 다시 이어갈 수 있다.':chapterMemory(s));
 chapterIllustration($('chapterImage'),art,heading.image);
 $('chapterSeal').hidden=!!entry.field||!!trial&&trial!=='trailhead';if(!$('chapterSeal').hidden)notebookSeal($('chapterSeal'),s);
 set('noteHeading',entry.field?'버터의 관찰':'다음 목적지');set('objective',entry.task.title);set('total','소지한 보물　'+s.owned.length+' / 6');
 $('taskMap').hidden=!!entry.field||!!bossWhisperId(s)||!entry.leg.goal&&!entry.local&&!trial;set('sideMap',entry.side?.title??'');$('localSide').hidden=!entry.side;
 $('sideMap').setAttribute('aria-label',(entry.side?.title??'이곳에서 할 일')+' 지도에서 보기');
 set('sideReward',entry.side?.reward??'');$('sideReward').hidden=!entry.side?.reward;
 $('hint').hidden=!has(s,'staff');$('answer').hidden=true;
 $('readOpening').hidden=s.intro<PROLOGUE.length;hintDepth=0;$('hint').disabled=false;set('hint','겨우살이에게 전음하기');
 set('equipped',s.owned.length+' / '+TREASURES.length+' 소지');
 cast.bookmark(s,practiceCast());
 inventory();supplies();shop.page();letter.page(trial);watch.notebook(!trial&&has(s,'staff'));league.notebook(!trial);rehearsals.begin(SCENES[s.scene].region,trial,s.root.home);
 if(comboDemo)$('practicePages').hidden=true;
 lastHomecoming=s.events.findLast(e=>e.type==='homecoming');
 maps.begin(s,art);set('music',music?'음악 켜짐':'음악 꺼짐');$('music').setAttribute('aria-pressed',String(music));set('sound',sound?'효과음 켜짐':'효과음 꺼짐');$('sound').setAttribute('aria-pressed',String(sound));selectTab(0);book.showModal();book.focus();refresh();
}
function showIntro(){
 const page=storyPage();
 if(page>=PROLOGUE.length){if(intro.open)intro.close();return;}
 const [title,line]=PROLOGUE[page];set('introTitle',title);set('introLine',line);
 const leaves=$('storyLeaves');
 if(!leaves.children.length)for(const _ of PROLOGUE)leaves.append(document.createElement('i'));
 leaves.setAttribute('aria-label',PROLOGUE.length+'장 중 '+(page+1)+'장');
 for(const [i,leaf] of [...leaves.children].entries())leaf.classList.toggle('current',i===page);
 set('skip',memoryPage===null?'건너뛰기':'닫기');
 set('advance',page<PROLOGUE.length-1?'다음':memoryPage===null?'버터로 시작':returnToBook?'수첩으로':'모험으로');
 readingTime=0;paintedStory=-1;paintedArcher=null;art.ensureUros();paintStory();
 if(!intro.open){clear();intro.showModal();$('advance').focus();}
}
function paintStory(){
 const quiet=motionSetting.matches,frame=quiet?-2:Math.floor(readingTime*12);
 if(frame===paintedStory&&paintedArcher===art.uros)return;
 paintedStory=frame;paintedArcher=art.uros;
 prologueArt($('opening'),art,storyPage(),readingTime,quiet);
}
function advance(skip=false){
 if(sound||music)unlockSound();
 if(sound&&!skip)paperSound();
 if(memoryPage===null)nextIntro(s,skip);
 else memoryPage=skip||memoryPage===PROLOGUE.length-1?null:memoryPage+1;
 if(storyLink&&storyPage()>=PROLOGUE.length){
  const url=new URL(location.href);url.searchParams.delete('story');history.replaceState(null,'',url);
 }
 showIntro();refresh();
}
$('readOpening').onclick=()=>{
 returnToBook=true;memoryPage=0;book.close();prepareView();
};
// Enemy and loot pulls have a live tether. Only a rigid mechanism
// schedules its catch note with the cast.
function castSound(e){
 ropeSound(e.hook||e.loot?'cast':e.hit?'catch':'miss',e.contact);
}
function swordSound(time,immediate){
 const impact=s.events.findLast(e=>e.t===time&&['breakBarrier','splitScree','snip','push','clear','tip','foeHit','foeDown','guardBlock','guardBreak','runoff','cutBinding','bookShut','archiveHit'].includes(e.type));
 if(impact?.type==='breakBarrier'){if(immediate)mineSound('boards');return;}
 if(impact?.type==='push'){stoneSound(impact.seated?'seat':'push');return;}
 if(impact?.type==='archiveHit'){binderySound(impact.book?'bookTap':'pressTap');return;}
 if(['runoff','cutBinding','bookShut'].includes(impact?.type)){binderySound(impact.type);}
 else if(impact?.type==='splitScree'){if(immediate)passSound('splitScree');}
 else if(impact?.type==='guardBlock'||impact?.type==='guardBreak'){if(immediate)patrolSound('block');}
 else if(impact?.type==='foeHit'||impact?.type==='foeDown'){
  // Immediate uses precede the frame's event cursor. Queued uses arrive inside
  // tick and the real foe event below owns their single contact/defeat cue.
  if(immediate)combatSound(blowCue(s,impact));
 }
 else combatSound(impact?.type==='snip'?'grass':impact?'hit':'swing');
}
function act(command,press){
 if(s.gauntlet?.done||command==='previous'&&exchange.hidden)return;
 if(s.watch&&(s.watch.result||!['shoot','attack','dodge'].includes(command)||
    !s.watch.lesson&&command!=='shoot'||s.watch.lesson===1&&command==='shoot'))return;
 aim.reset();
 if(!ready||travel.active||book.open||intro.open||quick.isOpen()||pantry.isOpen())return;
 if(practiceLinks.followup){if(command==='attack')practiceLinks.replay();return;}
 if(command!=='dash'&&s.clock<s.recoveryUntil)return;
 if(['attack','shoot','dodge','use','dash'].includes(command))arena.start(s);
 practiceLinks.start(s,command);
 if(sound||music)unlockSound();
 if(['attack','shoot','dodge','use','dash'].includes(command)&&onLanding({action:{command,press:command==='shoot'?undefined:press,tool:s.equipped}}))return;
 if(command==='inspect'&&['bakeryTill','breadWrap','breadCart','breadDisplay'].includes(nearby(s)?.kind)){pantry.open();refresh();return;}
 const departure=['inspect','use'].includes(command)?travel.capture(s,0,true):null;
 const oldScene=s.scene,oldOwned=s.owned.length,carriedThread=!!s.thread,hp=s.hp,eventStart=s.events.length,tool=relicUseTool(s);
 if(command==='attack'||command==='dodge'||command==='use'||command==='dash'||command==='previous')slingGrip=null;
 if(command==='attack')pressAttack(s,assistHere());
 if(command==='dodge'&&dodge(s,held.size>0)&&sound)combatSound('dodge');
 if(command==='lantern'&&toggleLantern(s)&&sound)toolSound(6,true);
 if(command==='shoot'){
  // Each physical press may follow only its own interrupted shot. A
  // pointer-less click or a queued landing cannot hold the next return.
  const grip=newSlingGrip(press);
  const fired=pressSling(s,grip);
  if(fired||grip&&s.buffer?.grip===grip)slingGrip=press!=null?grip:null;
  if(fired&&sound)slingSound('release');
 }
 const used=command==='dash'?quickBow(s,{feedback:true}):command==='use'?use(s,press):false;
 if(used&&sound){
  if(s.glide)stoneSound('push');
  else if(command==='dash')toolSound(5,true);
  else if(tool==='staff')toolSound(6,true);
  else if(carriedThread)clothSound('threadDrop');
  else if(tool==='rope'){
   const e=s.events.slice(eventStart).findLast(e=>['throwRope','forkCatch','forkKnot','forkMiss','shelfUnroll','rootRetreat','relicTied'].includes(e.type));
   if(e?.type==='rootRetreat')mineSound('bridgeJoin');
   else if(e?.type==='shelfUnroll')binderySound(e.type);
   else if(e?.type==='throwRope')castSound(e);
   else if(e)ropeSound(['forkKnot','relicTied'].includes(e.type)?'knot':e.hit||e.type==='forkCatch'?'catch':'miss',e.contact);
  }else if(tool==='shroud')clothSound('veil');
  else if(tool==='crown')glassSound('facet');
  else if(tool!=='sword')toolSound(tool==='bow'?5:6,true);
 }
 if(command==='inspect'){
  const previous=s.events.length;interact(s);
  if(sound)for(const e of s.events.slice(previous)){
   if(e.type==='dash')toolSound(5,true);
   else if(e.type==='stoneLaunch')stoneSound('push');
   else if(e.type==='swing')swordSound(e.t,true);
   else if(e.type==='shot')slingSound('release');
   else if(e.type==='roll'||e.type==='switch')mineSound(e.type);
   else if(e.type==='storeDoorPush')slingSound('wood');
   else if(e.type==='trace')slingSound('metal');
   else if(e.type==='cacheOpen')combatSound('chest');
   else if(e.type==='turnLine')clothSound(e.type);
   else if(['takeMedicine','loadPhials','flaskGift','flaskRefill'].includes(e.type))phialSound();
   else if(e.type==='forkCatch')ropeSound('catch');
   else if(e.type==='throwRope')castSound(e);
   else if(e.type==='forkKnot')ropeSound('knot');
   else if(e.type==='relicTied')ropeSound('knot');
   else if(e.type==='rootRetreat'||e.type==='clinicUnbar')mineSound('bridgeJoin');
   else if(e.type==='shelfUnroll')binderySound(e.type);
   else if(e.type==='relayContact')mineSound(e.final?'bridgeJoin':'contact');
   else if(e.type==='facet')glassSound('facet');
  }
  if(sound&&carriedThread&&!s.thread)clothSound('threadDrop');
  if(sound){const a=s.events.slice(previous).findLast(e=>['threadTake','unbar'].includes(e.type));if(a)clothSound(a.type);}
  if(sound&&s.events.some(e=>e.t===s.clock&&e.type==='unroll'))toolSound(2,true);}
 // X and E settle the same knot. Only a bell span contributes a chime.
 if(sound&&(command==='inspect'||command==='use'))for(const e of s.events.slice(eventStart))
  if(e.type==='knot'||e.type==='chime')ropeSound(e.type);
 const swapped=command==='previous'&&previousTreasure(s);
 if(swapped&&sound)swapSound();
 if(command==='snack')snack(s);
 if(sound&&s.owned.length>oldOwned)attuneSound(s.owned.at(-1));
 if(sound&&s.events.slice(eventStart).some(e=>e.type==='sluiceSeal'))unlockSound();
 if(sound&&s.hp>hp)combatSound('heal');
 if(oldScene!==s.scene){
  clear();prepareView({departure:departure??travel.fallback(oldScene,s.p)});save();return;
 }
 refresh();cv.focus({preventScroll:true});
 return swapped;
}
function begin(id,face){
 if(s.gauntlet?.done||practiceLinks.followup)return;
 if((!ready&&!crossing())||document.hidden||book.open||intro.open||quick.isOpen()||pantry.isOpen()||held.get(id)===face)return;
 aim.reset();practiceLinks.start();
 const previous=[...held.values()].at(-1);
 held.delete(id);held.set(id,face);
 if(!ready)return;
 if(s.watch)turnWatch(s,face);
 else if(s.clock>=s.recoveryUntil&&previous!==face){
  if(travel.arriving)landingInput={...landingInput,step:travel.inward(face)?{face,id}:null};
  else if(!travel.active&&!onLanding({step:{face,id}})){
   arena.start(s);pressDirection(s,face,id);
  }
 }
 refresh();
}
function beginAttack(id){
 if(s.gauntlet?.done||s.watch&&(!s.watch.lesson||s.watch.result))return;
 // Holding through a load still works. Only a fresh attack at the
 // visible end of travel can outlive a release.
 if((!ready&&!crossing())||document.hidden||book.open||intro.open||quick.isOpen()||pantry.isOpen()||firing.has(id))return;
 const first=firing.size===0;firing.add(id);
 if(!ready||!first)return;
 if(travel.arriving)landingInput={...landingInput,action:{command:'attack',id,tool:s.equipped}};
 else act('attack');
}
function resume(){
 // Opening a modal already clears its old inputs. Its queued close event can
 // follow a fresh key or touch press, which must survive the return to play.
 last=0;forgetSource('pad');padFace=null;buttons=[];neutral=true;
 if(!ready)return;if(!intro.open&&!book.open&&!pantry.isOpen())cv.focus({preventScroll:true});refresh();
}
book.onclose=()=>{if(!book.open)activity()?.hide();resume();};
intro.onclose=()=>{resume();if(returnToBook){returnToBook=false;journal();$('readOpening').focus();}openLinkedBook();};
intro.oncancel=e=>{e.preventDefault();advance(true);};
$('advance').onclick=()=>advance();$('skip').onclick=()=>advance(true);
$('journal').onclick=journal;$('closeBook').onclick=()=>book.close();
// The optional rehearsal is always playable, without changing the
// player's campaign control setting.
function assistHere(){return !held.size&&(meleeAssist||!!practiceLinks.lesson?.chain);}
// The notebook describes the selected controls even during a momentary
// cooldown. Only the live grip also checks readiness on this exact frame.
function slingSetting(){
 const l=practiceLinks.lesson;
 return holdLinks&&meleeAssist&&(!l||!!l.interrupt);
}
function slingAssist(){return slingSetting()&&canInterrupt(s);}
function newSlingGrip(id){
 if(!slingAssist())return null;
 return {id,single:!!practiceLinks.lesson?.cross,opening:id!=null&&slingOpeningNow(s,true)};
}
function holdHere(){
 const lesson=practiceLinks.lesson;
 if(lesson?.spirit)return true; // Guided hold, without changing the player's saved preference.
 return holdLinks&&(meleeAssist||!!lesson?.chain)&&!!s.dungeons&&!s.watch&&!s.gauntlet&&!s.relicBoss?.hp&&!s.uros?.hp&&
  (!lesson||lesson.chain||lesson.reply==='pulse'||lesson.interrupt);
}
function showAssist(){
 set('attackRanges',art.attackRanges?'공격 범위 켜짐':'공격 범위 꺼짐');
 $('attackRanges').setAttribute('aria-pressed',String(art.attackRanges));
 set('meleeAssist',meleeAssist?'방향 보조 켜짐':'방향 보조 꺼짐');
 $('meleeAssist').setAttribute('aria-pressed',String(meleeAssist));
 set('holdLinks',holdLinks?'꾹 연사 켜짐':'꾹 연사 꺼짐');
 $('holdLinks').setAttribute('aria-pressed',String(holdLinks));
 if(!$('keys').hidden)showControls(null,true);
}
showAssist();
$('meleeAssist').onclick=()=>{
 meleeAssist=!meleeAssist;showAssist();
 try{localStorage.setItem('worldtree-melee-assist',meleeAssist?'on':'off');}catch{}
};
$('attackRanges').onclick=()=>{
 art.attackRanges=!art.attackRanges;showAssist();invalidateRally();
 try{localStorage.setItem('worldtree-attack-ranges',art.attackRanges?'on':'off');}catch{}
};
$('holdLinks').onclick=()=>{
 holdLinks=!holdLinks;showAssist();
 try{localStorage.setItem('worldtree-hold-links',holdLinks?'on':'off');}catch{}
};
$('hint').onclick=()=>{
 if(entry.field&&!bossWhisperId(s)){set('answer',winterReply(s));$('answer').hidden=false;$('hint').disabled=true;return;}
 set('answer','겨우살이　“'+(hintDepth?entry.task.detail:entry.task.observe)+'”');$('answer').hidden=false;hintDepth++;set('hint',hintDepth===1?'조금 더 알려 줘':'전음 끝');$('hint').disabled=hintDepth>=2;};
$('sound').onclick=()=>{
 sound=!sound;
 // Devices that predate the separate music switch inherit the original
 // effects setting. Keep that choice on the first effects-only change.
 try{
  if(localStorage.getItem('worldtree-music')===null)localStorage.setItem('worldtree-music',music?'on':'off');
 }catch{}
 try{localStorage.setItem('worldtree-sfx',sound?'on':'off');}catch{}
 if(sound)unlockSound();
 set('sound',sound?'효과음 켜짐':'효과음 꺼짐');$('sound').setAttribute('aria-pressed',String(sound));
};
$('music').onclick=()=>{music=!music;try{localStorage.setItem('worldtree-music',music?'on':'off');}catch{}
 if(music)unlockSound();else musicFrame(null);set('music',music?'음악 켜짐':'음악 꺼짐');$('music').setAttribute('aria-pressed',String(music));};
function wakeFieldAudio(){if(music||sound)unlockSound();}
addEventListener('pointerdown',wakeFieldAudio,{once:true,capture:true});addEventListener('keydown',wakeFieldAudio,{once:true,capture:true});
$('wear').onclick=()=>{wearTreasure(selectedItem);book.close();refresh();};
function rehearse(chapter,restart=false){
 travel.cancel();
 if(restart&&practiceSeed){
  campaign=loadCampaign(JSON.parse(practiceSeed));
  linkedActivity=activityPage();
  saved=-1;savedClock=0;impactPause=0;
 }else if(!trial)save();
 // Backpack exercises are temporary. Reloading resumes the real save.
 const temporary=(linkTrial(chapter)||practiceLinks.lesson)&&!linkTrial(requestedTrial);
 trial=chapter;s=trial?trialRun(trial):campaign;
 practiceLinks.select(trial,campaign);impactPause=0;last=0;
 if(!temporary&&!comboDemo){
  const url=new URL(location.href);
  if(trial)url.searchParams.set('trial',linkTrial(trial)?.pitch?'link-rally-cup':trial);else url.searchParams.delete('trial');
  if(url.href!==location.href)history.replaceState(null,'',url);
 }
 equipment=undefined;clear();draw?.resetCamera();book.close();prepareView();
}
if(restartPractice)restartPractice.onclick=()=>comboDemo?rehearse(linkTrial(trial)?.pitch?'link-rally-cup':trial):rehearse(null,true);
tabs.forEach((t,i)=>t.onclick=()=>selectTab(i,true));
for(const [id,cmd] of Object.entries({inspect:'inspect',previousGear:'previous',snack:'snack',ranged:'shoot',dodge:'dodge',lanternToggle:'lantern'})){
 const button=$(id);
 if(button===exchange&&fingerSwap)continue;
 button.onpointerdown=e=>{
  if(e.button!==0)return;
  e.preventDefault();
  if(cmd==='shoot'){
   // Keep release observable even when reloading disables the button.
   button.parentElement.setPointerCapture(e.pointerId);
   act(cmd,e.pointerId);
  }else act(cmd);
 };
 button.onclick=e=>{if(standaloneClick(e))act(cmd);};
}
for(const id of ['use','dash']){
 const button=$(id),command=id==='dash'?'dash':'use';
 // A second thumb may not synthesize a click while the direction pad is held.
 // Activate on contact; keep keyboard/assistive clicks without firing twice.
 button.onpointerdown=e=>{if(e.button!==0)return;e.preventDefault();act(command);};
 button.onclick=e=>{if(standaloneClick(e))act(command);};
}
// Browsers can fire contextmenu on either press or release. Read the
// physical right button just once, on the same edge as Space and touch.
cv.oncontextmenu=e=>e.preventDefault();
cv.addEventListener('pointerdown',e=>{
 if(e.button!==2||e.pointerType==='touch'||aim.active)return;
 e.preventDefault();cv.setPointerCapture(e.pointerId);act('shoot',e.pointerId);
});
for(const id of ['attack']){
 const button=$(id);
 button.onpointerdown=e=>{if(e.button!==0)return;e.preventDefault();button.setPointerCapture(e.pointerId);captured.add(e.pointerId);beginAttack(e.pointerId);};
 button.onpointermove=e=>{
  if(!button.hasPointerCapture(e.pointerId))return;
  if(e.buttons&&button.contains(document.elementFromPoint(e.clientX,e.clientY)))beginAttack(e.pointerId);
  else forgetSource(e.pointerId);
 };
 // Keyboard/assistive activation has no pointer press; a pointer click already fired.
 button.onclick=e=>{if(standaloneClick(e))act('attack');};
}
addEventListener('keydown',e=>{
 if(e.altKey||e.metaKey||e.ctrlKey)return;
 if(!ready){
  if(crossing()&&(arrows[e.code]||e.code==='KeyZ')){
   e.preventDefault();inputDevice('keyboard');
   if(!e.repeat){if(arrows[e.code])begin(e.code,arrows[e.code]);else beginAttack(e.code);}
  }
  return;
 }
 inputDevice('keyboard');
 const code=e.code;if(quick.keyboard(e))return;
 if(intro.open){if(['KeyE','KeyZ','Space','Enter','NumpadEnter'].includes(code)){if(e.target===$('skip')&&code==='Enter')return;e.preventDefault();if(!e.repeat)advance();}return;}
 if(pantry.keyboard(e)||shop.keyboard(e)||letter.keyboard(e)||activity()?.keyboard(e))return;
 if(book.open){
  if(['Escape','KeyM'].includes(code)||['Enter','NumpadEnter'].includes(code)&&[book,$('localChart')].includes(document.activeElement)){e.preventDefault();if(!e.repeat&&!(code==='Escape'&&cast.back()))book.close();}
  else if(['ArrowDown','ArrowUp'].includes(code)&&cast.vertical(code==='ArrowDown'?1:-1))e.preventDefault();
  else if((tabs.includes(document.activeElement)||document.activeElement===book)&&['ArrowLeft','ArrowRight'].includes(code)){e.preventDefault();selectTab(tabIndex+(code==='ArrowRight'?1:-1),true);}
  return;
 }
 if(e.target instanceof HTMLButtonElement&&e.target.closest('main')&&['Enter','Space','NumpadEnter'].includes(code))return;
 if(aim.keyboard(e,arrows)||practiceLinks.keyboard(e))return;
 if(code==='KeyG'&&!e.repeat&&hasVisitor()){e.preventDefault();visitHelper();return;}
 if(code==='Tab'&&!e.shiftKey&&s.owned.length>1&&(e.target===cv||e.target===document.body)){e.preventDefault();if(!e.repeat)quick.open();return;}
 if(arrows[code]){e.preventDefault();if(!e.repeat)begin(code,arrows[code]);return;}
 if(['Enter','NumpadEnter','Escape','KeyM'].includes(code)){e.preventDefault();if(!e.repeat)journal();return;}
 if((code==='ShiftLeft'||code==='ShiftRight')&&e.target instanceof HTMLButtonElement)return;
 const cmd={KeyZ:'attack',ShiftLeft:'dodge',ShiftRight:'dodge',Space:'shoot',KeyE:'inspect',KeyX:'use',KeyV:'dash',KeyQ:'previous',KeyC:'previous',KeyH:'snack',KeyL:'lantern'}[code];
 if(cmd){e.preventDefault();if(!e.repeat){if(cmd==='attack')beginAttack(code);else act(cmd,cmd==='shoot'?code:undefined);}}
 const number=/^(?:Digit|Numpad)([1-6])$/.exec(code),shortcut=number?TREASURES[Number(number[1])-1].id:null;if(shortcut&&!s.watch&&!s.gauntlet?.done){e.preventDefault();aim.reset();if(!e.repeat&&wearTreasure(shortcut))refresh();}
});
addEventListener('keyup',e=>{held.delete(e.code);firing.delete(e.code);dropSling(e.code);aim.keyup(e);});
const pad=document.querySelector('.pad');
touchControls=bindTouchControls(pad,document.querySelector('.thumb'),{
 direction:begin,attack:beginAttack,action:act,capture:id=>captured.add(id),
 prepareTool:()=>ringPress(s),
 canChooseTools:()=>ready&&!travel.active&&s.owned.length>1,
 chainTool:next=>{
  if(next==='dash'&&!has(s,'bow'))return;
  const tool=relicUseTool(s);
  if(!s.thread&&!s.relicBoss&&!s.uros&&(tool==='rope'&&!s.tether||tool==='shroud'&&!s.worn))act('use');
 },
 chooseTools:(anchor,pointer)=>quick.open({anchor,pointer}),
 release:(id,cancel)=>{captured.delete(id);dropSling(id);if(cancel)forgetSource(id);else{held.delete(id);firing.delete(id);}}
});
// Old contact coordinates no longer describe either thumb after rotation.
// Leave keys, gamepads and normal browser toolbar resizes alone.
matchMedia('(orientation: landscape)').addEventListener('change',()=>{
 resetFieldPress();aim.reset();touchControls.reset();quick.releaseGesture();
});
function forgetSource(id){
 dropSling(id);
 held.delete(id);firing.delete(id);if(s.turn?.source===id)s.turn=null;
 if(landingInput?.step?.id===id)delete landingInput.step;
 if(landingInput?.action?.id===id)delete landingInput.action;
}
addEventListener('pointerup',e=>{captured.delete(e.pointerId);held.delete(e.pointerId);firing.delete(e.pointerId);dropSling(e.pointerId);},true);
addEventListener('pointercancel',e=>{captured.delete(e.pointerId);forgetSource(e.pointerId);},true);
addEventListener('lostpointercapture',e=>{captured.delete(e.pointerId);if(held.has(e.pointerId)||firing.has(e.pointerId)||slingGrip?.id===e.pointerId)forgetSource(e.pointerId);},true);
function suspendInputs(){invalidateRally();musicFrame(null);if(quick.isOpen())quick.cancel();clear();last=0;save(writeFailed||s.scene==='ashmarket'&&s.relief.u>0||bossTimersRunning());}
addEventListener('blur',suspendInputs);addEventListener('pagehide',suspendInputs);
document.addEventListener('visibilitychange',suspendInputs);
function bindPad(gp=null){
 aim.disconnect();
 forgetSource('pad');padIndex=gp?.index??null;padId=gp?.id??'';buttons=[];padFace=null;neutral=true;
}
addEventListener('gamepadconnected',e=>{if(e.gamepad.mapping==='standard'&&padIndex===null)bindPad(e.gamepad);});
addEventListener('gamepaddisconnected',e=>{if(padIndex===e.gamepad.index)bindPad();});
function stickFace(x,y,previous){
 const ax=Math.abs(x),ay=Math.abs(y);
 const horizontal=x>0?'right':'left',vertical=y>0?'down':'up';
 if(previous===horizontal&&ax>=.36&&ay<ax+.13)return previous;
 if(previous===vertical&&ay>=.36&&ax<ay+.13)return previous;
 return Math.max(ax,ay)<.55?null:ax>ay?horizontal:vertical;
}
function pollPad(time){
 if(document.hidden||!document.hasFocus()||padIndex===null&&time<nextPadProbe)return;
 let pads;try{pads=navigator.getGamepads?.()??[];}catch{pads=[];}
 let gp=padIndex===null?null:pads[padIndex];
 if(!gp||gp.connected===false||gp.mapping!=='standard'||(gp.id??'')!==padId){
  if(padIndex!==null)bindPad();
  nextPadProbe=time+800;
  gp=Array.from(pads).find(p=>p&&p.connected!==false&&p.mapping==='standard');if(!gp)return;
  bindPad(gp);
 }
 const now=gp.buttons.map(b=>b.pressed),pressed=i=>now[i]&&!buttons[i],x=gp.axes[0]||0,y=gp.axes[1]||0;
 const f=now[12]?'up':now[13]?'down':now[14]?'left':now[15]?'right':stickFace(x,y,padFace);
 if(neutral){
  if(!now.some(Boolean)&&!f){neutral=false;aim.stick(gp.axes[2]||0,gp.axes[3]||0,Math.hypot(gp.axes[2]||0,gp.axes[3]||0)>.23);}
  buttons=now;return;
 }
 if(now.some((down,i)=>down&&!buttons[i])||f&&f!==padFace)inputDevice('gamepad');
 if(!ready){
  if(crossing()){
   if(f!==padFace){held.delete('pad');if(f)begin('pad',f);}
   if(now[0])beginAttack('pad');else firing.delete('pad');
   padFace=f;
  }
  if(failed&&pressed(0))prepareView();buttons=now;return;
 }
 if(intro.open){if(pressed(0)||pressed(1))advance();if(pressed(9))advance(true);}
 else if(quick.isOpen()){
  if(pressed(1)||pressed(3)||pressed(9))quick.cancel();
  else if(pressed(5))quick.togglePair();
  else if(pressed(0))quick.confirm();else if(f&&f!==padFace)quick.move(f);
 }
 else if(pantry.isOpen()){
  if(pressed(1)||pressed(9))pantry.cancel();
  else if(pressed(0))pantry.confirm();else if(f&&f!==padFace)pantry.move(f);
 }
 else if(shop.isOpen()){
  if(pressed(1)||pressed(9))shop.close();
  else if(pressed(0))shop.confirm();else if(f&&f!==padFace)shop.move(f);
 }
 else if(letter.isOpen()){
  if(pressed(1)||pressed(9))letter.cancel();
  else if(pressed(0))letter.confirm();else if(f&&f!==padFace)letter.move(f);
 }
 else if(activity()){
  const menu=activity();
  if(pressed(1)||pressed(9))menu.back();
  else if(pressed(0))menu.confirm();else if(f&&f!==padFace)menu.move(f==='right'||f==='down'?1:-1);
 }
 else if(pressed(9))journal();
 else if(book.open){
  if(pressed(1)){if(!cast.back())book.close();}
  else if(pressed(4)||pressed(5))selectTab(tabIndex+(pressed(5)?1:-1),true);
  else if(f&&f!==padFace){
   const horizontal=f==='left'||f==='right',dir=f==='left'||f==='up'?-1:1;
   if(horizontal&&!$('cast').hidden)cast.turn(dir);
   else if(horizontal&&$('gearList').contains(document.activeElement)){
    const i=TREASURES.findIndex(t=>t.id===selectedItem);selectItem(TREASURES[(i+dir+6)%6].id,true);
   }else if(!horizontal||!maps.turnRoom(dir)&&!rehearsals.turn(dir)){
    if(horizontal||!cast.vertical(dir))moveBookFocus(dir);
   }
  }
  else if(pressed(0)&&book.contains(document.activeElement)&&!maps.confirmSupply())document.activeElement.click();
 }else if(pressed(8)&&hasVisitor()){
  visitHelper();
 }else if(pressed(1)&&practiceLinks.canLeave){
  // Cancelling an aimed shot must never fire on release or exit the drill.
  if(aim.active)aim.reset();else $('linkBack').click();
 }else{
  if(aim.stick(gp.axes[2]||0,gp.axes[3]||0,f||now.some(Boolean)))inputDevice('gamepad');
  if(f!==padFace){held.delete('pad');if(f)begin('pad',f);}
  if(now[0])beginAttack('pad');else firing.delete('pad');
  if(pressed(7))act('shoot','pad');else if(!now[7])dropSling('pad');
  if(pressed(6))act('dash');
  if(pressed(11))act('dodge');
  if(pressed(3))quick.open();
  else if(pressed(5)&&!exchange.hidden){
   // A thumb and a shoulder often arrive in the same poll.
   if(act('previous')&&pressed(2))act('use');
  }
  else if(pressed(4))act('snack');
  else ['inspect','use'].forEach((cmd,i)=>{if(pressed(i+1))act(cmd);});
 }
 buttons=now;padFace=f;
}
let impactPause=0;const pausedContacts=new WeakSet();
function loop(now){
 const elapsed=last?Math.min(.1,(now-last)/1000):0;last=now;pollPad(now);
 if(!ready){requestAnimationFrame(loop);return;}
 if(!document.hasFocus()&&(held.size||firing.size||slingGrip||landingInput))clear();
 const travelWasActive=travel.active;
 const fieldActive=!document.hidden&&document.hasFocus()&&!intro.open&&!book.open&&!quick.isOpen()&&!pantry.isOpen();
 if(travelWasActive){
  const arriving=fieldActive&&travel.arriving;
  if(!travel.frame(fieldActive?elapsed:0,trial)){
   if(arriving)playLanding();
   else landingInput=null;
  }
 }
 // A release while reading a frozen return changes the prompt, not
 // the clock. Waiting for another tick would leave 떼기 on screen.
 if(fieldActive&&practiceLinks.waiting&&(practiceLinks.lesson?.interrupt||practiceLinks.lesson?.chain)&&shownAttackHold!==!!firing.size)refresh();
 if(!travelWasActive&&fieldActive&&!practiceLinks.waiting&&(held.size||firing.size))arena.start(s);
 if(!travelWasActive&&fieldActive&&!practiceLinks.waiting&&!waitingAtGate()){
  const step=s.motion,plant=s.walkEnded;
  const scene=s.scene,from=s.p,latches=s.latches.size,clock=s.clock,cart=s.cart,priorEvent=s.events.at(-1);
  const heldTime=Math.min(impactPause,elapsed);impactPause-=heldTime;
  const departure=travel.capture(s,elapsed-heldTime);
  if(s.watch)tick(s,(elapsed-heldTime)*watchTempo(s),null,!s.watch.result&&firing.size>0);
  else if(landingInput)tick(s,elapsed-heldTime);
  else{
   const flank=practiceLinks.lesson?.cross&&s.acorn?.beat===1;
   tick(s,trial?elapsed-heldTime:arena.time(s,elapsed-heldTime),[...held.values()].at(-1),firing.size>0&&!practiceLinks.finished&&!flank,holdHere(),
    practiceLinks.finished?null:slingGrip);
  }
  impactPause=Math.max(impactPause,contactPause(s.events,pausedContacts));
  // Don't carry a held direction through the throw and out the entrance.
  const recovery=s.events.findLast(e=>e.type==='recover'||e.type==='secretCaught'||e.type==='spotted');
  if(recovery&&recovery!==lastRecovery){lastRecovery=recovery;clear();}
  const crownRest=s.events.findLast(e=>e.type==='crownRest');
  if(crownRest&&crownRest!==lastCrownRest){lastCrownRest=crownRest;if(!crownRest.keepHeld)clear();}
  if(scene!==s.scene){
   // A puzzle rehearsal advances only through its solved northern return.
   // Retreat and campaign doors keep their normal destinations.
   if(s.nextPuzzleName&&scene==='relic-'+puzzleId(trial)+'-east'&&SCENES[scene].exits.some(d=>d.relicShortcut&&d.to===s.scene&&d.arrive.x===s.p.x&&d.arrive.y===s.p.y)){
    impactPause=0;rehearse(nextPuzzle(trial));requestAnimationFrame(loop);return;
   }
   // Keep physically held input on a straight exit. A stair that redirects
   // facing still stops on arrival, rather than walking straight back out.
   const keepHeld=held.size>0&&[...held.values()].at(-1)===s.face;
   clear({keepHeld});prepareView({keepHeld,departure:departure??travel.fallback(scene,from)});
   impactPause=0;
   if(!ready){requestAnimationFrame(loop);return;}
  }else if(from!==s.p){
   warmDoor(from);
   if(plant!==s.walkEnded&&s.walkEnded>=clock){
    art.foot=footfall(s,step);
    if(sound&&art.foot)stepSound(art.foot);
   }
  }
  if(sound){
   visitBeats(s,clock,motionSetting.matches,visitSound);
   if(s.latches.size>latches)combatSound('chest');
   if(s.events.some(e=>e.t>clock&&e.type==='land'))combatSound('hit');
   if(cart&&s.cart===cart&&!['loading','buffer'].includes(cart.phase)&&Math.floor((s.clock-cart.start)/.34)>Math.floor((clock-cart.start)/.34))mineSound('rail');
   // A queued action may fire at the first instant of this frame. Its sound
   // belongs to the landing, even when that time equals the previous frame.
   let linkedAt=-Infinity;
   for(let i=s.events.lastIndexOf(priorEvent)+1;i<s.events.length;i++){
    const e=s.events[i];if(e.t<clock)continue;
    if(['shelfBell','shelfMoor','pressFall','unspool','bookSnag','pageFan'].includes(e.type))binderySound(e.type);
    else if(e.type==='archiveHit'&&e.cause!=='sword')binderySound(e.book?'bookTap':'pressTap');
    else if(e.type==='staffSurface')slingSound(e.surface);
    else if(e.type==='grassBrush'&&e.sound)combatSound('foliage');
    else if(e.type==='dash')toolSound(5,true);
    else if(e.type==='shot'||e.type==='seedShot')slingSound('release');
    else if(e.type==='hookLand')ropeSound('land');
    else if(e.type==='shakeTree')slingSound('wood');
    else if(e.type==='chime')ropeSound('chime');
    else if(e.type==='catchReady')slingSound('ready');
    else if(e.type==='rebound'&&!e.tied)slingSound('rebound');
    else if(e.cause==='acorn')continue;
    else if(e.type==='spirit')spiritSound(e.action);
    else if(e.type==='chainHit')chainSound(e.beat);
    else if(e.type==='acornReady'&&practiceLinks.lesson?.spirit==='gabia')continue;
    else if(e.type==='acornBank'||e.type==='acornBat'||e.type==='acornReady'||e.type==='acornHit')acornSound(e.type,e.beat,e.crisp,e.cross);
    else if(e.type==='lightStrike'&&e.boss&&returnedHit(s.events,e))linkSound('prism');
    else if(e.type==='ropeDrive')ropeSound('knot');
    else if(e.type==='veilPass')clothSound('turnLine');
    else if(e.type==='dodgeSlip')combatSound('dodgeSlip');
    else if(e.type==='sluiceSeal')unlockSound();
    else if(e.type==='breakBarrier')mineSound('boards');
    else if(e.type==='swing')swordSound(e.t,false);
    else if(e.type==='oreSpill')mineSound(e.loaded?'oreSpill':'contact');
    else if(['roll','release','dock','weigh','oreFall'].includes(e.type))mineSound(e.type);
    else if(e.type==='cragCrash'&&!e.opened)passSound(e.type);
    else if(['splitScree','axeWall','cragRoll','raiseBead','looseBead','bindBead','stealBead','cutBead'].includes(e.type))passSound(e.type);
    else if(e.type==='aidArrive')phialSound(true);
    else if(e.type==='aidWait')phialSound();
    else if(e.type==='flaskSave'){phialSound();combatSound('heal');}
    else if(e.type==='storeDoorPush')slingSound('wood');
    else if(e.type==='stoneLaunch')stoneSound('push');
    else if(e.type==='stoneRest')stoneSound('rest');
    else if(e.type==='shelfLand')mineSound('bridgeJoin');
    else if(e.type==='relayContact')mineSound(e.final?'bridgeJoin':'contact');
    else if(e.type==='secretCaught')clothSound('spotted');
    else if(e.type==='clothStop')clothSound(e.type);
    else if(e.type==='foeCover'&&e.surface==='cloth')clothSound('clothStop');
    else if(e.type==='caveDrink')combatSound('heal');
    else if(['forkRaise','forkHurl','forkLands','forkSlip'].includes(e.type))thornSound(e.type);
    else if(e.type==='urosNock')foeSound('uros');
    else if(e.type==='urosLoose')toolSound(5,true);
    else if(e.type==='urosSign'||e.type==='urosRoot')rootSound(e.type);
    else if(e.type==='glassRoll')glassSound('glassRoll');
    else if(e.type==='facet')glassSound('facet');
    else if(e.type==='rootWave'||e.type==='urosThorn')combatSound('thorn');
    else if(e.type==='relicBreak')combatSound('boss');
    else if(e.type==='relicReflect')combatSound('shield');
    else if(e.type==='relicCounter')combatSound(e.id==='crown'||e.id==='rope'?'shield':'boss');
    else if(e.type==='relicDeflect')combatSound('armor');
    else if(e.type==='relicTied')ropeSound('knot');
    else if(e.type==='relicRelease')duelRelease(e.id,e.attack);
    else if(e.type==='urosShield')combatSound('armor');
    else if(e.type==='urosDown'||e.type==='coolArch')rootSound(e.type);
    else if(['stitch','hem','snag','spotted','watchWarn','veil'].includes(e.type))clothSound(e.type,e.index);
    else if(['sunReady','returnLight','crownGuard','litWindow','quietCrown','leafGlow','splitGlass','glassSeat'].includes(e.type))glassSound(e.type);
    else if(e.type==='throwRope')castSound(e);
    else if(e.type==='forkCatch')ropeSound('catch');
    else if(e.type==='forkKnot')ropeSound('knot');
    else if(e.type==='knot')ropeSound('knot');
    else if(e.type==='rootRetreat')mineSound('bridgeJoin');
    else if(e.type==='wicket')combatSound('chest');
    else if(e.type==='relayLift')mineSound('rail');
    else if(e.type==='millWater')combatSound('heal');
    else if(e.type==='coin')combatSound('coin');
    else if(e.type==='vigor')combatSound('heal');
    else if(e.type==='hurt')combatSound('hurt');
    else if(e.type==='finishWind')combatSound('vault');
    else if(e.type==='cargoMove')e.done?combatSound('chest'):e.live?slingSound('metal'):mineSound('rail');
    else if(e.type==='cargoReset')slingSound('wood');
    else if(e.type==='cargoShort')slingSound('metal');
    else if(e.type==='bodyImpact'&&(e.wall||e.ore))slingSound('stone');
    else if((e.linked||e.ambush||e.hooked||e.knot)&&(e.type==='foeDown'||e.type==='foeHit')){
     if(e.t!==linkedAt)linkSound(linkCue(s.events,e));
     linkedAt=e.t;
    }
    else if(e.type==='foeDown'&&e.surface==='water')slingSound('water');
    else if((e.type==='foeDown'||e.type==='foeHit')&&s.events.some(h=>h.type==='chainHit'&&h.id===e.id&&h.t===e.t))continue;
    else if(e.type==='foeDown'||e.type==='foeHit'&&e.cause!=='sling')combatSound(blowCue(s,e));
    else if(e.type==='recoverContact')combatSound('recover');
    else if(e.type==='slingImpact'&&!e.boss){slingSound(e.surface);if(e.counter)patrolSound('block');}
    else if(e.type==='listen')slingSound('skip');
    else if(e.type==='droneLock')patrolSound('lock');
    else if(e.type==='wardenLock')patrolSound('lock');
    else if(e.type==='wardenLost'||e.type==='wardenFall')clothSound('unbar');
    else if(e.type==='wardenLand')patrolSound('earth');
    else if(e.type==='dronePulse')patrolSound('pulse');
    else if(e.type==='pulseLand')patrolSound('earth');
    else if(e.type==='guardBlock'||e.type==='guardBreak')patrolSound('block');
    else if(e.type==='warn'&&(e.kind==='drone'||e.kind==='guard'))patrolSound(e.kind==='drone'?'seek':'brace');
    else if(e.type==='warn'&&e.kind==='raider')passSound('readyAxe');
    else if(e.type==='warn')foeSound({fork:6,raccoon:7,stone:8,drop:11,pumpkin:9,bear:10}[e.kind]);
    else if(e.type==='foeStrike'){
     if(e.kind==='guard')patrolSound('brace');
     else if(e.kind==='fork'||e.kind==='bear')slingSound(e.kind==='fork'?'fork':'skewer');
     else toolSound({raccoon:5,stone:3,drop:4,pumpkin:2}[e.kind],true);
    }
   }
  }
  if(s.watch)checkWatch();else if(s.gauntlet)checkGauntlet();
  playLanding();
  refresh(elapsed);
  // Let the homecoming line land. Moving away or opening the book by hand
  // waives the automatic reading. The letter stays in the notebook.
  if(!trial&&s.root.home&&s.scene==='witch'){
   const event=s.events.findLast(e=>e.type==='homecoming');
   if(event&&event!==lastHomecoming&&s.clock-event.t>=4.2){
    lastHomecoming=event;
    if(event.notice===s.notice&&event.at.x===s.p.x&&event.at.y===s.p.y&&!s.motion&&!held.size&&!firing.size&&s.attackReady<=s.clock){
     journal();letter.open(true);
     if(sound)combatSound('chest');
    }
   }
  }
 }
 const audible=music&&ready&&!document.hidden&&document.hasFocus()&&!intro.open&&!book.open&&!quick.isOpen()&&!pantry.isOpen();
 musicFrame(audible?scoreFor(s,SCENES[s.scene].region):null,s.clock-s.pickupAt<2);
 if(!document.hidden){
  if(intro.open&&document.hasFocus()){readingTime+=elapsed;paintStory();}
  const size=cv.clientWidth+'×'+cv.clientHeight+'@'+screenDensity(cv.clientWidth,cv.clientHeight,devicePixelRatio||1);
  // All paused rehearsals share a frozen simulation. Input, asset loads,
  // motion settings, resize and context restoration still invalidate it.
  const still=(practiceLinks.waiting||waitingAtGate())&&!aim.active;
  const paint=(!still||!rallyPainted)&&document.hasFocus()&&!book.open&&!intro.open&&!quick.isOpen()&&!pantry.isOpen();
  if(!travel.active&&(size!==fieldSize||paint)){
   // WebKit may deliver ResizeObserver after the first rotated frame.
   // Reflow both layers with the new camera, even during a retry delay.
   if(size!==fieldSize){speech.resize();notices.resize();fieldSize=size;}
   const view=draw(s,trial);
   notices.place(s,view,speech.place(s,view));
   rallyPainted=still;
  }
 }
 requestAnimationFrame(loop);
}
function warmDoor(from){
 const net=navigator.connection;
 if(net?.saveData||['slow-2g','2g'].includes(net?.effectiveType))return;
 for(const door of SCENES[s.scene].exits){
  const d=Math.abs(s.p.x-door.x)+Math.abs(s.p.y-door.y);
  if(d>2||d>=Math.abs(from.x-door.x)+Math.abs(from.y-door.y)||exitLocked(s,door))continue;
  art.warm(s,door.to);return;
 }
}
function showField(){
 if(s.spirit&&!art.npcs)art.ensurePortrait('npcs');
 if(s.scene==='bakery'&&s.promises?.erpin?.plan&&!art.queenHome)art.ensurePortrait('queenHome');
 if(s.scene==='loomhouse'||has(s,'shroud'))prepareHood(art,s.face);
 reflect(fieldStage.dataset,'arena',String(isArena(SCENES[s.scene])));
 clearTimeout(arrivalTimer);arrival.hidden=true;failed=false;ready=true;last=0;fieldSize='';
 fieldStage.setAttribute('aria-busy','false');
 if(!draw){
  draw=renderer(cv,art);
  icon($('heartIcon'),art,'dropHeart');icon($('coinIcon'),art,'coin');
  for(const id of ['slingIcon','thumbSlingIcon'])icon($(id),art,'sling');
  for(const id of ['staffIcon','thumbWeaponIcon'])attackIcon($(id),art,'staff');
  for(const id of ['dashIcon','thumbDashIcon'])dashIcon($(id));
  for(const id of ['dodgeIcon','thumbDodgeIcon'])dodgeIcon($(id));
 }
 showIntro();refresh();
 if(!document.hidden){const view=travel.active?travel.arrive(s,trial):draw(s,trial);notices.place(s,view,speech.place(s,view));}
 if(!intro.open&&!book.open&&!pantry.isOpen())cv.focus({preventScroll:true});
 if(restoreNotebook){restoreNotebook=false;journal();$('readOpening').focus();}
 openLinkedBook();
}
function prepareView({keepHeld=false,departure=null}={}){
 if(departure)travel.depart(departure,s,trial);
 const id=++requestId,story=storyPage()<PROLOGUE.length,loading=art.prepare(s,story);
 clearTimeout(arrivalTimer);
 if(!loading){showField();return;}
 musicFrame(null);ready=false;failed=false;last=0;clear({keepHeld});save();fieldStage.setAttribute('aria-busy','true');
 const place=story?'겨우살이의 회상':SCENES[s.scene].name;
 set('arrivalText',place+' · 불러오는 중');$('retryArt').hidden=true;$('skipArt').hidden=!story;
 // Cached rooms never show a loading card. Keep the last good frame while a new one decodes.
 if(draw){arrival.hidden=true;arrivalTimer=setTimeout(()=>{if(requestId===id&&!ready)arrival.hidden=false;},220);}
 else arrival.hidden=false;
 loading.then(()=>{
  if(requestId===id)showField();
 },()=>{
  if(requestId!==id)return;
  clear();
  clearTimeout(arrivalTimer);failed=true;arrival.hidden=false;set('arrivalText',place+' 그림을 불러오지 못했어요.');
  $('retryArt').hidden=false;$('retryArt').focus({preventScroll:true});
 });
}
$('retryArt').onclick=prepareView;
$('skipArt').onclick=()=>{
 if(storyPage()>=PROLOGUE.length)return;
 if(memoryPage===null)nextIntro(s,true);else{memoryPage=null;restoreNotebook=returnToBook;returnToBook=false;}
 const url=new URL(location.href);url.searchParams.delete('story');history.replaceState(null,'',url);
 prepareView();
};
prepareView();
if(!document.hidden&&(sound||music))prepareSound();
requestAnimationFrame(loop);
