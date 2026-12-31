// Run with node tools/playtest-worldtree-g373.cjs http://127.0.0.1:4173/
// Fresh contexts for the opening and for an earned G367 six-treasure save.
// All interaction after loading uses visible controls or keyboard input.
const {chromium}=require(process.env.PLAYWRIGHT_MODULE||'playwright');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const {glass2}=require('../test/fixtures/worldtree-g367-effects.json');
const saveKey='butter.elias-treasures.v1';
const url=new URL('worldtree.html?butter=G',process.argv[2]||'http://127.0.0.1:4173/');
const screens={pc:[952,652],phone:[390,844],wide:[844,322],small:[568,320],narrow:[320,568],tablet:[920,440]};
const shots=process.env.G373_SHOTS;
if(shots)fs.mkdirSync(shots,{recursive:true});

async function play(browser,name,old){
 const [width,height]=screens[name],touch=name!=='pc';
 const ctx=await browser.newContext({viewport:{width,height},hasTouch:touch,isMobile:touch,
  deviceScaleFactor:touch?1.5:1,reducedMotion:name==='small'?'reduce':'no-preference'});
 try{
  const page=await ctx.newPage(),errors=[];
  page.on('pageerror',e=>errors.push(e.message));
  page.on('response',r=>{if(r.status()>=400)errors.push(r.url());});
  if(old)await page.addInitScript(([key,seed])=>{
   if(!localStorage.getItem(key))localStorage.setItem(key,JSON.stringify(seed));
  },[saveKey,glass2]);
  const epoch=Date.parse('2026-12-16T00:00:00Z');
  await page.clock.install({time:new Date(epoch)});
  await page.clock.pauseAt(new Date(epoch+1000));
  async function tick(ms=160){
   for(let left=ms;left>0;left-=40)await page.clock.fastForward(Math.min(40,left));
  }
  async function ready(){
   await page.locator('main[aria-busy=false]').waitFor({state:'attached',timeout:20000});
   await page.evaluate(()=>document.fonts.ready);await tick();
  }
  const snap=async tag=>{
   if(shots)await page.screenshot({path:path.join(shots,name+'-'+tag+'.png')});
  };
  async function press(selector){
   const r=await page.locator(selector).boundingBox();
   assert.ok(r&&r.width&&r.height,name+' missing '+selector);
   const x=r.x+r.width/2,y=r.y+r.height/2;
   assert.ok(await page.evaluate(([x,y,sel])=>!!document.elementFromPoint(x,y)?.closest(sel),[x,y,selector]),name+' blocked '+selector);
   if(touch)await page.touchscreen.tap(x,y);
   else await page.mouse.click(x,y);
   await tick();
  }
  const state=()=>page.evaluate(k=>JSON.parse(localStorage.getItem(k)),saveKey);
  async function fits(id,allowScroll=false){
   const m=await page.locator(id).evaluate(n=>{
    const r=n.getBoundingClientRect();
    return [r.left,r.top,innerWidth-r.right,innerHeight-r.bottom,n.clientWidth-n.scrollWidth,n.clientHeight-n.scrollHeight];
   });
   assert.ok(m.slice(0,allowScroll?5:6).every(v=>v>=-1),name+' overflow in '+id+' '+m);
  }
  await page.goto(url.href);await ready();
  if(!old){
   let advanceCenter=null;
   for(let i=0;i<3;i++){
    assert.ok(await page.locator('#intro[open]').isVisible());
    assert.equal(await page.locator('.hud button:visible,.touch button:visible,#journal:visible').count(),0);
    assert.equal(await page.locator('#storyLeaves i.current').evaluate(n=>[...n.parentElement.children].indexOf(n)),i);
    await snap('story'+i);await fits('#intro');await fits('#introLine');
    const advance=await page.locator('#advance').boundingBox(),skip=await page.locator('#skip').boundingBox();
    assert.ok(advance.height>=44&&skip.height>=44&&skip.x+skip.width<advance.x,name+' separate tap targets');
    const point=[advance.x+advance.width/2,advance.y+advance.height/2];
    advanceCenter??=point;
    assert.ok(point.every((p,j)=>Math.abs(p-advanceCenter[j])<1),name+' shifted Next on page '+i);
    if(touch)await press('#advance');
    else {await page.keyboard.press('Enter');await tick();}
   }
   assert.equal((await state()).intro,3);
   assert.ok(await page.locator('#journal').isVisible());
  }else{
   assert.deepEqual((await state()).owned,glass2.owned);
   for(const id of ['notes','atlas','pack','keys']){
    await press(id==='notes'?'#journal':'#book [aria-controls='+id+']');
    assert.ok(await page.locator('#'+id).isVisible());
    await snap(id);await fits('#book',true);
   }
   await press('#closeBook');
   const image=sel=>page.locator(sel).evaluate(c=>c.toDataURL());
   const attack=await image('#staffIcon'),dash=await image('#dashIcon');
   const pictures=new Set([attack,dash]);
   for(const tool of glass2.owned){
    await press('#swap');await snap('tray');await fits('#quickGear');
    await press('#quickChoices [data-relic='+tool+']');
    assert.equal((await state()).equipped,tool);
    pictures.add(await image('#toolIcon'));
    if(tool==='staff'){
     const wasOn=(await state()).lanternOn;
     const thumb=await image('#thumbToolIcon');
     await press(touch?'#thumbUse':'#use');
     assert.equal((await state()).lanternOn,!wasOn);
     assert.notEqual(thumb,await image('#thumbToolIcon'));
     pictures.add(await image('#toolIcon'));
     await tick(400);await press('#lanternToggle');
     assert.equal((await state()).lanternOn,wasOn);
    }
    await snap(tool);
   }
   assert.equal(pictures.size,9);
   assert.equal(attack,await image('#staffIcon'));
   assert.equal(dash,await image('#dashIcon'));
   const before=await state();
   await page.reload();await ready();
   assert.deepEqual(await state(),before,name+' changed the expedition after reload');
  }
  assert.deepEqual(errors,[]);
  console.log(name,old?'G367 journal, 6 tools, 9 icons, reload':'3 opening pages','OK');
 }finally{await ctx.close();}
}
(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROMIUM_EXECUTABLE||undefined,args:['--mute-audio']});
 try{for(const s of Object.keys(screens))for(const old of [false,true])await play(browser,s,old);}
 finally{await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1;});
