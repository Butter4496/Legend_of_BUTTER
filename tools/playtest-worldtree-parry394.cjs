// Starter equipment only. Exercise the real controls and the same shot
// both in the notebook and in the first open combat, with disposable saves.
const assert=require('node:assert/strict');
const {chromium}=require(process.env.PLAYWRIGHT_MODULE||'playwright');
const {first}=require('../test/fixtures/worldtree-g367-effects.json');
const {fromBackpack}=require('./playtest-worldtree-rally393.cjs');
const {check}=require('./playtest-worldtree-g385.cjs');

async function notebook(browser,device){
 await fromBackpack(browser,device,async({page,read,mobile,action,board,pass,reaction,wait,move,tap,swipe,expectMark,snapshot,url})=>{
  // Exercise the original deliberate release while the hold option is off.
  if(device==='keyboard'){
   await tap('[aria-controls=keys]');await tap('#holdLinks');
   assert.equal(await page.locator('#holdLinks').getAttribute('aria-pressed'),'false');
   await tap('[aria-controls=pack]');await tap('[data-item=staff]');
  }
  const ranged=page.locator(mobile?'#thumbRanged':'#ranged');
  const guide=()=>board.getAttribute('data-guide');
  const count=()=>board.locator('#linkCount').innerText();
  const clear=async(gold=2)=>{
   assert.equal(await board.getAttribute('data-won'),'true');
   assert.equal(await count(),'2 / 2');
   assert.equal(await page.locator('#goldCount').textContent(),String(gold));
   assert.deepEqual(await read(),snapshot);
   assert.equal(page.url(),url);
   assert.equal(await page.evaluate(()=>localStorage.getItem('worldtree-rally.v1')),null);
  };
  assert.deepEqual(await page.locator('[data-lesson]').evaluateAll(items=>items.map(b=>b.dataset.lesson)),['parry','chain','reply']);
  await tap('[data-lesson=parry]');await wait();await pass(2200);
  assert.equal(await guide(),'shoot');
  assert.equal(await ranged.getAttribute('data-cut'),'open');
  await pass(1300);assert.equal(await guide(),'shoot','no timeout while reading');
  await move('Space');
  for(let i=0;i<2;i++){
   await pass(1450);
   assert.equal(await guide(),'attack');assert.equal(await count(),i+' / 2');
   if(device==='keyboard'&&i===1){
    assert.equal(await action.getAttribute('data-volley'),'떼기');
    await page.keyboard.up('z');await pass(65);
    assert.equal(await action.getAttribute('data-volley'),'튕겨');
   }
   assert.equal(await action.getAttribute('data-sweet'),'on');
   if(i===1&&device==='phone'){
    const start=page.viewportSize();
    await page.setViewportSize({width:start.height,height:start.width});await pass(100);
    assert.equal(await guide(),'attack');
    await page.setViewportSize(start);await pass(100);
   }
   if(device==='keyboard'&&!i)await page.keyboard.down('z');
   else await move('z');
  }
  await expectMark('실전');await clear();
  await move('z');await wait();
  assert.equal(await board.getAttribute('data-link'),'parry-fast');
  // Shoot before the drone has locked, then deliberately miss a chance.
  await move('Space');await expectMark('다시');
  assert.equal(await count(),'0 / 2');
  assert.equal(await board.getAttribute('data-won'),'false');
  await move('z');await wait();await pass(2800);
  assert.equal(await board.getAttribute('data-settled'),'true');
  assert.match(await board.locator('#linkName').textContent(),/발사/);
  await move('z');await wait();
  for(let i=0;i<40&&await ranged.getAttribute('data-cut')!=='open';i++)await pass(40);
  assert.equal(await ranged.getAttribute('data-cut'),'open');
  assert.equal(await guide(),'');await pass(155);await move('Space');
  for(let i=0;i<2;i++){
   await expectMark('튕겨');
   for(let n=0;n<25&&await action.getAttribute('data-sweet')!=='on';n++)await pass(20);
   assert.equal(await action.getAttribute('data-sweet'),'on');
   await reaction(75);
   assert.equal(await action.getAttribute('data-sweet'),'on');
   await move('z');
  }
  await expectMark('협공');await clear();
  assert.match(await board.locator('#linkName').textContent(),/정타/);
  await move('z');await wait();
  assert.equal(await board.getAttribute('data-link'),'parry-cross');
  for(let i=0;i<48&&await ranged.getAttribute('data-cut')!=='open';i++)await pass(40);
  assert.equal(await ranged.getAttribute('data-cut'),'open');
  await pass(125);await move('Space');
  await expectMark('튕겨');await pass(200);await move('z');
  for(let i=0;i<58&&await board.getAttribute('data-evade')!=='now';i++)await pass(20);
  assert.equal(await board.getAttribute('data-evade'),'now',await board.innerText());
  await reaction(75);
  assert.equal(await board.getAttribute('data-evade'),'now');
  if(mobile)await swipe(['Shift','z']);
  else{await move('Shift');await move('z');}
  await expectMark('다시');await clear(3);
  assert.equal(await board.locator('#linkName').textContent(),'양쪽 명중!');
  await tap('#linkNext');await wait();
  assert.equal(await board.getAttribute('data-link'),'parry');
  assert.equal(await page.locator('#linkBack').innerText(),'복귀');
  await tap('#linkBack');
  await wait();assert.ok(await board.isHidden());assert.deepEqual(await read(),snapshot);
  await page.reload();await wait();
  assert.ok(await board.isHidden());assert.deepEqual(await read(),snapshot);
 },{save:first,tool:'staff'});
}

async function field(browser,device){
 await check(browser,device,{...first,p:{x:12,y:3}},async({page,tap,until,read})=>{
  const button=page.locator(['phone','short'].includes(device)?'#thumbRanged':'#ranged');
  await until(1100);
  assert.equal(await button.getAttribute('data-cut'),'open');
  await tap(1140,'shot');await tap(1760,'attack');await until(3150);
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
  for(const device of (process.env.G394_DEVICES||'keyboard,phone,short,pad').split(',')){
   await notebook(browser,device);
   await field(browser,device);
   console.log(device,'guided and full-speed interrupts, two misses, cross-counter, rollback, opening patrol and reload');
  }
 }finally{await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1;});
