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
  assert.equal(end.purse.gold,prior?0:1);
 });
}

const orchard={...first,p:{x:6,y:10},face:'right',hp:4};
async function receipt(page,amounts){
 const row=await page.locator('#fieldNotice').evaluate(el=>{
  const rect=el.getBoundingClientRect();
  const visible=el=>el.offsetWidth&&getComputedStyle(el).visibility==='visible';
  const covered=[...document.querySelectorAll('.hud,.thumb,.pad,.start,#inspect,#speech')].some(item=>{
   const b=item.getBoundingClientRect();
   return visible(item)&&b.x<rect.right&&rect.x<b.right&&b.y<rect.bottom&&rect.y<b.bottom;
  });
  const paid=[...el.querySelectorAll('[data-pay]')].filter(visible);
  return {amounts:paid.map(part=>[part.dataset.pay,part.textContent]),
   visible:visible(el),covered,overflow:el.scrollWidth>el.clientWidth+1,
   label:el.querySelector('[data-notice-body]').textContent,
   box:[rect.x,rect.y,rect.height]};
 });
 assert.ok(row.visible);assert.ok(!row.covered&&!row.overflow);
 assert.deepEqual(row.amounts,[['gold','+'+amounts[0]],['health','+1'],['ammo','+'+amounts[1]]]);
 assert.equal(row.label,'골드 +'+amounts[0]+' · 사탕으로 체력 +1 · 짱돌 +'+amounts[1]);
 return row.box;
}

async function bank(browser,device,hold){
 await check(browser,device,orchard,async({press,tap,until,read,page})=>{
  await press(1210,'attack','Start');
  if(!hold)await press(1280,'attack','End');
  await until(1770);
  const before=await read();
  assert.equal(before.purse.gold,0);
  assert.deepEqual(before.cleared,['orchard-run']);
  if(!hold)await tap(1890,'attack',90);
  if(hold&&!prior){
   await until(2270);const before=await receipt(page,[1,2]);
   await until(2900);const after=await receipt(page,[4,6]);
   assert.ok(after.every((v,i)=>Math.abs(v-before[i])<=2),device+' receipt jumped');
  }
  if(hold)await press(3490,'attack','End');
  await until(3860);
  const s=await read();
  console.log(device,hold?'return':'pursue',s.p,s.hp,s.purse.gold,s.cleared);
  const held=prior?['orchard-run','fruit-fork','fruit-pit']:['orchard-run','fruit-pit','fruit-fork'];
  const taps=prior?['orchard-run']:['orchard-run','fruit-pit'];
  assert.deepEqual(s.cleared,hold?held:taps);
  assert.deepEqual(s.p,hold||prior?orchard.p:{x:7,y:10});
  if(!prior||hold)assert.equal(s.hp,prior?3:5);
  const gold=prior?(hold?3:0):(hold?4:3);
  assert.equal(s.purse.gold,gold);
  assert.equal(s.purse.stones,orchard.purse.stones+2*s.purse.paid.length);
  assert.equal(s.purse.drops.length,prior?1:0);
 });
}

(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROMIUM_EXECUTABLE||undefined});
 try{
  for(const device of ['phone','short','keyboard','pad']){
   await bend(browser,device);
   await bank(browser,device,true);await bank(browser,device,false);
  }
 }finally{await browser.close();}
})().catch(error=>{console.error(error);process.exitCode=1;});
