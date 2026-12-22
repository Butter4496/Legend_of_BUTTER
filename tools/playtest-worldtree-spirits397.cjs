// Disposable browser profiles. Practice and the same real marsh encounter
// must reach the same effects without sharing their health or rewards.
const assert=require('node:assert/strict');
const {chromium}=require(process.env.PLAYWRIGHT_MODULE||'playwright');
const home=require('../test/fixtures/worldtree-home390.json');
const {check}=require('./playtest-worldtree-g385.cjs');
const {fromBackpack}=require('./playtest-worldtree-rally393.cjs');

const ids=['ifrit','naia','gabia'];
const results={ifrit:'피해 +1',naia:'체력 +1',gabia:'막았다!'};
const tab='[aria-controls="cast"]';
const sample={...home,earth:{met:true},scene:'reedgate',p:{x:4,y:11},face:'right',hp:6,equipped:'sword'};

async function practice(browser,device){
 await fromBackpack(browser,device,async({page,read,mobile,pad,action,board,pass,wait,tap,snapshot,url})=>{
  const cdp=mobile&&await page.context().newCDPSession(page);
  async function hold(down){
   if(pad)return page.evaluate(v=>{navigator.getGamepads()[0].buttons[0].pressed=v;},down);
   if(!mobile)return down?page.keyboard.down('z'):page.keyboard.up('z');
   const r=await action.boundingBox();
   assert.ok(r&&r.height>=44&&r.width>=44);
   await cdp.send('Input.dispatchTouchEvent',{type:down?'touchStart':'touchEnd',
    touchPoints:down?[{x:r.x+r.width/2,y:r.y+r.height/2,id:1}]:[]});
  }
  await tap('[data-lesson=chain-help-ifrit]');await wait();
  for(const id of ids){
   assert.equal(await board.getAttribute('data-link'),'chain-help-'+id);
   assert.ok(await page.locator('#fieldNotice').evaluate(e=>e.hidden),'no second notice beneath the lesson');
   assert.equal(await board.getAttribute('data-started'),'false');
   assert.equal(await page.locator('#hp').getAttribute('aria-valuenow'),'6');
   await hold(true);await pass(1160);
   if(id==='gabia'){
    assert.equal(await board.locator('#linkName').innerText(),'이제 손 떼기');
    await pass(2120);
    assert.equal(await board.locator('#linkName').innerText(),'이제 손 떼기');
    await hold(false);await pass(375);
    assert.equal(await action.getAttribute('data-volley'),'');
    assert.equal(await board.locator('#linkName').innerText(),'돌진을 기다려');
    await pass(3560);
   }else{
    await pass(1690);await hold(false);
   }
   assert.equal(await board.getAttribute('data-won'),'true');
   assert.equal(await board.getAttribute('data-settled'),'true');
   assert.ok(await page.locator('#fieldNotice').evaluate(e=>e.hidden));
   assert.equal(await page.locator('#hp').getAttribute('aria-valuenow'),id==='naia'?'7':'6');
   assert.equal(await page.locator('#spiritResult').textContent(),results[id]);
   assert.deepEqual(await read(),snapshot);
   if(id!=='gabia'){await tap('#linkNext');await wait();}
  }
  await tap('#linkBack');await wait();
  assert.equal(page.url(),url);assert.ok(await board.isHidden());
  assert.deepEqual(await read(),snapshot);
 },{save:{...sample,spirit:'naia'},tool:'sword'});
}

