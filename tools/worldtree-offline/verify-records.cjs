// Exercise the title's real file chooser, download, catalog and autosaves.
// Both the local origin and the tested saves are disposable.
const assert=require('node:assert/strict');
const fs=require('node:fs'),path=require('node:path'),{once}=require('node:events');
const {pathToFileURL}=require('node:url');
const {chromium,webkit}=require(process.env.PLAYWRIGHT_MODULE||'playwright');
const {createServer}=require('./serve.cjs');
const folder=process.argv[2],shots=process.env.G390_SHOTS;
const fileName=process.argv.includes('--compact')?'Butter-G-407-Play.html':'Butter-G-407-Mobile.html';
// The unzipped desktop file can use the native export with original textures.
const attachment=process.env.G406_DESKTOP?path.resolve(process.env.G406_DESKTOP):path.resolve(folder,fileName);
const base='playtest.G.369.butter.elias-treasures.v1';
const {loadCampaign,progress}=require('../../worldtree-journey.js');
const home=process.env.G390_ROUTE?new Map(require(process.env.G390_ROUTE)).get('home'):require('../../test/fixtures/worldtree-home390.json');
const old=JSON.stringify(progress(loadCampaign(home)));
const devices={phone:[390,844],short:[568,320],narrow:[320,568],pc:[1024,672]};
async function run(browser,location,device,portable){
 const [width,height]=devices[device],mobile=device!=='pc';
 const page=await browser.newPage({viewport:{width,height},hasTouch:mobile,isMobile:mobile,acceptDownloads:true});
 const errors=[];
 page.on('pageerror',e=>errors.push(e.message));
 page.setDefaultTimeout(15000);
 async function snap(label){
  if(!shots)return;
  fs.mkdirSync(shots,{recursive:true});
  await page.screenshot({path:path.join(shots,device+'-'+label+'.png'),scale:'css'});
 }
 const read=(slot=1)=>page.evaluate(k=>localStorage.getItem(k),slot===1?base:base+'.slot'+slot);
 const check=selector=>page.locator(selector).waitFor();
 const press=async selector=>{
  const ctrl=page.locator(selector);
  if(mobile)await ctrl.tap();else await ctrl.click();
 };
 const data=i=>'[data-record="'+i+'"]';
 const choose=async buffer=>{
  const result=page.waitForEvent('filechooser');await press('#recordIn');
  await (await result).setFiles({name:'Butter.json',mimeType:'application/json',buffer});
 };
 const active=()=>page.locator('#recordsG[open]');
 const title=async()=>{
  await check('#showRecords[aria-label]');await page.evaluate(()=>document.fonts.ready);
 };
 const field=()=>page.locator('main[aria-busy=false]').waitFor({state:'attached'});
 try{
  if(portable)await page.route(location,r=>r.fulfill({path:attachment,contentType:'text/html; charset=utf-8'}));
  await page.goto(location);await title();
  const found=()=>page.locator('.keepsakes .found').count();
  assert.equal(await found(),0);
  const clipped=await page.locator('#menuG [data-start=story],#showRecords,#menuG [data-group]').evaluateAll(buttons=>
   buttons.filter(el=>{
    const r=el.getBoundingClientRect();
    return r.top<0||r.left<0||r.right>innerWidth||r.bottom>innerHeight||r.height<44||
     !el.contains(document.elementFromPoint(r.x+r.width/2,r.y+r.height/2));
   }).map(el=>el.textContent.trim()));
  assert.deepEqual(clipped,[],'Unreachable cover controls on '+device);

  await page.evaluate(([key,raw])=>{localStorage.setItem(key,raw);localStorage.setItem('other-game','opaque');},[base,old]);
  await page.reload();await title();
  assert.equal(await found(),home.owned.length);
  assert.equal(await page.locator('.homecoming').count(),+!!home.root?.home);

  await press('#showRecords');await active().waitFor();await snap('shelf');
  assert.ok(await page.locator('#recordIn').isDisabled());
  const download=page.waitForEvent('download');
  await press('#recordOut');
  const file=await download,raw=fs.readFileSync(await file.path());
  assert.match(file.suggestedFilename(),/\.json$/);
  assert.equal(raw.toString(),old);
  await press(data(2));await snap('empty');
  assert.equal(await found(),home.owned.length,'Browsing another slot left the cover intact');
  for(const bad of ['{','null',JSON.stringify({...home,scene:'unbuilt'}),JSON.stringify({...JSON.parse(old),p:{x:-4,y:8}}),' '.repeat(257*1024)]){
   await choose(Buffer.from(bad));
   await page.waitForFunction(()=>document.getElementById('recordNote').textContent.includes('열 수 없어요'));
   assert.equal(await read(2),null);
  }
  // The west wing used to be open before Butter had a crown. The new
  // hall is a safe return, but it must still require a deliberate import.
  const western=process.env.G405_LEGACY?new Map(require(process.env.G405_LEGACY)).get('cWest'):
   {...require('./scenes.json').ward2,scene:'relic-crown-west',owned:['staff','bow','sword','rope','shroud'],
    p:{x:18,y:10},equipped:'shroud',hp:5};
  await choose(Buffer.from(JSON.stringify(western)));await check('#recordYes');
  assert.match(await page.locator('#recordNote').innerText(),/바뀐 지형/);
  await snap('migrating');await press('#recordNo');assert.equal(await read(2),null);
  await choose(raw);await check('#recordYes');await snap('preview');
  await press('#recordNo');assert.equal(await read(2),null);
  await choose(raw);await check('#recordYes');await press('#recordYes');
  assert.deepEqual(JSON.parse(await read(2)),JSON.parse(old));
  assert.equal(await read(),old);
  await press('#recordPlay');await field();
  await press('#journal');await check('#openGauntlet');
  await press('#toTitle');await title();
  assert.equal(await page.locator('#showRecords b').innerText(),'2번');
  await press('#showRecords');await press('#recordArchive');await press('#recordNo');
  assert.deepEqual(JSON.parse(await read(2)),JSON.parse(old));
  await press('#recordArchive');await press('#recordYes');assert.equal(await read(2),null);
  await press('#recordUndo');await press('#recordYes');
  assert.deepEqual(JSON.parse(await read(2)),JSON.parse(old));
  await press(data(3));
  await choose(Buffer.from(JSON.stringify(western)));await check('#recordYes');await press('#recordYes');
  const migrated=JSON.parse(await read(3));
  assert.equal(migrated.scene,'relic-crown-hall');assert.deepEqual(migrated.p,{x:12,y:13});
  assert.deepEqual(migrated.owned,western.owned);assert.equal(migrated.hp,western.hp);
  assert.deepEqual(migrated,progress(loadCampaign(western)));
  await press('#recordArchive');await press('#recordYes');assert.equal(await read(3),null);
  await press('#recordPlay');await field();
  await press('#skip');await page.locator('#intro').waitFor({state:'hidden'});
  await press('#journal');await press('#toTitle');await title();
  const third=JSON.parse(await read(3));
  assert.equal(third.scene,'witch');assert.equal(third.owned.length,0);
  assert.deepEqual(JSON.parse(await read(2)),JSON.parse(old));
  assert.equal(await read(),old);
  assert.equal(await page.evaluate(()=>localStorage.getItem('other-game')),'opaque');
  await press('#showRecords');await snap('three');
  // Change the same slot outside this running game. Autosave must not
  // clobber the other tab, and this player's work must still be portable.
  await press('#recordPlay');await field();
  await page.evaluate(([k,s])=>localStorage.setItem(k,s),[base+'.slot3',old]);
  if(mobile)await press('[data-face=left]');else await page.keyboard.press('ArrowLeft');
  await page.waitForFunction(x=>document.getElementById('saveStatus').textContent.includes('다른 창')&&
   JSON.parse(window.g369store.getItem('butter.elias-treasures.v1')).p.x!==x,third.p.x);
  await press('#journal');await press('#toTitle');
  assert.ok(await page.locator('#book').isVisible());
  const backup=page.waitForEvent('download');
  await press('#exportPlaying');
  const fresh=JSON.parse(fs.readFileSync(await (await backup).path(),'utf8'));
  assert.equal(fresh.owned.length,0);assert.notEqual(fresh.p.x,third.p.x);
  assert.equal(await read(3),old);
  await snap('conflict');
  assert.deepEqual(errors,[]);
  console.log(device,portable?'file':'web','3 isolated records, transfer, reject/cancel, archive and undo, conflict backup OK');
 }catch(e){await snap('failed');console.error(device,errors.slice(0,5));throw e;}
 finally{await page.close();}
}
// Independent profiles. Only the self-contained HTML is available to the
// offline PC. Use transfer-file for browsers that permit file navigation.
async function transfer(browser,url,fileProtocol,visit=false){
 const web=await browser.newPage({viewport:{width:390,height:844},isMobile:true,hasTouch:true,acceptDownloads:true});
 const pc=await browser.newPage({viewport:{width:1024,height:672},acceptDownloads:true});
 const errors=[];
 for(const page of [web,pc]){
  page.setDefaultTimeout(15000);
  page.on('pageerror',e=>errors.push(e.message));
 }
 const tap=async(page,id)=>page===web?page.locator(id).tap():page.locator(id).click();
 const backup=async(page,selector)=>{
  const download=page.waitForEvent('download');await tap(page,selector);
  const file=await download;
  return {name:file.suggestedFilename(),mimeType:'application/json',buffer:fs.readFileSync(await file.path())};
 };
 const load=async(page,file,review)=>{
  const chooser=page.waitForEvent('filechooser');await tap(page,'#recordIn');await (await chooser).setFiles(file);
  await page.locator('#recordYes').waitFor();
  assert.match(await page.locator('#recordNote').innerText(),/랠리/);
  if(review)await review();
  await tap(page,'#recordYes');await tap(page,'#recordPlay');
  await page.locator('main[aria-busy=false]').waitFor({state:'attached'});
 };
 const state=page=>page.evaluate(()=>JSON.parse(window.g369store.getItem('butter.elias-treasures.v1')));
 try{
  const cardKey='playtest.G.369.worldtree-rally.v1';
  const score={best:[3,1,-1],trail:'111101111',selected:1};
  const put=(p,c)=>p.evaluate(([k,v])=>localStorage.setItem(k,JSON.stringify(v)),[cardKey,c]);
  const card=p=>p.evaluate(k=>JSON.parse(localStorage.getItem(k)),cardKey);
  const field=p=>p.locator('main[aria-busy=false]').waitFor({state:'attached'});
  let first=old;
  if(visit){
   // Only the initial placement is a fixture. Everything after it is an
   // actual choice, file export, step or interaction in the two browsers.
   const from=process.env.G390_ROUTE?new Map(require(process.env.G390_ROUTE)).get('hub'):{v:1,scene:'hub',owned:['staff']};
   first=JSON.stringify(progress(loadCampaign({...from,p:{x:13,y:5},face:'up'})));
  }
  await web.goto(url);await web.evaluate(([k,v])=>localStorage.setItem(k,v),[base,first]);
  await put(web,score);
  await web.reload();
  if(visit){
   for(const answer of ['#promiseLater','#promiseYes']){
    await tap(web,'[data-start=story]');await field(web);await tap(web,'#inspect');
    await tap(web,'#promiseInvite');
    if(answer==='#promiseYes')assert.match(await web.locator('#promiseLine').innerText(),/아까 넣어 둔 포크/);
    await tap(web,answer);
    await tap(web,'#journal');await tap(web,'#toTitle');
    await web.locator('#menuG[data-records-ready]').waitFor();
   }
   first=await web.evaluate(k=>localStorage.getItem(k),base);
   assert.deepEqual(JSON.parse(first).promises,{erpin:{later:1,plan:'cake'}});
  }
  await tap(web,'#showRecords');
  const outbound=await backup(web,'#recordOut');
  assert.deepEqual(JSON.parse(outbound.buffer),{...JSON.parse(first),rally:score});
  assert.equal(await web.evaluate(k=>localStorage.getItem(k),base),first);
  const portable=attachment,entry='http://portable.local/Butter.html';
  if(fileProtocol)await pc.route(/^https?:/,r=>{errors.push(r.request().url());return r.abort();});
  else{
   await pc.context().setOffline(true);
   await pc.route(entry,r=>r.fulfill({path:portable,contentType:'text/html; charset=utf-8'}));
  }
  await pc.goto(fileProtocol?pathToFileURL(portable).href:entry);
  await tap(pc,'#showRecords');await load(pc,outbound);
  assert.deepEqual(await state(pc),JSON.parse(first));
  assert.deepEqual(await card(pc),score);
  if(visit){
   const keys={l:'ArrowLeft',d:'ArrowDown',u:'ArrowUp'};
   for(const dir of 'dddllllluuulluuu'){
    const {p}=await state(pc);
    await pc.keyboard.press(keys[dir]);
    await pc.waitForFunction(p=>{
     const now=JSON.parse(window.g369store.getItem('butter.elias-treasures.v1')).p;
     return p.x!==now.x||p.y!==now.y;
    },p);
    if(p.x===8&&p.y===6&&dir==='u')await pc.locator('#promiseInvite').waitFor();
   }
   assert.equal((await state(pc)).scene,'bakery');
   assert.deepEqual((await state(pc)).p,{x:10,y:9});
   await pc.keyboard.press('e');
   await pc.locator('#speech[data-visit]').waitFor();
   await tap(pc,'#journal');const closed=await backup(pc,'#exportPlaying');
   assert.deepEqual(JSON.parse(closed.buffer).promises,{erpin:{kept:['cake']}});
   await tap(web,'[data-record="2"]');await load(web,closed);
   assert.deepEqual((await state(web)).promises,{erpin:{kept:['cake']}});
   assert.equal(await web.evaluate(k=>localStorage.getItem(k),base),first);
   await tap(web,'#journal');await tap(web,'[aria-controls=cast]');await tap(web,'button[data-actor=erpin]');
   await tap(web,'#promiseOpen');
   assert.match(await web.locator('#promiseAuthor').innerText(),/기억/);
   assert.match(await web.locator('#promiseHint').innerText(),/딸기 머리핀/);
   assert.deepEqual(errors,[]);
   console.log('An earlier plaza save, defer and accept on touch, walk and share in the PC file, return to the pastry memory in a separate mobile slot OK');
   return;
  }
  // A later run is shared by all three records on the same device.
  const later={best:[3,3,-1],trail:'111111111',selected:2};
  await put(pc,later);
  await pc.evaluate(()=>{Storage.prototype.setItem=function(){throw new DOMException('test','QuotaExceededError');};});
  // The in-memory recovery file must keep a new pair even when the
  // browser refuses every write. Leave the original slot untouched.
  await pc.keyboard.press('5');
  await tap(pc,'#swap');await tap(pc,'#pairMode');await tap(pc,'[data-relic=rope]');
  assert.deepEqual((await state(pc)).quickPair,['shroud','rope']);
  await pc.keyboard.press('ArrowDown');
  await pc.waitForFunction(y=>document.getElementById('saveStatus').textContent.includes('파일')&&
   JSON.parse(window.g369store.getItem('butter.elias-treasures.v1')).p.y>y,home.p.y);
  await tap(pc,'#journal');await tap(pc,'#toTitle');
  assert.ok(await pc.locator('#book').isVisible());
  const inbound=await backup(pc,'#exportPlaying'),{rally,...result}=JSON.parse(inbound.buffer);
  assert.deepEqual(rally,later);
  assert.equal(result.p.y,home.p.y+1);
  assert.deepEqual(await pc.evaluate(k=>JSON.parse(localStorage.getItem(k)),base),JSON.parse(old));
  await tap(web,'[data-record="2"]');
  await load(web,inbound,async()=>{
   assert.deepEqual(await card(web),score,'a preview cannot award a score');
   // Another tab finishes a lane and chooses the original art.
   await put(web,{...score,best:[3,1,3],selected:0});
  });
  assert.deepEqual(await card(web),{best:[3,3,3],trail:'111111111',selected:0});
  assert.deepEqual(await state(web),result);
  assert.deepEqual(result.quickPair,['shroud','rope']);
  await tap(web,'#previousGear');
  assert.equal((await state(web)).equipped,'rope');
  assert.deepEqual((await state(web)).quickPair,['rope','shroud']);
  assert.equal(await web.evaluate(k=>localStorage.getItem(k),base),old);
  assert.deepEqual(errors,[]);
  console.log('Mobile web → offline',fileProtocol?'file':'HTML','→ new mobile slot, including rally transfer, preference and storage quota recovery OK');
 }finally{await web.close();await pc.close();}
}
(async()=>{
 const server=createServer(folder);
 const b=process.env.G406_WEBKIT==='1'
  ?await webkit.launch({executablePath:process.env.WEBKIT_EXECUTABLE||undefined})
  :await chromium.launch({executablePath:process.env.CHROMIUM_EXECUTABLE||undefined,args:['--mute-audio']});
 try{
  server.listen(0,'127.0.0.1');await once(server,'listening');
  const url='http://127.0.0.1:'+server.address().port+'/worldtree.html';
  for(const device of (process.env.G390_DEVICES||'phone,short,narrow,pc,transfer,visit').split(',')){
   if(device==='visit'||device==='visit-file'){await transfer(b,url,device==='visit-file',true);continue;}
   if(device==='transfer'||device==='transfer-file'){await transfer(b,url,device==='transfer-file');continue;}
   const portable=['phone','pc'].includes(device);
   await run(b,portable?'http://portable.local/Butter.html':url,device,portable);
  }
 }finally{await b.close();server.close();server.closeAllConnections();}
})().catch(e=>{console.error(e);process.exitCode=1;});
