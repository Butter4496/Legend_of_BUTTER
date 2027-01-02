// Open the actual file URLs in a fresh browser context. Playwright's WebKit
// offline switch also rejects local navigation, so fail on any HTTP request.
const assert=require('node:assert/strict');
const path=require('node:path');
const {pathToFileURL}=require('node:url');
const {webkit}=require(process.env.PLAYWRIGHT_MODULE||'playwright');
const folder=process.argv[2],key='butter.elias-treasures.v1';
const rooms={
 cake407:'bakery',ripple407:'millRace',pebble407:'basaltRun',toast407:'bakery',
 share407:'refuge',lily407:'palaceGarden',hush407:'nave',ember407:'refuge',lure407:'falls',
 rails405:'relic-bow-east',bell405:'relic-rope-practice',veil405:'relic-shroud-hall',
 mirror405:'relic-crown-hall',breeze405:'southwall',bump405:'southwall',
 loft405:'rootLift',ore405:'works'
};
async function run(browser,edition,width,height){
 const file=pathToFileURL(path.resolve(folder,'Butter-G-407-'+edition+'.html')).href;
 const page=await browser.newPage({viewport:{width,height},isMobile:true,hasTouch:true});
 const errors=[];
 page.on('pageerror',e=>errors.push(e.message));
 await page.route(/^https?:/,route=>{
  errors.push(route.request().url());
  return route.abort('internetdisconnected');
 });
 const title=async()=>{
  await page.goto(file);
  await page.locator('#offlineState[data-ready=true]').waitFor();
  assert.match(await page.title(),/G V407$/);
 };
 const play=async id=>{
  await page.locator('[data-start='+id+']').tap();
  await page.locator('main[aria-busy=false]').waitFor({state:'attached'});
  await page.evaluate(()=>document.fonts.ready);
 };
 const active=()=>page.evaluate(k=>JSON.parse(window.g369store.getItem(k)),key);
 const campaign=()=>page.evaluate(k=>JSON.parse(localStorage.getItem(k)),'playtest.G.369.'+key);
 try{
  await title();await play('story');await page.locator('#skip').tap();
  await page.waitForFunction(k=>JSON.parse(window.g369store.getItem(k))?.intro>=3,key);
  await page.locator('[data-face=left]').tap();
  await page.waitForFunction(k=>JSON.parse(window.g369store.getItem(k))?.p.x<14,key);
  const before=await campaign();
  assert.equal(before.p.x,13);
  for(const [id,scene] of Object.entries(rooms)){
   await title();
   const panel=id.endsWith('407')&&id!=='lure407'?'friendsG':'freshG';
   await page.locator('[aria-controls='+panel+']').tap();await play(id);
   assert.equal((await active()).scene,scene,id);
   if(id==='share407'){
    await page.locator('#snack').tap();
    await page.waitForFunction(k=>JSON.parse(window.g369store.getItem(k)).promises?.ifrit?.watch,key);
    await page.locator('#inspect').tap();
    await page.waitForFunction(k=>JSON.parse(window.g369store.getItem(k)).hp>3,key);
    assert.equal((await active()).promises.ifrit.watch,undefined);
   }else if(panel==='friendsG'){
    const friend={cake407:'erpin',lily407:'naia',ripple407:'naia',pebble407:'gabia',hush407:'gabia',toast407:'ifrit',ember407:'ifrit'}[id];
    if(id!=='cake407'){
     await page.locator('#promiseInvite').tap();await page.locator('#promiseYes').tap();
    }
    await page.locator('#inspect').tap();
    await page.waitForFunction(([key,friend,trip])=>JSON.parse(window.g369store.getItem(key)).promises?.[friend]?.kept?.includes(trip),[key,friend,id.slice(0,-3)]);
   }else if(id==='bell405'){
    await page.locator('#thumbUse').tap();
    await page.waitForFunction(k=>JSON.parse(window.g369store.getItem(k)).dungeons.seals.includes('rope-practice'),key);
   }else if(id==='ore405'){
    await page.locator('#thumbRanged').tap();
    await page.waitForFunction(k=>JSON.parse(window.g369store.getItem(k)).purse.stones===9,key);
   }
   assert.deepEqual(await campaign(),before,id+' changed the story');
  }
  await title();await play('story');
  assert.deepEqual(await active(),before);
  assert.deepEqual(errors,[]);
  console.log('WebKit',browser.version(),edition,width,height,'local file, story,',Object.keys(rooms).length,'scenes, seven visits, watch, bell, sling and resume OK');
 }finally{await page.close();}
}
(async()=>{
 if(!folder)throw Error('Supply the packaged game directory');
 const browser=await webkit.launch({executablePath:process.env.WEBKIT_EXECUTABLE||undefined});
 try{
  await run(browser,'Play',568,320);
  await run(browser,'Mobile',390,844);
 }finally{await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1;});
