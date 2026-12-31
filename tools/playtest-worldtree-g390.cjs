// Run against the source tree. All save data lives in disposable contexts.
// The field tests use the same real keyboard and touch paths as the campaign.
const assert=require('node:assert/strict');
const fs=require('node:fs');
const {chromium}=require(process.env.PLAYWRIGHT_MODULE||'playwright');
const {first}=require('../test/fixtures/worldtree-g367-effects.json');
const {check}=require('./playtest-worldtree-g385.cjs');
const shots=process.env.G390_SHOTS;
const devices=(process.env.G390_DEVICES||'phone,short,keyboard').split(',');
const neti={
 v:1,scene:'relic-bow-boss',p:{x:12,y:7},face:'right',owned:['staff','bow'],equipped:'bow',hp:5,expedition:{bloom:true},
 dungeons:{keys:['bow'],master:['bow'],earned:['bow'],seals:['bow-west','bow-practice','bow-passage','bow-relay','bow-east','bow-supplies']},
 relicBossHp:5,relicBossState:{v:1,id:'bow',hp:5,p:{x:9,y:6},face:'left',broken:3,baited:false,
  duel:{v:1,level:1,openLeft:4.647,returns:0,bound:false,reformLeft:0}}
};
async function snap(page,name){
 if(!shots)return;
 fs.mkdirSync(shots,{recursive:true});
 await page.screenshot({path:shots+'/'+name+'.png',scale:'css'});
}
async function touch(page,device,id){
 const b=page.locator(id);
 await b.evaluate(el=>el.scrollIntoView({block:'nearest',behavior:'instant'}));
 const r=await b.boundingBox();
 assert.ok(r,id);
 const xy=[r.x+r.width/2,r.y+r.height/2];
 if(device==='keyboard')await page.mouse.click(...xy);
 else{
  assert.ok(r.height>=42&&r.width>=42,id+' target');
  await page.touchscreen.tap(...xy);
 }
 await page.clock.fastForward(40);
}
async function closeRange(browser,device){
 for(const enabled of [true,false])await check(browser,device,first,async({page,tap,until,read})=>{
  const click=id=>touch(page,device,id);
  if(!enabled){
   await click('#journal');await click('[aria-controls=keys]');await click('#meleeAssist');
   assert.equal(await page.locator('#meleeAssist').getAttribute('aria-pressed'),'false');
   await snap(page,device+'-assist-option');
   await page.reload();await page.locator('main[aria-busy=false]').waitFor({state:'attached'});
   await page.clock.fastForward(100);
   for(let i=0;i<3;i++)await page.clock.fastForward(50);
   assert.equal(await page.locator('#meleeAssist').getAttribute('aria-pressed'),'false');
  }
  await tap(0,'left');await tap(210,'right');await until(865);
  assert.equal((await read()).face,'right');
  await tap(1180,'attack',65);await until(1320);
  await snap(page,device+'-assist-'+enabled);
  assert.equal((await read()).face,enabled?'down':'right');
  await until(1810);await tap(1950,'down');await until(2340);
  const state=await read();
  assert.equal(state.hp,enabled?5:4);assert.equal(state.purse.gold,enabled?1:0);
 });
 console.log(device,'released direction, timed staff parry and manual aim after reload');
}
async function precision(browser,device){
 const seed={...first,p:{x:12,y:2},face:'right'};
 await check(browser,device,seed,async({page,until,read})=>{
  const mobile=device==='short'||device==='phone',ctrl=page.locator(mobile?'#thumbRanged':'#ranged');
  const primed=async value=>assert.equal((await ctrl.getAttribute('data-state'))==='aim',value);
  if(mobile){
   // Body, turn one way, return to Butter, release. No ammunition or step.
   const cdp=await page.context().newCDPSession(page);
   const [x,y]=device==='short'?[278,108]:[196,186];
   const send=async(ms,event,dx=0,dy=0)=>{
    await until(ms);
    await cdp.send('Input.dispatchTouchEvent',{type:'touch'+event,touchPoints:[{x:x+dx,y:y+dy,id:22}]});
   };
   await send(0,'Start');await send(50,'Move',57);await until(100);await primed(true);
   await send(125,'Move');await send(150,'End');await until(200);await primed(false);
   await send(225,'Start');await send(300,'Move',0,72);await until(350);await primed(true);
   await snap(page,device+'-aim');
   await send(390,'End',0,72);
  }else if(device==='pad'){
   await page.evaluate(()=>{const pad=navigator.getGamepads()[0];navigator.getGamepads=()=>[pad];});
   const stick=(x,y)=>page.evaluate(([x,y])=>{navigator.getGamepads()[0].axes=[0,0,x,y];},[x,y]);
   await stick(.9,0);await until(100);await primed(true);
   await stick(0,1);await until(350);await stick(0,0);
  }else{
   await page.mouse.move(476,250);await page.mouse.down();await page.mouse.move(533,250);
   await until(75);await primed(true);
   await page.mouse.move(476,250);await page.mouse.up();await until(100);await primed(false);
   await page.keyboard.down('f');await page.keyboard.press('ArrowLeft');await until(150);await primed(true);
   await page.keyboard.press('Escape');await page.keyboard.up('f');await until(200);await primed(false);
   assert.ok(!await page.locator('#book').isVisible());
   await page.keyboard.down('f');
   for(const [i,f] of ['Left','Up','Right','Down'].entries()){
    await page.keyboard.press('Arrow'+f);await until(235+i*40);await primed(true);
    await snap(page,device+'-aim-'+f);
   }
   await page.keyboard.up('f');
  }
  await until(525);await primed(false);await snap(page,device+'-hit');
  const save=await read();
  assert.deepEqual(save.p,seed.p);assert.equal(save.face,'down');
  assert.equal(save.purse.stones,seed.purse.stones-1);assert.ok(!('aimFace' in save));
 });
 console.log(device,'stationary sling, cancel and release');
}
async function guardCart(browser,device){
 const seed={...first,hp:4};
 await check(browser,device,seed,async({page,press,read})=>{
  page.setDefaultTimeout(4500);
  const mobile=device!=='keyboard',shot=name=>snap(page,device+'-cart-'+name);
  const click=sel=>touch(page,device,sel);
  const wait=async duration=>{for(let t=0;t<duration;t+=25)await page.clock.fastForward(Math.min(25,duration-t));};
  async function expect(sel,part){
   for(let t=0;t<240;t++){
    if((await page.locator(sel).textContent()).includes(part))return;
    await wait(25);
   }
   await shot('error');
   throw Error(part+' missing, got '+await page.locator(sel).textContent()+' / '+await page.locator('#watchPrompt').textContent());
  }
  const play=async()=>{
   await click('#watchGo');await page.locator('main[aria-busy=false]').waitFor({state:'attached'});
  };
  const counter=async()=>{
   await press(0,'evade');await wait(70);
   if(mobile)await press(0,'attack','Move');
   else{await press(0,'evade','End');await press(0,'attack');}
   await wait(105);await press(0,'attack','End');
  };
  const firstShot=async()=>{
   await wait(175);
   if(!mobile){
    await page.keyboard.down('f');await page.keyboard.press('ArrowDown');await wait(100);await shot('aim');
    await page.keyboard.up('f');
   }else{
    const cdp=await page.context().newCDPSession(page);
    const [x,y]=device==='short'?[278,167]:[195,378];
    const send=(event,dy=0)=>cdp.send('Input.dispatchTouchEvent',{type:'touch'+event,touchPoints:[{x,y:y+dy,id:9}]});
    await send('Start');await wait(65);await send('Move',68);await wait(100);await shot('aim');await send('End',68);
   }
   await wait(1140);
  };
  await click('#journal');await click('#startWatch');await shot('select');
  const saved=await read();
  await play();await firstShot();
  assert.equal((await read()).purse.gold,1);
  await click('#watchAgain');await firstShot();
  assert.equal((await read()).purse.gold,1);
  await play();await wait(340);await press(0,'evade');await wait(75);await press(0,'evade','End');
  await expect('#watchPrompt','빨랐');await shot('early');
  await expect('#watchPrompt',mobile?'지금 회피':'지금 Shift');await shot('dodge');
  await counter();await wait(475);await shot('answer');await wait(980);
  assert.equal((await read()).purse.gold,2);
  await play();await wait(100);await click('#journal');await shot('pause');await wait(700);
  await play();
  for(const goal of [3,9]){
   if(goal===9)await play();
   for(let k=0;k<goal;k++){
    const delay=k===0?(goal===3?1440:1580):2000-(k>=6?210:0)+([3,5].includes(k)?-92:[4,8].includes(k)?102:0);
    await wait(delay);
    if(k===0||k===8)await shot('attack-'+goal+'-'+k);
    await counter();await expect('#watchProgress','막은 적 '+(k+1)+' /');
   }
   await wait(1080);await shot('cleared'+goal);
   const now=await read();
   assert.deepEqual(now.p,saved.p);
   assert.equal(now.scene,saved.scene);
   assert.equal(now.hp,seed.hp);
   assert.equal(now.purse.stones,seed.purse.stones);
   assert.equal(now.purse.gold,3);
   assert.equal(now.breadWatch.completed,3);
   if(goal===9)assert.deepEqual(now.breadWatch,{completed:3,best:9,perfect:true});
  }
  await click('#watchBack');await wait(200);await shot('home');
  assert.equal(await page.locator('#watchHUD').isVisible(),false);
  await click('#journal');await click('#startWatch');await play();await wait(850);
  const finish=await read();await page.reload();
  await page.locator('main[aria-busy=false]').waitFor({state:'attached'});await wait(180);
  assert.deepEqual(await read(),finish);
  assert.equal(await page.locator('#watchHUD').isVisible(),false);
 });
 console.log(device,'bread order, retry, perfect nine, no duplicate tip and safe reload');
}

