// Only disposable records and actual keyboard, pad or touch input.
const {chromium}=require(process.env.PLAYWRIGHT_MODULE||'playwright');
const assert=require('node:assert/strict');
const {check}=require('./playtest-worldtree-g385.cjs');
const {first}=require('../test/fixtures/worldtree-g367-effects.json');
const prior=process.argv.includes('--v397');
const earned=['bow','sword','rope','shroud'];
const bank={...first,scene:'watchmere',p:{x:20,y:8},checkpoint:{x:20,y:8},face:'left',
 owned:['staff',...earned],equipped:'shroud',previous:'rope',worn:false,
 dungeons:{...first.dungeons,earned},witch:{...first.witch,ring:true,ties:['bell','reeds']},
 veil:{stitches:3,hemmed:true,reached:true,latch:true}};
const yard={...bank,scene:'dyeYard',p:{x:11,y:8},face:'right',checkpoint:{x:6,y:3},
 veil:{...bank.veil,reached:false,latch:false},drying:{x:15,to:15}};

async function verify(browser,device){
 await check(browser,device,bank,async({until,read,page})=>{
  await until(4850);
  const safe=await read();
  assert.deepEqual(safe.p,{x:prior?20:22,y:8});
  assert.deepEqual(safe.checkpoint,bank.checkpoint);
  assert.deepEqual(safe.veil,bank.veil);
  await page.reload();await page.locator('main[aria-busy=false]').waitFor({state:'attached'});
  await until(10750);
  assert.deepEqual(await read(),safe);
  console.log(device,'east, including reload',safe.p);
 });
 await check(browser,device,yard,async({until,read,press,tap})=>{
  // The watching tree blocks right. That same direction is free on the
  // other side of the return and must not make Butter run out of cover.
  await press(1725,'right');
  await until(2000);
  assert.deepEqual((await read()).p,{x:6,y:4});
  await press(2975,'right','End');await until(3200);
  const rest=await read();
  assert.deepEqual(rest.p,{x:prior?8:6,y:4});
  await tap(3300,'left',75);await until(3650);
  const fresh=await read();
  assert.deepEqual(fresh.p,{x:rest.p.x-1,y:4});
  assert.equal(fresh.hp,rest.hp);
  console.log(device,'yard, hold + fresh step',rest.p,fresh.p);
 });
 await check(browser,device,yard,async({tap,until,read})=>{
  await until(1950);
  const landed=await read();
  assert.deepEqual(landed.p,{x:6,y:4});
  // This tap ends while the throw is still visible, before touchdown.
  await tap(1950,'shot',75);await until(2050);
  assert.equal((await read()).purse.stones,landed.purse.stones-(prior?1:0));
  await until(2300);
  assert.equal((await read()).purse.stones,landed.purse.stones-1);
  await until(3000);
  const ready=await read();
  assert.equal(ready.purse.stones,landed.purse.stones-1);
  assert.deepEqual(ready.p,landed.p);
  console.log(device,'a single fresh shot',ready.purse.stones);
 });
}
(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROMIUM_EXECUTABLE||undefined});
 try{
  for(const device of ['phone','short','keyboard','pad'])await verify(browser,device);
 }finally{await browser.close();}
})().catch(error=>{console.error(error);process.exitCode=1;});
