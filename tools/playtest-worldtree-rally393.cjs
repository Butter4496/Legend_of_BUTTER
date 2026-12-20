// Play from the actual backpack. Local storage belongs only to this page.
const assert=require('node:assert/strict');
const {chromium}=require(process.env.PLAYWRIGHT_MODULE||'playwright');
const {check}=require('./playtest-worldtree-g385.cjs');
const home=require('../test/fixtures/worldtree-home390.json');
const targets={Shift:'#thumbDodge',Space:'#thumbRanged',z:'#thumbAttack',x:'#thumbUse',c:'#previousGear',v:'#thumbDash'};
const padKeys={Shift:11,Space:7,z:0,x:2,c:5,v:6};

async function fromBackpack(browser,device,run,{save=home,tool='bow'}={}){
 await check(browser,device,save,async({page,read})=>{
  const mobile=['phone','short'].includes(device),pad=device==='pad';
  const cdp=mobile&&await page.context().newCDPSession(page);
  const action=page.locator(mobile?'#thumbAttack':'#attack'),board=page.locator('#linkDrill');
  async function pass(ms){
   while(ms>0){const n=Math.min(40,ms);await page.clock.fastForward(n);ms-=n;}
  }
  // Replay the longest observed desktop frame gap as one delayed paint,
  // not as ~25 ordinary game steps. The next input still uses the live UI.
  async function reaction(ms){
   if(process.env.G394_STALL!=='1')return pass(ms);
   await page.evaluate(()=>{
    const at=performance.now();
    window.reactionGap=null;
    requestAnimationFrame(t=>{window.reactionGap=t-at;});
   });
   await page.clock.fastForward(417);
   const elapsed=await page.evaluate(()=>window.reactionGap);
   assert.ok(elapsed>=400&&elapsed<=418,'Expected one delayed animation frame, got '+elapsed);
  }
  async function wait(){
   await page.locator('main[aria-busy=false]').waitFor({state:'attached',timeout:10000});
   await pass(120);
  }
  async function centre(selector){
   const el=page.locator(selector);
   const book=await el.evaluate(b=>{
    b.scrollIntoView({block:'nearest',behavior:'instant'});
    return !!b.closest('#book');
   });
   if(book)await pass(40);
   const r=await el.boundingBox();
   assert.ok(r&&r.width>0&&r.height>=30,selector);
   return {x:r.x+r.width/2,y:r.y+r.height/2};
  }
  async function tap(selector){
   const {x,y}=await centre(selector);
   if(mobile)await page.touchscreen.tap(x,y);else await page.mouse.click(x,y);
   await pass(80);
  }
  async function move(k){
   if(mobile)await tap(targets[k]);
   else if(pad){
    for(const down of [true,false]){
     await page.evaluate(([button,value])=>{navigator.getGamepads()[0].buttons[button].pressed=value;},[padKeys[k],down]);
     await pass(40);
    }
   }else{await page.keyboard.press(k);await pass(80);}
  }
  async function swipe(keys){
   let at=await centre(targets[keys[0]]);
   const send=(type,p)=>cdp.send('Input.dispatchTouchEvent',{type:'touch'+type,touchPoints:[{...p,id:1}]});
   await send('Start',at);
   for(const k of keys.slice(1)){
    const to=await centre(targets[k]);
    for(let i=1;i<=7;i++){
     await pass(20);
     await send('Move',{x:at.x+(to.x-at.x)*i/7,y:at.y+(to.y-at.y)*i/7});
    }
    at=to;
   }
   await pass(40);await send('End',at);await pass(40);
  }
  async function start(keys){
   if(!mobile){for(const k of keys){await move(k);await pass(80);}return;}
   if(keys==='xcxz'){await move('x');await pass(100);await swipe('cxz');}
   else await swipe(keys);
  }
  async function expectMark(mark,timeout=1650){
   for(let t=0;t<timeout;t+=40){
    if(await action.getAttribute('data-volley')===mark)return;
    await pass(40);
   }
   assert.fail(device+' missing '+mark+' '+await board.innerText());
  }
  await tap('#journal');await tap('[aria-controls="pack"]');await tap('[data-item="'+tool+'"]');
  const snapshot=await read(),url=page.url();
  await run({page,read,mobile,pad,action,board,pass,reaction,wait,move,tap,swipe,start,expectMark,snapshot,url});
 });
}

