// Run against the candidate and optionally an older server. Both builds get
// the same disposable expedition, clock, camera sizes and real inputs.
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const {chromium}=require(process.env.PLAYWRIGHT_MODULE||'playwright');
const {glass2}=require('../test/fixtures/worldtree-g367-effects.json');

const save='butter.elias-treasures.v1',shots=process.env.G370_SHOTS;
const start={...glass2,scene:'secretShroud',face:'down',p:{x:10,y:13},checkpoint:{x:12,y:13},
 equipped:'shroud',worn:false,lanternOn:false,upgrades:[],
 secrets:{...glass2.secrets,found:['shroud'],quiet:0}};
const screens={landscape:[844,322],portrait:[390,844],pc:[952,652]};
async function play(browser,base,build,mode,uncovered=false){
 const [width,height]=screens[mode],mobile=mode!=='pc';
 const context=await browser.newContext({viewport:{width,height},isMobile:mobile,hasTouch:mobile,
  deviceScaleFactor:mobile?1.5:1,reducedMotion:mode==='portrait'?'reduce':'no-preference'});
 try{
  const page=await context.newPage(),errors=[],states={};
  const dev=mobile&&await context.newCDPSession(page);
  page.on('response',r=>{if(r.status()>=400)errors.push(r.url());});
  page.on('pageerror',e=>errors.push(String(e)));
  const epoch=Date.parse('2026-12-15T00:30:00Z');
  await page.clock.install({time:new Date(epoch)});
  await page.clock.pauseAt(new Date(epoch+1000));
  await page.addInitScript(({save,start})=>{
   if(!localStorage.getItem(save))localStorage.setItem(save,JSON.stringify(start));
  },{save,start});
  async function wait(ms){
   while(ms>0){
    const n=Math.min(ms,40);await page.clock.fastForward(n);ms-=n;
   }
  }
  async function ready(){
   await page.locator('main[aria-busy=false]').waitFor({state:'attached'});
   await page.evaluate(()=>document.fonts.ready);await wait(500);
  }
  async function press(key,duration=32){
   if(mobile){
    const selector=key==='x'?'#thumbUse':'[data-face='+key.slice(5).toLowerCase()+']';
    const r=await page.locator(selector).boundingBox();
    await dev.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{x:r.x+r.width/2,y:r.y+r.height/2}]});
   }else await page.keyboard.down(key);
   await wait(duration);
   if(mobile)await dev.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});
   else await page.keyboard.up(key);
   await wait(240);
  }
  async function move(keys){
   for(const key of keys)await press(({u:'ArrowUp',r:'ArrowRight',l:'ArrowLeft'})[key]);
  }
  async function check(label,x,y,mask){
   const s=await page.evaluate(k=>JSON.parse(localStorage.getItem(k)),save);
   assert.deepEqual(errors,[]);
   assert.deepEqual([s.scene,s.p.x,s.p.y,s.secrets.quiet],['secretShroud',x,y,mask],mode+' '+label);
   if(shots){
    const file=[build,mode,uncovered?'caught':'covered',label].join('-')+'.png';
    await page.screenshot({path:path.join(shots,file)});
   }
   states[label]=s;return s;
  }
  await page.goto(new URL('worldtree.html?butter=G',base).href);
  await ready();await check('start',10,13,0);
  if(uncovered){
   await move('uuu');await wait(250);await check('caught',12,13,0);
   await wait(1200);await check('returned',12,13,0);
  }else{
   await press('x');assert.ok((await check('veil',10,13,0)).worn);
   // Cross in the gap between sweeps. A half-settled cloth cannot grant
   // the quiet bit, even though it already records the checkpoint.
   await wait(1750);await move('uuu');await wait(250);
   const partial=await check('partial',10,10,0);
   assert.deepEqual(partial.checkpoint,partial.p);
   await wait(620);const lit=await check('quiet',10,10,1);
   await page.reload();await ready();
   assert.deepEqual(await check('restored',10,10,1),lit);
   await wait(2720);await move('r');await check('lit',11,10,1);
   await move('ruuurr');await wait(820);await check('second',14,7,3);
   await wait(3350);await move('uuullll');await wait(820);await check('third',10,4,7);
   await move('uu');await check('through',10,2,7);
  }
  const shared={...states};
  if(build==='candidate'&&!uncovered){
   // Replay a real cloth save. Holding down through detection used to
   // take the stairs out of the room before the throw could finish.
   await page.evaluate(([key,lit])=>localStorage.setItem(key,JSON.stringify(lit)),[save,states.quiet]);
   await page.reload();await ready();
   assert.deepEqual(await check('sheltered',10,10,1),states.quiet);
   await wait(820);await press('ArrowDown',1100);
   const landed=await check('stairs',12,13,1);
   assert.deepEqual(landed.checkpoint,landed.p);
   assert.equal(landed.worn,false);assert.equal(landed.hp,states.quiet.hp);
   await page.reload();await ready();
   assert.deepEqual(await check('at-entry',12,13,1),landed);
   await press('ArrowUp');await check('retry',12,12,1);
  }
  console.log(build,mode,uncovered?'caught':'gate',Object.keys(states).length);
  return shared;
 }finally{await context.close();}
}
(async()=>{
 const [candidate='http://127.0.0.1:4173/',baseline]=process.argv.slice(2);
 if(shots)fs.mkdirSync(shots,{recursive:true});
 const browser=await chromium.launch({executablePath:process.env.CHROMIUM_EXECUTABLE||undefined,args:['--mute-audio']});
 try{
  for(const mode of Object.keys(screens))for(const off of mode==='landscape'?[false,true]:[false]){
   const actual=await play(browser,candidate,'candidate',mode,off);
   if(baseline)assert.deepEqual(actual,await play(browser,baseline,'baseline',mode,off));
  }
 }finally{await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1;});
