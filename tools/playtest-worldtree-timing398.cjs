// Play the same evasive reply against a charge, twin shots and a book.
// All field states use the ordinary engine and the book's disposable trial.
const assert=require('node:assert/strict');
const {chromium}=require(process.env.PLAYWRIGHT_MODULE||'playwright');
const {first}=require('../test/fixtures/worldtree-g367-effects.json');
const {fromBackpack}=require('./playtest-worldtree-rally393.cjs');

async function run(browser,device,starter=false){
 await fromBackpack(browser,device,async({page,read,mobile,pad,action,board,pass,wait,move,tap,swipe,snapshot,url})=>{
  const guide=()=>board.getAttribute('data-guide');
  const won=()=>board.getAttribute('data-won');
  const shot=async label=>{
   const target=process.env.G398_CAPTURES;
   if(target)await page.screenshot({path:target+'/'+device+'-'+label+'.png',scale:'css'});
  };
  async function recap(){
   const steps=await page.locator('#linkTip .timingStep').evaluateAll(nodes=>nodes.map(el=>{
    const icon=el.querySelector('canvas'),b=el.getBoundingClientRect();
    const pixels=icon.getContext('2d').getImageData(0,0,icon.width,icon.height).data;
    return [icon.dataset.signal,el.textContent,pixels.some((v,i)=>i%4===3&&v>100),
     b.width>0&&b.x>=0&&b.y>=0&&b.right<=innerWidth&&b.bottom<=innerHeight];
   }));
   assert.deepEqual(steps,[
    ['warm','날개가 보이면 준비',true,true],
    ['evade','별이 뜨면 '+(mobile?'회피':pad?'RS 누르기':'Shift'),true,true]
   ]);
  }
  async function expect(id){
   assert.equal(await board.getAttribute('data-link'),id);
   assert.equal(await won(),'false');
   assert.deepEqual(await read(),snapshot);assert.equal(page.url(),url);
  }
  async function now(){
   for(let i=0;i<85;i++){
    if(await board.getAttribute('data-evade')==='now')return;
    await pass(40);
   }
   assert.fail(await board.innerText());
  }
  await tap('[data-lesson=reply]');await wait();await expect('reply');
  await pass(3100);await shot('star');assert.equal(await guide(),'evade');
  assert.equal(await page.locator('#linkCount').textContent(),starter?'1 / 1':'1 / 3');
  await move('Shift');await pass(1000);await shot('slip');
  assert.equal(await guide(),'attack');assert.equal(await won(),'false');
  await move('z');await pass(940);await shot('claw');await recap();
  assert.equal(await won(),'true');
  if(starter){
   assert.ok(await page.locator('#linkNext').isHidden());
   await move('z');await wait();await expect('reply');
  }else{
   await move('z');await wait();await expect('reply-pulse');
   await pass(3400);await shot('miss');await recap();
   assert.equal(await board.getAttribute('data-rally'),'miss');
   assert.equal(await action.getAttribute('data-volley'),'다시');
   // Respond immediately to the blue wings. The hero lands before
   // the shot and learns to wait for the gold tips on the next try.
   await move('z');await wait();await expect('reply-pulse');
   const button=page.locator(mobile?'#thumbDodge':'#dodge');
   for(let t=0;t<3000&&await button.getAttribute('data-approach')!=='near';t+=40)await pass(40);
   assert.equal(await button.getAttribute('data-approach'),'near');
   await shot('warm');await move('Shift');await pass(2400);await shot('early');
   assert.equal(await page.locator('#linkName').textContent(),'조금 일찍 피했어요');
   await recap();
   await move('z');await wait();await expect('reply-pulse');await now();await shot('pulse');
   assert.equal(await page.locator('#linkTip .timingStep').count(),0);
   await move('Shift');
   if(mobile){
    const cdp=await page.context().newCDPSession(page),r=await action.boundingBox();
    const point={x:r.x+r.width/2,y:r.y+r.height/2,id:7};
    await cdp.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[point]});
    await pass(2150);
    await cdp.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[point]});
   }else if(pad){
    await page.evaluate(()=>{navigator.getGamepads()[0].buttons[0].pressed=true;});
    await pass(2150);
    await page.evaluate(()=>{navigator.getGamepads()[0].buttons[0].pressed=false;});
   }else{
    await page.keyboard.down('z');await pass(2150);await page.keyboard.up('z');
   }
   await pass(120);await shot('three');assert.equal(await won(),'true');
   assert.equal(await page.locator('#linkName').textContent(),'세 발 모두 명중!');
   await move('z');await wait();await expect('reply-book');await now();await shot('book');
   if(mobile)await swipe(['Shift','z']);
   else{await move('Shift');await move('z');}
   await pass(1520);await shot('spine');
   assert.equal(await won(),'true');
   assert.equal(await action.getAttribute('data-volley'),'처음');
   await move('z');await wait();await expect('reply');
  }
  await tap('#linkBack');await wait();await pass(240);
  assert.ok(await board.isHidden());
  assert.deepEqual(await read(),snapshot);assert.equal(page.url(),url);
  console.log(device,starter?'staff only':'three rooms, hit, miss, retry, hold and cycle','returned to the original save');
 },{tool:'staff',...(starter?{save:first}:{})});
}