async function play(browser,device){
 await fromBackpack(browser,device,async({page,read,action,board,pass,wait,move,tap,start,expectMark,snapshot,url})=>{
  await tap('[data-lesson="rally"]');await wait();
  assert.equal(await board.getAttribute('data-link'),'rally');
  // Count actual field paint times, while leaving the simulation and
  // requestAnimationFrame callbacks running at the same test cadence.
  await pass(1200);
  await page.evaluate(()=>{
   const c=document.getElementById('field').getContext('2d'),drawImage=c.drawImage;
   window.fieldPaints=new Set();
   c.drawImage=function(...args){
    fieldPaints.add(performance.now());
    return drawImage.apply(this,args);
   };
  });
  const paints=()=>page.evaluate(()=>{const n=fieldPaints.size;fieldPaints.clear();return n;});
  await pass(5000);
  assert.equal(await paints(),0,'idle pitch was repainted');
  if(device==='phone'){
   const before=page.viewportSize();
   await page.setViewportSize({width:before.height,height:before.width});await pass(140);
   assert.ok(await paints()>0,'rotate while reading the opener');
   assert.ok(await page.locator('#field').evaluate(c=>c.width>c.height));
   await page.setViewportSize(before);await pass(140);
   assert.ok(await paints()>0);
  }
  if(device==='keyboard'){
   await page.keyboard.down('f');await pass(100);
   assert.ok(await paints()>0,'aim must unfreeze the view');
   await page.keyboard.press('Escape');await page.keyboard.up('f');await pass(120);
   assert.ok(await paints()>0,'remove the aim line');
  }
  assert.equal(await board.getAttribute('data-started'),'false');
  await start('vz');await expectMark('튕겨');await pass(1670);
  assert.equal(await board.getAttribute('data-rally'),'miss');
  await expectMark('다시');assert.ok(await paints()>0);
  await pass(650);assert.equal(await paints(),0,'redrawing a missed return');
  await move('z');await wait();
  assert.equal(await board.getAttribute('data-started'),'false');
  for(const [index,keys] of ['vz','xvz','xcxz'].entries()){
   assert.equal(await board.getAttribute('data-link'),'rally'+(index?index+1:''));
   assert.equal(await board.getAttribute('data-started'),'false');
   await start(keys);
   for(let n=1;n<=3;n++){
    const mark=n===3?'홈런':'튕겨';
    await expectMark(mark);
    for(let i=0;i<18&&await action.getAttribute('data-sweet')!=='on';i++)await pass(25);
    assert.equal(await action.getAttribute('data-sweet'),'on');
    await pass(60);await move('z');await pass(325);
    assert.equal(await board.locator('[data-grade=clean]').count(),n);
   }
   await expectMark(index===2?'처음':'다음');
   assert.ok(await paints()>0,'contacts must be drawn');await pass(650);
   assert.equal(await paints(),0,'redrawing the settled score');
   assert.equal(await board.getAttribute('data-won'),'true');
   assert.equal(await board.locator('#linkName').innerText(),'완벽한 홈런!');
   assert.deepEqual(await read(),snapshot);assert.equal(page.url(),url);
   if(index===2)assert.match(await board.locator('#linkTip').innerText(),/9개/);
   // A single fresh strike serves as next/restart once the field settles.
   await move('z');await wait();
   assert.equal(await board.getAttribute('data-started'),'false');
  }
  assert.equal(await board.getAttribute('data-link'),'rally');
  assert.equal(await page.locator('#linkBack').innerText(),'복귀');
  await tap('#linkBack');
  await wait();assert.ok(await board.isHidden());
  assert.deepEqual(await read(),snapshot);assert.equal(page.url(),url);
  await page.reload();await wait();assert.ok(await board.isHidden());
  assert.deepEqual(await read(),snapshot);
  console.log(device,'miss + retry, three home runs, nine clean contacts, repeat, return and reload');
 });
}
module.exports={fromBackpack};
if(require.main===module)(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROMIUM_EXECUTABLE});
 try{for(const device of (process.env.G393_DEVICES||'keyboard,phone,short,pad').split(','))await play(browser,device);}
 finally{await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1;});
