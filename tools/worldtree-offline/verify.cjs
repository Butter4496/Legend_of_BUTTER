// Exercise the real packaged app in a disposable browser profile. Only the
// test server is stopped. The Cloud preview may stay up throughout this run.
const assert=require('node:assert/strict');
const fs=require('node:fs'),os=require('node:os'),path=require('node:path'),http=require('node:http');
const {once}=require('node:events');
const {chromium}=require(process.env.PLAYWRIGHT_MODULE||'playwright');
const {createServer}=require('./serve.cjs');
const {visits}=require('./meetings.cjs');
const folder=process.argv[2],save='butter.elias-treasures.v1',story='playtest.G.369.'+save;
const launch={executablePath:process.env.CHROMIUM_EXECUTABLE||undefined,args:['--mute-audio']};
const mobile={isMobile:true,hasTouch:true,viewport:{width:844,height:322},deviceScaleFactor:1.5};
const url=server=>'http://127.0.0.1:'+server.address().port+'/worldtree.html';
async function start(server,port=0){
 server.listen(port,'127.0.0.1');await once(server,'listening');return server;
}
async function stop(server){
 if(!server?.listening)return;
 const closed=once(server,'close');server.close();server.closeAllConnections();await closed;
}
const ready=async page=>{
 await page.locator('#offlineState[data-ready=true]').waitFor();
 assert.match(await page.title(),/G V407$/);
 assert.match(await page.locator('#menuG .volume').textContent(),/V407$/);
};
const play=page=>page.locator('main[aria-busy=false]').waitFor({state:'attached'});
const store=page=>page.evaluate(k=>JSON.parse(window.g369store.getItem(k)),save);
const stored=page=>page.evaluate(k=>JSON.parse(localStorage.getItem(k)),story);
const waitSave=(page,cond)=>page.waitForFunction(cond,save);
const input=async(page,id)=>{
 const button=page.locator('[data-start='+id+']');
 if(!await button.isVisible()){
  const panel=await button.evaluate(n=>n.closest('.chapters').id);
  await page.locator('[data-group][aria-controls='+panel+']').tap();
  await page.locator('[aria-pressed=true][aria-controls='+panel+']').waitFor();
 }
 await button.tap();
};
const errors=[];
function watch(page){
 page.setDefaultTimeout(16000);
 page.on('pageerror',e=>errors.push(e.message));
 page.on('response',r=>{if(r.status()>=400)errors.push([r.status(),r.url().slice(0,100)]);});
 return page;
}
async function fromCache(page,location){
 const doc=await page.goto(location);
 assert.ok(doc.fromServiceWorker(),'document must survive the outage');
 assert.equal(doc.status(),200);
}
async function checkStory(page){
 await input(page,'story');await play(page);
 await page.locator('#skip').tap();
 await page.waitForTimeout(850);
 await page.locator('[data-face=left]').tap();
 await waitSave(page,k=>JSON.parse(g369store.getItem(k)).p.x<14);
 return stored(page);
}
// Chromium 101 resets maxTouchPoints to zero on CDP detach, switching the
// page to keyboard controls after the first hold. Keep one input session
// per test page. Closing its browser context also closes the session.
const touchSessions=new WeakMap();
async function holdUntil(page,condition,control='#thumbAttack'){
 const r=await page.locator(control).boundingBox();
 assert.ok(r&&r.width>=44&&r.height>=44);
 if(!touchSessions.has(page))touchSessions.set(page,page.context().newCDPSession(page));
 const touch=await touchSessions.get(page);
 try{
  await touch.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{x:r.x+r.width/2,y:r.y+r.height/2,id:1}]});
  await condition();
 }finally{
  await touch.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});
 }
}
async function reward(page){
 await input(page,'first');await play(page);
 // The lookout walks away. Wait for the real defeat on one physical hold.
 await holdUntil(page,()=>waitSave(page,k=>JSON.parse(g369store.getItem(k)).cleared.includes('orchard-lookout')));
 assert.ok(await page.evaluate(()=>matchMedia('(any-pointer:coarse)').matches),'Lost touch mode after attack');
 const after=await store(page);
 assert.deepEqual(after.cleared,['orchard-lookout']);
 if(!after.purse.gold){
  assert.deepEqual(after.purse.drops,[['orchard-lookout',{x:12,y:5}]]);
  await page.locator('[data-face=down]').tap();
 }
 await waitSave(page,k=>JSON.parse(g369store.getItem(k)).purse.gold===1);
}
async function retryPractice(page,campaign){
 const initial=await store(page);
 assert.equal(initial.scene,'southwall');assert.equal(initial.purse.gold,1);
 await page.locator('#journal').tap();
 await page.locator('#restartPractice').tap();
 await play(page);
 await waitSave(page,k=>JSON.parse(g369store.getItem(k)).purse.gold===0);
 const fresh=await store(page);
 assert.equal(fresh.scene,'southwall');
 assert.deepEqual(fresh.p,{x:12,y:4});assert.equal(fresh.hp,5);
 assert.deepEqual(await stored(page),campaign);
 await page.locator('#journal').tap();
 await page.locator('#toTitle').tap();
 await ready(page);
 assert.equal(await page.locator('[data-start=story] strong').textContent(),'모험 이어하기');
 assert.deepEqual(await stored(page),campaign);
}
// The installed game adds an exit button that the in-bag lesson lacks.
// Check the real hit targets while the first paw is waiting for the tap.
async function chainControls(page){
 const original=page.viewportSize();
 for(const [width,height] of [[320,568],[568,320],[320,320],[390,844],[original.width,original.height]]){
  await page.setViewportSize({width,height});
  const issues=await page.evaluate(()=>{
   const failures=[];
   for(const id of ['linkBack','linkRetry','linkNext','journal','thumbAttack']){
    const el=document.getElementById(id),r=el.getBoundingClientRect();
    if(r.left<0||r.right>innerWidth||r.top<0||r.bottom>innerHeight||r.width<40||r.height<40||
       !el.contains(document.elementFromPoint(r.left+r.width/2,r.top+r.height/2)))failures.push(id);
   }
   const panel=document.getElementById('linkDrill').getBoundingClientRect();
   if(panel.left<0||panel.right>innerWidth||panel.top<0||panel.bottom>innerHeight)failures.push('panel');
   return failures;
  });
  assert.deepEqual(issues,[],width+' × '+height+' hidden or clipped controls: '+issues.join(', '));
 }
}
// Start with a finger over each visible control. Locator.tap() waits for
// fresh layout stability after every cue, sometimes past the playable
// frame on a busy renderer. Keep the real touch path and contact deadlines.
function touchTargets(page,ids){
 return page.evaluate(keys=>keys.map(id=>{
  const b=document.getElementById(id),r=b.getBoundingClientRect();
  const x=r.left+r.width/2,y=r.top+r.height/2;
  if(b.disabled||!b.contains(document.elementFromPoint(x,y)))throw Error('Unavailable '+id);
  return [x,y];
 }),ids);
}
async function silkControls(page,drive=false){
 const steps=['thumbUse','previousGear','thumbUse'];
 if(drive)steps.push('thumbDash');
 steps.push('thumbAttack');
 const targets=await touchTargets(page,steps);
 for(const point of targets)await page.touchscreen.tap(...point);
}
async function rallyControls(page){
 const [dash,attack]=await touchTargets(page,['thumbDash','thumbAttack']);
 await page.touchscreen.tap(...dash);
 const swing=()=>page.touchscreen.tap(...attack);
 await swing();
 return swing;
}
async function practicePage(page,id){
 if(!await page.locator('#book[open]').count())await page.locator('#journal').tap();
 if(await page.locator('#notes').isHidden())await page.locator('[aria-controls=notes]').tap();
 await page.locator('#scenePaper').waitFor();
 assert.ok(await page.locator('#notes .entrySpread').isHidden(),id+' borrowed a campaign chapter');
 const ok=await page.locator('#scenePaper').evaluate(p=>{
  const icon=p.querySelector('#sceneMark :is(.guest,.medal)');
  return p.querySelector('h2').innerText&&p.querySelector('p').innerText&&
   (p.querySelector('canvas').offsetWidth>0||!!icon?.getBoundingClientRect().width&&
    (icon.tagName==='svg'||getComputedStyle(icon).backgroundImage!=='none'));
 });
 assert.ok(ok,id+' missing practice title, note or illustration');
}
async function challengePanel(page,id){
 const panel=page.locator(id==='watch'?'#watchPage':'#gauntletPage');
 await panel.waitFor();
 const result=await panel.evaluate(p=>{
  const buttons=[...p.querySelectorAll('button')].filter(b=>b.offsetWidth);
  return {
   full:p.clientWidth>=p.parentElement.clientWidth-2,
   obscured:buttons.filter(b=>{
    const r=b.getBoundingClientRect();
    return r.width<44||r.height<44||!b.contains(document.elementFromPoint(r.x+r.width/2,r.y+r.height/2));
   }).map(b=>b.innerText)
  };
 });
 assert.deepEqual(result,{full:true,obscured:[]},id+' must replace the notebook grid');
}
async function scenes(page,location,offline){
 const campaign=await stored(page);
 const {disposition,formation}=await import('../../worldtree-apostles.js');
 const entries=Object.entries({
  reply:'southwall',spirit:'reedgate',chain:'southwall',parry:'works',rally:'southwall',cup:'southwall',combo:'reedgate',watch:'hub',bag:'southwall',run:'witch',
  lining:'secretShroud',bud:'witch',gold:'witch',ward2:'watchmere',neti:'relic-bow-boss',rope:'relic-rope-hall',ifrit:'relic-sword-boss',uros:'heartwell',
  erpin:'relic-crown-boss',belita:'relic-rope-boss',shady:'relic-shroud-boss',tailors:'loomhouse',cart:'ashmarket',
 cake407:'bakery',ripple407:'millRace',pebble407:'basaltRun',toast407:'bakery',
 share407:'refuge',lily407:'palaceGarden',hush407:'nave',ember407:'refuge',lure407:'falls',
  rails405:'relic-bow-east',bell405:'relic-rope-practice',veil405:'relic-shroud-hall',mirror405:'relic-crown-hall',
  breeze405:'southwall',bump405:'southwall',ore405:'works',loft405:'rootLift',
  first:'southwall',sentry:'serviceHall',pass:'highpass',codex:'firstLeaf',
  ...Object.fromEntries(visits.map(([id,,scene])=>['talk-'+id,scene]))
 });
 for(const [id,scene] of entries){
  if(offline)await fromCache(page,location);
  else await page.goto(location);
  await input(page,id);await play(page);
  const state=await store(page);assert.equal(state.scene,scene);
  if(id==='ifrit'||id==='uros'){
   // Mute and opt out of assisted attacks in one room. The other room
   // should keep all explicit settings, with neither writing a save slot.
   const first=id==='ifrit';
   await page.locator('#journal').tap();
   await page.locator('[aria-controls=keys]').tap();
   await page.locator('#battleSignals summary').tap();
   const before=await store(page);
   for(const key of ['music','sound','meleeAssist','holdLinks','attackRanges']){
    const wasOn=key==='attackRanges'?!first:first,button=page.locator('#'+key);
    assert.equal(await button.getAttribute('aria-pressed'),String(wasOn),id+' starts with '+key);
    await button.tap();
    assert.equal(await button.getAttribute('aria-pressed'),String(!wasOn),id+' changed '+key);
   }
   assert.deepEqual(await store(page),before);
   await page.locator('#closeBook').tap();
  }
  if(id==='reply'){
   const board=page.locator('#linkDrill');
   await page.locator('#linkDrill[data-link=reply][data-guide=evade]').waitFor();
   assert.equal(await board.locator('#linkCount').textContent(),'1 / 3');
   await page.locator('#thumbDodge').tap();
   await page.locator('#linkDrill[data-guide=attack]').waitFor();
   assert.equal(await board.getAttribute('data-won'),'false');
   await page.locator('#thumbAttack').tap();
   await page.locator('#linkDrill[data-won=true][data-settled=true]').waitFor();
   await page.locator('#thumbAttack').tap();await play(page);
   await page.locator('#linkDrill[data-link=reply-pulse]').waitFor();
   await page.locator('#linkNext').tap();await play(page);
   await page.locator('#linkDrill[data-link=reply-book]').waitFor();
   assert.deepEqual(await stored(page),campaign);
  }
  if(id==='spirit'){
   const board=page.locator('#linkDrill');
   await chainControls(page);
   for(const [id,word,hp] of [['ifrit','피해 +1',6],['naia','체력 +1',7],['gabia','막았다!',6]]){
    await page.locator('#linkDrill[data-link=chain-help-'+id+'][data-started=false]').waitFor();
    const won=()=>page.locator('#linkDrill[data-settled=true][data-won=true]').waitFor();
    if(id==='gabia'){
     await holdUntil(page,()=>page.locator('#linkName',{hasText:'이제 손 떼기'}).waitFor());
     await won();
    }else await holdUntil(page,won);
    assert.equal(await page.locator('#hp').getAttribute('aria-valuenow'),String(hp));
    assert.equal(await page.locator('#spiritResult').textContent(),word);
    assert.deepEqual(await stored(page),campaign);
    if(id!=='gabia'){await board.locator('#linkNext').tap();await play(page);}
   }
  }
  if(id==='chain'){
   const drill=page.locator('#linkDrill[data-link=chain]');
   await drill.waitFor();
   await page.locator('#thumbAttack').tap();
   await page.waitForFunction(()=>document.getElementById('linkCount').textContent==='1 / 4');
   await page.locator('#thumbAttack').tap();
   await page.locator('#thumbAttack[data-paw="잇기"]').waitFor();
   await chainControls(page);
   for(const mark of ['잇기','끝타'])await page.locator('#thumbAttack[data-paw="'+mark+'"]').tap();
   await page.locator('#linkDrill[data-won=true][data-settled=true]').waitFor();
   assert.equal(await drill.locator('#linkCount').textContent(),'4 / 4');
   await page.locator('#thumbAttack[data-volley="실전"]').tap();await play(page);
   await page.locator('#linkDrill[data-link=chain-fast]').waitFor();
   assert.deepEqual(await stored(page),campaign);
  }
  if(id==='parry'){
   const drill=page.locator('#linkDrill[data-link=parry]');
   await page.locator('#linkDrill[data-guide=shoot]').waitFor();
   await holdUntil(page,()=>page.locator('#linkDrill[data-won=true][data-settled=true]').waitFor(),'#thumbRanged');
   assert.equal(await drill.locator('#linkCount').textContent(),'2 / 2');
   assert.equal(await drill.locator('#linkSteps kbd').count(),1);
   await page.locator('#linkRetry').tap();await play(page);
   await page.locator('#thumbRanged[data-cut=open]').tap();
   for(let i=0;i<2;i++){
    await page.locator('#linkDrill[data-guide=attack]').waitFor();
    await page.locator('#thumbAttack[data-sweet=on]').tap();
   }
   await page.locator('#linkDrill[data-won=true][data-settled=true]').waitFor();
   assert.equal(await drill.locator('#linkCount').textContent(),'2 / 2');
   await page.locator('#thumbAttack[data-volley="실전"]').tap();await play(page);
   await page.locator('#linkDrill[data-link=parry-fast]').waitFor();
   assert.deepEqual(await stored(page),campaign);
  }
  if(id==='cup'){
   const board=page.locator('#linkDrill[data-link="rally-cup"]');
   await board.waitFor();
   assert.equal(await board.locator('#linkCount').textContent(),'0 / 9');
   await rallyControls(page);
   await board.locator('.stamps').waitFor({timeout:4500});
   await page.locator('#thumbAttack[data-volley="다시"]').tap();await play(page);
   await page.locator('#linkDrill[data-link="rally-cup"][data-started=false]').waitFor();
   assert.deepEqual(await stored(page),campaign);
  }
  if(id==='rally'){
   const board=page.locator('#linkDrill[data-link=rally]');
   await board.waitFor();
   const swing=await rallyControls(page);
   for(let n=1;n<=3;n++){
    // The two first returns have the same label. Wait for the actual
    // contact to fill the pocket, then watch for the next playable frame.
    await page.waitForFunction(mark=>document.getElementById('thumbAttack').dataset.volley===mark,
     n===3?'홈런':'튕겨',{polling:'raf',timeout:4500}).catch(async error=>{
      console.error('Rally return',n,await board.innerText(),await page.locator('#thumbAttack').innerText());
      throw error;
     });
    await swing();
    await board.locator('canvas:not([data-grade=empty])').nth(n-1).waitFor({timeout:3000});
   }
   await page.locator('#thumbAttack[data-volley="다음"]').tap();await play(page);
   await page.locator('#linkDrill[data-link=rally2][data-started=false]').waitFor();
   await page.locator('#linkRetry').tap();await play(page);
   await page.locator('#linkDrill[data-link=rally2][data-started=false]').waitFor();
   assert.deepEqual(await stored(page),campaign);
  }
  if(id==='combo'){
   await page.locator('#linkDrill[data-link=silk]').waitFor();
   await silkControls(page);
   await page.locator('#linkDrill[data-won=true]').waitFor({timeout:4500});
   assert.equal(await page.locator('#linkName').textContent(),'그늘 매듭 성공');
   await page.locator('#linkRetry').tap();await play(page);
   await page.locator('#linkDrill[data-link=silk][data-started=false]').waitFor();
   await silkControls(page,true);
   await page.locator('#linkDrill[data-combined=true][data-won=true]').waitFor({timeout:4500});
   assert.deepEqual(await page.locator('#linkSteps kbd').allTextContents(),['수의','교체','밧줄','돌진','공격']);
   assert.deepEqual(await stored(page),campaign);
   await page.locator('#linkNext').tap();await play(page);
   await page.locator('#linkDrill[data-link=light][data-started=false]').waitFor();
   await page.locator('#linkRetry').tap();await play(page);
   assert.deepEqual(await store(page),state);
  }
  if(id==='bag'){
   await page.locator('#charmBag[open]').waitFor();
   assert.equal(state.purse.gold,19);
   for(const charm of ['bell','knot','feather','candy']){
    await page.locator('[data-charm='+charm+']').tap();
    await page.locator('#pinAction').tap();
    assert.equal((await store(page)).charms.worn,charm);
   }
   assert.equal((await store(page)).purse.gold,0);
   await page.locator('#bagBack').tap();await practicePage(page,id);
   await page.locator('#restartPractice').tap();
   await page.locator('#charmBag[open]').waitFor();
   assert.equal((await store(page)).purse.gold,19);
  }
  if(id==='watch'||id==='run'){
   const selector=id==='watch'?'#watchGo':'#nextFight',back=id==='watch'?'#watchBack':'#restFight';
   await challengePanel(page,id);
   await page.locator(back).tap();await practicePage(page,id);
   await page.locator(id==='watch'?'#startWatch':'#openGauntlet').tap();
   await page.locator(selector).tap();await play(page);
   await page.locator('#journal').tap();await challengePanel(page,id);
   await page.locator(back).tap();await play(page);
   assert.deepEqual(await store(page),state);
  }
  if(id==='uros'){
   await page.locator('#journal').tap();
   await page.locator('[aria-controls=cast]').tap();
   await page.locator('#castNames button[data-actor=uros]').tap();
   const face=page.locator('#castPortrait[data-actor=uros] canvas');
   await face.waitFor();
   assert.equal(await page.locator('#castName').textContent(),'우로스');
   assert.ok(await face.evaluate(c=>c.getContext('2d').getImageData(72,72,1,1).data[3]>0));
  }
  if(id.startsWith('talk-')){
   const [,name]=visits.find(([key])=>'talk-'+key===id);
   const speaker=id==='talk-garden'?'메죵':name;
   assert.ok((await page.locator('#inspect').innerText()).includes(speaker),id+' did not offer a conversation');
   await page.locator('#inspect').tap();
   await page.locator('#speech [data-portrait]:visible').waitFor();
   assert.equal(await page.locator('[data-speaker]').textContent(),speaker);
   assert.equal((await store(page)).equipped,'staff');
   await practicePage(page,id);
   await page.locator(id==='talk-erpin'?'[aria-controls=cast]':'#sceneRead').tap();
   await page.locator('#castPortrait canvas').waitFor();
   const actor=id==='talk-garden'?'maison':id.slice(5);
   assert.equal(await page.locator('#castName').textContent(),speaker);
   assert.equal(await page.locator('#castNature').textContent(),disposition(actor)||'숲길의 동행');
   assert.equal(await page.locator('#castRole').textContent(),formation(actor)||'겨우살이의 전음');
   assert.equal(await page.locator('#castNames [aria-pressed=true]').getAttribute('data-actor'),actor);
  }
  if(id==='lining'){
   await page.locator('#thumbUse').tap();
   await waitSave(page,k=>JSON.parse(g369store.getItem(k)).worn);
  }
  if(['reply','spirit','chain','parry','rally','cup','combo'].includes(id)){
   await practicePage(page,id);await page.locator('#closeBook').tap();
   const exit=page.locator('#linkBack');
   assert.equal(await exit.innerText(),'나가기');
   await exit.tap();
   await ready(page);
   assert.equal(await page.locator('#linkDrill').isVisible(),false);
  }else if(!id.startsWith('talk-')&&!['watch','bag','run'].includes(id)){
   await practicePage(page,id);
  }
  assert.deepEqual(await stored(page),campaign);
 }
 return entries.length;
}
async function persistent(profile){
 const context=await chromium.launchPersistentContext(profile,{...launch,...mobile});
 // Headless Chromium can throttle its restored startup tab to one frame
 // per second. Reopen the same persistent profile in a foreground tab so
 // the real-time touch tests see normal animation callbacks.
 const restored=context.pages();
 await context.newPage();
 for(const page of restored)await page.close();
 return context;
}
async function restart(){
 const profile=fs.mkdtempSync(path.join(os.tmpdir(),'butter-restart-'));
 let server,context;
 try{
  server=await start(createServer(folder));
  const location=url(server),port=server.address().port;
  context=await persistent(profile);
  let page=watch(context.pages()[0]);
  await page.goto(location);await ready(page);
  assert.ok(await page.evaluate(()=>!!navigator.serviceWorker.controller));
  const cdp=await context.newCDPSession(page);
  const manifest=await cdp.send('Page.getAppManifest');
  assert.deepEqual(manifest.errors,[]);
  assert.equal(JSON.parse(manifest.data).start_url,'./worldtree.html');
  const install=await cdp.send('Page.getInstallabilityErrors');
  assert.deepEqual(install.installabilityErrors,[]);
  const keys=await page.evaluate(async()=>{
   const key=(await caches.keys()).find(k=>k.startsWith('butter-g:'));
   return (await (await caches.open(key)).keys()).length;
  });
  assert.ok(keys>=60);console.log('Installed',keys,'game responses');
  await page.evaluate(k=>localStorage.setItem(k,'unrelated'),save);
  const campaign=await checkStory(page);
  assert.ok(campaign?.p.x<14);
  // A saved V391 practice link must still reach the active build, even
  // while the installed worker owns the canonical campaign URL.
  const legacy=new URL('Butter-G-391.html?scene=combo',location);
  const link=new URL('Butter-G-407.html?scene=combo',location);
  const prior=new URL('Butter-G-392.html?scene=combo',location);
  // The simulated 503 server takes over this port below. Do not reuse
  // sockets belonging to the previous listener across that handoff.
  const request=url=>fetch(url,{redirect:'manual',headers:{connection:'close'}});
  const html=async url=>{
   const response=await request(url);assert.equal(response.status,200);
   return response.text();
  };
  const active=await html(link);
  assert.equal(await html(new URL('Butter-G-397.html?scene=spirit',location)),active);
  assert.equal(await html(new URL('Butter-G-398.html?scene=parry',location)),active);
  assert.equal(await html(new URL('Butter-G-399.html?scene=parry',location)),active);
  assert.equal(await html(new URL('Butter-G-400.html?scene=parry',location)),active);
  assert.equal(await html(new URL('Butter-G-401.html?scene=parry',location)),active);
  assert.equal(await html(new URL('Butter-G-402.html?scene=parry',location)),active);
  assert.equal(await html(new URL('Butter-G-403.html?scene=parry',location)),active);
  assert.equal(await html(new URL('Butter-G-405.html?scene=parry',location)),active);
  for(const previous of [398,399,400,401,402,403,404,405,406]){
   const priorDownload=await request(new URL('Butter-G-'+previous+'-Mobile.html',location));
   assert.equal(priorDownload.status,200);
   assert.match(priorDownload.headers.get('content-disposition'),/Butter-G-407-Mobile\.html/);
   await priorDownload.body.cancel();
  }
  assert.equal(await html(new URL('Butter-G-396.html?scene=chain',location)),active);
  assert.equal(await html(new URL('Butter-G-395.html?scene=chain',location)),active);
  assert.equal(await html(new URL('Butter-G-394.html?scene=chain',location)),active);
  assert.equal(await html(prior),active);
  assert.equal(await html(legacy),active);
  legacy.search='?butter=G';
  assert.equal((await request(legacy)).headers.get('location'),'/worldtree.html?butter=G');
  await page.goto(link.href);await play(page);
  await page.locator('#linkDrill[data-link=silk][data-started=false]').waitFor();
  assert.equal(page.url(),location);
  assert.deepEqual(await stored(page),campaign);
  await page.goto(new URL('Butter-G-407.html?scene=reply&trial=link-reply-book',location).href);await play(page);
  await page.locator('#linkDrill[data-link=reply-book]').waitFor();
  assert.equal(page.url(),location);
  await page.goto(new URL('Butter-G-407.html?scene=spirit&trial=link-chain-help-gabia',location).href);await play(page);
  await page.locator('#linkDrill[data-link=chain-help-gabia][data-started=false]').waitFor();
  assert.equal(page.url(),location);
  await page.goto(new URL('Butter-G-407.html?scene=talk-veroo&book=cast',location).href);await play(page);
  await page.locator('#castPortrait canvas').waitFor();
  assert.equal(await page.locator('#castName').textContent(),'베루');
  assert.equal(await page.locator('#castNames button').count(),4);
  assert.equal(page.url(),location);
  assert.deepEqual(await stored(page),campaign);
  await context.close();context=null;
  await stop(server);
  // Only the canonical entry belongs to the installed game. A versioned
  // shortcut still goes to the host, which may now require a sign-in.
  server=await start(http.createServer((req,res)=>{
   if(req.url==='/sign-in')return res.writeHead(200,{'Content-Type':'text/plain'}).end('Sign in');
   res.writeHead(302,{Location:'/sign-in'}).end();
  }),port);
  context=await persistent(profile);page=watch(context.pages()[0]);
  await page.goto(new URL('Butter-G-407.html?scene=spirit',location).href);
  assert.equal(new URL(page.url()).pathname,'/sign-in');
  await fromCache(page,location+'?scene=spirit');await play(page);
  await page.locator('#linkDrill[data-link=chain-help-ifrit]').waitFor();
  await fromCache(page,location);await ready(page);
  await input(page,'story');await play(page);assert.deepEqual(await store(page),campaign);
  console.log('Installed campaign and spirit practice reopen locally when the hosted shortcut requests sign-in');
  await context.close();context=null;
  await stop(server);
  server=await start(http.createServer((req,res)=>{
   res.writeHead(503,{'Content-Type':'text/html'});res.end('<h1>Unavailable</h1>');
  }),port);
  assert.equal((await request(location)).status,503);
  context=await persistent(profile);page=watch(context.pages()[0]);
  await fromCache(page,location);await ready(page);
  assert.equal(await page.locator('[data-start=story] strong').textContent(),'모험 이어하기');
  await input(page,'story');await play(page);assert.deepEqual(await store(page),campaign);
  await fromCache(page,location);await reward(page);await retryPractice(page,campaign);
  assert.deepEqual(await stored(page),campaign);
  console.log('Fresh browser with HTTP 503, full campaign resume and trial reward OK');
  await context.close();context=null;
  await stop(server);
  context=await persistent(profile);
  page=watch(context.pages()[0]);
  await fromCache(page,location+'?scene=lining');await play(page);
  assert.equal((await store(page)).scene,'secretShroud');
  for(const [id,selector] of [['watch','#watchGo'],['bag','#bagBalance'],['run','#nextFight']]){
   await fromCache(page,location+'?scene='+id);await play(page);
   await page.locator(selector).waitFor();assert.deepEqual(await stored(page),campaign);
  }
  for(const [id,expected] of [['chain','southwall'],['parry','works'],['cup','southwall'],['rally','southwall'],['combo','reedgate'],['first','southwall'],['ifrit','relic-sword-boss'],['neti','relic-bow-boss'],['rope','relic-rope-hall'],['uros','heartwell'],['erpin','relic-crown-boss'],['sentry','serviceHall'],['cart','ashmarket']]){
   await fromCache(page,location+'?scene='+id);await play(page);
   assert.equal((await store(page)).scene,expected);
   if(id==='rope'){
    await page.locator('#thumbUse').tap();
    await page.waitForFunction(k=>JSON.parse(g369store.getItem(k)).dungeons.seals.includes('rope-passage'),save);
   }
   assert.deepEqual(await stored(page),campaign);
  }
  for(const [scene,id,stage] of [['parry','link-parry-fast','parry-fast'],['parry','link-parry-cross','parry-cross'],
    ['parry','link-light','parry'],['chain','link-chain-fast','chain-fast'],['chain','link-chain-bat','chain-bat'],['chain','link-parry','chain']]){
   await fromCache(page,location+'?scene='+scene+'&trial='+id);await play(page);
   assert.equal(await page.locator('#linkDrill').getAttribute('data-link'),stage);
   assert.equal(new URL(page.url()).search,'');
   await page.locator('#linkBack').tap();await ready(page);
   assert.deepEqual(await stored(page),campaign);
  }
  await fromCache(page,location+'?scene=story');await ready(page);
  assert.ok(await page.locator('[data-start=story]').isVisible());
  const sceneCount=await scenes(page,location,true);
  assert.deepEqual(await stored(page),campaign);
  assert.equal(await page.evaluate(k=>localStorage.getItem(k),save),'unrelated');
  console.log('Fresh browser with server stopped, deep link and',sceneCount,'scene starts OK');
 }finally{
  await context?.close();await stop(server);
  fs.rmSync(profile,{recursive:true,force:true});
 }
}
// A proxy can return its own error HTML with status 200. A broken update
// must never replace the working install, even if all its requests finish.
async function interrupted(){
 const browser=await chromium.launch(launch);
 let server;
 try{
  const app=createServer(folder);
  let broken=true,update=false,requests=[];
  server=await start(http.createServer((req,res)=>{
   if(update&&req.url.startsWith('/butter-worker.js')){
    const script=fs.readFileSync(path.join(folder,'butter-worker.js'),'utf8').replace('const VERSION="','const VERSION="test-');
    return res.writeHead(200,{'Content-Type':'text/javascript'}).end(script);
   }
   if(req.url.startsWith('/g/'))requests.push(req.url);
   if(broken&&req.url.startsWith('/g/')&&req.url.endsWith('.js')){
    return res.writeHead(200,{'Content-Type':'text/html'}).end('<p>Temporarily unavailable</p>');
   }
   app.emit('request',req,res);
  }));
  const location=url(server),page=watch(await browser.newPage(mobile));
  await page.goto(location);
  await page.locator('#gameFile').waitFor();
  assert.equal(await page.locator('#offlineState').getAttribute('data-ready'),'false');
  assert.deepEqual(await page.evaluate(()=>caches.keys()),[]);
  console.log('Rejected incomplete image and script set');
  const legacy=require('./scenes.json').ward2;
  await page.evaluate(({story,legacy})=>{
   window.stillHere=true;localStorage.setItem(story,JSON.stringify(legacy));
  },{story,legacy});
  broken=false;
  await ready(page);
  assert.equal(await page.evaluate(()=>window.stillHere),true);
  const installed=await page.evaluate(()=>caches.keys());
  assert.equal(installed.length,1);
  // Simulate eviction of just the engine. The first repair gets the
  // portal's error page. No previously valid object may be discarded.
  const {size,engine}=await page.evaluate(async bucket=>{
   const cache=await caches.open(bucket),keys=await cache.keys();
   const script=keys.find(r=>r.url.endsWith('.js'));
   await cache.delete(script);
   return {size:keys.length,engine:new URL(script.url).pathname};
  },installed[0]);
  const count=()=>page.evaluate(async bucket=>(await (await caches.open(bucket)).keys()).length,installed[0]);
  requests=[];broken=true;
  await page.reload();await page.locator('#gameFile').waitFor();
  assert.equal(await count(),size-1);
  await page.context().setOffline(true);
  await page.waitForFunction(()=>!navigator.onLine);
  broken=false;
  await page.context().setOffline(false);await ready(page);
  assert.equal(await count(),size);
  assert.deepEqual([...new Set(requests)],[engine]);
  assert.deepEqual(await stored(page),legacy);
  console.log('First install retried in place and missing engine alone repaired on reconnect');
  await fromCache(page,location+'?scene=lining');await play(page);
  assert.deepEqual(await stored(page),legacy);
  await fromCache(page,location);await ready(page);
  await input(page,'story');await play(page);assert.deepEqual(await store(page),legacy);
  console.log('Original campaign recovered on clean install');
  // This save resumes within reach of an enemy. Pause in the real menu so
  // a slow service worker test cannot turn combat damage into a save diff.
  await page.locator('#journal').tap();
  await page.locator('#book[open]').waitFor();
  assert.deepEqual(await stored(page),legacy);
  broken=true;update=true;
  const result=await page.evaluate(async()=>{
   // A new script URL avoids the browser's throttling of repeated update()
   // calls. Keep the very same scope and deliberately serve damaged data.
   const reg=await navigator.serviceWorker.register('./butter-worker.js?interrupted',{
    scope:'./worldtree.html',updateViaCache:'none'
   });
   const worker=reg.installing;
   if(!worker)return reg.waiting?'installed':'missing';
   return new Promise(resolve=>{
    const timer=setTimeout(()=>resolve('timeout'),30000);
    const changed=()=>{
     if(!['redundant','installed'].includes(worker.state))return;
     clearTimeout(timer);resolve(worker.state);
    };
    worker.addEventListener('statechange',changed);changed();
   });
  });
  assert.equal(result,'redundant');
  assert.deepEqual(await page.evaluate(()=>caches.keys()),installed);
  assert.deepEqual(await stored(page),legacy);
  await fromCache(page,location);await ready(page);
  await input(page,'story');await play(page);
  assert.deepEqual(await store(page),legacy);
  console.log('Interrupted install rejected, clean retry and intact V369 save after failed update');
 }finally{await browser.close();await stop(server);}
}
async function compareEditions(compact){
 const sharp=require('sharp');
 const regular=fs.readFileSync(path.join(folder,'Butter-G-407-Mobile.html'),'utf8');
 assert.ok(Buffer.byteLength(compact)<5000000,'Keep the small attachment under 5 MB');
 // Only image payloads may differ. This also checks the embedded engine,
 // menu, records, character data, font and all practice starts byte for byte.
 const uri=/data:image\/(?:webp|avif|png);base64,([a-zA-Z0-9+/=]+)/g;
 assert.ok(compact.replace(uri,'@')===regular.replace(uri,'@'),'Non-image content changed');
 async function shape(bytes){
  const {width,height,channels}=await sharp(Buffer.from(bytes,'base64')).metadata();
  return [width,height,channels];
 }
 const full=[...regular.matchAll(uri)],small=[...compact.matchAll(uri)];
 assert.equal(small.length,full.length);
 let changed=0;
 for(const [i,match]of small.entries()){
  if(match[0]===full[i][0])continue;
  assert.deepEqual(await shape(match[1]),await shape(full[i][1]),'Changed image geometry at '+i);
  changed++;
 }
 console.log(small.length,'image slots,',changed,'re-encoded at original dimensions');
}
async function file(name){
 const attachment=path.join(folder,name);
 const online=fs.readFileSync(path.join(folder,'worldtree.html'),'utf8');
 const strip=online.match(/:is\(#menuG,\s*#sceneMark\) \.guest\s*\{[^}]*url\(\.\/(g\/[0-9a-f]{16}\.webp)\)/);
 assert.ok(strip,'Missing launcher portraits');
 const original=fs.readFileSync(path.join(folder,strip[1])).toString('base64');
 const offline=fs.readFileSync(attachment,'utf8');
 if(name.endsWith('-Play.html'))await compareEditions(offline);
 assert.ok(offline.includes('url(data:image/webp;base64,'+original+')'),'Launcher faces were recompressed');
 const browser=await chromium.launch(launch);
 try{
  const context=await browser.newContext({...mobile,offline:true});
  const location='http://127.0.0.1:8975/worldtree.html';
  const page=watch(await context.newPage());
  const requests=new Set();
  page.on('request',r=>{if(r.url().startsWith('http'))requests.add(r.url());});
  await page.route(location,r=>r.fulfill({path:attachment,contentType:'text/html; charset=utf-8'}));
  await page.goto(location);await ready(page);
  // Drop one decode in the actual embedded game. Retrying a blob with a
  // cache-busting query string creates a different, nonexistent object.
  await page.evaluate(()=>{
   const decode=HTMLImageElement.prototype.decode;
   let dropped;
   window.imageRecovered=false;
   HTMLImageElement.prototype.decode=async function(){
    const url=this.src;
    if(!dropped&&url.startsWith('blob:')){
     dropped=url;
     throw new DOMException('Test decode interruption','EncodingError');
    }
    await decode.call(this);
    if(url===dropped&&this.naturalWidth>0)window.imageRecovered=true;
   };
  });
  const campaign=await checkStory(page);
  assert.ok(await page.evaluate(()=>window.imageRecovered),'embedded sheet recovered after one decode failure');
  await page.goto(location);await reward(page);await retryPractice(page,campaign);
  const sceneCount=await scenes(page,location,false);
  await page.goto(location);await input(page,'story');await play(page);
  assert.deepEqual(await store(page),campaign);
  assert.deepEqual([...requests],[location]);
  console.log(name,'without network,',sceneCount,'scenes, reward and campaign OK');
 }finally{await browser.close();}
}
module.exports={scenes,reward,retryPractice};
if(require.main===module)(async()=>{
 if(!folder)throw Error('Supply the packaged game directory');
 if(process.argv.includes('--compact'))await file('Butter-G-407-Play.html');
 else{await interrupted();await restart();await file('Butter-G-407-Mobile.html');}
 assert.deepEqual(errors,[]);
})().catch(e=>{console.error(e.stack.slice(0,1200),e.cause??'',errors.slice(0,3));process.exitCode=1;});
