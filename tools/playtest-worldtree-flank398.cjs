// Use the real control surface and a disposable G field save.
// Add --v397 for the identical route on the original build.
const {chromium}=require(process.env.PLAYWRIGHT_MODULE||'playwright');
const assert=require('node:assert/strict');
const {check}=require('./playtest-worldtree-g385.cjs');
const {first}=require('../test/fixtures/worldtree-g367-effects.json');
const prior=process.argv.includes('--v397');
const canal={...first,scene:'freightCut',p:{x:1,y:12},face:'right'};

async function bend(browser,device){
 await check(browser,device,canal,async({tap,press,until,read})=>{
  await tap(0,'right',500);await tap(600,'up',50);await tap(750,'right',50);
  await press(925,'attack','Start');
  await until(1230);
  const start=await read();
  assert.deepEqual(start.p,{x:6,y:11});assert.equal(start.face,'right');
  await until(1575);
  const turn=await read();
  assert.deepEqual(turn.p,start.p);
  assert.equal(turn.face,prior?'right':'up');
  await press(3275,'attack','End');await until(3500);
  const end=await read();
  console.log(device,'bend',end.p,end.face,end.hp,end.purse.gold,end.cleared);
  assert.deepEqual(end.p,start.p);
  assert.equal(end.hp,canal.hp-(prior?1:0));
  assert.equal(end.cleared.includes('ticket-thief'),!prior);
 });
}

(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROMIUM_EXECUTABLE||undefined});
 try{
  for(const device of ['phone','short','keyboard','pad'])await bend(browser,device);
 }finally{await browser.close();}
})().catch(error=>{console.error(error);process.exitCode=1;});