async function netiRhythm(browser,device){
 for(const hold of [true,false])await check(browser,device,neti,async({page,press,tap,until,read})=>{
  const meter=page.locator('#bossStatus [role=meter]');
  await tap(0,'up');await tap(150,'left',200);await press(450,'attack');
  if(!hold){await press(500,'attack','End');await tap(825,'attack');}
  await until(1050);
  assert.equal(await meter.getAttribute('data-seal'),'open');
  assert.equal(await meter.getAttribute('aria-valuenow'),'4');
  await snap(page,device+'-open');
  await until(1400);
  assert.equal(await meter.getAttribute('aria-valuenow'),hold?'4':'3');
  if(hold){await press(1600,'attack','End');await until(1680);}
  assert.equal(await meter.getAttribute('data-seal'),'reform');
  assert.equal((await read()).relicBossHp,3);
  await snap(page,device+'-shield');
 });
 console.log(device,'two taps and held beats at the first seal');
}
async function buy(browser,device){
 await check(browser,device,first,async({page,tap,until,counter,read})=>{
  const hit=id=>touch(page,device,id);
  await counter(1350);await tap(1975,'down');await until(2500);
  const before=await read();assert.equal(before.purse.gold,1);
  await snap(page,device+'-coin');
  await hit('#journal');await hit('#bagButton');
  assert.ok(await page.locator('#charmBag').isVisible());
  await hit('[data-charm=knot]');assert.ok(await page.locator('#pinAction').isDisabled());
  await hit('[data-charm=bell]');
  await snap(page,device+'-pin');
  assert.deepEqual(await read(),before);
  await hit('#pinAction');const v=await read();
  assert.equal(v.purse.gold,0);assert.deepEqual(v.charms,{owned:['bell'],worn:'bell'});
  assert.deepEqual(v.p,before.p);assert.deepEqual(v.cleared,before.cleared);
  await hit('#unpin');assert.equal((await read()).charms.worn,null);
  await hit('#pinAction');assert.deepEqual(await read(),v);
  await hit('#pinAction');assert.ok(!await page.locator('#book').isVisible());
  await page.reload();await page.locator('main[aria-busy=false]').waitFor({state:'attached'});
  await page.clock.fastForward(180);
  const reloaded=await read();
  assert.deepEqual(reloaded.charms,v.charms);assert.equal(reloaded.purse.gold,0);
  assert.ok(await page.locator('#bagPin').isVisible());
  await hit('#journal');await hit('#bagButton');await hit('#bagBack');
  assert.ok(await page.locator('#book').isVisible());
  await hit('#closeBook');
 });
 console.log(device,'first coin, preview, buy, detach, wear for free and reload');
}
async function styles(browser,device){
 for(const pin of ['bell','knot','feather','candy']){
  const seed={...first,purse:{...first.purse,huntGold:19},charms:{owned:['bell','knot','feather','candy'],worn:pin,sweets:2},hp:4};
  if(pin==='knot')Object.assign(seed,{p:{x:8,y:10},face:'right'});
  // Kill the same lookout with two ordinary swings first. A counter
  // carries its own prize now and cannot prove the bell works by itself.
  if(pin==='bell'||pin==='candy')await check(browser,device,seed,async({page,read,until,tap})=>{
   await tap(0,'attack');await tap(480,'attack',40);await until(1080);
   const flying=await read();
   assert.equal(flying.purse.gold,0);
   assert.equal(flying.purse.drops[0][0],'orchard-lookout');
   if(pin==='bell')await snap(page,device+'-bell-flight');
   await until(1325);
   const s=await read();
   assert.deepEqual(s.p,first.p);assert.equal(s.hp,4);
   assert.equal(s.purse.gold,pin==='bell'?1:0);
   if(pin==='candy'){
    assert.deepEqual(s.purse.treats,['orchard-lookout']);
    await tap(1350,'down');await until(1690);
    const paid=await read();
    assert.equal(paid.hp,5);assert.equal(paid.charms.sweets,undefined);
    assert.equal(paid.purse.gold,1);
   }else{
    assert.equal(s.purse.stones,8);assert.deepEqual(s.purse.drops,[]);
   }
  });
  await check(browser,device,seed,async({page,read,until,tap,counter})=>{
   if(pin==='knot'){
    await tap(100,'shot');await until(610);
    await snap(page,device+'-mark');
    await tap(650,'attack');await until(835);await snap(page,device+'-burst');
    await until(960);assert.ok((await read()).cleared.includes('fruit-pit'));
    return;
   }
   await counter(1350);await until(1825);
   const returning=await read();
   assert.equal(returning.purse.gold,0);assert.equal(returning.hp,4);
   assert.equal(returning.purse.drops[0][0],'orchard-lookout');
   if(pin==='candy')assert.deepEqual(returning.purse.treats,['orchard-lookout']);
   await until(1940);
   const dodge=page.locator(device==='keyboard'?'#dodge':'#thumbDodge');
   assert.equal(await dodge.isEnabled(),pin==='feather');
   await snap(page,device+'-'+pin);
   await until(2275);
   const s=await read();
   assert.equal(s.purse.gold,1);
   assert.deepEqual(s.p,first.p);assert.equal(s.hp,pin==='candy'?5:4);
   assert.equal(s.purse.stones,8);assert.deepEqual(s.purse.drops,[]);
   if(pin==='bell'){
    await page.reload();await page.locator('main[aria-busy=false]').waitFor({state:'attached'});
    for(let i=0;i<12;i++)await page.clock.fastForward(50);
    const after=await read();
    assert.deepEqual(after.purse,s.purse);
    assert.deepEqual(after.charms,s.charms);
   }
   if(pin==='candy'){
    assert.equal(s.purse.treats?.length??0,0);
    await tap(2290,'down');await until(2640);
    const after=await read();
    assert.equal(after.hp,5);assert.equal(after.charms.sweets,undefined);
    assert.deepEqual(after.purse,s.purse);
   }
  });
 }
 console.log(device,'collection, sling into melee, counter recovery and healing');
}
async function padMenu(browser){
 await check(browser,'pad',{...first,purse:{...first.purse,huntGold:6,gold:6}},async({page,until,read})=>{
  let ms=200;
  async function press(i){
   for(const b of [true,false]){
    await page.evaluate(([i,v])=>{navigator.getGamepads()[0].buttons[i].pressed=v;},[i,b]);
    await until(ms+=100);
   }
  }
  await press(9);
  for(let i=0;i<9&&await page.evaluate(()=>document.activeElement.id!=='bagButton');i++)await press(13);
  assert.equal(await page.evaluate(()=>document.activeElement.id),'bagButton');
  await press(0);await press(15);await press(0);await press(0);
  assert.equal((await read()).charms.worn,'knot');assert.equal((await read()).purse.gold,2);
  await press(1);assert.ok(await page.locator('#book').isVisible());
  await press(1);assert.ok(!await page.locator('#book').isVisible());
 });
 console.log('controller menu worked without a pointer');
}
async function outing(browser,device){
 const seed=structuredClone(process.env.G390_ROUTE?new Map(require(process.env.G390_ROUTE)).get('home'):require('../test/fixtures/worldtree-home390.json'));
 seed.root.home=false;
 await check(browser,device,seed,async({page,read,tap,until})=>{
  const hit=id=>touch(page,device,id),ready=()=>page.locator('main[aria-busy=false]').waitFor({state:'attached'});
  let clock=0;
  const pass=async ms=>until(clock+=ms);
  const inspect=async()=>{
   if(device==='keyboard')await page.keyboard.press('e');else await hit('#inspect');
   await pass(420);
  };
  const step=async(dir,n=1,room='')=>{
   const held=(n-1)*150+65;
   await tap(clock,dir,held);clock+=held;await pass(160);
   if(room){
    await ready();await pass(620);
    const v=await read();
    assert.equal(v.scene,room,room+' after '+dir+' '+n+' at '+JSON.stringify(v.p));
   }
  };
  const aim=async dir=>{await step(dir);await inspect();};
  const progress=async(label,expected)=>{
   const v=await read();console.log(device,label,v.scene,v.p,v.secrets.found,v.secrets.lamps,v.upgrades);
   await snap(page,device+'-'+label);
   if(expected!=null)assert.equal(v.secrets.lamps,expected);
  };
  const open=async()=>{await hit('#journal');await hit('#readLetter');};
  await inspect();await pass(4440);assert.ok((await read()).root.home);
  assert.ok(await page.locator('#homeLetter').isVisible());
  await snap(page,device+'-letter');await hit('#showOutings');
  const before=await read();
  for(const id of ['hub','gabiaHall','refuge','witchCourt','loomhouse','throneHall','witch','netiHut']){
   await hit('[data-stop='+id+']');
   if(id==='netiHut')await snap(page,device+'-stops');
   await hit('#goOut');await ready();
   const next=await read();
   assert.equal(next.scene,id);assert.deepEqual(next.roads,before.roads);
   assert.deepEqual(next.secrets,before.secrets);assert.equal(next.purse.gold,before.purse.gold);
   if(id!=='netiHut'){await open();await hit('#showOutings');}
  }
  await pass(620);await step('down',1,'netiCave');
  await step('right',6);await aim('up');await progress('cache');
  assert.ok((await read()).purse.caches.includes('buried-side'));
  await step('left',13);await step('up');await progress('approach');
  assert.deepEqual((await read()).secrets.found,[]);
  await inspect();await progress('crack');
  assert.deepEqual((await read()).secrets.found,['staff']);
  await step('up',1,'secretStaff');
  await step('up',2);await step('left',5);await aim('up');await progress('lamp1',1);
  await step('right');await step('up',2);await step('right',8);await step('up');await step('right');await aim('up');await progress('lamp2',3);
  await page.reload();await ready();await pass(250);
  assert.equal((await read()).secrets.lamps,3);
  await step('left');await step('up',2);await step('left',8);await step('up',2);await aim('left');await progress('lamp3',7);
  await step('right',3);await inspect();await progress('reward');
  assert.deepEqual((await read()).upgrades,['staff']);
  await step('down');await step('right');await step('down',9,'netiCave');
  await step('down');await step('right',7);await step('up',1,'netiHut');
  await open();await snap(page,device+'-souvenirs');
  assert.equal(await page.locator('#won').textContent(),'1 / 6');
  // rootLift gained its own chest after the original seven stops.
  const {SCENES}=require('../worldtree-journey-world.js');
  const caches=Object.entries(SCENES).flatMap(([id,m])=>m.props.filter(o=>o.kind==='coinChest').map(o=>[id,o.id,o.x,o.y]));
  assert.deepEqual(caches.sort(),[
   ['dyeYard','dye-ledge',17,4],['freightCut','freight-bank',16,3],
   ['highpass','crag-ledge',20,10],['lake','sluice-bank',9,8],
   ['netiCave','buried-side',19,7],['reedgate','reed-alcove',20,11],
   ['rootLift','root-watch',3,3],['southwall','orchard-hamper',19,6]
  ]);
  assert.deepEqual((await read()).purse.caches,['buried-side']);
  assert.equal(await page.locator('#opened').textContent(),'1 / 8');
 });
 console.log(device,'full epilogue, eight stops, chest, first secret, reload and return');
}

(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROMIUM_EXECUTABLE,args:['--mute-audio']});
 try{
  for(const device of devices){
   if(process.env.G390_CHARMS_ONLY){await styles(browser,device);continue;}
   if(process.env.G390_ASSIST_ONLY){await closeRange(browser,device);continue;}
   if(!process.env.G390_OUTINGS_ONLY&&!process.env.G390_CART_ONLY)await precision(browser,device);
   if(process.env.G390_AIM_ONLY)continue;
   if(device==='pad'){await padMenu(browser);continue;}
   if(!process.env.G390_OUTINGS_ONLY)await guardCart(browser,device);
   if(process.env.G390_CART_ONLY)continue;
   if(!process.env.G390_OUTINGS_ONLY){await closeRange(browser,device);await netiRhythm(browser,device);await buy(browser,device);await styles(browser,device);}
   await outing(browser,device);
  }
  if(!process.env.G390_DEVICES){await precision(browser,'pad');await padMenu(browser);}
 }finally{await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1;});
