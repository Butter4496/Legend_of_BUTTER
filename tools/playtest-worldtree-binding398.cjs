// Two planted sword replies with a walk through the page gap in between.
// Run against a local worldtree server. Each device has its own disposable slot.
const {chromium}=require(process.env.PLAYWRIGHT_MODULE||'playwright');
const assert=require('node:assert/strict');
const {check}=require('./playtest-worldtree-g385.cjs');
const {ifrit}=require('../test/fixtures/worldtree-g367-effects.json');
const leaf={...ifrit,hp:7,scene:'firstLeaf',p:{x:12,y:13},checkpoint:{x:12,y:13},face:'up',
 dungeons:{...ifrit.dungeons,cleared:['bow','sword']},
 water:{...ifrit.water,rubble:true},archive:{high:true,water:true,print:true,clasps:0,stair:false}};

async function binding(browser,device){
 await check(browser,device,leaf,async({page,tap,until,read})=>{
  const verify=async(ms,clasps,x,y)=>{
   await until(ms);
   const save=await read();
   assert.equal(save.archive.clasps,clasps,'bindings at '+ms);
   assert.deepEqual(save.p,{x,y});
   assert.equal(save.hp,leaf.hp);
  };
  await tap(0,'up',650);await tap(750,'left',500);
  await tap(2550,'evade',75);await tap(2625,'attack',75);
  await verify(2990,1,8,8);
  await tap(3025,'down',75);await tap(3225,'right',1100);
  await verify(5650,1,16,9);
  await tap(5825,'up',75);
  await tap(8150,'evade',75);await tap(8225,'attack',75);
  await verify(8675,3,16,8);
  await tap(8775,'down',350);await tap(9225,'right',500);await tap(9825,'down',800);
  await until(10950);
  await page.locator('main[aria-busy=false]').waitFor({state:'attached'});
  await until(12450);
  const saved=await read();
  assert.equal(saved.scene,'witchCourt');
  assert.equal(saved.archive.clasps,3);assert.equal(saved.hp,leaf.hp);
  await page.reload();
  await page.locator('main[aria-busy=false]').waitFor({state:'attached'});
  await until(12800);
  const loaded=await read();
  assert.equal(loaded.archive.clasps,3);assert.equal(loaded.scene,saved.scene);
  console.log(device,'both bindings cut, crossed and reloaded at full health');
 });
}

(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROMIUM_EXECUTABLE||undefined});
 try{
  for(const device of ['keyboard','phone','short','pad'])await binding(browser,device);
 }finally{await browser.close();}
})().catch(error=>{console.error(error);process.exitCode=1;});