async function select(browser,device){
 await check(browser,device,sample,async({page,read})=>{
  const tap=async selector=>{
   const el=page.locator(selector);await el.scrollIntoViewIfNeeded();
   if(device==='short'||device==='phone')await el.tap();else await el.click();
   await page.clock.fastForward(40);
  };
  const choose=id=>tap('#cheerList [data-spirit='+id+']');
  const origin=await read();
  await tap('#journal');await tap(tab);await tap('#cheerOpen');
  assert.equal(await page.locator('#cheerList button').count(),3);
  for(const id of [...ids,'gabia','ifrit']){
   const before=await read();
   if(device==='keyboard'){
    await page.locator('#cheerList [data-spirit='+id+']').focus();
    await page.keyboard.press('Enter');
   }else await choose(id);
   const expected={...origin};
   if(id!==before.spirit)expected.spirit=id;
   assert.deepEqual(await read(),expected);
   assert.equal(await page.locator('#cheerList [aria-pressed=true]').count(),expected.spirit?1:0);
   for(const el of await page.locator('#cheerList button').all()){
    const box=await el.boundingBox();
    assert.ok(box.width>=44&&box.height>=44&&box.y>=0&&box.y+box.height<=page.viewportSize().height);
   }
  }
  await tap('#cheerBack');assert.equal(await page.locator('#castName').innerText(),'이프리트');
  await page.reload();await page.locator('main[aria-busy=false]').waitFor({state:'attached'});
  await page.clock.fastForward(80);
  assert.deepEqual(await read(),{...origin,spirit:'ifrit'});
  await tap('#journal');await tap(tab);await tap('#cheerOpen');
  assert.equal(await page.locator('#cheerList [aria-pressed=true]').getAttribute('data-spirit'),'ifrit');
  await choose('gabia');
  const direct=page.locator('#cheerTry'),saved=await read(),url=page.url();
  assert.equal(await direct.getAttribute('aria-label'),'가비아 응원 연습');
  const rect=await direct.boundingBox();
  assert.ok(rect.width>=44&&rect.height>=44&&rect.x+rect.width<=page.viewportSize().width);
  await tap('#cheerTry');
  await page.locator('main[aria-busy=false]').waitFor({state:'attached'});
  await page.clock.fastForward(120);
  assert.equal(await page.locator('#linkDrill').getAttribute('data-link'),'chain-help-gabia');
  assert.equal(page.url(),url);
  await tap('#linkNext');
  await page.locator('main[aria-busy=false]').waitFor({state:'attached'});
  await page.clock.fastForward(120);
  await tap('#linkBack');
  await page.locator('main[aria-busy=false]').waitFor({state:'attached'});
  await page.clock.fastForward(120);
  assert.ok(await page.locator('#linkDrill').isHidden());
  assert.deepEqual(await read(),saved,'sampling a different spirit must not equip it');
  assert.equal(page.url(),url);
 });
}
// Use no mouse, programmatic .focus() or scripted click on this route. A
// long roster used to cost 17 D-pad presses just to reach the helper page.
async function navigate(browser,device,save,early){
 const pad=device==='pad';
 await check(browser,device,save,async({page,read})=>{
  const before=await read(),url=page.url(),board=page.locator('#linkDrill');
  const frame=()=>page.clock.fastForward(50);
  const input=async(i,key)=>{
   if(pad){
    for(const v of [true,false]){
     await page.evaluate(([i,v])=>{navigator.getGamepads()[0].buttons[i].pressed=v;},[i,v]);
     await frame();
    }
   }else{await page.keyboard.press(key);await frame();}
  };
  const focused=selector=>page.evaluate(s=>document.activeElement.matches(s),selector);
  const loaded=async()=>{
   await page.locator('main[aria-busy=false]').waitFor({state:'attached'});await frame();await frame();
  };
  const back=()=>input(1,'Escape'),confirm=()=>input(0,'Enter');
  await input(9,'m');await input(4,'ArrowLeft');
  assert.ok(await focused(tab));
  await input(13,'ArrowDown');assert.ok(await focused('#cheerOpen'));
  await confirm();assert.ok(await focused('#cheerList button'));
  await back();assert.ok(await focused('#cheerOpen'));
  await confirm();
  if(early)assert.equal(await page.locator('#cheerList button').count(),1);
  await input(12,'ArrowUp');assert.ok(await focused('#cheerTry'));
  await confirm();await loaded();
  assert.equal(await board.getAttribute('data-link'),early?'chain-orchard-naia':'chain-help-ifrit');
  assert.equal(await page.locator('#linkNext').isHidden(),early);
  assert.equal(await page.locator('#linkBack').evaluate(b=>getComputedStyle(b,'::after').content),pad?'"B"':'"Esc"');
  if(pad)await page.evaluate(()=>{
   const controller=navigator.getGamepads()[0];controller.axes[2]=1;navigator.getGamepads=()=>[controller];
  });
  else await page.keyboard.down('f');
  await frame();await back();
  if(pad)await page.evaluate(()=>{navigator.getGamepads()[0].axes[2]=0;});
  else await page.keyboard.up('f');
  await frame();assert.ok(await board.isVisible(),'cancel the shot first');
  assert.equal(await board.getAttribute('data-started'),'false','no projectile on release');
  await back();await loaded();assert.ok(await board.isHidden());assert.equal(page.url(),url);
  assert.deepEqual(await read(),before);
 });
}
async function padVisit(browser,lake){
 await check(browser,'pad',{...lake,p:{x:19,y:10}},async({page,read})=>{
  const key=async i=>{
   for(const down of [true,false]){
    await page.evaluate(([i,d])=>{navigator.getGamepads()[0].buttons[i].pressed=d;},[i,down]);
    await page.clock.fastForward(50);
   }
  };
  const invite=page.locator('#cheerInvite');
  assert.ok(await invite.isHidden());
  await key(1);await page.clock.fastForward(80);
  assert.ok(await invite.isVisible());
  const before=await read();assert.equal(before.spirit,undefined);
  await key(8);
  assert.equal(await page.locator('#cheerList :focus').getAttribute('data-spirit'),'naia');
  assert.deepEqual(await read(),before);
  await key(0);await key(1);await key(1);
  assert.deepEqual(await read(),{...before,spirit:'naia'});
  assert.ok(await invite.isHidden());assert.ok(await page.locator('#book').isHidden());
 });
}
async function orchard(browser,device,save){
 await check(browser,device,save,async({page,read,press,until})=>{
  const snapshot=await read(),url=page.url(),board=page.locator('#linkDrill');
  const tap=async selector=>{
   const el=page.locator(selector);await el.scrollIntoViewIfNeeded();
   if(device==='short'||device==='phone')await el.tap();else await el.click();
   await page.locator('main[aria-busy=false]').waitFor({state:'attached'});
   await page.clock.fastForward(80);
  };
  await tap('#journal');await tap(tab);await tap('#cheerOpen');
  assert.deepEqual(snapshot.owned,['staff','bow']);
  assert.equal(await page.locator('#cheerList button').count(),2);
  assert.equal(await page.locator('#cheerList [data-spirit=ifrit]').count(),0);
  await tap('#cheerTry');
  assert.equal(await board.getAttribute('data-link'),'chain-orchard-naia');
  await press(0,'attack');await press(2300,'attack','End');await until(2600);
  assert.equal(await board.getAttribute('data-won'),'true');
  assert.equal(await page.locator('#hp').getAttribute('aria-valuenow'),'7');
  await tap('#linkNext');
  assert.equal(await board.getAttribute('data-link'),'chain-orchard-gabia');
  await press(2600,'attack');await until(4400);
  assert.equal(await page.locator('#linkName').innerText(),'이제 손 떼기');
  await press(4400,'attack','End');await until(8200);
  assert.equal(await board.getAttribute('data-won'),'true');
  assert.equal(await page.locator('#hp').getAttribute('aria-valuenow'),'5');
  await tap('#linkBack');
  assert.equal(page.url(),url);
  assert.deepEqual(await read(),snapshot,'trying before choosing leaves the journey untouched');
 });
}
async function real(browser,device,id,checkpoint){
 const save={...(checkpoint??sample),scene:sample.scene,p:sample.p,face:sample.face,hp:6,equipped:'sword',spirit:id};
 await check(browser,device,save,async({page,read,press,until})=>{
  const atStart=await read();
  assert.equal(atStart.spirit,id);assert.ok(atStart.earth.met);
  await press(0,'attack');
  if(id==='gabia')await press(540,'attack','End');
  await until(845);
  const note=page.locator('#spiritNote');
  if(id==='naia')assert.ok(await note.isHidden());
  else assert.equal(await note.innerText(),id==='gabia'?'방패':results[id]);
  if(id!=='gabia')await press(1875,'attack','End');
  await until(id==='gabia'?4090:2040);
  if(id!=='ifrit')assert.equal(await note.innerText(),results[id]);
  await until(id==='gabia'?5150:3250);
  assert.ok(await note.isHidden());
  const end=await read();
  assert.equal(end.hp,id==='naia'?7:6);
  assert.equal(end.purse.gold-atStart.purse.gold,id==='gabia'?1:3);
  assert.deepEqual(end.patrolDown.filter(x=>!atStart.patrolDown.includes(x)),id==='gabia'?['alder-drop']:['alder-drop','alder-axe']);
  assert.ok(!('stoneWard' in end));assert.equal(end.spirit,id);
  await page.reload();await page.locator('main[aria-busy=false]').waitFor({state:'attached'});
  await page.clock.fastForward(80);assert.deepEqual(await read(),end);
 });
}
(async()=>{
 const checkpoints=process.argv[3]&&Object.fromEntries(JSON.parse(require('node:fs').readFileSync(process.argv[3],'utf8')));
 const browser=await chromium.launch({executablePath:process.env.CHROMIUM_EXECUTABLE});
 try{
  for(const device of (process.env.G397_DEVICES||'short,keyboard,phone,pad').split(',')){
   if(device==='pad'&&checkpoints?.lake)await padVisit(browser,checkpoints.lake);
   if(device==='keyboard'||device==='pad'){
    await navigate(browser,device,checkpoints?Object.values(checkpoints).at(-1):{...home,earth:{met:true}},false);
    if(checkpoints?.naia)await navigate(browser,device,checkpoints.naia,true);
   }
   if(checkpoints?.basalt)await orchard(browser,device,checkpoints.basalt);
   await select(browser,device);await practice(browser,device);
   for(const id of ids)await real(browser,device,id,checkpoints?.reed);
   console.log(device,'choose, release, reload, practice, three live encounters, rewards and resume');
  }
 }finally{await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1;});
