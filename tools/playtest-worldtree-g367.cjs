// Run after npm start. Requires Playwright and Chromium, outside the unit suite.
// G367_TOUCH=1 (portrait), landscape, short or compact uses on-screen controls.
// Use compact with G397_SPIRITS=1 to catch a talk button covering Naia's invitation.
// G397_SPIRITS=1 visits the three elementals and swaps them through the journal.
// G407_STOPOVER=1 also visits the bakery & refuge with Ifrit, accepts Naia's
// invitation and postpones Gabia's. Keep checking all four after a reload.
// G407_STOPOVER=reeds opens Gabia's note by the moving eyes instead.
// Get spotted, re-cross under the shroud, reload, then finish the same run.
// G367_OFFLINE=1 targets the packaged launcher, installs its cache, then
// disconnects before pressing New game. Supply its loopback server as argv[2].
// G398_ATTACHMENT=/path/to/game.html tests one self-contained download.
// Add G406_WEBKIT=1 for direct file:// keyboard playback. No HTTP is allowed.
// Only that document is fulfilled in memory. Even the first load is offline.
// Only browser inputs and the clock drive the game. The save is read-only here.
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const {pathToFileURL}=require('node:url');
const {chromium,webkit}=require(process.env.PLAYWRIGHT_MODULE||'playwright');

const route=fs.readFileSync(path.join(__dirname,'worldtree-g367.keys'),'utf8').trim().split(/\r?\n/);
// Optional comparison artifacts come from this disposable browser only.
const eastFirst=process.env.G405_EAST_FIRST==='1';
if(eastFirst){
 const start=route.findIndex(row=>row.includes(' @cLeft ')),end=route.findIndex(row=>row.includes(' @cReturn '));
 assert.ok(start>0&&end>start);
 route.splice(start,end-start+1,...fs.readFileSync(path.join(__dirname,'worldtree-g405-east.keys'),'utf8').trim().split('\n'));
}
const record=process.env.G367_PROGRESS,shots=process.env.G367_SHOTS;
const attachment=process.env.G398_ATTACHMENT;
const directFile=process.env.G406_WEBKIT==='1';
if(directFile)assert.ok(attachment&&!process.env.G367_TOUCH,'File replay needs G398_ATTACHMENT and the keyboard route');
const offline=!!attachment||process.env.G367_OFFLINE==='1';
const reeds=process.env.G407_STOPOVER==='reeds';
const stopover=reeds||process.env.G407_STOPOVER==='1';
const companions=stopover||process.env.G397_SPIRITS==='1'?new Map([
 ['naia','naia'],['slab','gabia'],['sLearn','ifrit'],['reed','naia'],['ward2','gabia']
]):null;
// Gabia absorbs the hit at the crown entrance. Reloading on the bank
// changes the patrol phase and the blow can miss. In either case Butter
// arrives at full HP and leaves the optional supplies for later.
const shielded=new Set(['cKey','prism','cGuard','crown','cLearn','cWall','cLeft','cWest','cWestBack','cLight','cEast','cEastBack','cBack','cReturn']);
const url=directFile?pathToFileURL(path.resolve(attachment)):new URL(offline?'worldtree.html':'worldtree.html?butter=G',process.argv[2]||'http://127.0.0.1:4173/');
const keymap={l:'ArrowLeft',d:'ArrowDown',r:'ArrowRight',u:'ArrowUp',sp:'Space',en:'Enter'};
const gear=['staff','bow','sword','rope','shroud','crown'];
const checks={
 staff:s=>!s.expedition.bloom,
 loose:s=>s.expedition.bloom,
 reward:s=>s.purse.gold===1&&s.purse.stones===8,
 ledge:s=>!s.latches.includes('practice'),
 bridge:s=>s.latches.includes('practice'),
 plate:s=>!s.latches.includes('main'),
 passed:s=>s.latches.includes('main'),
 hot:s=>s.water.hearth===1&&!s.water.rubble,
 flood:s=>s.water.lake===3&&!s.water.rubble,
 stair:s=>s.water.rubble,
 rOne:s=>s.cleared.includes('relic-rope-keeper-1')&&!s.cleared.includes('relic-rope-keeper-0'),
 rFace:s=>s.face==='up'&&!s.dungeons.keys.includes('rope'),
 rClear:s=>s.face==='right'&&s.cleared.includes('relic-rope-keeper-0')&&!s.dungeons.keys.includes('rope'),
 cWall:s=>!s.dungeons.seals.includes('crown-passage'),
 cLeft:s=>s.dungeons.westBeam&&s.dungeons.seals.includes('crown-passage'),
 cLight:s=>!s.dungeons.westBeam&&s.dungeons.seals.includes('crown-passage'),
 cBack:s=>['east','west'].every(side=>s.dungeons.seals.includes('crown-'+side)),
 rKey:s=>s.dungeons.keys.includes('rope'),
 rLower:s=>!s.owned.includes('rope')&&!s.dungeons.seals.includes('rope-practice'),
 rUpper:s=>s.dungeons.seals.includes('rope-practice')&&!s.dungeons.seals.includes('rope-passage'),
 shCross:s=>s.worn&&!s.dungeons.seals.includes('shroud-passage'),
 shFirst:s=>s.worn&&s.dungeons.trials.shroud===1,
 shSecond:s=>s.worn&&s.dungeons.trials.shroud===3,
 shThird:s=>s.worn&&s.dungeons.seals.includes('shroud-east'),
 shOpen:s=>s.worn&&s.dungeons.seals.includes('shroud-passage'),
 tied:s=>s.witch.ties.length===1&&!s.witch.ring,
 echo:s=>s.witch.ties.length===2&&!s.witch.ring,
 ward:s=>s.witch.ring,
 unbound:s=>!s.veil.latch,
 through:s=>s.worn&&!s.veil.latch,
 sluice:s=>s.veil.latch,
 dim:s=>!s.court.glass,
 lit:s=>s.court.glass&&!s.court.procession,
 beam:s=>s.court.procession,
 altar:s=>s.root.altar&&!s.root.shown,
 spring:s=>s.root.shown&&!s.root.cooled,
 water:s=>s.root.cooled&&!s.root.cup,
 hotCliff:s=>!s.expedition.ash&&!s.root.crossed,
 settled:s=>s.expedition.ash&&!s.root.crossed,
 across:s=>s.root.crossed,
 gold:s=>s.urosState.duel.level===1&&s.urosState.duel.openLeft===4.8,
 last:s=>s.urosState.duel.level===3&&s.urosState.duel.openLeft===4.8,
 down:s=>s.root.defeated&&!s.root.ending,
 budEnd:s=>s.root.ending&&!s.root.home,
 home:s=>s.root.home
};

