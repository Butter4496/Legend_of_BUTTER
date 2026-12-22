// Run on a local source server. Each crossing starts in a fresh context.
// Measure the actual duration on this display before pressing near the end.
const {chromium}=require(process.env.PLAYWRIGHT_MODULE||'playwright');
const assert=require('node:assert/strict');
const {check}=require('./playtest-worldtree-g385.cjs');
const {sword}=require('../test/fixtures/worldtree-g369-swing.json');
const prior=process.argv.includes('--v397');

async function cross(browser,device,mode,end){
 let t=0;
 await check(browser,device,sword,async({press,tap,read,page,until})=>{
  const inTransit=()=>page.locator('main[data-screen-travel]').count();
  const swinging=()=>page.locator('#attack').evaluate(el=>Number(el.style.getPropertyValue('--wait'))>0);
  await tap(0,'right',75);
  t=200;await until(t);
  assert.equal(await inTransit(),1,'missed the road');
  await page.locator('main[aria-busy=false]').waitFor({state:'attached'});
  const arrived=await read();
  assert.equal(arrived.scene,'hub');
  const entering=mode==='enter',early=mode==='early';
  if(mode!=='coast'){
   t=end-(early?300:125);
   const dir=mode==='back'?'left':'up';
   await press(t,dir);
   if(mode!=='back')await press(t+25,'attack','Start',2);
   await press(t+50,dir,'End');
   if(mode!=='back')await press(t+75,'attack','End',2);
   t+=75;
   assert.equal(await inTransit(),1,'released after control had already returned');
   assert.equal(await swinging(),false,'attacked while still travelling');
   assert.deepEqual(await read(),arrived,'changed the save before arrival');
   if(mode==='blur')await page.evaluate(()=>dispatchEvent(new Event('blur')));
  }
  while(await inTransit()){
   assert.ok(t<1750,'crossing stuck');
   await until(t+=25);
  }
  // The sword starts on the planted foot after the 150 ms step.
  await until(t+225);
  assert.equal(await swinging(),entering&&!prior,'first attack');
  await until(t+1050);
  const settled=await read();
  assert.equal(settled.scene,'hub','bounced through the door');
  assert.deepEqual(settled.p,{x:2,y:entering&&!prior?7:8});
  assert.equal(await swinging(),false,'repeated the attack');
  await until(t+1450);
  assert.deepEqual(await read(),settled,'kept walking after release');
  console.log(device,mode,t,settled.p);
 });
 return t;
}
(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROMIUM_EXECUTABLE||undefined});
 try{
  for(const device of (process.env.G398_DEVICES||'short,phone,keyboard,pad').split(',')){
   const end=await cross(browser,device,'coast');
   for(const mode of ['enter','back','early','blur'])await cross(browser,device,mode,end);
  }
 }finally{await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1;});
