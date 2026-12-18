// Run against the source server after npm start. Watch the field canvas
// and the visible controls. All input and saved positions use g385's driver.
const assert=require('node:assert/strict');
const {chromium}=require(process.env.PLAYWRIGHT_MODULE||'playwright');
const {check}=require('./playtest-worldtree-g385.cjs');
const {first,ifrit}=require('../test/fixtures/worldtree-g367-effects.json');

async function watch(page,mobile){
 await page.evaluate(mobile=>{
  const canvas=document.getElementById('field'),c=canvas.getContext('2d');
  const attack=document.getElementById(mobile?'thumbAttack':'attack');
  const previous=c.fillText;
  const notices=[];
  c.fillText=function(text,x,y,...rest){
   if(text==='회피'){
    const {a,b,c,d,e,f}=this.getTransform();
    const u=(a*x+c*y+e)*canvas.clientWidth/canvas.width;
    const v=(b*x+d*y+f)*canvas.clientHeight/canvas.height;
    notices.push([u,v]);
   }
   return previous.call(this,text,x,y,...rest);
  };
  const ready=()=>attack.dataset.counter==='ready';
  const offers=[];
  new MutationObserver(()=>offers.push(ready())).observe(attack,{attributeFilter:['data-counter']});
  window.readFeedback=()=>({
   ready:ready(),offered:offers.includes(true),wait:Number(attack.style.getPropertyValue('--wait')),
   label:attack.getAttribute('aria-label'),text:mobile?document.getElementById('thumbAttackHint').textContent:
    getComputedStyle(attack,'::before').content,
   count:notices.length,clear:notices.every(([x,y])=>x>=12&&x<innerWidth-12&&y>=8&&y<innerHeight-8)
  });
 },mobile);
 return ()=>page.evaluate(()=>readFeedback());
}

function offer(state,ready){
 assert.equal(state.ready,ready);
 assert.equal(state.label.includes('반격'),ready);
 assert.equal(state.text.includes('반격'),ready);
 assert.ok(state.clear);
}

async function run(browser){
 for(const device of ['phone','short','keyboard','pad']){
  const mobile=device==='phone'||device==='short';
  await check(browser,device,first,async({page,tap,until,read})=>{
   const feedback=await watch(page,mobile);
   await tap(1350,'evade');
   const early=await feedback();offer(early,false);assert.equal(early.count,0);
   await until(1550);const open=await feedback();offer(open,true);assert.ok(open.count>0);
   // The last part of the 0.46s opportunity outlives the blue slip.
   await until(1900);const tail=await feedback();offer(tail,true);
   assert.ok(tail.wait>0&&tail.wait<open.wait);
   await until(2050);const closed=await feedback();offer(closed,false);
   assert.equal(closed.count,tail.count);
   const saved=await read();
   assert.equal(saved.hp,first.hp);assert.equal(saved.purse.gold,0);
  });
  await check(browser,device,first,async({page,tap,counter,until,read})=>{
   const feedback=await watch(page,mobile);
   await counter(1350);
   const spent=await feedback();offer(spent,false);
   assert.ok(spent.count>0);assert.equal(spent.offered,false);
   await tap(1975,'down');await until(2600);
   const saved=await read();
   assert.equal(saved.hp,first.hp);assert.equal(saved.purse.gold,1);
  });
  if(device!=='pad')await check(browser,device,first,async({page,tap,until,read})=>{
   const feedback=await watch(page,mobile);
   await tap(1350,'evade');await until(1550);offer(await feedback(),true);
   await tap(1725,'attack');offer(await feedback(),false);
   await until(1950);offer(await feedback(),false);
   assert.equal((await read()).hp,first.hp);
  });
  await check(browser,device,first,async({page,tap,until,read})=>{
   const feedback=await watch(page,mobile);
   await tap(875,'evade');await until(1800);
   const hit=await feedback();offer(hit,false);assert.equal(hit.count,0);assert.equal(hit.offered,false);
   assert.equal((await read()).hp,first.hp-1);
  });
  console.log(device,'early miss, successful slip, offer and consumed counter OK');
 }
}
if(require.main===module)(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROMIUM_EXECUTABLE||undefined});
 try{await run(browser);}finally{await browser.close();}
})().catch(error=>{console.error(error);process.exitCode=1;});
