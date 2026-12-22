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
 // These trials keep their thumb buttons in fixed positions. Take the
 // measurements before the first cue, outside the reaction window.
 const centres={};
 async function locate(keys){
  const positions=await page.evaluate(keys=>keys.map(key=>{
   const r=document.querySelector(key).getBoundingClientRect();
   return r.width&&r.height?{x:r.left+r.width/2,y:r.top+r.height/2}:null;
  }),keys);
  keys.forEach((key,i)=>{assert.ok(positions[i],key);centres[key]=positions[i];});
 }
 async function hold(selector,key,ms){
  if(mobile){
   if(!centres[selector])await locate([selector]);
   const {x,y}=centres[selector];
   await finger('Start',x,y);
  }else await page.keyboard.down(key);
  await page.waitForTimeout(ms);
  if(mobile)await finger('End');else await page.keyboard.up(key);
 }
 async function slide(buttons){
  const keys=buttons.map(id=>'#'+id);
  if(keys.some(key=>!centres[key]))await locate(keys);
  const at=keys.map(key=>centres[key]);
  await finger('Start',at[0].x,at[0].y);
  for(const [i,a] of at.slice(0,-1).entries()){
   const b=at[i+1];
   for(let j=1;j<=5;j++){
    await page.waitForTimeout(18);
    await finger('Move',a.x+(b.x-a.x)*j/5,a.y+(b.y-a.y)*j/5);
   }
  }
  await finger('End');
 }
 try{
  const combined=scene==='silk-drive',parry=scene.startsWith('parry-'),rally=scene==='rally'||scene==='cup';
  const chain=scene==='chain'||scene==='chain-fast'||scene==='chain-bat';
  await page.goto(base+'?scene='+(chain?'chain&trial=link-'+scene:parry?'parry&trial=link-'+scene:combined?'combo':scene));
  await ready();
  await page.evaluate(()=>document.fonts.ready);
  if(scene==='run'||scene==='watch'){
   const button=page.locator(scene==='run'?'#nextFight':'#watchGo');
   if(mobile)await button.tap();else await button.click();
   await ready();
  }
  if(mobile&&parry)await locate(['#thumbAttack','#thumbRanged','#thumbDodge']);
  if(mobile&&chain)await locate(['#thumbAttack']);
  if(mobile&&rally)await locate(['#thumbAttack','#thumbDash']);
  await page.evaluate(()=>new Promise(resolve=>{
   const button=document.querySelector('#attack');
   const drill=document.querySelector('#linkDrill:not([hidden])');
   const rally=drill?.dataset.link?.startsWith('rally'),parry=drill?.dataset.link?.startsWith('parry-');
   const chain=drill?.dataset.link?.startsWith('chain');
   const sample=window.playSample={frames:[],attacked:false,contacts:[]};
   function step(t){
    if(!window.playSample)return;
    sample.frames.push(t);
    if(drill){
     if(parry?document.getElementById('ranged').dataset.cut==='open':drill.dataset.started==='true')sample.opened??=t;
     if((parry||chain)&&Number(document.getElementById('linkCount').textContent.split('/')[0])>sample.contacts.length)sample.contacts.push(t);
     if(drill.dataset.won==='true')sample.hit??=t;
     // The cup recap repeats the three medals. Count only live contact slots.
     if(rally&&drill.querySelectorAll('#linkSteps [data-grade=clean]').length>sample.contacts.length)sample.contacts.push(t);
    }
    if(Number(button.style.getPropertyValue('--wait'))>0)sample.attacked=true;
    if(sample.frames.length===3)resolve();
    requestAnimationFrame(step);
   }
   requestAnimationFrame(step);
  }));
  if(chain){
   const bat=scene==='chain-bat';
   await hold('#thumbAttack','z',65);
   if(!bat){
    await page.waitForFunction(()=>document.getElementById('linkCount').textContent==='1 / 4',null,{timeout:2500});
    await page.waitForTimeout(145);
    await hold('#thumbAttack','z',65);
   }
   for(const mark of bat?['잇기','튕겨','튕겨']:['잇기','끝타']){
    await page.waitForFunction(mark=>{
     const {paw,volley}=document.getElementById('attack').dataset;
     return paw===mark||volley===mark;
    },mark,{timeout:3000});
    await page.waitForTimeout(mark==='튕겨'?250:130);
    await hold('#thumbAttack','z',65);
   }
   await page.locator('#linkDrill[data-won=true][data-settled=true]').waitFor({timeout:3500});
  }else if(parry){
   await page.waitForFunction(()=>document.getElementById('ranged').dataset.cut==='open',null,{timeout:2900});
   await hold('#thumbRanged','Space',60);
   for(let i=0;i<2;i++){
    if(i&&scene==='parry-cross'){
     await page.waitForFunction(()=>document.getElementById('linkDrill').dataset.evade==='now',null,{timeout:2100});
     if(mobile){await slide(['thumbDodge','thumbAttack']);continue;}
     await hold(null,'Shift',90);
    }else{
     await page.waitForFunction(()=>document.getElementById('attack').dataset.sweet==='on',null,{timeout:2000});
    }
    await hold('#thumbAttack','z',70);
   }
   await page.locator('#linkDrill[data-won=true][data-settled=true]').waitFor({timeout:3000});
  }else if(rally){
   await page.waitForTimeout(250);
   await hold('#thumbDash','v',90);await hold('#thumbAttack','z',70);
   for(const mark of ['튕겨','튕겨','홈런']){
    await page.waitForFunction(mark=>{
     const a=document.getElementById('attack');
     return a.dataset.volley===mark&&a.dataset.sweet==='on';
    },mark,{timeout:3500});
    await hold('#thumbAttack','z',70);
   }
   const board=page.locator('#linkDrill[data-link^=rally][data-settled=true]');
   await board.waitFor({timeout:3000});
   assert.equal(await board.locator('#linkSteps [data-grade=clean]').count(),3);
  }else if(scene==='combo'||combined){
   await page.waitForTimeout(250);
   await hold('#thumbUse','x',75);
   await page.waitForTimeout(130);
   if(mobile){
    const buttons=['previousGear','thumbUse','thumbAttack'];
    if(combined)buttons.splice(2,0,'thumbDash');
    await slide(buttons);
   }else{
    await page.keyboard.press('q');await hold(null,'x',65);
    if(combined)await hold(null,'v',75);
    await page.waitForTimeout(70);await hold(null,'z',85);
   }
   const result=page.locator('#linkDrill[data-link=silk][data-won=true]');
   await result.waitFor({timeout:4000});
   assert.equal(await result.getAttribute('data-combined'),String(combined));
   await page.waitForTimeout(1200);
  }else if(scene==='watch'){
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
  const {frames,attacked,opened,hit,contacts}=await page.evaluate(()=>{
   const result=window.playSample;delete window.playSample;return result;
  });
  if(scene==='watch')assert.match(await page.locator('#watchTitle').textContent(),/^성공/);
  else assert.ok(attacked,'No melee attack recorded in '+scene);
  assert.deepEqual(errors,[]);
  const gaps=frames.slice(1).map((t,i)=>t-frames[i]);
  const n=gaps.length,round=x=>Number(x.toFixed(1)),link={};
  if(chain||parry||rally||scene==='combo'||combined){
   assert.ok(opened<hit,'Missing practice start or confirmed contact');
   // Include the callback straddling each change, even when a slow
   // frame delayed the first visible update of the practice panel.
   const worst=t=>round(Math.max(...gaps.filter((_,i)=>frames[i+1]>=t-50&&frames[i]<t+180)));
   link.openMaxMs=worst(opened);
   link.hitMaxMs=worst(hit);
   if(chain||parry||rally){
    assert.equal(contacts.length,chain?4:parry?2:3);
    assert.equal(contacts.at(-1),hit);
    link.contactMaxMs=contacts.map(worst);
   }
  }
  const intervals=gaps.sort((a,b)=>a-b);
  const at=p=>round(intervals[Math.floor((n-1)*p)]);
  console.log(JSON.stringify({width,height,scene,n,fps:round(n*1000/(frames.at(-1)-frames[0])),
   medianMs:at(.5),p95Ms:at(.95),maxMs:at(1),over50_5ms:intervals.filter(ms=>ms>50.5).length,...link}));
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
   const cases=process.argv.slice(3);
   for(const scene of cases.length?cases:['first','chain-fast','chain-bat','parry-fast','parry-cross','rally','cup','combo','silk-drive','neti','run','watch']){
    await play(browser,base,scene,...screen);
   }
  }
 }finally{await browser?.close();server.close();server.closeAllConnections();}
})().catch(error=>{console.error(error);process.exitCode=1;});
