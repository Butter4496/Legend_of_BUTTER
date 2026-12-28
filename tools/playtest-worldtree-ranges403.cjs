// Run against the source server. A disposable context starts in Ifrit's room.
const assert=require('node:assert/strict');
const {chromium}=require(process.env.PLAYWRIGHT_MODULE||'playwright');
const {check}=require('./playtest-worldtree-g385.cjs');
const {ifrit}=require('../test/fixtures/worldtree-g367-effects.json');
const key='worldtree-attack-ranges';

async function trial(browser,device){
 await check(browser,device,ifrit,async({page,until,read,tap})=>{
  const mobile=device!=='keyboard';
  const setting=page.locator('#attackRanges');
  const saved=()=>page.evaluate(k=>localStorage.getItem(k),key);
  async function use(selector){
   const button=page.locator(selector);
   await button.evaluate(e=>e.scrollIntoView({block:'center',behavior:'instant'}));
   const r=await button.boundingBox();
   assert.ok(r?.width&&r.height,selector);
   const pt=[r.x+r.width/2,r.y+r.height/2];
   if(mobile)await page.touchscreen.tap(...pt);
   else await page.mouse.click(...pt);
  }
  async function choose(on){
   const before=await read();
   await use('#journal');await use('[aria-controls="keys"]');
   if(!await setting.isVisible())await use('#battleSignals summary');
   assert.equal(await setting.getAttribute('aria-pressed'),String(!on));
   await use('#attackRanges');
   assert.equal(await setting.getAttribute('aria-pressed'),String(on));
   assert.equal(await setting.innerText(),on?'공격 범위 켜짐':'공격 범위 꺼짐');
   assert.ok(await setting.evaluate(el=>{
    const r=el.getBoundingClientRect(),box=document.querySelector('#book');
    return r.height>=44&&r.left>=0&&r.right<=innerWidth&&box.scrollWidth<=box.clientWidth+1;
   }));
   if(process.env.G403_SHOTS&&on)await page.screenshot({path:process.env.G403_SHOTS+'/'+device+'-setting.png'});
   await use('#closeBook');
   assert.deepEqual(await read(),before);
  }
  // Count just the old striped warning pass on the live playfield. CSS
  // colour serialisation differs between browsers, so compare like to like.
  async function observe(){
   await page.evaluate(()=>{
    const proto=CanvasRenderingContext2D.prototype,original=proto.fill;
    const swatch=document.createElement('canvas').getContext('2d');
    swatch.fillStyle='#a40f487e';
    window.warningCount=0;
    proto.fill=function(...args){
     if(this.canvas.id==='field'&&this.fillStyle===swatch.fillStyle)window.warningCount++;
     return original.apply(this,args);
    };
   });
  }
  const count=()=>page.evaluate(()=>window.warningCount);
  // A fresh attempt waits for the player. Swing out of reach at the
  // entrance on each visit so the same real attack is pending on both.
  await observe();await tap(0,'attack');await until(1760);
  assert.equal(await saved(),null);assert.equal(await count(),0);
  await choose(true);await until(1835);
  assert.equal(await saved(),'on');assert.ok(await count()>0,'resume shows the same pending strike');
  await page.reload();
  await page.locator('main[aria-busy=false]').waitFor({state:'attached'});
  await page.evaluate(()=>document.fonts.ready);
  await observe();await until(1885);await tap(1885,'attack');await until(3835);
  assert.equal(await setting.getAttribute('aria-pressed'),'true');
  assert.ok(await count()>0,'preference restored on the next visit');
  await choose(false);
  assert.equal(await saved(),'off');
  const after=await count();await until(3910);assert.equal(await count(),after);
  // React to the same cue a player sees. Reload and closing the book both
  // reset the animation clock, so wall time isn't the simulation clock.
  const dodge=page.locator(mobile?'#thumbDodge':'#dodge');
  let ms=3910;
  while(ms<4650&&(await dodge.getAttribute('data-approach'))!=='now')await until(ms+=25);
  assert.ok(ms<4650,'the blue wings still reach the active dodge window');
  await tap(ms,'evade',65);await until(ms+360);
  assert.equal((await read()).hp,ifrit.hp,'dodge still works without a decal');
 });
 console.log(device,'ranges off → on → reload → off → dodge');
}
// Press the curtain during the warden's real windup. The note must describe
// the double hop and leave the combat view clear on a short touch screen.
async function warden(browser){
 const start={v:1,scene:'watchmere',intro:3,owned:['staff','bow','sword','rope','shroud'],
  p:{x:9,y:8},face:'right',equipped:'shroud'};
 await check(browser,'short',start,async({page,tap,until,read})=>{
  await tap(45,'right',65);await until(1250);
  assert.deepEqual((await read()).p,start.p);
  const note=page.locator('#fieldNotice [data-notice-body]');
  assert.ok(await note.isVisible());
  assert.match(await note.innerText(),/두 번/);
  assert.doesNotMatch(await note.innerText(),/빛난다/);
  assert.ok(await note.evaluate(el=>{
   const box=el.closest('#fieldNotice'),r=box.getBoundingClientRect();
   const lines=new Set([...el.getClientRects()].map(line=>Math.round(line.top)));
   return lines.size<=2&&box.scrollHeight<=box.clientHeight+1&&
    r.top>=0&&r.bottom<=innerHeight&&[...document.querySelectorAll('.touch button')].every(button=>{
     const b=button.getBoundingClientRect();
     return !b.width||b.right<=r.left||b.left>=r.right||b.bottom<=r.top||b.top>=r.bottom;
    });
  }),'keep the note out of the controls and within two lines');
  if(process.env.G403_SHOTS)await page.screenshot({path:process.env.G403_SHOTS+'/warden.png'});
 });
 console.log('short, warden double hop and blocked curtain');
}
async function main(){
 const browser=await chromium.launch({executablePath:process.env.CHROMIUM_EXECUTABLE});
 try{for(const device of ['short','phone','keyboard'])await trial(browser,device);await warden(browser);}
 finally{await browser.close();}
}
main().catch(error=>{console.error(error);process.exitCode=1;});
