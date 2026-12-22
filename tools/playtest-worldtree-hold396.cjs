// One uninterrupted physical press, from the source campaign and the actual
// pack. Each check creates its own empty browser profile with a fixture save.
const assert=require('node:assert/strict');
const {chromium}=require(process.env.PLAYWRIGHT_MODULE||'playwright');
const {first}=require('../test/fixtures/worldtree-g367-effects.json');
const {check}=require('./playtest-worldtree-g385.cjs');
const {fromBackpack}=require('./playtest-worldtree-rally393.cjs');
const {fights}=require('./playtest-worldtree-chain-field395.cjs');

async function practice(browser,device,sword){
 await fromBackpack(browser,device,async({page,mobile,pad,action,board,tap,wait,pass,move,read,snapshot,url})=>{
  const cdp=mobile&&await page.context().newCDPSession(page);
  async function hold(name,gold,goal='4 / 4',walk=false){
   assert.equal(await board.getAttribute('data-link'),name);
   assert.equal(await board.locator('#linkCount').innerText(),'0 / '+goal[0]);
   const r=await action.boundingBox();
   assert.ok(r&&r.height>=44&&r.width>=44);
   const thumb={x:r.x+r.width/2,y:r.y+r.height/2,id:1};
   async function press(down){
    if(pad)return page.evaluate(v=>{navigator.getGamepads()[0].buttons[0].pressed=v;},down);
    if(!mobile)return down?page.keyboard.down('z'):page.keyboard.up('z');
    await cdp.send('Input.dispatchTouchEvent',{type:down?'touchStart':'touchEnd',
     touchPoints:down?[thumb]:[]});
   }
   async function steer(down){
    if(pad)return page.evaluate(v=>{navigator.getGamepads()[0].buttons[12].pressed=v;},down);
    if(!mobile)return down?page.keyboard.down('ArrowUp'):page.keyboard.up('ArrowUp');
    const up=await page.locator('[data-face=up]').boundingBox();
    await cdp.send('Input.dispatchTouchEvent',{type:down?'touchStart':'touchEnd',
     touchPoints:down?[thumb,{x:up.x+up.width/2,y:up.y+up.height/2,id:2}]:[thumb]});
   }
   await press(true);
   if(walk){
    await pass(800);
    assert.equal(await board.locator('#linkCount').innerText(),'2 / 4');
    await steer(true);await pass(760);
    assert.equal(await board.locator('#linkName').innerText(),'걸어도 돼요!');
    if(mobile)assert.equal(await page.locator('.pad').getAttribute('data-direction'),'up');
    await pass(1200);await steer(false);
   }else await pass(2760);
   // The original contact must not restart the trial even after it wins.
   for(const down of [true,false]){
    if(!down){await press(false);await pass(240);}
    assert.equal(await board.getAttribute('data-link'),name);
    assert.equal(await board.getAttribute('data-won'),'true');
    assert.equal(await board.locator('#linkCount').innerText(),goal);
    assert.equal(await page.locator('#goldCount').textContent(),gold);
    assert.deepEqual(await read(),snapshot);
   }
  }
  await tap(sword?'[data-lesson=chain-bat]':'[data-lesson=chain]');await wait();
  if(sword){
   await hold('chain-bat','3');
   await tap('#linkRetry');await wait();
   await hold('chain-bat','3','4 / 4',true);
  }
  else{
   await hold('chain','4');
   await move('z');await wait();
   await hold('chain-fast','4');
  }
  await tap('#linkBack');await wait();
  assert.ok(await board.isHidden());
  assert.equal(page.url(),url);
  assert.deepEqual(await read(),snapshot);
  assert.equal(await page.evaluate(()=>localStorage.getItem('worldtree-rally.v1')),null);
  if(!sword){
   await tap('#journal');await tap('[aria-controls="pack"]');await tap('[data-item=staff]');
   await tap('[data-lesson=parry]');await wait();await pass(2180);
   assert.equal(await board.getAttribute('data-guide'),'shoot');
   await move('Space');await pass(1260);
   assert.equal(await board.getAttribute('data-guide'),'attack');
   await hold('parry','2','2 / 2');
   await tap('#linkBack');await wait();assert.deepEqual(await read(),snapshot);
  }
 },sword?{tool:'sword'}:{save:first,tool:'staff'});
}

async function campaign(browser,device,saves,previous){
 const total={presses:0,defeated:0,gold:0,damage:0};
 for(const {key,x,y,face,ids,gold,times} of saves?fights:fights.slice(0,1)){
  const seed=saves?saves[key]:first,when=times[0][0];
  assert.ok(seed,'Missing campaign checkpoint '+key);
  const start={...seed,p:{x,y},face};
  await check(browser,device,start,async({page,press,until,read})=>{
   await press(when,'attack');await press(when+2200,'attack','End');await until(3320);
   const s=await read(),down=s.patrolDown.filter(id=>!start.patrolDown.includes(id));
   assert.deepEqual(s.p,start.p);assert.deepEqual(s.owned,start.owned);
   assert.equal(s.scene,start.scene);assert.equal(s.equipped,start.equipped);
   assert.ok(s.purse.stones>=start.purse.stones);
   total.presses++;total.defeated+=down.length;
   total.gold+=s.purse.gold-start.purse.gold;total.damage+=start.hp-s.hp;
   if(previous)return; // Measurement of the V395 hold, which depended on input frame.
   assert.equal(s.hp,start.hp);assert.deepEqual(down,ids,key);
   assert.equal(s.purse.gold,start.purse.gold+gold[1],key);
   await page.reload();
   await page.locator('main[aria-busy=false]').waitFor({state:'attached'});
   await page.clock.fastForward(80);
   assert.deepEqual(await read(),s);
  });
 }
 console.log(previous?'V395':'V396',device,total);
}
(async()=>{
 const saves=process.argv[3]&&Object.fromEntries(JSON.parse(require('node:fs').readFileSync(process.argv[3],'utf8')));
 const previous=process.argv.includes('--v395');
 const browser=await chromium.launch({executablePath:process.env.CHROMIUM_EXECUTABLE});
 try{
  for(const device of (process.env.G396_DEVICES||'keyboard,phone,short,pad').split(',')){
   await campaign(browser,device,saves,previous);
   if(previous)continue;
   await practice(browser,device,false);await practice(browser,device,true);
   console.log(device,'G one press, three chains, drone returns, live orchard, release, drops, resume and reload');
  }
 }finally{await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1;});
