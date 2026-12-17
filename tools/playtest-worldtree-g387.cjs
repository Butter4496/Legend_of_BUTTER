// Run against the source tree with Playwright. Each check has a fresh save slot.
const assert=require('node:assert/strict');
const {chromium}=require(process.env.PLAYWRIGHT_MODULE||'playwright');
const {check}=require('./playtest-worldtree-g385.cjs');
const {first,glass2}=require('../test/fixtures/worldtree-g367-effects.json');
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
  await check(browser,device,null,async({page,until,tap,read})=>{
   await point(page,'#skip',mobile);await until(200);
   await tap(200,'right',350);await tap(650,'left',650);await tap(1400,'up');
   await until(1610);
   const button=page.locator('#inspect');
   assert.match(await button.textContent(),/겨우살이에게 지팡이 받기/);
   if(mobile)assert.equal((await button.boundingBox()).height,48);
   // The head is in the centre of the path, above Butter's back. These
   // are screen points from the actual G view, not a game-state hook.
   const {width,height}=page.viewportSize(),x=width/2,y=height/2-(device==='phone'?94:29);
   const click=(x,y)=>mobile?page.touchscreen.tap(x,y):page.mouse.click(x,y);
   await click(x+95,y);await until(1710);assert.ok(!(await read()).equipped);
   await page.mouse.move(x,y);await page.mouse.down();await page.mouse.move(x+45,y);
   await page.mouse.move(x,y);await page.mouse.up();await until(1810);
   assert.ok(!(await read()).equipped);
   await click(x,y);await until(2100);assert.equal((await read()).equipped,'staff');
   if(device==='phone'){
    await page.setViewportSize({width:390,height:351});await until(2250);
    const r=await button.boundingBox(),controls=await page.locator('.thumb').boundingBox();
    assert.ok(r.height<=66&&r.y+r.height<controls.y);
   }
  });
  console.log(device,'direct pickup, drag cancellation and blank tap OK');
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
   assert.equal(await page.locator('#quickChoices [data-relic=rope] small').innerText(),'당기기');
   assert.ok(await page.locator('#quickGear').evaluate(el=>el.clientWidth===el.scrollWidth&&el.clientHeight===el.scrollHeight));
   await point(page,'#quickChoices [data-relic=bow]',mobile);await until(850);
   assert.equal((await read()).equipped,'bow');
   if(mobile)assert.equal(await page.locator('#thumbUse span').innerText(),'활');
   await point(page,'#journal',mobile);await until(950);
   await point(page,'[aria-controls=keys]',mobile);await until(1050);
   const visible=await page.locator('#keys [data-device][aria-pressed=true]').getAttribute('data-device');
   assert.equal(visible,mobile?'touch':'keyboard');
   assert.ok(await page.locator('#keys').evaluate(panel=>{
    const {top,bottom}=panel.getBoundingClientRect();
    return ['sound','music'].every(id=>{
     const box=document.getElementById(id).getBoundingClientRect();
     return box.top>=top&&box.bottom<=bottom;
    });
   }));
   const audio=page.locator('#sound');
   await point(page,'#sound',mobile);assert.equal(await audio.getAttribute('aria-pressed'),'false');
   await point(page,'#sound',mobile);assert.equal(await audio.getAttribute('aria-pressed'),'true');
   await point(page,'[data-device=gamepad]',mobile);
   assert.match(await page.locator('#keys dl').innerText(),/오른쪽 스틱/);
   await point(page,'#closeBook',mobile);await until(1200);
   assert.equal((await read()).equipped,'bow');
  });
  console.log(device,'side-facing dodge, loot count, one-tap swap, reload and equipment tray OK');
 }
 await check(browser,'short',glass2,async({page,until})=>{
  await point(page,'#swap',true);await until(150);
  const row=()=>page.locator('#quickChoices button').evaluateAll(keys=>new Set(keys.map(b=>b.offsetTop)).size);
  assert.equal(await row(),1);
  await page.setViewportSize({width:420,height:351});await until(350);
  assert.equal(await row(),2);
  assert.ok(await page.locator('#quickGear').evaluate(g=>g.clientWidth===g.scrollWidth&&g.clientHeight===g.scrollHeight));
  await point(page,'#quickChoices [data-relic=crown]',true);await until(500);
  assert.equal(await page.locator('#quickGear').isVisible(),false);
 });
 console.log('six tools fit after resizing into a narrow window');
}
if(require.main===module)(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROMIUM_EXECUTABLE||undefined});
 try{await run(browser);}finally{await browser.close();}
})().catch(error=>{console.error(error);process.exitCode=1;});
