// Exercise the title's real file chooser, download, catalog and autosaves.
// Both the local origin and the tested saves are disposable.
const assert=require('node:assert/strict');
const fs=require('node:fs'),path=require('node:path'),{once}=require('node:events');
const {chromium}=require(process.env.PLAYWRIGHT_MODULE||'playwright');
const {createServer}=require('./serve.cjs');
const folder=process.argv[2],shots=process.env.G390_SHOTS;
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
  if(portable)await page.route(location,r=>r.fulfill({path:path.join(folder,'Butter-G-390-Mobile.html'),contentType:'text/html; charset=utf-8'}));
  await page.goto(location);await title();
  await page.evaluate(([key,raw])=>{localStorage.setItem(key,raw);localStorage.setItem('other-game','opaque');},[base,old]);
  await page.reload();await title();
  await press('#showRecords');await active().waitFor();await snap('shelf');
  assert.ok(await page.locator('#recordIn').isDisabled());
  const download=page.waitForEvent('download');
  await press('#recordOut');
  const file=await download,raw=fs.readFileSync(await file.path());
  assert.match(file.suggestedFilename(),/\.json$/);
  assert.equal(raw.toString(),old);
  await press(data(2));await snap('empty');
  for(const bad of ['{','null',JSON.stringify({...home,scene:'unbuilt'}),JSON.stringify({...JSON.parse(old),p:{x:-4,y:8}}),' '.repeat(257*1024)]){
   await choose(Buffer.from(bad));
   await page.waitForFunction(()=>document.getElementById('recordNote').textContent.includes('열 수 없어요'));
   assert.equal(await read(2),null);
  }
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
  await press(data(3));await press('#recordPlay');await field();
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
(async()=>{
 const server=createServer(folder);
 const b=await chromium.launch({executablePath:process.env.CHROMIUM_EXECUTABLE||undefined,args:['--mute-audio']});
 try{
  server.listen(0,'127.0.0.1');await once(server,'listening');
  for(const device of (process.env.G390_DEVICES||'phone,short,narrow,pc').split(',')){
   const portable=['phone','pc'].includes(device);
   await run(b,portable?'http://portable.local/Butter.html':'http://127.0.0.1:'+server.address().port+'/worldtree.html',device,portable);
  }
 }finally{await b.close();server.close();server.closeAllConnections();}
})().catch(e=>{console.error(e);process.exitCode=1;});
