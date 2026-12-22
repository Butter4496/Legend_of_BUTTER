// One uninterrupted physical press, from the source campaign and the actual
// pack. Each check creates its own empty browser profile with a fixture save.
const assert=require('node:assert/strict');
const {chromium}=require(process.env.PLAYWRIGHT_MODULE||'playwright');
const {first}=require('../test/fixtures/worldtree-g367-effects.json');
const {check}=require('./playtest-worldtree-g385.cjs');
const {fromBackpack}=require('./playtest-worldtree-rally393.cjs');

async function practice(browser,device,sword){
 await fromBackpack(browser,device,async({page,mobile,pad,action,board,tap,wait,pass,move,read,snapshot,url})=>{
  const cdp=mobile&&await page.context().newCDPSession(page);
  async function hold(name,gold,goal='4 / 4'){
   assert.equal(await board.getAttribute('data-link'),name);
   assert.equal(await board.locator('#linkCount').innerText(),'0 / '+goal[0]);
   const r=await action.boundingBox();
   assert.ok(r&&r.height>=44&&r.width>=44);
   async function press(down){
    if(pad)return page.evaluate(v=>{navigator.getGamepads()[0].buttons[0].pressed=v;},down);
    if(!mobile)return down?page.keyboard.down('z'):page.keyboard.up('z');
    await cdp.send('Input.dispatchTouchEvent',{type:down?'touchStart':'touchEnd',
     touchPoints:down?[{x:r.x+r.width/2,y:r.y+r.height/2,id:1}]:[]});
   }
   await press(true);await pass(2760);
   // The original contact must not restart the trial even after it wins.
   for(const down of [true,false]){
    if(!down){await press(false);await pass(240);}
    assert.equal(await board.getAttribute('data-link'),name);
    assert.equal(await board.getAttribute('data-won'),'true');
    assert.equal(await board.locator('#linkCount').innerText(),goal);
    assert.equal(await page.locator('#goldCount').textContent(),gold);
    assert.deepEqual(await read(),snapshot);
   }
  }
  await tap(sword?'[data-lesson=chain-bat]':'[data-lesson=chain]');await wait();
  if(sword)await hold('chain-bat','3');
  else{
   await hold('chain','4');
   await move('z');await wait();
   await hold('chain-fast','4');
  }
  await tap('#linkBack');await wait();
  assert.ok(await board.isHidden());
  assert.equal(page.url(),url);
  assert.deepEqual(await read(),snapshot);
  assert.equal(await page.evaluate(()=>localStorage.getItem('worldtree-rally.v1')),null);
  if(!sword){
   await tap('#journal');await tap('[aria-controls="pack"]');await tap('[data-item=staff]');
   await tap('[data-lesson=parry]');await wait();await pass(2180);
   assert.equal(await board.getAttribute('data-guide'),'shoot');
   await move('Space');await pass(1260);
   assert.equal(await board.getAttribute('data-guide'),'attack');
   await hold('parry','2','2 / 2');
   await tap('#linkBack');await wait();assert.deepEqual(await read(),snapshot);
  }
 },sword?{tool:'sword'}:{save:first,tool:'staff'});
}

async function campaign(browser,device){
 const start={...first,p:{x:7,y:8},face:'up'};
 await check(browser,device,start,async({page,press,until,read})=>{
  await press(210,'attack');await press(2410,'attack','End');await until(3320);
  const s=await read();
  assert.deepEqual(s.p,start.p);assert.equal(s.hp,start.hp);
  assert.deepEqual(s.patrolDown,['fruit-fork','orchard-run','fruit-pit']);
  assert.equal(s.purse.gold,start.purse.gold+4);assert.deepEqual(s.owned,start.owned);
  assert.ok(s.purse.stones>=start.purse.stones);
  await page.reload();
  await page.locator('main[aria-busy=false]').waitFor({state:'attached'});
  await page.clock.fastForward(80);
  assert.deepEqual(await read(),s);
 });
}
(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROMIUM_EXECUTABLE});
 try{
  for(const device of (process.env.G396_DEVICES||'keyboard,phone,short,pad').split(',')){
   await campaign(browser,device);await practice(browser,device,false);await practice(browser,device,true);
   console.log(device,'G one press, three chains, drone returns, live orchard, release, drops, resume and reload');
  }
 }finally{await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1;});
