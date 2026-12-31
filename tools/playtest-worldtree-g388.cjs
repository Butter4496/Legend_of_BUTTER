// Two real touch contacts on the source build. Only the initial save is
// supplied. All subsequent checks use visible controls and the saved game.
const assert=require('node:assert/strict');
const {chromium}=require(process.env.PLAYWRIGHT_MODULE||'playwright');
const {check}=require('./playtest-worldtree-g385.cjs');
const {first}=require('../test/fixtures/worldtree-g367-effects.json');
const {ward2}=require('./worldtree-offline/scenes.json');

async function fingers(page){
 const cdp=await page.context().newCDPSession(page),points=new Map();
 async function point(selector,dx=0,dy=0){
  const r=await page.locator(selector).boundingBox();
  assert.ok(r&&r.width&&r.height,selector+' is visible');
  return {x:r.x+r.width/2+dx,y:r.y+r.height/2+dy};
 }
 async function send(type,id,selector,dx,dy){
  const xy=typeof selector==='string'?await point(selector,dx,dy):selector??points.get(id);
  if(type==='End')points.delete(id);else points.set(id,xy);
  await cdp.send('Input.dispatchTouchEvent',{type:'touch'+type,touchPoints:[{...xy,id}]});
 }
 return {point,down:(...args)=>send('Start',...args),move:(...args)=>send('Move',...args),up:id=>send('End',id)};
}

async function onePress({page,until,read}){
 const {down,up}=await fingers(page);
 await down(1,'.pad');
 let ms=50;
 async function once(button,inspect,duration=60){
  await until(ms);await down(2,button);await until(ms+=duration);
  inspect(await read());
  await up(2);await until(ms+=80);
  inspect(await read());
 }
 await once('#previousGear',s=>assert.equal(s.equipped,'rope'));
 await once('#lanternToggle',s=>assert.equal(s.lanternOn,false));
 await once('#snack',s=>{assert.equal(s.hp,3);assert.equal(s.orchard.count,2);});
 await once('#thumbRanged',s=>assert.equal(s.purse.stones,ward2.purse.stones-1),800);
 // START has click semantics. It must still open under a second finger.
 await down(2,'#journal');await until(ms+=50);await up(2);await until(ms+=80);
 assert.ok(await page.locator('#book').isVisible());
 await up(1);await page.locator('#closeBook').tap();
 assert.equal(await page.locator('.pad').getAttribute('data-active'),'false');
}
async function turn({page,until,read}){
 const {down,move,up}=await fingers(page);
 const direction=face=>page.locator('.pad[data-direction="'+face+'"]').waitFor({state:'attached',timeout:2500});
 await down(1,'.pad');await until(40);
 await move(1,'.pad',10,0);await until(85);await direction('right');
 await move(1,'.pad',75,0);await until(130);
 await move(1,'.pad',75,-15);await until(160);await direction('right');
 await move(1,'.pad',75,-33);await until(205);await direction('up');
 await move(1,'.pad');await until(320);await direction('');
 await until(670);
 const stopped=(await read()).p;
 await until(950);assert.deepEqual((await read()).p,stopped);
 await move(1,'.pad',0,42);await until(1020);await direction('down');
 await up(1);await until(1150);await direction('');
 // Return diagonally to the drawn centre after grabbing below it. A false
 // up press can turn Butter just as she stops, spoiling the next action.
 await down(1,'.pad',0,19);await until(1205);
 let ms=1205;
 for(const x of [16,40,78,62,38,26,22,19,16,13,11,9,7,5,0]){
  const y=ms<1270?19:Math.round(x*19/78);
  await move(1,'.pad',x,y);await until(ms+=30);
  const active=await page.locator('.pad').getAttribute('data-direction');
  assert.ok(active==='right'||!active,'unexpected '+active+' at '+x+','+y);
 }
 await direction('');await up(1);await until(1910);
 assert.equal((await read()).face,'right');
}
function gearWhileWalking(during){
 return async({page,until,read})=>{
  const {down,move,up}=await fingers(page);
  await down(1,'[data-face=up]');await until(50);
  await down(2,'#thumbUse');await until(335);
  assert.ok(await page.locator('#quickGear').isVisible());
  const paused=await read();
  if(during==='release')await up(1);
  if(during==='turn')await move(1,'[data-face=left]');
  await until(435);
  assert.deepEqual((await read()).p,paused.p);
  await move(2,'#quickChoices [data-relic=rope]');await until(515);
  await up(2);await until(975);
  const current=await read();
  assert.equal(current.equipped,'rope');
  if(during==='hold')assert.ok(current.p.y<11);
  if(during==='turn')assert.ok(current.p.x<5&&current.face==='left');
  if(during==='release')assert.deepEqual(current.p,{x:5,y:11});
  else await up(1);
  await until(1250);const stopped=(await read()).p;
  await until(1450);assert.deepEqual((await read()).p,stopped);
  assert.equal(await page.locator('.pad').getAttribute('data-active'),'false');
 };
}
async function shortCounter({page,until,read,tap}){
 const {down,move,up}=await fingers(page);
 await tap(0,'left');await tap(210,'right');
 await until(1350);await down(1,'#thumbDodge');await until(1425);
 await move(1,'#thumbDodge',8,35);await until(1510);
 assert.equal(await page.locator('#thumbAttack').getAttribute('data-held'),'true');
 assert.equal(await page.locator('#thumbDodge').getAttribute('data-held'),'false');
 await up(1);await until(1600);
 assert.equal(await page.locator('#thumbDodge').getAttribute('data-state'),'counter');
 await tap(1975,'down');await until(2600);
 const s=await read();
 assert.equal(s.hp,first.hp);assert.equal(s.purse.gold,first.purse.gold+1);
 assert.equal(s.purse.stones,first.purse.stones+2);
}

