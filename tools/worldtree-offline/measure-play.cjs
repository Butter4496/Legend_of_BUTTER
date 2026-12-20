// Run alone against a packaged build. Timings use the browser's own clock.
// These are callback intervals, not touchscreen latency or a hardware rating.
const assert=require('node:assert/strict');
const {once}=require('node:events');
const {chromium}=require('playwright');
const {createServer}=require('./serve.cjs');

async function play(browser,base,scene,width,height,mobile){
 const page=await browser.newPage({viewport:{width,height},hasTouch:mobile,isMobile:mobile,
  deviceScaleFactor:mobile?2:1,serviceWorkers:'block'});
 const errors=[];
 page.on('pageerror',e=>errors.push(e.message));
 const ready=()=>page.locator('main[aria-busy=false]').waitFor({state:'attached'});
 const cdp=mobile&&await page.context().newCDPSession(page);
 const finger=(type,x,y)=>cdp.send('Input.dispatchTouchEvent',{
  type:'touch'+type,touchPoints:type==='End'?[]:[{x,y,id:1}]
 });
 async function hold(selector,key,ms){
  if(mobile){
   const r=await page.locator(selector).boundingBox();
   assert.ok(r,selector);
   await finger('Start',r.x+r.width/2,r.y+r.height/2);
  }else await page.keyboard.down(key);
  await page.waitForTimeout(ms);
  if(mobile)await finger('End');else await page.keyboard.up(key);
 }
 try{
  await page.goto(base+'?scene='+scene);
  await ready();
  await page.evaluate(()=>document.fonts.ready);
  if(scene==='run'||scene==='watch'){
   const button=page.locator(scene==='run'?'#nextFight':'#watchGo');
   if(mobile)await button.tap();else await button.click();
   await ready();
  }
  await page.evaluate(()=>new Promise(resolve=>{
   const button=document.querySelector('#attack');
   const sample=window.playSample={frames:[],attacked:false};
   function step(t){
    if(!window.playSample)return;
    sample.frames.push(t);
    if(Number(button.style.getPropertyValue('--wait'))>0)sample.attacked=true;
    if(sample.frames.length===3)resolve();
    requestAnimationFrame(step);
   }
   requestAnimationFrame(step);
  }));
  if(scene==='watch'){
   await page.waitForTimeout(420);
   if(mobile){
    await finger('Start',width/2,height*.44);
    for(const y of [.454,.48,.53,.57]){
     await page.waitForTimeout(85);
     await finger('Move',width/2,height*y);
    }
    await finger('End');
   }else{
    await page.keyboard.down('f');await page.keyboard.down('ArrowDown');
    await page.waitForTimeout(410);await page.keyboard.up('f');await page.keyboard.up('ArrowDown');
   }
   await page.waitForTimeout(1800);
  }else{
   await page.waitForTimeout(scene==='first'?590:410);
   if(scene!=='first')await hold('[data-face=up]','ArrowUp',380);
   await hold('#thumbAttack','z',1850);
   await hold('#thumbDodge','Shift',76);
   await hold('#thumbAttack','z',1340);
   await page.waitForTimeout(200);
  }
  const {frames,attacked}=await page.evaluate(()=>{
   const result=window.playSample;delete window.playSample;return result;
  });
  if(scene==='watch')assert.match(await page.locator('#watchTitle').textContent(),/^성공/);
  else assert.ok(attacked,'No melee attack recorded in '+scene);
  assert.deepEqual(errors,[]);
  const intervals=frames.slice(1).map((t,i)=>t-frames[i]).sort((a,b)=>a-b);
  const n=intervals.length,round=x=>Number(x.toFixed(1));
  const at=p=>round(intervals[Math.floor((n-1)*p)]);
  console.log(JSON.stringify({width,height,scene,n,fps:round(n*1000/(frames.at(-1)-frames[0])),
   medianMs:at(.5),p95Ms:at(.95),maxMs:at(1),over50_5ms:intervals.filter(ms=>ms>50.5).length}));
 }finally{await page.close();}
}

(async()=>{
 assert.ok(process.argv[2],'Pass the directory produced by build.cjs');
 const server=createServer(process.argv[2]);
 let browser;
 try{
  server.listen(0,'127.0.0.1');await once(server,'listening');
  const base='http://127.0.0.1:'+server.address().port+'/worldtree.html';
  browser=await chromium.launch({executablePath:process.env.CHROMIUM_EXECUTABLE,args:['--mute-audio']});
  for(const screen of [[1120,720,false],[390,844,true],[844,390,true]]){
   for(const scene of ['first','neti','run','watch'])await play(browser,base,scene,...screen);
  }
 }finally{await browser?.close();server.close();server.closeAllConnections();}
})().catch(error=>{console.error(error);process.exitCode=1;});
