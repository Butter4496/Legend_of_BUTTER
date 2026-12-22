// Real keyboard, touch and gamepad inputs in disposable G profiles.
// Run from the source tree after npm start. No combat state hooks.
const assert=require('node:assert/strict');
const {chromium}=require(process.env.PLAYWRIGHT_MODULE||'playwright');
const {first}=require('../test/fixtures/worldtree-g367-effects.json');
const {check}=require('./playtest-worldtree-g385.cjs');
const {fromBackpack}=require('./playtest-worldtree-rally393.cjs');

// The old release-and-retap contract is now a player option. Set it
// through the visible menu only for the input paths that exercise it.
async function manualHold(page){
 await page.evaluate(()=>{
  const click=id=>document.getElementById(id).click();
  click('journal');document.querySelector('[aria-controls=keys]').click();
  click('holdLinks');click('closeBook');
 });
 assert.equal(await page.locator('#holdLinks').getAttribute('aria-pressed'),'false');
}

async function practice(browser,device,sword){
 await fromBackpack(browser,device,async({page,read,mobile,action,board,pass,reaction,wait,move,tap,expectMark,snapshot,url})=>{
  const count=()=>board.locator('#linkCount').innerText();
  async function paw(label){
   for(let i=0;i<34;i++){
    if(await action.getAttribute('data-paw')===label)return;
    await pass(40);
   }
   assert.fail(device+' missing '+label+' '+await board.innerText());
  }
  if(device==='keyboard'&&!sword){
   await tap('[aria-controls=keys]');await tap('#holdLinks');
   assert.equal(await page.locator('#holdLinks').getAttribute('aria-pressed'),'false');
   await tap('[aria-controls=pack]');await tap('[data-item=staff]');
  }
  const manual=device==='phone'&&!sword;
  if(manual){
   await tap('[aria-controls=keys]');await tap('#meleeAssist');
   assert.equal(await page.locator('#meleeAssist').getAttribute('aria-pressed'),'false');
   await tap('[aria-controls=pack]');await tap('[data-item=staff]');
  }
  if(!sword)assert.equal(await page.locator('[data-lesson=chain-bat]').count(),0);
  await tap(sword?'[data-lesson=chain-bat]':'[data-lesson=chain]');
  await wait();await pass(720);
  assert.equal(await count(),'0 / 4');
  assert.equal(await board.getAttribute('data-started'),'false');
  if(!sword){
   // Each pause has to survive both a long read and a physical hold.
   await move('z');await pass(1450);
   assert.equal(await count(),'1 / 4');
   if(device==='keyboard')await page.keyboard.down('z');
   else await move('z');
   await pass(1730);
   assert.equal(await count(),'2 / 4');
   if(device==='keyboard'){
    await paw('떼기');await page.keyboard.up('z');await pass(70);
   }
   await paw('잇기');
   if(device==='phone'){
    await page.setViewportSize({width:844,height:390});await pass(120);
    await paw('잇기');
    await page.setViewportSize({width:390,height:844});await pass(120);
   }
   await move('z');await pass(1620);
   await paw('끝타');assert.equal(await count(),'3 / 4');
   await move('z');await expectMark('실전');
   assert.equal(await count(),'4 / 4');
   assert.equal(await page.locator('#goldCount').textContent(),'4');
   await move('z');await wait();
   assert.equal(await board.getAttribute('data-link'),'chain-fast');
   // Skip the first mark, retry with the same attack button, then
   // re-enter on time. No sword lessons before earning the sword.
   await move('z');await pass(350);await move('z');
   await paw('잇기');await expectMark('다시',2700);
   assert.equal(await board.getAttribute('data-won'),'false');
   await move('z');await wait();
   assert.equal(await board.getAttribute('data-link'),'chain-fast');
   await move('z');await pass(360);await move('z');
   await paw('잇기');await reaction(110);await move('z');
   await paw('끝타');await reaction(95);await move('z');
   await expectMark('연습');
  }else{
   assert.equal(await board.getAttribute('data-link'),'chain-bat');
   await move('z');await paw('잇기');await reaction(166);await move('z');
   for(let i=0;i<2;i++){
    await expectMark('튕겨');
    assert.equal(await action.getAttribute('data-paw'),'');
    await pass(260);await move('z');
   }
   await expectMark('다시');
  }
  assert.equal(await count(),'4 / 4');
  assert.equal(await board.getAttribute('data-won'),'true');
  assert.equal(await page.locator('#goldCount').textContent(),sword?'3':'4');
  if(mobile){
   const r=await action.boundingBox();
   assert.ok(r.width>=44&&r.height>=44);
  }
  assert.equal(page.url(),url);
  assert.deepEqual(await read(),snapshot);
  assert.equal(await page.evaluate(()=>localStorage.getItem('worldtree-rally.v1')),null);
  await tap('#linkBack');await wait();
  assert.ok(await board.isHidden());assert.deepEqual(await read(),snapshot);
  await page.reload();await wait();
  assert.ok(await board.isHidden());assert.deepEqual(await read(),snapshot);
  if(manual)assert.equal(await page.locator('#meleeAssist').getAttribute('aria-pressed'),'false');
 },sword?{tool:'sword'}:{save:first,tool:'staff'});
}

async function field(browser,device,hold){
 const start={...first,p:{x:7,y:8},face:'up'};
 await check(browser,device,start,async({page,tap,until,read})=>{
  if(hold){await manualHold(page);await tap(210,'attack',2050);}
  else for(const t of [210,630,1090,1610])await tap(t,'attack',65);
  await until(2850);
  const s=await read();
  assert.equal(s.scene,start.scene);assert.deepEqual(s.owned,start.owned);
  assert.equal(s.hp,first.hp-(hold?1:0));
  if(hold){
   // The raccoon can pass under a normal swing. A held input can never
   // carry Butter south or connect the finisher on the eastern stone.
   assert.deepEqual(s.p,start.p);assert.equal(s.face,start.face);
   assert.ok(!s.patrolDown.includes('fruit-pit'));
   assert.ok(s.purse.gold<=1);
  }else{
   assert.equal(s.purse.gold,4);
   assert.deepEqual(s.patrolDown,['fruit-fork','orchard-run','fruit-pit']);
   assert.notDeepEqual(s.p,start.p);
   await page.reload();await page.locator('main[aria-busy=false]').waitFor({state:'attached'});
   await page.clock.fastForward(100);
   assert.deepEqual(await read(),s);
  }
 });
}

async function release(browser,device){
 const start={...first,p:{x:7,y:8},face:'up'};
 await check(browser,device,start,async({page,press,tap,until,read})=>{
  const control=page.locator(device==='phone'?'#thumbAttack':'#attack');
  await manualHold(page);
  await press(195,'attack');await until(1190);
  assert.equal(await control.getAttribute('data-paw'),'떼기');
  assert.deepEqual((await read()).p,start.p);
  await press(1200,'attack','End');await until(1250);
  assert.equal(await control.getAttribute('data-paw'),'잇기');
  await tap(1280,'attack');await until(1540);
  assert.deepEqual((await read()).p,{x:7,y:9});
 });
}

(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROMIUM_EXECUTABLE});
 try{
  for(const device of (process.env.G395_DEVICES||'keyboard,phone,short,pad').split(',')){
   await practice(browser,device,false);await practice(browser,device,true);
   await field(browser,device,false);await field(browser,device,true);
   if(['keyboard','phone'].includes(device))await release(browser,device);
   console.log(device,'two guided paws, live miss, retry, sword returns, resume, four taps vs hold, reload');
  }
 }finally{await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1;});
