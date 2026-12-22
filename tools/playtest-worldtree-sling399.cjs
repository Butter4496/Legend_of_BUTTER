// Run against a source server. The notebook always uses a disposable save.
const assert=require('node:assert/strict');
const {chromium}=require(process.env.PLAYWRIGHT_MODULE||'playwright');
const {first}=require('../test/fixtures/worldtree-g367-effects.json');
const {fromBackpack}=require('./playtest-worldtree-rally393.cjs');
const {check}=require('./playtest-worldtree-g385.cjs');

async function notebook(browser,device){
 await fromBackpack(browser,device,async({page,read,mobile,pad,board,pass,wait,move,tap,swipe,expectMark,snapshot,url})=>{
  const ranged=page.locator(mobile?'#thumbRanged':'#ranged');
  const cdp=mobile&&await page.context().newCDPSession(page);
  async function hold(on,mouse=false){
   if(mobile){
    const {x,y,width,height}=await ranged.boundingBox();
    await cdp.send('Input.dispatchTouchEvent',{type:on?'touchStart':'touchEnd',
     touchPoints:on?[{x:x+width/2,y:y+height/2,id:2}]:[]});
   }else if(pad)await page.evaluate(value=>{navigator.getGamepads()[0].buttons[7].pressed=value;},on);
   else if(mouse){
    if(on){const r=await ranged.boundingBox();await page.mouse.move(r.x+r.width/2,r.y+r.height/2);}
    await page.mouse[on?'down':'up']();
   }else await page.keyboard[on?'down':'up']('Space');
   await pass(40);
  }
  async function slide(selector,dx=0){
   const r=await page.locator(selector).boundingBox();
   await cdp.send('Input.dispatchTouchEvent',{type:'touchMove',
    touchPoints:[{x:r.x+r.width/2+dx,y:r.y+r.height/2,id:2}]});
   await pass(40);
  }
  const guide=()=>board.getAttribute('data-guide');
  const count=()=>board.locator('#linkCount').innerText();
  async function clear(gold){
   assert.equal(await board.getAttribute('data-won'),'true');
   assert.equal(await count(),'2 / 2');
   assert.equal(await page.locator('#goldCount').textContent(),String(gold));
   assert.deepEqual(await read(),snapshot);assert.equal(page.url(),url);
  }
  assert.match(await page.locator('[data-lesson=parry] strong').innerText(),/꾹/);
  await tap('[data-lesson=parry]');await wait();await pass(2000);
  assert.equal(await guide(),'shoot');
  if(device==='keyboard'){
   // On the early, frozen gold cue F is a release, not a continued hold.
   await page.keyboard.down('f');await pass(125);await page.keyboard.up('f');await pass(1400);
   assert.equal(await guide(),'attack');assert.equal(await count(),'0 / 2');
   await tap('#linkRetry');await wait();await pass(1600);
   const r=await page.locator('#field').boundingBox();
   await page.mouse.move(r.x+r.width/2,r.y+r.height/2);
   await page.mouse.down({button:'right'});await pass(2700);await page.mouse.up({button:'right'});
   await expectMark('실전');await clear(2);
   await tap('#linkRetry');await wait();await pass(1600);
  }
  // Release before the first swing. A tap keeps both manual opportunities.
  await hold(true);await pass(130);await hold(false);await pass(1400);
  assert.equal(await guide(),'attack');assert.equal(await count(),'0 / 2');
  await tap('#linkRetry');await wait();await pass(1900);
  if(mobile){
   await hold(true);await pass(120);
   await cdp.send('Input.dispatchTouchEvent',{type:'touchCancel',touchPoints:[]});
   await pass(1500);
   assert.equal(await guide(),'attack');assert.equal(await count(),'0 / 2');
   await tap('#linkRetry');await wait();await pass(1400);
  }
  await hold(true);
  assert.equal(await ranged.getAttribute('data-cut'),'hold');
  if(mobile)await slide('#thumbRanged',16); // A small drift while reloading.
  await pass(300);
  assert.equal(await ranged.getAttribute('data-cut'),'hold');
  await pass(2400);await hold(false);await expectMark('실전');await clear(2);
  assert.equal(await board.locator('#linkSteps kbd').count(),1);
  await move('z');await wait();await pass(610);
  assert.equal(await board.getAttribute('data-link'),'parry-fast');
  assert.equal(await guide(),'');
  assert.equal(await ranged.getAttribute('data-cut'),'open');
  await hold(true,device==='keyboard');await pass(2700);await hold(false,device==='keyboard');
  await expectMark('협공');await clear(2);
  await move('z');await wait();await pass(800);
  assert.equal(await ranged.getAttribute('data-cut'),'open');
  await hold(true);await pass(3100);
  assert.equal(await guide(),'evade');assert.equal(await count(),'1 / 2');
  assert.equal(await board.locator('#linkName').innerText(),'지금 회피!');
  if(device!=='short')await hold(false);
  await pass(1300);
  assert.equal(await board.getAttribute('data-evade'),'now');
  if(device==='short'){
   // One continuous touch. No second finger, lift or rapid presses.
   await slide('#thumbDodge');await pass(1200);
   assert.equal(await guide(),'attack');
   await slide('#thumbAttack');await hold(false);
  }else if(mobile)await swipe(['Shift','z']);
  else{
   await move('Shift');await pass(1400);
   assert.equal(await guide(),'attack');
   await move('z');
  }
  await expectMark('다시');await clear(3);
  assert.equal(await board.locator('#linkName').innerText(),'양쪽 명중!');
  await tap('#linkBack');await wait();assert.deepEqual(await read(),snapshot);
 },{save:first,tool:'staff'});
}

async function field(browser,device){
 await check(browser,device,{...first,p:{x:12,y:3}},async({page,press,read,until})=>{
  await press(1140,'shot');await until(3250);await press(3310,'shot','End');
  await until(3460);
  const s=await read();
  assert.equal(s.hp,first.hp);assert.equal(s.purse.gold,1);
  assert.equal(s.owned.length,1);
  await page.reload();await page.locator('main[aria-busy=false]').waitFor({state:'attached'});
  await page.clock.fastForward(90);
  assert.deepEqual(await read(),s);
 });
}

(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROMIUM_EXECUTABLE});
 try{
  for(const device of (process.env.G399_DEVICES||'keyboard,phone,short,pad').split(',')){
   await notebook(browser,device);
   await field(browser,device);
   console.log(device,'release, held sling, full-speed, flank, first patrol and reload');
  }
 }finally{await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1;});
