// Run against a local source server. No account, persisted profile or debug hook.
const assert=require('node:assert/strict');
const {chromium}=require(process.env.PLAYWRIGHT_MODULE||'playwright');
const {first,glass2}=require('../test/fixtures/worldtree-g367-effects.json');
const {check}=require('./playtest-worldtree-g385.cjs');

async function field(browser,device){
 const mobile=device!=='keyboard';
 function hit(page,selector){
  return mobile?page.locator(selector).tap():page.locator(selector).click();
 }
 await check(browser,device,first,async({page,counter,tap,read,until})=>{
  await counter(1350);await tap(1975,'down');await until(2500);
  const state=await read();
  assert.equal(state.purse.gold,1);
  assert.ok(await page.locator('#fieldNotice [data-pickups]').isVisible());
  await until(3975);
  assert.ok(await page.locator('#fieldNotice[data-kind=charms]').isVisible());
  assert.ok((await page.locator('#fieldNotice').boundingBox()).height<40);
  assert.equal(await page.locator('main [data-first-gold]').count(),0);
  await hit(page,'#journal');
  const offers=page.locator('#notes [data-first-gold] button');
  assert.equal(await offers.count(),2);
  const position=await page.locator('#notes').evaluate(notes=>{
   const box=s=>notes.querySelector(s).getBoundingClientRect();
   return box('#objective').bottom<=notes.getBoundingClientRect().bottom&&
    box('#objective').bottom<box('[data-first-gold]').top;
  });
  assert.ok(position,'Butter’s field note starts on the first page, before the shop');
  assert.match(await offers.nth(1).textContent(),/4골드.*새총 매듭/);
  await hit(page,'[data-first-gold] button:nth-child(2)');
  assert.equal(await page.locator('#pinName').textContent(),'새총 매듭');
  assert.equal(await page.locator('#pinAction').isEnabled(),false);
  assert.deepEqual(await read(),state);
  await hit(page,'#bagBack');
  await hit(page,'[data-first-gold] button:first-child');
  assert.equal(await page.locator('#pinName').textContent(),'도토리 방울');
  assert.deepEqual(await read(),state);
  await hit(page,'#pinAction');
  const paid=await read();
  assert.equal(paid.purse.gold,0);
  assert.equal(paid.charms.worn,'bell');
  await hit(page,'#bagBack');
  assert.equal(await offers.first().isVisible(),false);
 });
 await check(browser,device,glass2,async({page,read,until})=>{
  const current=()=>page.locator('#swap').getAttribute('aria-label');
  assert.match(await current(),/왕관 장착 중/);
  assert.equal(await page.locator('#wornIcon').isVisible(),mobile);
  await hit(page,'#swap');
  await hit(page,'#quickChoices [data-relic=rope]');
  await until(180);
  assert.match(await current(),/밧줄 장착 중/);
  const equipped=await read();
  assert.equal(equipped.equipped,'rope');
  await hit(page,'#journal');
  assert.equal(await page.locator('#inlays .filled').count(),equipped.owned.length);
  assert.equal(await page.locator('#notes [data-first-gold]').isVisible(),false);
  assert.ok(await page.locator('#bagButton').isVisible());
 });
}
(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROMIUM_EXECUTABLE});
 try{
  for(const device of ['keyboard','short','phone']){
   await field(browser,device);
   console.log(device,'first reward, notebook, preview, confirmation and equipment OK');
  }
 }finally{await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1;});