async function steadyAim({page,until,read}){
 const {down,move,up}=await fingers(page);
 const held=async button=>assert.equal(await page.locator(button).getAttribute('data-held'),'true',button);
 await down(1,'#thumbDodge',22,0);await until(40);
 await move(1,'#thumbDodge',32,0);await until(95);await held('#thumbDodge');
 await up(1);await until(300);
 assert.equal((await read()).worn,false);
 await until(1150);await down(1,'#thumbRanged',-28,0);await until(1200);
 await held('#thumbRanged');await up(1);await until(2150);
 assert.equal((await read()).purse.stones,ward2.purse.stones-1);
 await down(1,'#thumbDodge',2,-28);await until(2200);
 await held('#thumbDodge');await up(1);await until(3275);
 await down(1,'#thumbAttack',22,32);await until(3350);
 await held('#thumbAttack');await up(1);await until(3480);
 assert.equal(await page.locator('.thumb button[data-held=true]').count(),0);
}

async function gearFlick({page,until,read}){
 const {down,move,up,point}=await fingers(page);
 const tray=page.locator('#quickGear');
 await down(1,'#thumbUse');await until(280);
 assert.ok(await tray.isVisible());
 const tile='#quickChoices [data-relic=rope]';
 const rope=await point(tile);
 const heading=page.locator('#quickHeading');
 const stable=async()=>{
  assert.deepEqual(await point(tile),rope,'the release target moved');
  assert.ok(await heading.evaluate(e=>e.scrollWidth<=e.clientWidth),'clipped preview');
 };
 await move(1,'#thumbUse',-8,4);await until(320);await up(1);await until(440);
 assert.ok(await tray.isVisible());
 // The native close event can arrive a frame later. Give control back
 // during the tap itself so a queued close cannot reset the boss clock.
 const closed=await page.evaluateHandle(()=>{
  const atTap=[];
  document.getElementById('quickClose').addEventListener('click',()=>{
   atTap.push(document.getElementById('thumbUse').getAttribute('aria-expanded'));
  },{once:true});
  return atTap;
 });
 await page.locator('#quickClose').tap();await until(610);
 assert.deepEqual(await closed.jsonValue(),['false']);await closed.dispose();
 assert.ok(!await tray.isVisible());assert.ok(!await page.locator('#book').isVisible());
 assert.equal((await read()).equipped,'shroud');
 await down(1,'#thumbUse');await until(680);await move(1,rope);await until(725);
 assert.ok(await page.locator(tile+'[data-marked=true]').isVisible());
 assert.match(await heading.textContent(),/밧줄/);await stable();
 const saved=await read();
 await move(1,'#thumbUse');await until(810);
 assert.equal(await heading.textContent(),'놓으면 취소');
 assert.equal(await page.locator('#quickChoices [data-marked=true]').count(),0);
 await stable();await up(1);await until(935);
 assert.ok(!await tray.isVisible());
 assert.deepEqual(await read(),saved,'releasing outside the tray must not equip or cast');
 await down(1,'#thumbUse');await until(1220);await move(1,rope);await until(1290);
 await move(1,'#thumbUse');await until(1375);await move(1,rope);await until(1440);
 await stable();assert.match(await heading.textContent(),/밧줄/);
 assert.equal(await page.locator('#quickChoices [aria-pressed=true]').getAttribute('data-relic'),'shroud');
 await up(1);await until(1570);
 assert.ok(!await tray.isVisible());
 const s=await read();
 assert.equal(s.equipped,'rope');assert.equal(s.worn,false);
}
async function rotate({page,until,read}){
 const {down,up,move}=await fingers(page);
 const {width,height}=page.viewportSize();
 await down(1,'[data-face=up]');await until(70);
 await down(2,'#thumbAttack');await until(160);
 assert.equal(await page.locator('.pad').getAttribute('data-active'),'true');
 assert.equal(await page.locator('#thumbAttack').getAttribute('data-held'),'true');
 // Use a fresh contact for the orientation change, with both thumbs held.
 await move(2,'#thumbRanged');await until(225);
 assert.equal(await page.locator('#thumbAttack').getAttribute('data-held'),'false');
 await up(2);await until(725);await down(2,'#thumbAttack');await until(810);
 assert.equal(await page.locator('#thumbAttack').getAttribute('data-held'),'true');
 await page.setViewportSize({width:height,height:width});await until(1160);
 await page.locator('.pad[data-active=false]').waitFor({state:'attached',timeout:3000});
 assert.equal(await page.locator('.thumb button[data-held=true]').count(),0);
 await until(1520);const p=(await read()).p;
 await until(1820);assert.deepEqual((await read()).p,p);
 // Neither lifting the two old contacts nor starting a new touch should
 // commit a stale action. Move back down with a fresh press.
 await up(2);await up(1);await until(1900);
 await down(1,'[data-face=down]');await until(2100);await up(1);await until(2350);
 assert.ok((await read()).p.y>p.y);
}
async function closeOutside({page,until}){
 const {down,up}=await fingers(page);
 await down(1,'#thumbUse');await until(320);await up(1);await until(400);
 assert.ok(await page.locator('#quickGear').isVisible());
 await down(1,'#journal');await until(450);await up(1);await until(570);
 assert.ok(!await page.locator('#quickGear').isVisible());
 assert.ok(!await page.locator('#book').isVisible());
}
async function run(browser){
 for(const device of ['phone','short']){
  await check(browser,device,ward2,rotate);
  await check(browser,device,ward2,closeOutside);
  console.log(device,'release controls on rotation, dismiss without click-through OK');
  await check(browser,device,first,shortCounter);
  await check(browser,device,ward2,steadyAim);
  await check(browser,device,ward2,gearFlick);
  console.log(device,'short dodge-counter, edge taps, drift and single-move gear flick OK');
  await check(browser,device,ward2,turn);
  console.log(device,'short push, long drag, turn, neutral and restart OK');
  await check(browser,device,{...ward2,hp:2,orchard:{count:3}},onePress);
  console.log(device,'one press per gear, lantern, snack and sling, secondary START OK');
  for(const gesture of ['hold','turn','release'])await check(browser,device,ward2,gearWhileWalking(gesture));
  console.log(device,'gear drag honours hold, turn, release during pause');
 }
}

if(require.main===module)(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROMIUM_EXECUTABLE||undefined});
 try{await run(browser);}finally{await browser.close();}
})().catch(error=>{console.error(error);process.exitCode=1;});
