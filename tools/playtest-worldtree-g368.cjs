// Run after npm start. Arguments are the candidate URL and, optionally, V367's URL.
// Three saves from the unmodified G367 keyboard route. A new context per visit
// keeps both user saves and preceding checks completely separate from this test.
const assert=require('node:assert/strict');
const path=require('node:path');
const fs=require('node:fs');
const {chromium}=require(process.env.PLAYWRIGHT_MODULE||'playwright');
const starts=require('../test/fixtures/worldtree-g367-effects.json');
const native=process.argv.includes('--native');
const storage='butter.elias-treasures.v1';
const sizes={pc:[952,652],portrait:[390,844],landscapeReduced:[844,390]};
const touchButtons={x:'#thumbUse',z:'#thumbAttack',v:'#thumbDash'};
const cases={
 first:{
  // 2 contacts, one drop, walk over it once.
  keys:[[300,'z'],[800,'z'],[1550,'ArrowDown']],end:3050,
  marks:[450,950,1250,1850],
  check({save,marks}){
   assert.equal(marks[1250].gold,0);
   assert.equal(marks[1850].gold,1);
   assert.deepEqual([save.hp,save.purse.gold,save.purse.stones],[5,1,8]);
   assert.deepEqual(save.purse.paid,['orchard-lookout']);
  }
 },
 ifrit:{
  // Take the first cleave, land a hit and dash out of the second cleave.
  keys:[[0,'ArrowUp',500],[600,'ArrowLeft',200],[900,'ArrowUp',200],
   [1200,'ArrowDown'],[1350,'ArrowRight'],[1750,'x'],[2050,'z',2150],
   [4350,'ArrowDown'],[4500,'v']],end:5750,
  marks:[1800,2133,2150,3800,4550,4950],
  check({save,marks}){
   assert.deepEqual([marks[2133].hp,marks[2150].hp,marks[4950].hp,save.hp],[6,5,5,5]);
   // The HUD counts quarter damage through the guard, including the last chip.
   assert.deepEqual([marks[1800].boss,marks[3800].boss,marks[4950].boss],[8,7,6.75]);
   assert.deepEqual(save.p,{x:10,y:13});
  }
 },
 glass2:{
  // The reflected ray branches at the prism. Each window reacts separately.
  keys:[[300,'x'],[650,'ArrowRight']],end:4050,
  marks:[1600,2200,2500,2550,2700],
  check({save,marks}){
   assert.deepEqual(marks[2500].glow,[false,false]);
   assert.deepEqual(marks[2550].glow,[true,false]);
   assert.deepEqual(marks[2700].glow,[true,true]);
   assert.equal(save.court.procession,true);
  }
 }
};

// Collect real frame intervals on a separate run. Screenshots and a synthetic
// clock are useful for checking contact frames but cannot establish frame rate.
const intervals=new Map();
async function measure(page){
 await page.evaluate(()=>new Promise(resolve=>{
  let warm=10;
  window.observedFrames=[];
  requestAnimationFrame(function record(t){
   if(--warm<=0)window.observedFrames.push(t);
   if(warm===0)resolve();
   requestAnimationFrame(record);
  });
 }));
}
async function collect(page,key){
 const frames=await page.evaluate(()=>window.observedFrames);
 assert.ok(frames.length>=2);
 if(!intervals.has(key))intervals.set(key,[]);
 for(let i=1;i<frames.length;i++)intervals.get(key).push(frames[i]-frames[i-1]);
}
function report(){
 for(const [key,times] of intervals){
  times.sort((a,b)=>a-b);
  const fps=times.length*1000/times.reduce((sum,t)=>sum+t,0);
  const p95=times[Math.ceil(.95*times.length)-1];
  console.log(key,{frames:times.length,fps:+fps.toFixed(2),p95:+p95.toFixed(2),
   over50:times.filter(t=>t>50.1).length,peak:+times.at(-1).toFixed(2)});
 }
}

