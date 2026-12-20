// Run with Playwright against the source tree. All records are disposable.
const assert=require('node:assert/strict');
const fs=require('node:fs');
const {chromium}=require(process.env.PLAYWRIGHT_MODULE||'playwright');
const {check}=require('./playtest-worldtree-g385.cjs');
const home=require('../test/fixtures/worldtree-home390.json');
const shots=process.env.G391_SHOTS;
const devices=(process.env.G391_DEVICES||'phone,short,keyboard,pad').split(',');
const lessons={drive:'xvz',reel:'vxz',shade:'xvz',silk:'xcxz',light:'xz',wind:'vz'};
const ids={c:'#previousGear',x:'#thumbUse',v:'#thumbDash',z:'#thumbAttack'};
const padKeys={c:5,x:2,v:6,z:0};
async function capture(page,name){
 if(!shots)return;
 fs.mkdirSync(shots,{recursive:true});
 await page.screenshot({path:shots+'/'+name+'.png',scale:'css'});
}
async function play(browser,device){
 await check(browser,device,home,async({page,read})=>{
  const touch=device==='phone'||device==='short',pad=device==='pad';
  const cdp=touch&&await page.context().newCDPSession(page);
  const step=async ms=>{while(ms>0){const dt=Math.min(40,ms);await page.clock.fastForward(dt);ms-=dt;}};
  async function choose(selector){
   const el=page.locator(selector);
   await el.evaluate(e=>e.scrollIntoView({block:'nearest',behavior:'instant'}));
   const rect=await el.boundingBox();
   assert.ok(rect&&rect.height>=30,selector);
   const x=rect.x+rect.width/2,y=rect.y+rect.height/2;
   if(touch)await page.touchscreen.tap(x,y);
   else await page.mouse.click(x,y);
   await step(80);
  }
  async function wait(){
   await page.locator('main[aria-busy=false]').waitFor({state:'attached',timeout:8000});
   await step(100);
  }
  async function press(key){
   if(pad){
    for(const pressed of [true,false]){
     await page.evaluate(([id,down])=>{navigator.getGamepads()[0].buttons[id].pressed=down;},[padKeys[key],pressed]);
     await step(40);
    }
   }else if(touch)await choose(ids[key]);
   else{await page.keyboard.press(key);await step(80);}
  }
  async function sweep(keys){
   const points={};
   for(const key of keys){
    const rect=await page.locator(ids[key]).boundingBox();
    points[key]={x:rect.x+rect.width/2,y:rect.y+rect.height/2};
   }
   const send=(type,at)=>cdp.send('Input.dispatchTouchEvent',{type:'touch'+type,touchPoints:[{...at,id:1}]});
   await send('Start',points[keys[0]]);
   // Sample the space between buttons. Teleporting a pointer straight to
   // a button centre would miss any unintended dodge in the middle.
   for(let n=1;n<keys.length;n++){
    const a=points[keys[n-1]],b=points[keys[n]];
    for(let i=1;i<=8;i++){
     await step(18);await send('Move',{x:a.x+(b.x-a.x)*i/8,y:a.y+(b.y-a.y)*i/8});
    }
   }
   await step(40);await send('End',points[keys.at(-1)]);
  }
  try{
   await choose('#journal');await choose('[aria-controls="pack"]');await choose('[data-item="rope"]');
   assert.equal(await page.locator('#linkLesson button').count(),3);
   await capture(page,device+'-bag');
   const record=await read(),url=page.url();
   await choose('[data-lesson="drive"]');await wait();
   const drill=page.locator('#linkDrill');
   for(const [id,keys] of Object.entries(lessons)){
    assert.equal(await drill.getAttribute('data-link'),id);
    assert.equal(await drill.getAttribute('data-started'),'false');
    await capture(page,device+'-'+id+'-start');
    assert.equal(await drill.getAttribute('data-won'),'false');
    if(id==='drive'){
     await press('z');await step(680);
     assert.equal(await drill.getAttribute('data-won'),'false');
     await choose('#linkRetry');await wait();
    }
    for(const slide of touch&&!['silk','light'].includes(id)?[false,true]:[false]){
     if(slide){
      await choose('#linkRetry');await wait();await sweep(keys);
     }else{
      for(const key of keys){
       await press(key);
       if(id==='light'&&key==='x')await step(3200);
       else await step(65);
      }
     }
     await step(1180);
     assert.equal(await drill.getAttribute('data-won'),'true',device+' '+id+' '+(slide?'slide':'tap'));
     assert.deepEqual(await read(),record,'no practice writes to campaign');
     console.log(device,id,slide?'slide':'tap',await page.locator('#linkCount').textContent());
    }
    await capture(page,device+'-'+id+'-won');
    if(id!=='wind'){await choose('#linkNext');await wait();}
   }
   assert.equal(await page.locator('#linkCount').textContent(),'6 / 6');
   if(await page.locator('#linkBack').isVisible())await choose('#linkBack');
   else{await choose('#journal');await choose('#rehearse');}
   await wait();
   assert.equal(page.url(),url);assert.equal(await drill.isVisible(),false);
   assert.deepEqual(await read(),record,'campaign recovered in place');
   await choose('#journal');await choose('[aria-controls="pack"]');await choose('[data-item="shroud"]');
   await choose('[data-lesson="shade"]');await wait();
   await press('x');await press('v');await page.reload();await wait();
   assert.equal(await drill.isVisible(),false);assert.deepEqual(await read(),record,'reload resumes campaign');
  }catch(err){
   await capture(page,device+'-error');throw err;
  }
 });
}
(async()=>{
 const browser=await chromium.launch({headless:true,executablePath:process.env.CHROMIUM_EXECUTABLE||undefined,args:['--no-sandbox']});
 try{for(const device of devices)await play(browser,device);}
 finally{await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1;});
