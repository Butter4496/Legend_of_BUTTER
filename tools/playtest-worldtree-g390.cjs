// Run against the source tree. All save data lives in disposable contexts.
// The field tests use the same real keyboard and touch paths as the campaign.
const assert=require('node:assert/strict');
const fs=require('node:fs');
const {chromium}=require(process.env.PLAYWRIGHT_MODULE||'playwright');
const {first}=require('../test/fixtures/worldtree-g367-effects.json');
const {check}=require('./playtest-worldtree-g385.cjs');
const shots=process.env.G390_SHOTS;
const devices=(process.env.G390_DEVICES||'phone,short,keyboard').split(',');
const neti={
 v:1,scene:'relic-bow-boss',p:{x:12,y:7},face:'right',owned:['staff','bow'],equipped:'bow',hp:5,expedition:{bloom:true},
 dungeons:{keys:['bow'],master:['bow'],earned:['bow'],seals:['bow-west','bow-practice','bow-passage','bow-relay','bow-east','bow-supplies']},
 relicBossHp:5,relicBossState:{v:1,id:'bow',hp:5,p:{x:9,y:6},face:'left',broken:3,baited:false,
  duel:{v:1,level:1,openLeft:4.647,returns:0,bound:false,reformLeft:0}}
};
async function snap(page,name){
 if(!shots)return;
 fs.mkdirSync(shots,{recursive:true});
 await page.screenshot({path:shots+'/'+name+'.png',scale:'css'});
}
async function touch(page,device,id){
 const b=page.locator(id);
 await b.evaluate(el=>el.scrollIntoView({block:'nearest',behavior:'instant'}));
 const r=await b.boundingBox();
 assert.ok(r,id);
 const xy=[r.x+r.width/2,r.y+r.height/2];
 if(device==='keyboard')await page.mouse.click(...xy);
 else{
  assert.ok(r.height>=42&&r.width>=42,id+' target');
  await page.touchscreen.tap(...xy);
 }
 await page.clock.fastForward(40);
}
async function netiRhythm(browser,device){
 for(const hold of [true,false])await check(browser,device,neti,async({page,press,tap,until,read})=>{
  const meter=page.locator('#bossStatus [role=meter]');
  await tap(0,'up');await tap(150,'left',200);await press(450,'attack');
  if(!hold){await press(500,'attack','End');await tap(825,'attack');}
  await until(1050);
  assert.equal(await meter.getAttribute('data-seal'),'open');
  assert.equal(await meter.getAttribute('aria-valuenow'),'4');
  await snap(page,device+'-open');
  await until(1400);
  assert.equal(await meter.getAttribute('aria-valuenow'),hold?'4':'3');
  if(hold){await press(1600,'attack','End');await until(1680);}
  assert.equal(await meter.getAttribute('data-seal'),'reform');
  assert.equal((await read()).relicBossHp,3);
  await snap(page,device+'-shield');
 });
 console.log(device,'two taps and held beats at the first seal');
}
async function buy(browser,device){
 await check(browser,device,first,async({page,tap,until,counter,read})=>{
  const hit=id=>touch(page,device,id);
  await counter(1350);await tap(1975,'down');await until(2500);
  const before=await read();assert.equal(before.purse.gold,1);
  await snap(page,device+'-coin');
  await hit('#journal');await hit('#bagButton');
  assert.ok(await page.locator('#charmBag').isVisible());
  await hit('[data-charm=knot]');assert.ok(await page.locator('#pinAction').isDisabled());
  await hit('[data-charm=bell]');
  await snap(page,device+'-pin');
  assert.deepEqual(await read(),before);
  await hit('#pinAction');const v=await read();
  assert.equal(v.purse.gold,0);assert.deepEqual(v.charms,{owned:['bell'],worn:'bell'});
  assert.deepEqual(v.p,before.p);assert.deepEqual(v.cleared,before.cleared);
  await hit('#unpin');assert.equal((await read()).charms.worn,null);
  await hit('#pinAction');assert.deepEqual(await read(),v);
  await hit('#pinAction');assert.ok(!await page.locator('#book').isVisible());
  await page.reload();await page.locator('main[aria-busy=false]').waitFor({state:'attached'});
  await page.clock.fastForward(180);
  const reloaded=await read();
  assert.deepEqual(reloaded.charms,v.charms);assert.equal(reloaded.purse.gold,0);
  assert.ok(await page.locator('#bagPin').isVisible());
  await hit('#journal');await hit('#bagButton');await hit('#bagBack');
  assert.ok(await page.locator('#book').isVisible());
  await hit('#closeBook');
 });
 console.log(device,'first coin, preview, buy, detach, wear for free and reload');
}
async function styles(browser,device){
 for(const pin of ['bell','knot','feather','candy']){
  const seed={...first,purse:{...first.purse,huntGold:19},charms:{owned:['bell','knot','feather','candy'],worn:pin,sweets:2},hp:4};
  if(pin==='knot')Object.assign(seed,{p:{x:8,y:10},face:'right'});
  await check(browser,device,seed,async({page,read,until,tap,counter})=>{
   if(pin==='knot'){
    await tap(100,'shot');await until(610);
    await snap(page,device+'-mark');
    await tap(650,'attack');await until(835);await snap(page,device+'-burst');
    await until(960);assert.ok((await read()).cleared.includes('fruit-pit'));
    return;
   }
   await counter(1350);await until(1940);
   const dodge=page.locator(device==='keyboard'?'#dodge':'#thumbDodge');
   assert.equal(await dodge.isEnabled(),pin==='feather');
   await snap(page,device+'-'+pin);
   await until(2200);
   const s=await read();
   assert.equal(s.purse.gold,pin==='bell'?1:0);
   assert.deepEqual(s.p,first.p);assert.equal(s.hp,4);
   if(pin==='candy'){
    assert.deepEqual(s.purse.treats,['orchard-lookout']);
    await tap(2290,'down');await until(2640);
    assert.equal((await read()).hp,5);assert.equal((await read()).charms.sweets,undefined);
   }
  });
 }
 console.log(device,'collection, sling into melee, counter recovery and healing');
}
async function padMenu(browser){
 await check(browser,'pad',{...first,purse:{...first.purse,huntGold:6,gold:6}},async({page,until,read})=>{
  let ms=200;
  async function press(i){
   for(const b of [true,false]){
    await page.evaluate(([i,v])=>{navigator.getGamepads()[0].buttons[i].pressed=v;},[i,b]);
    await until(ms+=100);
   }
  }
  await press(9);
  for(let i=0;i<9&&await page.evaluate(()=>document.activeElement.id!=='bagButton');i++)await press(13);
  assert.equal(await page.evaluate(()=>document.activeElement.id),'bagButton');
  await press(0);await press(15);await press(0);await press(0);
  assert.equal((await read()).charms.worn,'knot');assert.equal((await read()).purse.gold,2);
  await press(1);assert.ok(await page.locator('#book').isVisible());
  await press(1);assert.ok(!await page.locator('#book').isVisible());
 });
 console.log('controller menu worked without a pointer');
}
(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROMIUM_EXECUTABLE,args:['--mute-audio']});
 try{
  for(const device of devices){
   if(device==='pad'){await padMenu(browser);continue;}
   await netiRhythm(browser,device);await buy(browser,device);await styles(browser,device);
  }
  if(!process.env.G390_DEVICES)await padMenu(browser);
 }finally{await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1;});
