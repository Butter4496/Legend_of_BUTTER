// Run against the source tree with Playwright. Each check has a fresh save slot.
const assert=require('node:assert/strict');
const {chromium}=require(process.env.PLAYWRIGHT_MODULE||'playwright');
const {check}=require('./playtest-worldtree-g385.cjs');
const {first}=require('../test/fixtures/worldtree-g367-effects.json');
const {ward2}=require('./worldtree-offline/scenes.json');

async function point(page,selector,mobile){
 const box=await page.locator(selector).boundingBox();
 assert.ok(box&&(!mobile||box.width>=44&&box.height>=44),selector);
 const {x,y,width,height}=box;
 if(mobile)await page.touchscreen.tap(x+width/2,y+height/2);
 else await page.mouse.click(x+width/2,y+height/2);
}
async function run(browser){
 for(const device of ['phone','short','keyboard']){
  const mobile=device!=='keyboard';
  await check(browser,device,first,async({tap,counter,until,read,page})=>{
   // Turn back to the right. The lookout now charges across our facing.
   await tap(0,'left');await tap(210,'right');await until(1225);
   assert.equal((await read()).face,'right');
   await counter(1350);await until(1900);
   assert.equal((await read()).face,'down');
   assert.equal((await read()).hp,first.hp);
   await tap(1975,'down');await until(2600);
   assert.equal((await read()).purse.gold,1);
   assert.equal(await page.locator('#goldCount').textContent(),'1');
   assert.equal(await page.locator('#swap').isVisible(),false);
   assert.equal(await page.locator('#lanternToggle').isVisible(),!mobile);
  });
  await check(browser,device,ward2,async({page,until,read})=>{
   assert.equal(await page.locator('#goldCount').textContent(),String(ward2.purse.gold));
   assert.equal(await page.locator('#attack').isVisible(),!mobile);
   assert.equal(await page.locator('#thumbAttack').isVisible(),mobile);
   assert.equal(await page.locator('#thumbUse').isVisible(),mobile);
   await point(page,'#previousGear',mobile);await until(150);
   assert.equal((await read()).equipped,'rope');
   assert.equal((await read()).previous,'shroud');
   assert.equal(await page.locator('#quickGear').isVisible(),false);
   await page.reload();
   await page.locator('main[aria-busy=false]').waitFor({state:'attached'});
   await until(400);
   assert.equal((await read()).equipped,'rope');
   assert.equal(await page.locator('#previousGear').isVisible(),true);
   await point(page,'#previousGear',mobile);await until(550);
   assert.equal((await read()).equipped,'shroud');
   assert.equal((await read()).previous,'rope');
   assert.equal(await page.locator('#quickGear').isVisible(),false);
   await point(page,'#swap',mobile);await until(700);
   await point(page,'#quickChoices [data-relic=bow]',mobile);await until(850);
   assert.equal((await read()).equipped,'bow');
   if(mobile)assert.equal(await page.locator('#thumbUse span').innerText(),'활');
  });
  console.log(device,'side-facing dodge, loot count, one-tap swap, reload and equipment tray OK');
 }
}
if(require.main===module)(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROMIUM_EXECUTABLE||undefined});
 try{await run(browser);}finally{await browser.close();}
})().catch(error=>{console.error(error);process.exitCode=1;});
