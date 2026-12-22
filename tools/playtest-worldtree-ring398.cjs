// Real taps on the moving ring, with a disposable campaign record.
// node tools/playtest-worldtree-ring398.cjs <url> [G367_PROGRESS.json] [--v397]
const {chromium}=require(process.env.PLAYWRIGHT_MODULE||'playwright');
const {readFileSync}=require('node:fs');
const assert=require('node:assert/strict');
const {check}=require('./playtest-worldtree-g385.cjs');
const {first}=require('../test/fixtures/worldtree-g367-effects.json');
const prior=process.argv.includes('--v397');
const source=process.argv.slice(3).find(x=>!x.startsWith('--'));
const saves=source&&Object.fromEntries(JSON.parse(readFileSync(source,'utf8')));
const kit={...first,owned:['staff','bow','sword','rope'],equipped:'rope',water:{rubble:true}};
const bell=saves?.bellDeck??{...kit,scene:'belfry',p:{x:12,y:11},face:'up'};
const reeds={...(saves?.reed??kit),scene:'reedgate',p:{x:9,y:8},face:'right'};
const tool='#thumbUse';
async function controller(page){
 const cdp=await page.context().newCDPSession(page);
 let point;
 return async(action,selector=tool)=>{
  if(action==='touchStart'){
   const b=await page.locator(selector).boundingBox();
   assert.ok(b&&b.width>=44&&b.height>=44,selector);
   point={x:b.x+b.width/2,y:b.y+b.height/2,id:1};
  }
  await cdp.send('Input.dispatchTouchEvent',{type:action,touchPoints:action==='touchCancel'?[]:[point]});
 };
}
async function grip(browser,device,mode){
 await check(browser,device,bell,async({page,until,read})=>{
  const use=await controller(page),prompt=page.locator('#inspect');
  await until(1650);
  const atRest=await prompt.boundingBox();
  const leading=mode==='early'||mode==='far';
  const start=mode==='early'?1990:mode==='far'?1790:mode==='miss'?3030:2920;
  await until(start);
  const lit=mode!=='miss'&&!leading,down=await prompt.boundingBox();
  assert.equal((await prompt.innerText()).includes('발판 고리 걸기'),lit);
  if(!prior)assert.deepEqual(down,atRest);
  const button=mode==='direct'||leading?'#inspect':tool;
  await use('touchStart',button);
  await until(start+(mode==='hold'?320:mode==='miss'||!leading?140:70));
  await use(mode==='cancel'?'touchCancel':'touchEnd');
  await until(3530);
  const attached=mode==='direct'||(!prior&&(mode==='late'||mode==='early'));
  if(mode==='hold')assert.ok(await page.locator('#quickGear').isVisible());
  else assert.equal((await prompt.innerText()).includes('묶기'),attached);
  assert.equal((await read()).witch.ties.includes('bell'),false);
  if(attached){
   if(!prior)assert.deepEqual(await prompt.boundingBox(),atRest);
   await use('touchStart','#inspect');await until(3580);await use('touchEnd');
   await until(3900);
   assert.ok((await read()).witch.ties.includes('bell'));
  }
  console.log(device,mode,'movement',Math.round(down.x-atRest.x),'px','caught',attached);
 });
}
async function knot(browser,device,hold){
 await check(browser,device,reeds,async({page,until,read})=>{
  const mobile=device==='short'||device==='phone';
  const touch=mobile&&await controller(page);
  async function input(start){
   if(device==='pad'){
    await page.evaluate(value=>{navigator.getGamepads()[0].buttons[2].pressed=value;},start);
   }else if(mobile)await touch(start?'touchStart':'touchEnd');
   else if(start)await page.keyboard.down('x');
   else await page.keyboard.up('x');
  }
  await until(825);await input(true);await until(890);await input(false);
  await until(915);
  const prompt=page.locator('#inspect');
  assert.ok((await prompt.innerText()).includes('묶기'));
  assert.equal((await read()).witch.ties.includes('reeds'),false);
  if(!prior&&mobile)assert.equal(await page.locator(tool+' span').textContent(),'묶기');
  await until(825+hold);await input(true);await until(890+hold);await input(false);
  await until(1580);
  const done=(await read()).witch.ties.includes('reeds');
  assert.equal(done,!prior||hold>=300);
  console.log(device,'X twice',hold,'ms, knot',done);
 });
}
(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROMIUM_EXECUTABLE||undefined});
 try{
  for(const device of ['phone','short']){
   for(const mode of ['late','miss','direct','cancel','hold','early','far'])await grip(browser,device,mode);
  }
  for(const device of ['phone','short','keyboard','pad'])for(const hold of [160,350])await knot(browser,device,hold);
 }finally{await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1;});
