// Run against the source server after npm start. Watch the field canvas
// and the visible controls. All input and saved positions use g385's driver.
const assert=require('node:assert/strict');
const {chromium}=require(process.env.PLAYWRIGHT_MODULE||'playwright');
const {check}=require('./playtest-worldtree-g385.cjs');
const {first,ifrit}=require('../test/fixtures/worldtree-g367-effects.json');
const original=process.argv.includes('--v389');
const beforeReply=original||process.argv.includes('--v397');
const beforeAlert=beforeReply||process.argv.includes('--v400');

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

async function meter(page,boss=false){
 return page.locator(boss?'#bossStatus .bossHealth':'#hp .meter').evaluate(el=>{
  const meter=el.closest('[role=meter]');
  const bar=getComputedStyle(el,'::before');
  return {
   value:Number(meter.getAttribute('aria-valuenow')),
   loss:bar.content!=='none'&&+bar.opacity>0,
   start:parseFloat(el.style.getPropertyValue('--loss-start')),
   width:parseFloat(el.style.getPropertyValue('--loss-width')),
   fill:parseFloat(el.querySelector('i').style.width)
  };
 });
}
function checkLoss(m,from,to,total){
 assert.equal(m.value,to);
 assert.equal(m.loss,from!==to);
 assert.equal(m.fill,to/total*100);
 if(m.loss){
  assert.equal(m.start,m.fill);
  assert.equal(m.width,(from-to)/total*100);
 }
}

async function run(browser){
 await check(browser,'phone',first,async({page,tap,until,read})=>{
  const feedback=await watch(page,true);
  await tap(1350,'evade');await until(1550);
  const start=await feedback();offer(start,true);
  await page.evaluate(()=>{
   document.getElementById('journal').click();
   document.querySelector('[aria-controls=keys]').click();
   document.querySelector('#battleSignals summary').click();
   document.querySelector('#acornSignals summary').click();
  });
  let time=1550;
  for(const [width,height] of [[390,844],[568,320],[320,568],[844,390]]){
   await page.setViewportSize({width,height});await until(time+=150);
   const signals=id=>page.locator(id).evaluate(panel=>{
    const keys=panel.closest('#keys');
    const drawn=Array.from(panel.querySelectorAll('canvas'),c=>{
     const {data}=c.getContext('2d').getImageData(0,0,c.width,c.height);
     return !!c.getAttribute('aria-label')&&data.some((v,i)=>i%4===3&&v>0);
    });
    return {open:panel.open&&panel.clientHeight>0,count:panel.querySelectorAll('li').length,
     drawn,button:panel.querySelector('li span')?.textContent??null,
     fits:keys.scrollWidth<=keys.clientWidth+1&&panel.scrollWidth<=panel.clientWidth+1};
   });
   // V398 separates the warning, live step, confirmed counter and boss opening.
   const count=original?8:beforeReply?10:beforeAlert?14:15;
   assert.deepEqual(await signals('#battleSignals'),{open:true,count,drawn:Array(count-1).fill(true),button:'반격',fits:true});
   if(!original)assert.deepEqual(await page.locator('#battleSignals [data-signal]').evaluateAll(list=>
    list.map(c=>c.dataset.signal)),beforeReply?
     ['notice','rush','wake','slip','paw','last','opening','hit','block']:
     ['warm','evade','wake','slip','answer','notice',...(beforeAlert?[]:['attack']),'rush','paw','last','opening','crest','hit','block']);
   assert.deepEqual(await signals('#acornSignals'),{open:true,count:4,drawn:Array(beforeAlert?3:4).fill(true),button:beforeAlert?'끊기':null,fits:true});
   if(!beforeAlert)assert.deepEqual(await page.locator('#acornSignals [data-signal]').evaluateAll(list=>list.map(c=>c.dataset.signal)),['cut','pitch','sweet','turn']);
   for(const [name,button] of [['gamepad','RT'],['keyboard','Space'],['touch','새총 숫자']]){
    await page.locator('#keys [data-device='+name+']').evaluate(b=>b.click());
    assert.ok((await page.locator('#acornKeys').innerText()).includes(button));
    if(!beforeReply){
     const [dodge,reply]={gamepad:['오른쪽 스틱','A'],keyboard:['Shift','Z'],touch:['회피','쓸어내려요']}[name];
     assert.ok((await page.locator('#evadeKeys').innerText()).includes(dodge));
     assert.ok((await page.locator('#replyKeys').innerText()).includes(reply));
    }
   }
  }
  // Looking up a signal mid-fight must leave time to act on it.
  await page.clock.fastForward(10000);
  const paused=await feedback();offer(paused,true);assert.equal(paused.wait,start.wait);
  await page.evaluate(()=>document.getElementById('closeBook').click());
  await until(time+50);offer(await feedback(),true);
  await tap(time+175,'attack');await tap(time+575,'down');await until(time+1200);
  const result=await read();
  assert.equal(result.hp,first.hp);assert.equal(result.purse.gold,1);
  console.log('illustrated combat guide fits both orientations and preserves the counter');
 });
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
  // A delayed slide can arrive after the real dodge. The offer is valid
  // while the thumb is still over evade, and spent as soon as it crosses.
  if(mobile)await check(browser,device,first,async({page,press,tap,until,read})=>{
   const feedback=await watch(page,true);
   await press(1350,'evade');await until(1550);offer(await feedback(),true);
   await press(1600,'attack','Move');await until(1650);offer(await feedback(),false);
   await press(1675,'attack','End');await until(1850);offer(await feedback(),false);
   await tap(2100,'down');await until(2700);
   const saved=await read();
   assert.equal(saved.hp,first.hp);assert.equal(saved.purse.gold,1);
  });
  await check(browser,device,first,async({page,tap,until,read})=>{
   const feedback=await watch(page,mobile);
   await tap(875,'evade');await until(1550);
   checkLoss(await meter(page),first.hp,first.hp-1,first.hp);
   await until(1850);checkLoss(await meter(page),first.hp-1,first.hp-1,first.hp);
   const hit=await feedback();offer(hit,false);assert.equal(hit.count,0);assert.equal(hit.offered,false);
   assert.equal((await read()).hp,first.hp-1);
  });
  console.log(device,'early miss, successful slip, offer and consumed counter OK');
  // Previously the earlier chip could eat the riposte. Both closely
  // spaced input sequences now earn a heart on the guard.
  if(device!=='pad')for(const start of [1850,1825]){
   await check(browser,device,ifrit,async({page,tap,counter,until,read})=>{
    checkLoss(await meter(page,true),8,8,8);
    await tap(0,'up',500);await tap(600,'left',200);await tap(900,'up',200);
    await tap(1200,'down');await tap(1350,'right');await tap(start,'attack',50);
    await until(2025);checkLoss(await meter(page,true),8,7.75,8);
    await counter(2075);await until(2425);
    const end=beforeReply?(start===1850?7.75:7.5):6.75;
    checkLoss(await meter(page,true),7.75,end,8);
    await until(2875);checkLoss(await meter(page,true),end,end,8);
    assert.equal((await read()).hp,ifrit.hp);
   });
   console.log(device,'Ifrit',start,beforeReply?'legacy guard':'reply');
  }
 }
}
if(require.main===module)(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROMIUM_EXECUTABLE||undefined});
 try{await run(browser);}finally{await browser.close();}
})().catch(error=>{console.error(error);process.exitCode=1;});
