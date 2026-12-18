// Two real touch contacts on the source build. Only the initial save is
// supplied. All subsequent checks use visible controls and the saved game.
const assert=require('node:assert/strict');
const {chromium}=require(process.env.PLAYWRIGHT_MODULE||'playwright');
const {check}=require('./playtest-worldtree-g385.cjs');
const {ward2}=require('./worldtree-offline/scenes.json');

async function fingers(page){
 const cdp=await page.context().newCDPSession(page),points=new Map();
 async function point(selector,dx=0,dy=0){
  const r=await page.locator(selector).boundingBox();
  assert.ok(r&&r.width&&r.height,selector+' is visible');
  return {x:r.x+r.width/2+dx,y:r.y+r.height/2+dy};
 }
 async function send(type,id,selector,dx,dy){
  const xy=selector?await point(selector,dx,dy):points.get(id);
  if(type==='End')points.delete(id);else points.set(id,xy);
  await cdp.send('Input.dispatchTouchEvent',{type:'touch'+type,touchPoints:[{...xy,id}]});
 }
 return {down:(...args)=>send('Start',...args),move:(...args)=>send('Move',...args),up:id=>send('End',id)};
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
async function run(browser){
 for(const device of ['phone','short']){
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
