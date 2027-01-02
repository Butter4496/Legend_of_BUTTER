// The chart itself is a touch surface. Inspect its real layout, drag it,
// rotate while open and tap a friend note using viewport coordinates.
const {chromium}=require(process.env.PLAYWRIGHT_MODULE||'playwright');
const {glass2}=require('../test/fixtures/worldtree-g367-effects.json');
const {check}=require('./playtest-worldtree-g385.cjs');
const assert=require('node:assert/strict'),fs=require('node:fs');
const shots=process.env.G407_SHOTS;
if(shots)fs.mkdirSync(shots,{recursive:true});
async function book(browser,device){
 const seed={...glass2,scene:'hub',face:'up',p:{x:13,y:5},seen:[...glass2.seen,'bakery'],
  promises:{erpin:{plan:'cake'}}};
 await check(browser,device,seed,async({page,read,until})=>{
  const pc=device==='keyboard',cdp=!pc&&await page.context().newCDPSession(page);
  let clock=0;
  const wait=ms=>until(clock+=ms);
  const box=async sel=>page.locator(sel).boundingBox();
  const hit=async(x,y)=>{if(pc)await page.mouse.click(x,y);else await page.touchscreen.tap(x,y);await wait(120);};
  const press=async sel=>{
   const button=page.locator(sel);
   if(pc)await button.click();else await button.tap();
   await wait(140);
  };
  const photo=async tag=>{if(shots)await page.screenshot({path:shots+'/'+device+'-'+tag+'.png'});};
  const point=async(x,y)=>{
   const b=await box('#chart');
   return [b.x+b.width*x/312,b.y+b.height*y/262];
  };
  async function swipe(){
   const b=await box('#paperView'),x=b.x+b.width/2,y=b.y+b.height/2;
   const left=await page.locator('#paperView').evaluate(el=>el.scrollLeft);
   if(pc){await page.mouse.move(x,y);await page.mouse.down();await page.mouse.move(x+48,y-9,{steps:6});await page.mouse.up();}
   else{
    const send=(action,i)=>cdp.send('Input.dispatchTouchEvent',{type:'touch'+action,touchPoints:i==null?[]:[{x:x+i*8,y:y-i*1.5,id:1}]});
    await send('Start',0);
    for(let i=1;i<=6;i++){await send('Move',i);await wait(25);}
    await send('End');
   }
   await wait(150);
   assert.ok(await page.locator('#worldSheet').isVisible(),'a drag must not open a room');
   const after=await page.locator('#paperView').evaluate(el=>el.scrollLeft);
   assert.ok(left-after>36,'scroll '+JSON.stringify([left,after]));
  }
  await wait(510);
  const before=await read();assert.equal(before.promises.erpin.plan,'cake');
  await press('#journal');await press('[aria-controls=atlas]');await press('#worldView');
  const sizes=pc?[[952,652]]:[[480,274],[844,390],[390,844],[568,320]];
  for(const [width,height]of sizes){
   await page.setViewportSize({width,height});await wait(430);
   await photo('map'+width);
   const small=await box('#chart');
   assert.ok(small.y>0&&small.y+small.height<=height);
   await press('#chartZoom');
   assert.ok((await box('#chart')).width>small.width*1.5);
   await photo('zoom'+width);
   await swipe();
   await press('#chartZoom');
   assert.equal(await page.locator('#chartZoom').getAttribute('aria-pressed'),'false','first tap after flick');
   await press('#chartZoom');
   assert.equal(await page.locator('#chartZoom').getAttribute('aria-pressed'),'true','second tap after flick');
   const spot=await point(150,70);
   await hit(...spot);
   assert.equal(await page.locator('#mapRoom').inputValue(),'bakery','the strawberry opens the actual counter room at '+width);
   assert.ok(await page.locator('#localSheet').isVisible());
   await press('#worldView');
   const zoom=page.locator('#chartZoom');
   assert.equal(await zoom.getAttribute('aria-pressed'),'true','retain zoom after selecting a room');
   await press('#chartZoom');await photo('return'+width);
   assert.equal(await zoom.getAttribute('aria-pressed'),'false','close zoom at '+width);
   console.log(device,width,height,'inspect, drag, strawberry OK');
  }
  await hit(...await point(134,89));assert.equal(await page.locator('#mapRoom').inputValue(),'hub');
  await press('#closeBook');await wait(350);
  const after=await read();
  for(const k of ['promises','scene','p','hp','owned','seen','roads','trails'])assert.deepEqual(after[k],before[k]);
 });
}
(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROMIUM_EXECUTABLE||undefined});
 try{for(const d of ['keyboard','phone'])await book(browser,d);}finally{await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1});
