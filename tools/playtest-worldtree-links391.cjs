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
const padKeys={c:5,x:2,v:6,z:0,tray:3,left:14,right:15,up:12};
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
  // A WebView can deliver the touch events, but omit the pointer tool.
  // Keep the real browser click. Removing only the tool reproduces the
  // old silent taps on the four controls which opt in to early release.
  async function untyped(selector){
   const remove=await page.evaluateHandle(()=>{
    const types=['pointerdown','pointerup','pointermove','pointercancel'];
    const hide=e=>{
     if(e.pointerType==='touch')Object.defineProperty(e,'pointerType',{value:''});
    };
    for(const type of types)addEventListener(type,hide,true);
    return ()=>{for(const type of types)removeEventListener(type,hide,true);};
   });
   try{await choose(selector);}
   finally{await remove.evaluate(close=>close());await remove.dispose();}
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
  async function sweep(keys,samples=8,id=1,period=18){
   const points={};
   for(const key of keys){
    const rect=await page.locator(ids[key]).boundingBox();
    points[key]={x:rect.x+rect.width/2,y:rect.y+rect.height/2};
   }
   const send=(type,at)=>cdp.send('Input.dispatchTouchEvent',{type:'touch'+type,touchPoints:[{...at,id}]});
   await send('Start',points[keys[0]]);
   // Sample the space between buttons. Teleporting a pointer straight to
   // a button centre would miss any unintended dodge in the middle.
   for(let n=1;n<keys.length;n++){
    const a=points[keys[n-1]],b=points[keys[n]];
    for(let i=1;i<=samples;i++){
     await step(period);await send('Move',{x:a.x+(b.x-a.x)*i/samples,y:a.y+(b.y-a.y)*i/samples});
    }
   }
   await step(40);await send('End',points[keys.at(-1)]);
  }
  // Chromium can drop the compatibility click for the tap after a
  // flick. Deliver the real touch pair and simulate that missing click,
  // followed by a late compatibility click. It must be one action.
  async function afterFlick(selector){
   const skip=await page.evaluateHandle(()=>{
    const skip=e=>{if(e.isTrusted)e.stopImmediatePropagation();};
    window.addEventListener('click',skip,true);return skip;
   });
   try{await choose(selector);}
   finally{
    await page.evaluate(skip=>window.removeEventListener('click',skip,true),skip);
    await skip.dispose();
   }
   const done=selector==='#journal'?'#book[open]':selector==='#pairMode'?'#pairMode[aria-pressed=true]':'#linkDrill[data-started=false]';
   assert.ok(await page.locator(done).isVisible(),selector+' must activate even without a native click');
   await page.locator(selector).evaluate(el=>el.dispatchEvent(new MouseEvent('click',{detail:1,bubbles:true,cancelable:true})));
   await step(45);
   assert.ok(await page.locator(done).isVisible(),selector+' must ignore the delayed click');
  }
  async function pair(){
   const tray=page.locator('#quickGear');
   const open=async()=>{
    if(touch)await choose('#swap');else await press(pad?'tray':'Tab');
    assert.ok(await tray.isVisible());
    assert.ok(await tray.evaluate(el=>el.scrollWidth<=el.clientWidth+1),'equipment tray fits');
   };
   const mode=()=>touch?choose('#pairMode'):press(pad?'c':'q');
   const change=async(name,number,...arrows)=>{
    if(touch){
     if(!await tray.isVisible())await open();
     await choose('[data-relic="'+name+'"]');
    }else if(pad){
     if(!await tray.isVisible())await open();
     for(const turn of arrows)await press(turn);
     await press('z');
    }else await press(number);
    assert.ok(!await tray.isVisible(),'back in field');
   };
   await change('shroud','5','left');
   await open();if(touch)await afterFlick('#pairMode');else await mode();
   await capture(page,device+'-pair-select');
   assert.equal(await page.locator('#pairMode').getAttribute('aria-pressed'),'true');
   await change('rope','4','left');
   const pinned=await read();
   assert.deepEqual(pinned.quickPair,['shroud','rope']);
   assert.equal(pinned.equipped,'shroud');
   await open();
   assert.equal(await page.locator('#quickChoices [data-paired=true]').count(),2);
   await capture(page,device+'-pair-pinned');
   if(!pad&&!touch)await press('Escape');
   await change('staff','1','up','left');
   await change('bow','2','right');
   const third=await read();
   assert.equal(third.previous,'staff');assert.equal(third.equipped,'bow');
   await page.reload();await wait();
   assert.deepEqual((await read()).quickPair,pinned.quickPair);
   if(touch)assert.ok(await page.locator('#previousGear').evaluate(el=>{
    const r=el.getBoundingClientRect();
    return el.contains(document.elementFromPoint(r.left+r.width/2,r.top+r.height/2));
   }),'conversation prompt must not cover swap');
   await press('c');
   assert.equal((await read()).equipped,'shroud','one swap returns from puzzle tools');
   assert.ok(!(await read()).worn,'tap uses no treasure');
   await press(pad||touch?'c':'q');
   const swapped=await read();assert.equal(swapped.equipped,'rope');
   assert.deepEqual(swapped.quickPair,['rope','shroud']);
   await capture(page,device+'-pair-return');
   await change('staff','1','up');
   await change('bow','2','right');
   await open();if(touch)await untyped('#pairMode');else await mode();
   assert.ok(!('quickPair' in await read()),'clear persists before closing');
   await page.reload();await wait();await press('c');
   assert.equal((await read()).equipped,'staff','normal history restored');
   console.log(device,'pin, leave, reload, return, alternate and clear');
  }
  try{
   if(touch){
    await untyped('#journal');
    assert.ok(await page.locator('#book[open]').isVisible(),'journal without pointer type');
    await choose('[aria-controls=atlas]');await choose('#worldView');
    await untyped('#chartZoom');
    assert.equal(await page.locator('#chartZoom').getAttribute('aria-pressed'),'true');
    await choose('#chartZoom');
   }else await choose('#journal');
   await choose('[aria-controls="pack"]');await choose('[data-item="rope"]');
   assert.equal(await page.locator('#linkLesson button').count(),3);
   await capture(page,device+'-bag');
   const record=await read(),url=page.url();
   await choose('[data-lesson="drive"]');await wait();
   const drill=page.locator('#linkDrill');
   await step(1200);
   await page.evaluate(()=>{
    const c=document.querySelector('#field').getContext('2d'),draw=c.drawImage;
    window.paintTimes=new Set();
    c.drawImage=function(...args){
     window.paintTimes.add(performance.now());
     return draw.apply(this,args);
    };
   });
   const paints=()=>page.evaluate(()=>{
    const n=window.paintTimes.size;window.paintTimes.clear();return n;
   });
   for(const [id,keys] of Object.entries(lessons)){
    assert.equal(await drill.getAttribute('data-link'),id);
    assert.equal(await drill.getAttribute('data-started'),'false');
    await step(200);await paints();await step(480);
    assert.equal(await paints(),0,device+' '+id+' repainted while waiting');
    if(device==='phone'&&id==='drive'){
     const before=page.viewportSize();
     await page.setViewportSize({width:before.height,height:before.width});await step(160);
     assert.ok(await paints()>0,'rotate while reading the opener');
     assert.ok(await page.locator('#field').evaluate(c=>c.width>c.height));
     await page.setViewportSize(before);await step(160);
     assert.ok(await paints()>0,'rotate back');
    }
    await capture(page,device+'-'+id+'-start');
    assert.equal(await drill.getAttribute('data-won'),'false');
    if(id==='drive'){
     await press('z');await step(680);
     assert.equal(await drill.getAttribute('data-won'),'false');
     if(touch)await afterFlick('#linkRetry');else await choose('#linkRetry');
     await wait();
     assert.equal(await drill.getAttribute('data-started'),'false','retry after a fast flick');
    }
    for(const slide of touch&&id!=='light'?[false,true]:[false]){
     if(slide){
      if(id==='drive')await untyped('#linkRetry');else await choose('#linkRetry');
      await wait();assert.equal(await drill.getAttribute('data-started'),'false','retry before slide');
      if(id==='silk'){await press('x');await step(80);await sweep('cxz');}
      else await sweep(keys);
     }else{
      for(const key of keys){
       await press(key);
       if(id==='light'&&key==='x')await step(3200);
       else await step(65);
      }
     }
     await step(1180);
     assert.ok(await paints()>0,device+' '+id+' failed to resume drawing');
     assert.equal(await drill.getAttribute('data-won'),'true',device+' '+id+' '+(slide?'slide':'tap'));
     assert.deepEqual(await read(),record,'no practice writes to campaign');
     console.log(device,id,slide?'slide':'tap',await page.locator('#linkCount').textContent());
    }
    if(touch&&['drive','shade','reel'].includes(id)){
     await choose('#linkRetry');await wait();
     await sweep(keys,8,1,38);await step(1280);
     assert.equal(await page.locator('#quickGear').isVisible(),false);
     assert.equal(await drill.getAttribute('data-won'),'true',device+' slow '+id);
     assert.equal(await page.locator('.thumb [data-held=true]').count(),0);
     assert.deepEqual(await read(),record);
    }
    if(touch&&id==='silk'){
     // One move can span both the tool and the attack target on a busy phone.
     await choose('#linkRetry');await wait();await press('x');await sweep('cz',1);await step(1200);
     assert.equal(await drill.getAttribute('data-won'),'true','sparse swipe');
    }
    if(id==='silk'&&pad){
     await choose('#linkRetry');await wait();
     await press('x');
     for(const pressed of [true,false]){
      await page.evaluate(on=>{
       for(const id of [2,5])navigator.getGamepads()[0].buttons[id].pressed=on;
      },pressed);
      await step(40);
     }
     await press('z');await step(1200);
     assert.equal(await drill.getAttribute('data-won'),'true','RB and X on the same frame');
    }
    if(id==='silk'&&touch){
     await choose('#linkRetry');await wait();
     const r=await page.locator('[data-face=left]').boundingBox();
     const walk=type=>cdp.send('Input.dispatchTouchEvent',{type:'touch'+type,
      touchPoints:[{id:1,x:r.x+r.width/2,y:r.y+r.height/2}]});
     await walk('Start');await step(20);
     await sweep('x',1,2);await sweep('cxz',3,2);
     assert.equal(await page.locator('.pad').getAttribute('data-direction'),'left');
     await walk('End');await step(1200);
     assert.equal(await drill.getAttribute('data-won'),'true','walking two-thumb swipe');
     assert.equal(await page.locator('.thumb [data-held=true]').count(),0);
    }
    await capture(page,device+'-'+id+'-won');
    if(id==='silk'){
     assert.equal(await page.locator('#linkName').textContent(),'그늘 매듭 성공');
     const count=await page.locator('#linkCount').textContent();
     await choose('#linkRetry');await wait();
     if(touch){await press('x');await sweep('cxvz');}
     else for(const key of 'xcxvz')await press(key);
     await step(1160);
     assert.equal(await drill.getAttribute('data-won'),'true');
     assert.equal(await page.locator('#linkName').textContent(),'매듭 + 몰아베기');
     const recap=page.locator('#linkSteps kbd[data-step=done]');
     assert.equal(await recap.count(),5);
     assert.equal(await recap.nth(3).textContent(),touch?'돌진':pad?'LT':'V');
     assert.equal(await page.locator('#linkCount').textContent(),count);
     assert.deepEqual(await read(),record);
     await capture(page,device+'-silk-drive');
    }
    if(id!=='wind'){await choose('#linkNext');await wait();}
   }
   assert.equal(await page.locator('#linkCount').textContent(),'6 / 6');
   if(await page.locator('#linkBack').isVisible())await choose('#linkBack');
   else{
    if(touch)await afterFlick('#journal');else await choose('#journal');
    await choose('#rehearse');
   }
   await wait();
   assert.equal(page.url(),url);assert.equal(await drill.isVisible(),false);
   assert.deepEqual(await read(),record,'campaign recovered in place');
   await choose('#journal');await choose('[aria-controls="pack"]');await choose('[data-item="shroud"]');
   await choose('[data-lesson="shade"]');await wait();
   await press('x');await press('v');await page.reload();await wait();
   assert.equal(await drill.isVisible(),false);assert.deepEqual(await read(),record,'reload resumes campaign');
   await pair();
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