async function manual(browser,device,toggle){
 await fromBackpack(browser,device,async({page,read,board,pass,wait,move,tap,expectMark,snapshot,url})=>{
  await tap('[aria-controls=keys]');await tap(toggle);
  const preference=()=>page.locator(toggle).getAttribute('aria-pressed');
  assert.equal(await preference(),'false');
  await tap('[aria-controls=pack]');await tap('[data-item=staff]');
  await tap('[data-lesson=reply]');await wait();await tap('#linkNext');await wait();
  assert.equal(await board.getAttribute('data-link'),'reply-pulse');
  for(let i=0;i<85&&await board.getAttribute('data-evade')!=='now';i++)await pass(40);
  assert.equal(await board.getAttribute('data-evade'),'now');
  await move('Shift');await move('z');
  for(const mark of ['튕겨','홈런']){
   await expectMark(mark);
   await pass(200);
   assert.equal(await board.getAttribute('data-settled'),'false');
   assert.doesNotMatch(await page.locator('#linkTip').textContent(),/꾹|계속 누르면/);
   await move('z');
  }
  await expectMark('다음');
  assert.equal(await page.locator('#linkName').textContent(),'세 발 모두 명중!');
  await tap('#linkBack');await wait();await pass(240);
  assert.ok(await board.isHidden());assert.equal(await preference(),'false');
  assert.deepEqual(await read(),snapshot);assert.equal(page.url(),url);
  console.log(device,toggle,'two manual returns, preferences and save intact');
 },{tool:'staff'});
}

async function splitScreen(browser){
 await fromBackpack(browser,'phone',async({page,read,board,pass,wait,swipe,tap,snapshot})=>{
  await tap('[data-lesson=reply]');await wait();
  const hidden=['swap','lanternToggle','previousGear','thumbRanged','thumbUse','thumbDash','bossStatus'];
  for(const [lane,width,height] of [['reply',320,255],['reply-pulse',320,320],['reply-book',511,275]]){
   await page.setViewportSize({width,height});await pass(120);
   if(lane!=='reply'){await tap('#linkNext');await wait();}
   assert.equal(await board.getAttribute('data-link'),lane);
   for(let i=0;i<90&&await board.getAttribute('data-evade')!=='now';i++)await pass(40);
   assert.equal(await board.getAttribute('data-evade'),'now');
   for(const id of hidden)assert.ok(await page.locator('#'+id).isHidden(),id+' covers '+lane);
   for(const id of ['thumbAttack','thumbDodge','linkBack','linkRetry','linkNext','journal']){
    const clear=await page.locator('#'+id).evaluate(b=>{
     const r=b.getBoundingClientRect();
     return r.width>=40&&r.height>=40&&b.contains(document.elementFromPoint(r.x+r.width/2,r.y+r.height/2));
    });
    assert.ok(clear,id+' inaccessible in '+lane);
   }
   await swipe(['Shift','z']);await pass(2250);
   assert.equal(await board.getAttribute('data-won'),'true');
  }
  await tap('#linkBack');await wait();await pass(240);
  assert.ok(await board.isHidden());
  assert.deepEqual(await read(),snapshot);
  for(const id of ['swap','thumbUse','thumbRanged','thumbDash']){
   assert.ok(await page.locator('#'+id).isVisible(),id+' must return in the field');
  }
  console.log('split touch view, three live replies, clear controls and full field loadout restored');
 },{tool:'staff'});
}

(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROMIUM_EXECUTABLE||undefined});
 try{
  for(const device of ['phone','short','keyboard','pad'])await run(browser,device);
  await run(browser,'short',true);
  await splitScreen(browser);
  await manual(browser,'phone','#holdLinks');
  await manual(browser,'keyboard','#meleeAssist');
 }finally{await browser.close();}
})().catch(error=>{console.error(error);process.exitCode=1;});
