// Run with a source server as in g385. Observe actual Canvas draws, so a
// correct counter flag with the normal swing still on screen fails the test.
const {chromium}=require(process.env.PLAYWRIGHT_MODULE||'playwright');
const assert=require('node:assert/strict');
const {check}=require('./playtest-worldtree-g385.cjs');
const {pass}=require('./worldtree-offline/scenes.json');
const {first,ifrit}=require('../test/fixtures/worldtree-g367-effects.json');

async function observe(page){
 await page.evaluate(()=>{
  const draw=CanvasRenderingContext2D.prototype.drawImage,frames=[];
  window.actionFrames=frames;
  CanvasRenderingContext2D.prototype.drawImage=function(sheet,...args){
   // Two banks with four facing rows each. The original sheet can be a
   // decoded image or an ImageBitmap. Ignore later copies of cropped cells.
   if(sheet.width===2520&&sheet.height===2048&&args[2]===168&&args[3]===256){
    const row=args[1]/256,cel=args[0]/168+15*Math.floor(row/4);
    if(cel!==frames.at(-1)?.cel)frames.push({cel,face:['down','left','right','up'][row%4]});
   }
   return draw.call(this,sheet,...args);
  };
 });
 return ()=>page.evaluate(()=>window.actionFrames);
}
async function encounter(browser,device,save,when,face){
 await check(browser,device,save,async({page,tap,counter,read,until})=>{
  const frames=await observe(page);
  if(save===pass)await tap(320,'right',80);
  if(save===ifrit){
   await tap(0,'up',500);await tap(600,'left',200);await tap(900,'up',200);
   await tap(1200,'down');await tap(1350,'right');await tap(1840,'attack',70);
  }
  await counter(when);
  await until(when+690);
  const drawn=await frames(),ids=drawn.map(f=>f.cel),contact=ids.indexOf(24);
  const report=device+' '+save.scene+' '+ids.join(' ');
  assert.ok(drawn.every(f=>f.face===face),report);
  assert.ok(contact>0&&ids.slice(0,contact).some(i=>i<7),report);
  assert.ok(ids.slice(0,contact).some(i=>i>=19&&i<24),report);
  assert.ok(ids.slice(contact+1).some(i=>i>=26&&i<=29),report);
  assert.equal((await read()).hp,save.hp);
  console.log(report);
 });
}
async function run(browser){
 for(const device of ['phone','short','keyboard','pad']){
  await encounter(browser,device,first,1350,'down');
  await encounter(browser,device,pass,1770,'right');
 }
 await encounter(browser,'short',ifrit,2070,'right');
 // Success alone must not start a counter. Swinging after the window expires
 // must not reuse the successful dodge either.
 await check(browser,'phone',first,async({page,tap,until,read})=>{
  const frames=await observe(page);
  await tap(1350,'evade');await until(1740);
  assert.equal(await page.locator('#thumbDodge').getAttribute('data-state'),'counter');
  await tap(2080,'attack');await until(2550);
  const drawn=await frames();
  assert.ok(drawn.some(f=>f.cel<7)&&drawn.every(f=>f.cel<19));
  assert.equal((await read()).hp,first.hp);
 });
}
(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROMIUM_EXECUTABLE||undefined});
 try{await run(browser);}finally{await browser.close();}
})().catch(error=>{console.error(error);process.exitCode=1;});