// A shield that times out leaves its last text in a hidden span.
// Read the cues while Gabia is actually on screen during this encounter.
function followWard(page){
 return page.evaluateHandle(()=>{
  const note=document.querySelector('#spiritNote'),seen=[];
  const display=new MutationObserver(()=>{
   if(note.dataset.spirit==='gabia'&&note.offsetWidth&&getComputedStyle(note).visibility==='visible'){
    const message=note.querySelector('#spiritResult').textContent;
    if(seen.at(-1)!==message)seen.push(message);
   }
  });
  display.observe(note,{attributes:true,childList:true,subtree:true});
  return ()=>{display.disconnect();return seen;};
 });
}

async function play(browser){
 const reference={width:952,height:652};
 const mode=process.env.G367_TOUCH;
 const phone=mode==='compact'?{width:480,height:274}:mode==='short'?{width:568,height:320}:
  mode==='landscape'?{width:844,height:390}:mode==='1'?{width:390,height:844}:null;
 const page=await browser.newPage(phone?{viewport:phone,isMobile:true,hasTouch:true}:{viewport:reference});
 const errors=[],sheets=new Set(),packedSheets=new Set();
 page.on('pageerror',error=>errors.push(error.message));
 page.on('response',r=>{
  if(r.status()>=400)errors.push(r.status()+' '+r.url());
  if(offline?packedSheets.has(r.url())&&r.fromServiceWorker():/(swish357|grip352).*\/G\.png/.test(r.url()))sheets.add(r.url());
 });
 const epoch=Date.parse('2026-12-15T04:57:00Z');
 await page.clock.install({time:new Date(epoch)});
 await page.clock.pauseAt(new Date(epoch+1000));
 const ready=()=>page.locator('main[aria-busy=false]').waitFor({state:'attached'});
 const key=(offline?'playtest.G.369.':'')+'butter.elias-treasures.v1';
 const save=()=>page.evaluate(k=>JSON.parse(localStorage.getItem(k)),key);
 async function openField(){
  if(offline){
   const story=page.locator('[data-start=story]');
   if(phone)await story.tap();else await story.click();
  }
  await ready();
 }
 // The full-quality download exceeds Chromium's response body cache.
 // Inspect precisely the bytes served even if DevTools evicts the response.
 const download=attachment?fs.readFileSync(attachment):null;
 if(directFile){
  // WebKit's offline switch rejects local navigation as well as HTTP.
  await page.route(/^https?:/,r=>{errors.push(r.request().url());return r.abort();});
 }else if(attachment){
  await page.context().setOffline(true);
  await page.route(url.href,r=>r.fulfill({body:download,contentType:'text/html; charset=utf-8'}));
  page.on('request',r=>{if(/^https?:/.test(r.url())&&r.url()!==url.href)errors.push(r.url());});
 }
 const initial=await page.goto(url.href);
 if(offline){
  assert.ok(initial.ok(),'offline document did not load');
  const html=download?download.toString('utf8'):await initial.text();
  for(const [,file]of html.matchAll(/"worldtree-plush\/(?:swish357|grip352)[^"]*\/G\.png":"([^"]+)"/g))
   packedSheets.add(new URL(file,url).href);
  assert.ok(packedSheets.size>=3,'missing packaged G sheets');
  await page.locator('#offlineState[data-ready=true]').waitFor({state:'attached'});
  if(attachment){
   // Embedded sheets become blob URLs and do not generate HTTP responses.
   // Check the actual encoded data, including the small edition's AVIFs.
   for(const file of packedSheets){
    assert.match(file.slice(0,15),/^data:image\//);
    const ok=await page.evaluate(async url=>{
     const image=new Image();image.src=url;await image.decode();
     return image.naturalWidth>0&&image.naturalHeight>0;
    },file);
    assert.ok(ok);sheets.add(file);
   }
  }else{
   await page.context().setOffline(true);
   assert.ok((await page.reload()).fromServiceWorker(),'launcher must be cached before starting');
  }
  assert.equal(await save(),null);
 }
 await openField();
 // The recorded 952px route includes the old one-second horizontal
 // crossing. Consume only the visible frames of that wait, also on PC,
 // so a shorter road pan doesn't advance the next patrol before input.
 const timeline=await require('./worldtree-touch-replay.cjs')(page,reference,gear,ready);
 const touch=phone&&timeline;
 const progress=[];
 if(shots){
  fs.mkdirSync(shots,{recursive:true});
  await page.evaluate(()=>document.fonts.ready);
 }
 let elapsed=0,presses=0,verified=0,lastScene,finished;
 async function advance(ms){
  assert.ok(Number.isFinite(ms)&&ms>=0);
  while(ms>0){
   const step=Math.min(50,ms);
   await timeline.step(step);
   ms-=step;elapsed+=step;
  }
 }
 async function input(op){
  // Moving rings run on the world clock. Read the same prompt the player
  // sees, then throw and tie with real controls. Never edit the clock phase.
  if(op==='ring'){
   for(let wait=0;wait<=3600;wait+=50){
    const offered=await page.evaluate(()=>{
     const button=document.querySelector('#inspect');
     return !button.hidden&&button.querySelector('span').textContent.includes('발판 고리 걸기');
    });
    if(offered){console.log('ring lined up after',wait,'ms');return;}
    await advance(50);
   }
   assert.fail('no moving ring lined up at '+elapsed+' ms');
  }
  if(op==='reload'){await page.reload();await openField();return;}
  if(/^\d+$/.test(op))return advance(Number(op));
  const [ch,duration]=op.split(':'),keys=ch.split('+').map(k=>keymap[k]||k);
  presses++;
  if(touch)return touch.press(keys,Number(duration),advance);
  for(const key of keys)await page.keyboard.down(key);
  await advance(Number(duration));
  for(const key of keys)await page.keyboard.up(key);
 }
 let companion,crownSeals;
 async function askForHelp(label,id){
  const tap=selector=>phone?page.locator(selector).tap():page.locator(selector).click();
  if(label==='naia'){
   assert.equal(await page.locator('#cheerInvite').getAttribute('data-spirit'),id);
   await tap('#cheerInvite');
  }else{
   await tap('#journal');await tap('[aria-controls=cast]');await tap('#cheerOpen');
  }
  const card='#cheerList [data-spirit='+id+']';
  await tap(card);
  assert.equal(await page.locator(card).getAttribute('aria-pressed'),'true');
  await tap('#closeBook');
  // A native dialog's queued close can arrive after the tap resolves.
  // Wait for resume() to hand focus back, then prime its zero-time frame.
  await page.locator('#field:focus').waitFor({state:'attached'});
  await advance(50);
  companion=id;
 }
 const visit=stopover&&require('./worldtree-stopovers407.cjs')({
  tap:selector=>phone?page.locator(selector).tap():page.locator(selector).click(),
  input,advance,save,reeds,route,
  resume:()=>page.locator('#field:focus').waitFor({state:'attached'}),
  shot:async label=>{if(shots)await page.screenshot({path:path.join(shots,'visit-'+label+'.png')});}
 });
 for(const line of route){
  if(!line||line.startsWith('#'))continue;
  const [commands,expected]=line.split('@'),[label,scene,...values]=expected.split(' ');
  const shield=companions&&label==='cKey'&&await followWard(page);
  for(const op of commands.trim().split(/\s+/).filter(Boolean))await input(op);
  let s=await save();
  // The final knockback can leave Butter one tile farther from the stairs.
  // Do this only after Ifrit has conceded, never during the fight.
  if(label==='fireDown'&&s.scene===scene&&s.p.y===7&&s.dungeons.cleared.includes('sword')){
   await input('u:50');await advance(100);s=await save();
  }
  if(companions?.has(label)){
   await askForHelp(label,companions.get(label));s=await save();
   console.log(label,'spirit',s.spirit);
  }
  const expectedValues=values.map(Number);
  if(companions){
   assert.equal(s.spirit,companion,label+' companion');
   if(shield){
    const cues=await shield.evaluate(read=>read());await shield.dispose();
    console.log('Gabia at crown entrance',cues);
    assert.ok(cues.includes('방패'),'Gabia did not raise her shield');
    if(!reeds)assert.ok(cues.includes('막았다!'),'expected Gabia to block on the direct approach');
    assert.ok([0,1].every(n=>s.cleared.includes('relic-crown-keeper-'+n)));
    assert.ok(s.dungeons.keys.includes('crown'));
   }
   if(shielded.has(label))expectedValues[2]=10;
   if(label==='cBack'){
    assert.equal(s.purse.stones,24);
    assert.deepEqual(s.dungeons.seals.filter(t=>t.startsWith('crown-')),
     ['crown-practice','crown-passage',...(eastFirst?['crown-east','crown-west']:['crown-west','crown-east'])]);
    crownSeals=s.dungeons.seals;
   }
   if(crownSeals&&label!=='cBack'&&label!=='cReturn'){
    assert.ok(s.dungeons.master.includes('crown'),label+' master key');
    assert.deepEqual(s.dungeons.seals,crownSeals,label+' unused supplies');
    expectedValues[4]--;
   }
  }
  const stamp=[s.scene,s.p.x,s.p.y,s.hp,s.owned.length,s.dungeons.seals.length,s.dungeons.cleared.length];
  assert.deepEqual(stamp,[scene,...expectedValues],'save mismatch at '+label+' after '+elapsed+' ms: '+stamp.join(' '));
  assert.deepEqual(s.owned,gear.slice(0,s.owned.length),label);
  if(checks[label])assert.ok(checks[label](s),'mechanism mismatch at '+label);
  if(visit)s=await visit(label,s);
  if(record)progress.push([label,s]);
  if(shots)await page.screenshot({path:path.join(shots,String(verified).padStart(3,'0')+'-'+label+'.png')});
  if(scene!==lastScene)console.log(label,scene,elapsed);
  if(label==='home')finished=s;
  if(label==='homeReload')assert.deepEqual(s,finished,'a reload changed the final save');
  verified++;lastScene=scene;
 }
 assert.ok(finished?.root.home);
 assert.deepEqual(finished.dungeons.cleared,gear.slice(1));
 assert.deepEqual(finished.upgrades,[]);
 assert.deepEqual(finished.secrets.found,[]);
 assert.ok(sheets.size>=3,'G, steps and attack sheets');
 assert.deepEqual(errors,[]);
 if(record)fs.writeFileSync(record,JSON.stringify(progress));
 console.log(timeline.stats);
 console.log({rooms:finished.seen.length,verified,presses,elapsed,home:finished.root.home});
}

(async()=>{
 const browser=directFile?await webkit.launch({executablePath:process.env.WEBKIT_EXECUTABLE||undefined})
  :await chromium.launch({executablePath:process.env.CHROMIUM_EXECUTABLE||undefined,
  args:['--disable-background-timer-throttling','--mute-audio']});
 try{await play(browser);}finally{await browser.close();}
})().catch(error=>{console.error(error);process.exitCode=1;});