async function replay(browser,base,build,mode,label){
 const scene=cases[label],mobile=mode!=='pc',[width,height]=sizes[mode];
 const deviceScaleFactor=mobile&&native?Number(process.env.G368_DPR||2):1;
 const page=await browser.newPage({viewport:{width,height},isMobile:mobile,hasTouch:mobile,deviceScaleFactor,
  reducedMotion:mode==='landscapeReduced'?'reduce':'no-preference'});
 const errors=[],sheets=new Set();
 page.on('pageerror',error=>errors.push(error.message));
 page.on('response',r=>{
  if(r.status()>=400)errors.push(r.status()+' '+r.url());
  if(/(swish357|grip352).*\/G\.png/.test(r.url()))sheets.add(r.url());
 });
 try{
  await page.addInitScript(([key,save])=>localStorage.setItem(key,JSON.stringify(save)),[storage,starts[label]]);
  if(!native){
   const epoch=Date.parse('2026-12-15T07:30:00Z');
   await page.clock.install({time:new Date(epoch)});
   await page.clock.pauseAt(new Date(epoch+1000));
  }
  await page.goto(new URL('worldtree.html?butter=G',base).href);
  await page.locator('main[aria-busy=false]').waitFor({state:'attached'});
  await page.evaluate(()=>document.fonts.ready);
  const cdp=await page.context().newCDPSession(page);
  if(native)await measure(page);
  else for(let i=0;i<4;i++)await page.clock.fastForward(50);
  const start=performance.now();
  const readSave=()=>page.evaluate(k=>JSON.parse(localStorage.getItem(k)),storage);
  const marks={};
  let frame=0,time=0;
  async function advance(to){
   if(native){
    const remaining=start+to-performance.now();
    if(remaining>0)await new Promise(resolve=>setTimeout(resolve,remaining));
    return;
   }
   while(time<to){
    const next=Math.round(1000*(++frame)/60);
    assert.ok(next<=to,'schedule input on a frame boundary');
    await page.clock.fastForward(next-time);
    time=next;
    if(!scene.marks.includes(time))continue;
    marks[time]=await page.evaluate(k=>{
     const saved=JSON.parse(localStorage.getItem(k));
     const value=selector=>Number(document.querySelector(selector).getAttribute('aria-valuenow'));
     return {hp:value('#hp'),boss:value('.bossHealth'),gold:saved.purse.gold,
      glow:[saved.court.east,saved.court.north]};
    },storage);
    if(process.env.G368_SHOTS)await page.screenshot({
     path:path.join(process.env.G368_SHOTS,[build,mode,label,time+'.png'].join('-'))
    });
   }
  }
  for(const [at,key,held=50] of scene.keys){
   await advance(at);
   if(mobile){
    const selector=touchButtons[key]||'[data-face='+key.slice(5).toLowerCase()+']';
    const rect=await page.locator(selector).boundingBox();
    assert.ok(rect?.width&&rect.height,'missing control '+selector);
    const x=rect.x+rect.width/2,y=rect.y+rect.height/2;
    await cdp.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{x,y,id:1}]});
   }else await page.keyboard.down(key);
   await advance(at+held);
   if(mobile)await cdp.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});
   else await page.keyboard.up(key);
  }
  await advance(scene.end);
  if(native)await collect(page,build+' '+mode+' @'+deviceScaleFactor);
  const save=await readSave();
  assert.deepEqual(errors,[]);
  assert.ok(sheets.size>=3,'G, steps and attack sheets');
  assert.equal(save.scene,starts[label].scene);
  if(!native)scene.check({save,marks});
  console.log(build,mode,label,'HP',save.hp,'gold',save.purse.gold);
  return {save,marks};
 }finally{await page.close();}
}

(async()=>{
 const [candidate='http://127.0.0.1:4173/',baseline]=process.argv.slice(2).filter(arg=>arg!=='--native');
 if(!native&&process.env.G368_SHOTS)fs.mkdirSync(process.env.G368_SHOTS,{recursive:true});
 const browser=await chromium.launch({executablePath:process.env.CHROMIUM_EXECUTABLE||undefined,
  args:['--disable-background-timer-throttling','--mute-audio']});
 try{
  const builds=baseline?[['before',baseline],['after',candidate]]:[['after',candidate]];
  for(let pass=0;pass<(native?2:1);pass++){
   for(const mode of Object.keys(sizes))for(const label of Object.keys(cases)){
    const results={};
    for(const [build,base] of builds)results[build]=await replay(browser,base,build,mode,label);
    if(!native&&baseline)assert.deepEqual(results.after,results.before,mode+' '+label+' changed the save or HUD timing');
   }
   builds.reverse();
  }
  if(native)report();
 }finally{await browser.close();}
})().catch(error=>{console.error(error);process.exitCode=1;});
