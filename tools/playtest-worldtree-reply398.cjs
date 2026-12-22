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
async function forge(browser,device,at){
 await check(browser,device,ifrit,async({page,tap,counter,read,until})=>{
  const words=await labels(page);
  await tap(0,'up',500);await tap(600,'left',200);await tap(900,'up',200);
  await tap(1200,'down');await tap(1350,'right');await tap(at,'attack',70);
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
(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROMIUM_EXECUTABLE||undefined});
 try{
  for(const device of ['phone','short','keyboard','pad']){
   await orchard(browser,device);
   for(const at of [1840,1925])await forge(browser,device,at);
  }
 }finally{await browser.close();}
})().catch(error=>{console.error(error);process.exitCode=1;});
