// Run against the source tree after npm start. Requires Playwright and Chromium.
// Drive the real controls. Only a disposable context gets a campaign checkpoint.
const {chromium}=require(process.env.PLAYWRIGHT_MODULE||'playwright');
const assert=require('node:assert/strict');
const {first,ifrit}=require('../test/fixtures/worldtree-g367-effects.json');
const key='butter.elias-treasures.v1';
const url=new URL('worldtree.html?butter=G',process.argv[2]||'http://127.0.0.1:4173/');
const controls={
 up:['[data-face=up]','ArrowUp',12],down:['[data-face=down]','ArrowDown',13],
 left:['[data-face=left]','ArrowLeft',14],right:['[data-face=right]','ArrowRight',15],
 evade:['#thumbDodge','Shift',11],attack:['#thumbAttack','z',0],shot:['#thumbRanged','Space',7],
 tool:['#thumbUse','x',2],dash:['#thumbDash','v',6]
};
async function check(browser,device,save,play){
 const mobile=device==='phone'||device==='short',pad=device==='pad';
 const [width,height]=device==='phone'?[390,844]:device==='short'?[568,320]:[952,652];
 const page=await browser.newPage({viewport:{width,height},isMobile:mobile,hasTouch:mobile,
  reducedMotion:device==='short'?'reduce':'no-preference'});
 const errors=[];
 try{
  page.on('pageerror',e=>errors.push(e.message));
  page.on('response',r=>{if(r.status()>=400)errors.push(r.url());});
  const epoch=Date.UTC(2026,11,16);
  await page.clock.install({time:new Date(epoch)});
  await page.clock.pauseAt(new Date(epoch+1000));
  await page.addInitScript(({key,save,pad})=>{
   if(!localStorage.getItem(key))localStorage.setItem(key,JSON.stringify(save));
   if(pad){
    const buttons=Array.from({length:17},()=>({pressed:false}));
    navigator.getGamepads=()=>[{id:'Replay',index:0,mapping:'standard',axes:[0,0],buttons}];
   }
  },{key,save,pad});
  await page.goto(url.href);
  await page.locator('main[aria-busy=false]').waitFor({state:'attached'});
  await page.evaluate(()=>document.fonts.ready);
  await page.clock.fastForward(100);
  for(let i=0;i<3;i++)await page.clock.fastForward(50);
  const cdp=mobile&&await page.context().newCDPSession(page);
  let time=0;
  async function until(ms){
   assert.ok(ms>=time);
   while(time<ms){
    const dt=Math.min(25,ms-time);
    await page.clock.fastForward(dt);time+=dt;
   }
  }
  async function press(ms,name,type='Start',id=1){
   await until(ms);
   const [selector,button,index]=controls[name];
   if(pad)return page.evaluate(([i,value])=>{navigator.getGamepads()[0].buttons[i].pressed=value;},[index,type!=='End']);
   if(!mobile)return type==='End'?page.keyboard.up(button):page.keyboard.down(button);
   const r=await page.locator(selector).boundingBox();
   assert.ok(r&&r.width>=44&&r.height>=44,selector);
   await cdp.send('Input.dispatchTouchEvent',{type:'touch'+type,touchPoints:[{x:r.x+r.width/2,y:r.y+r.height/2,id}]});
  }
  async function tap(ms,name,duration=50){
   await press(ms,name);await press(ms+duration,name,'End');
  }
  async function counter(ms){
   if(mobile){
    await press(ms,'evade');await press(ms+75,'attack','Move');await press(ms+175,'attack','End');
   }else{await tap(ms,'evade');await tap(ms+75,'attack',100);}
   await until(ms+250);
   assert.equal(await page.locator(mobile?'#thumbDodge':'#dodge').getAttribute('data-state'),'counter');
  }
  const read=()=>page.evaluate(k=>JSON.parse(localStorage.getItem(k)),key);
  await play({press,tap,counter,read,until,page});
  assert.deepEqual(errors,[]);
 }finally{await page.close();}
}
async function run(browser){
 for(const device of ['phone','short','keyboard','pad']){
  await check(browser,device,first,async({counter,tap,until,read})=>{
   await counter(1350);await tap(1975,'down');await until(2600);
   const state=await read();
   assert.equal(state.hp,first.hp);assert.equal(state.purse.gold,1);
   assert.deepEqual(state.p,{x:12,y:5});
  });
  console.log(device,'evade, counter and collect');
 }
 for(const device of ['phone','short','keyboard']){
  await check(browser,device,ifrit,async({tap,counter,until,read})=>{
   await tap(0,'up',500);await tap(600,'left',200);await tap(900,'up',200);
   await tap(1200,'down');await tap(1350,'right');await tap(1840,'attack',70);
   await counter(2070);await until(3120);
   const state=await read();
   assert.equal(state.hp,ifrit.hp);assert.deepEqual(state.p,{x:10,y:8});
  });
  console.log(device,'Ifrit sword telegraph');
 }
 await check(browser,'short',{...ifrit,hp:4,purse:{...ifrit.purse,bun:true}},async({page,until})=>{
  let ms=0;
  for(const [width,height] of [[568,320],[320,568],[390,844],[844,390],[360,800]]){
   await page.setViewportSize({width,height});await until(ms+=150);
   const fit=await page.evaluate(()=>{
    const line=document.querySelector('#speech'),r=line.getBoundingClientRect();
    const hud=document.querySelectorAll('.hud,.pad,.thumb,.start,#bossStatus');
    return line.dataset.side==='edge'&&r.width>0&&r.x>=0&&r.right<=innerWidth&&r.y>=0&&r.bottom<=innerHeight&&
     getComputedStyle(line).visibility!=='hidden'&&Array.from(hud,e=>e.getBoundingClientRect())
      .every(b=>!b.width||r.right<=b.left||r.left>=b.right||r.bottom<=b.top||r.top>=b.bottom);
   });
   assert.ok(fit,'whisper after rotation to '+width+'x'+height);
  }
 });
 console.log('Boss text and controls on rotation OK');
 for(const reverse of [false,true])await check(browser,'phone',first,async({tap,until,read})=>{
  await tap(150,reverse?'attack':'shot',75);await tap(reverse?458:840,reverse?'shot':'attack',65);
  await until(1775);
  const state=await read();
  assert.equal(state.hp,first.hp);assert.equal(state.purse.stones,first.purse.stones-1);
  assert.ok(state.purse.drops.some(([name])=>name==='orchard-lookout'));
 });
 for(const cancel of [false,true])await check(browser,'phone',{...first,hp:1},async({press,until,read})=>{
  await press(1630,'left');await press(1720,'attack','Start',2);
  await press(cancel?1775:2750,'left','End');await press(cancel?1825:2750,'attack','End',2);
  await until(3200);
  assert.deepEqual((await read()).p,{x:cancel?12:11,y:1});
 });
 console.log('Touch handoffs, two-finger restart and release before landing OK');
}
module.exports={check};
if(require.main===module)(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROMIUM_EXECUTABLE||undefined});
 try{await run(browser);}finally{await browser.close();}
})().catch(error=>{console.error(error);process.exitCode=1;});
