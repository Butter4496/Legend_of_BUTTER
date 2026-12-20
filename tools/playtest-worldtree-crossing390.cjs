// Hold the village sheet at the network boundary so the exact same input
// reaches a cold crossing on fast and slow machines. Use a disposable save.
const assert=require('node:assert/strict');
const {chromium}=require(process.env.PLAYWRIGHT_MODULE||'playwright');
const {sword}=require('../test/fixtures/worldtree-g369-swing.json');
const {check}=require('./playtest-worldtree-g385.cjs');

async function cross(browser,device,mode){
 await check(browser,device,sword,async({page,press,tap,until,read})=>{
  const mobile=device==='short'||device==='phone';
  const cooldown=()=>page.locator('#attack').evaluate(b=>Number(b.style.getPropertyValue('--wait')));
  let release;
  const gate=new Promise(resolve=>{release=resolve;});
  await page.route('**/journey-village.webp*',async route=>{await gate;await route.continue();});
  try{
   await tap(40,'right',65);
   await until(325);
   const loading=page.locator('main[aria-busy=true][data-screen-travel=loading]');
   assert.equal(await loading.count(),1,'expected a cold crossing');
   const arrival=await read();
   assert.equal(arrival.scene,'hub');
   assert.equal(await cooldown(),0);
   await press(325,'attack');
   await press(375,'right','Start',2);
   await until(475);
   if(mobile){
    assert.equal(await page.locator('#thumbAttack').getAttribute('data-held'),'true');
    assert.equal(await page.locator('.pad').getAttribute('data-direction'),'right');
   }
   if(mode==='cancel'){
    await press(480,'attack','End');
    await press(500,'right','End',2);
   }
   if(mode==='blur')await page.evaluate(()=>window.dispatchEvent(new Event('blur')));
   // Model a mobile browser that finishes decoding in the background.
   // The test clock keeps running so resolution can precede visibility.
   if(mode==='hidden')await page.evaluate(()=>{
    Object.defineProperty(document,'hidden',{configurable:true,value:true});
    document.dispatchEvent(new Event('visibilitychange'));
   });
   await until(625);
   assert.deepEqual(await read(),arrival,'entered a room before its artwork was ready');
   assert.equal(await cooldown(),0);
   release();
   await page.locator('main[aria-busy=false]').waitFor({state:'attached'});
   assert.equal(await cooldown(),0);
   if(mode==='hidden'){
    await until(700);
    await page.evaluate(()=>{
     delete document.hidden;
     document.dispatchEvent(new Event('visibilitychange'));
    });
   }
   let swung=false;
   for(let ms=725;ms<=2225;ms+=100){
    await until(ms);
    const active=await cooldown()>0;
    if(await page.locator('main[data-screen-travel]').count())assert.ok(!active);
    if(active)swung=true;
   }
   const end=await read();
   assert.equal(await page.locator('main[data-screen-travel]').count(),0,'arrival never finished');
   assert.equal(swung,mode==='hold','attack after arrival');
   assert.equal(end.p.x>arrival.p.x,mode==='hold','walking after arrival');
   if(mode!=='cancel'){
    await press(2250,'attack','End');await press(2275,'right','End',2);
   }
   await until(3000);
   const stopped=await read();
   await until(3500);
   assert.equal(await cooldown(),0);
   assert.deepEqual(await read(),stopped,'continued after release');
   if(mode==='hidden'){
    await tap(3550,'right');await until(4000);
    assert.equal((await read()).p.x,stopped.p.x+1,'could not walk after returning');
   }
  }finally{release();}
 });
 console.log(device,mode,'cold crossing OK');
}
(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROMIUM_EXECUTABLE,args:['--mute-audio']});
 try{
  for(const device of (process.env.G390_DEVICES||'short,phone,keyboard,pad').split(',')){
   for(const mode of ['hidden','hold','cancel','blur'])await cross(browser,device,mode);
  }
 }finally{await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1;});
