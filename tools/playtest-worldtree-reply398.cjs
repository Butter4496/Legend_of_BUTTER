// Compare G on disposable profiles. Uses only actual controls, saved
// campaign data and text painted on the canvas. Pass --v397 on the old build.
const {chromium}=require(process.env.PLAYWRIGHT_MODULE||'playwright');
const assert=require('node:assert/strict');
const {check}=require('./playtest-worldtree-g385.cjs');
const {first,ifrit}=require('../test/fixtures/worldtree-g367-effects.json');
const prior=process.argv.includes('--v397');

async function labels(page){
 await page.evaluate(()=>{
  const fill=CanvasRenderingContext2D.prototype.fillText,words=new Set();
  CanvasRenderingContext2D.prototype.fillText=function(word,...args){
   if(word==='회피'||word==='반격')words.add(word);
   return fill.call(this,word,...args);
  };
  window.replyWords=words;
 });
 return ()=>page.evaluate(()=>[...window.replyWords]);
}
async function orchard(browser,device){
 await check(browser,device,first,async({page,counter,read,until})=>{
  const words=await labels(page);
  await counter(1350);
  await until(1740);
  const struck=await read();
  assert.equal(struck.purse.gold,0);
  assert.ok(struck.purse.drops.some(([id])=>id==='orchard-lookout'));
  await until(2120);
  const paid=await read();
  assert.deepEqual(paid.p,first.p);assert.equal(paid.hp,first.hp);
  assert.equal(paid.purse.gold,prior?0:1);
  assert.equal(paid.purse.stones,first.purse.stones+(prior?0:2));
  assert.deepEqual(await words(),prior?['회피']:['회피','반격']);
  const button=device==='phone'||device==='short'?'#thumbAttack':'#attack';
  assert.equal(await page.locator(button).getAttribute('data-volley')||'',prior?'줍기':'');
  await until(3000);
  assert.equal((await read()).purse.gold,paid.purse.gold);
  console.log(device,'southwall',paid.purse.gold,paid.purse.stones);
 });
}
async function twinBarrels(browser,device){
 const save={...first,p:{x:6,y:10},face:'right',scene:'relic-bow-east',hp:2,
  equipped:'bow',owned:['staff','bow'],dungeons:{keys:['bow'],earned:['bow'],
   seals:['bow-west','bow-practice','bow-passage']}};
 await check(browser,device,save,async({page,counter,until,read})=>{
  const words=await labels(page);
  await counter(2000);
  assert.equal((await read()).hp,2);
  // The second barrel lands while the successful slip is still visible.
  await until(2375);
  const after=await read();
  assert.equal(after.scene,save.scene);assert.deepEqual(after.p,save.p);
  assert.deepEqual(await words(),['회피']);
  assert.equal(after.hp,prior?1:2);
  await until(2950);
  assert.equal((await read()).hp,after.hp);
  console.log(device,'twin barrels',after.hp);
 });
}
async function raider(browser,device){
 const save={...first,scene:'relic-rope-guard',p:{x:8,y:12},checkpoint:{x:8,y:12},face:'up',
  equipped:'sword',owned:['staff','bow','sword'],dungeons:{cleared:['bow','sword'],
   keys:['bow','sword','rope'],master:['bow','sword'],earned:['bow','sword'],seals:['rope-west']}};
 await check(browser,device,save,async({page,tap,press,until,read})=>{
  const words=await labels(page);
  const b=page.locator(device==='phone'||device==='short'?'#thumbDodge':'#dodge');
  const signal=async t=>{await until(t);return await b.getAttribute('data-approach')||'';};
  await tap(0,'right',200);await tap(300,'up',200);
  await press(600,'attack');
  // Staff interception is possible earlier. Do not spend the short dodge
  // on that tell. The raider is still planted for part of its strike.
  assert.equal(await signal(1400),'');
  assert.equal(await signal(1625),prior?'':'near');
  await press(1650,'attack','End');
  assert.equal(await signal(1750),prior?'':'now');
  await tap(1775,'evade');
  assert.equal(await signal(1825),'');
  await tap(1850,'attack',875);await until(3080);
  const state=await read();
  assert.equal(state.hp,first.hp);
  assert.deepEqual(state.p,{x:10,y:10});
  assert.deepEqual(await words(),prior?['회피']:['회피','반격']);
  if(!prior)assert.equal(state.purse.gold,first.purse.gold+2);
  console.log(device,'raider',state.hp,state.purse.gold);
 });
}
async function turnBack(browser,device){
 await check(browser,device,ifrit,async({page,tap,counter,read,until})=>{
  const words=await labels(page);
  await tap(0,'up',500);await tap(600,'left',200);await tap(900,'up',200);
  // Stop facing the exit. Dodge the blade from the right without
  // steering. The same thumb returns to Attack while still airborne.
  await tap(1200,'down');await counter(2000);await until(2600);
  const state=await read();
  assert.equal(state.hp,ifrit.hp);assert.deepEqual(state.p,{x:10,y:8});
  assert.equal(state.relicBossState.hp,prior?8:7);
  assert.equal(state.face,prior?'down':'right');
  assert.deepEqual(await words(),prior?['회피']:['회피','반격']);
  console.log(device,'turn-back',state.face,state.relicBossState.hp);
 });
}
async function cloak(browser,device){
 const save={...first,scene:'relic-shroud-boss',equipped:'shroud',face:'up',
  p:{x:12,y:13},checkpoint:{x:12,y:13},owned:['staff','bow','sword','rope','shroud'],
  relicBossState:{v:1,id:'shroud',p:{x:12,y:7},hp:5,face:'down'}};
 await check(browser,device,save,async({page,tap,press,until,read})=>{
  const words=await labels(page);
  await tap(0,'up',350);
  // Slip, return to the weapon, then reach X before the reply lands.
  if(device==='phone'||device==='short'){
   await press(2075,'evade');await press(2150,'attack','Move');
   await press(2225,'tool','Move');await press(2275,'tool','End');
  }else{
   await tap(2075,'evade');await tap(2150,'attack',75);await tap(2225,'tool');
  }
  await tap(2325,'right',325);await until(3625);
  const state=await read();
  assert.equal(state.hp,first.hp);assert.deepEqual(state.p,{x:14,y:10});
  assert.equal(state.worn,!prior);
  if(!prior){
   assert.equal(state.relicBossState.hp,4);
   assert.deepEqual(await words(),['회피','반격']);
  }
  console.log(device,'shroud',state.relicBossState.hp,state.worn);
 });
}
async function approach(tap){
 await tap(0,'up',500);await tap(600,'left',200);await tap(900,'up',200);
 await tap(1200,'down');await tap(1350,'right');
}
async function forge(browser,device,at){
 await check(browser,device,ifrit,async({page,tap,counter,read,until})=>{
  const words=await labels(page);
  await approach(tap);await tap(at,'attack',70);
  await counter(2070);await until(2730);
  const state=await read(),b=state.relicBossState;
  const remaining=b.hp-(b.duel.quarters||0)/4;
  console.log(device,'ifrit',at,remaining,await words());
  assert.equal(state.hp,ifrit.hp);assert.deepEqual(state.p,{x:10,y:8});
  assert.equal(b.duel.level,1);assert.equal(b.duel.openLeft,0);
  assert.deepEqual(await words(),prior?['회피']:['회피','반격']);
  if(prior)assert.ok(remaining===7.5||remaining===7.75);
  else assert.equal(remaining,6.75);
 });
}
// Keep the same physical thumb down. A 43 CSS-pixel stroke goes only
// halfway between the two centres. Each return is a deliberate input.
async function stroke(browser,device,back){
 await check(browser,device,ifrit,async({page,tap,read,until})=>{
  const words=await labels(page);
  await approach(tap);
  const cdp=await page.context().newCDPSession(page);
  const r=await page.locator('#thumbAttack').boundingBox();
  async function finger(t,f,type='Move'){
   await until(t);
   const at={id:1,x:r.x+r.width/2-23*f,y:r.y+r.height/2-36*f};
   await cdp.send('Input.dispatchTouchEvent',{type:'touch'+type,touchPoints:type==='End'?[]:[at]});
  }
  async function turn(t){
   for(let i=1;i<=4;i++)await finger(t-80+20*i,i/4);
   if(back)for(let i=1;i<=8;i++)await finger(t+20*i,1-i/8);
  }
  await finger(1925,0,'Start');
  await turn(2070);
  if(!back)await finger(2130,1,'End');
  await until(2510);
  const state=await read(),b=state.relicBossState;
  assert.equal(state.hp,ifrit.hp-(prior?1:0));
  // The old stroke remains on Attack. The 2510 ms sample can fall on
  // either side of its second ordinary quarter hit, as in forge().
  const left=b.hp-(b.duel.quarters||0)/4;
  if(prior&&back)assert.ok(left===7.5||left===7.75);
  else assert.equal(left,back?6.75:7.75);
  assert.deepEqual(await words(),prior?[]:back?['회피','반격']:['회피']);
  if(back){
   const dodge=page.locator('#thumbDodge');
   for(const t of [3400,4820]){
    await until(t-130);assert.ok(await dodge.isEnabled());
    await turn(t);await until(t+220);
    assert.equal(await dodge.isDisabled(),!prior);
   }
   await finger(5200,0,'End');await until(5300);
  }
  assert.equal(await page.locator('.thumb button[data-held=true]').count(),0);
  assert.ok(await page.locator('#quickGear').isHidden());
  console.log(device,'single thumb',back?'return and repeat':'slip only',state.hp);
 });
}
(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROMIUM_EXECUTABLE||undefined});
 try{
  for(const device of ['phone','short','keyboard','pad']){
   if(device==='phone'||device==='short')for(const back of [true,false])await stroke(browser,device,back);
   await cloak(browser,device);
   await turnBack(browser,device);
   await raider(browser,device);
   await orchard(browser,device);
   await twinBarrels(browser,device);
   for(const at of [1840,1925])await forge(browser,device,at);
  }
 }finally{await browser.close();}
})().catch(error=>{console.error(error);process.exitCode=1;});
