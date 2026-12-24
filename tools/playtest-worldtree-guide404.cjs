// Start a source server and pass its URL. Compare what one held attack
// actually does to the advice shown in the same disposable campaign.
const {chromium}=require(process.env.PLAYWRIGHT_MODULE||'playwright');
const assert=require('node:assert/strict');
const {first,ifrit}=require('../test/fixtures/worldtree-g367-effects.json');
const {check}=require('./playtest-worldtree-g385.cjs');

async function guide(browser,device,boss){
 const save={...(boss?ifrit:first),face:'left'};
 if(boss)save.p={x:12,y:8};
 await check(browser,device,save,async({page,press,read,until})=>{
  const use=async selector=>{
   const el=page.locator(selector);
   await el.evaluate(b=>b.scrollIntoView({block:'nearest'}));
   const box=await el.boundingBox();
   assert.ok(box,selector);
   const coords=[box.x+box.width/2,box.y+box.height/2];
   if(device==='keyboard')await page.mouse.click(...coords);
   else await page.touchscreen.tap(...coords);
   await page.clock.fastForward(50);
  };
  await press(900,'attack');
  await press(1250,'attack','End');
  await until(1425);
  const end=await read();
  assert.equal(end.face,boss?'left':'down');
  await use('#journal');
  await use('[aria-controls=keys]');
  const text=selector=>page.locator(selector).textContent();
  const hasRow=name=>page.locator('#keys dt').evaluateAll((nodes,name)=>nodes.some(n=>n.textContent===name),name);
  const checkMode=async(auto,trigger)=>{
   assert.equal(await hasRow('도토리 연사'),!boss&&auto);
   assert.equal(await hasRow('도토리 받기'),!boss&&!auto);
   assert.equal(await hasRow('보스 조준'),boss);
   const help=await text('#acornKeys');
   assert.ok(help.includes(trigger),help);
   if(boss){
    assert.match(await text('#meleeHelp'),/보스전/);
    assert.match(await text('#holdHelp'),/일반전/);
    assert.match(help,/도토리가 나오지 않아요/);
   }else if(!auto)assert.match(help,/금빛 원/);
   assert.equal(help.includes('꾹'),!boss&&auto);
  };
  assert.equal(await page.locator('#attackRanges').getAttribute('aria-pressed'),'false');
  assert.match(await text('#meleeHelp'),boss?/보스전/:/가까운 적/);
  for(const [input,button] of [['gamepad','RT'],['keyboard','Space'],['touch','새총 숫자']]){
   await use('#keys [data-device='+input+']');
   await checkMode(true,button);
   for(const toggle of ['#holdLinks','#meleeAssist']){
    await use(toggle);
    assert.equal(await page.locator(toggle).getAttribute('aria-pressed'),'false');
    await checkMode(false,button);
    assert.equal(await page.locator('#keys [data-device][aria-pressed=true]').getAttribute('data-device'),input);
    await use(toggle);
    await checkMode(true,button);
   }
  }
  assert.deepEqual(await read(),end);
  if(!boss){
   async function reopen(){
    await page.reload();
    await page.locator('main[aria-busy=false]').waitFor({state:'attached'});
    await page.clock.fastForward(100);
    await use('#journal');await use('[aria-controls=keys]');
   }
   // Old devices had only a single sound switch. On the first separate
   // effects change, retain the initial music choice, even after a reload.
   const legacy=device==='short',explicit=device==='keyboard';
   if(legacy){
    await page.evaluate(()=>localStorage.setItem('worldtree-sfx','off'));
    await reopen();
   }
   if(explicit)await use('#music');
   const pressed=id=>page.locator(id).getAttribute('aria-pressed');
   assert.equal(await pressed('#music'),String(!legacy&&!explicit));
   assert.equal(await pressed('#sound'),String(!legacy));
   await use('#sound');
   await reopen();
   assert.equal(await pressed('#sound'),String(legacy));
   assert.equal(await pressed('#music'),String(!legacy&&!explicit));
   assert.deepEqual(await read(),end);
  }
 });
}
(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROMIUM_EXECUTABLE});
 try{
  for(const device of ['short','phone','keyboard']){
   await guide(browser,device,false);
   await guide(browser,device,true);
   console.log(device,'ordinary auto-facing, manual boss aim, hold switches and device instructions passed');
  }
 }finally{await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1;});
