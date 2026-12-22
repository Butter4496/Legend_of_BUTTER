// A real sweep over the middle of each button, on disposable G records.
const {chromium}=require(process.env.PLAYWRIGHT_MODULE||'playwright');
const assert=require('node:assert/strict');
const {check}=require('./playtest-worldtree-g385.cjs');
const {first}=require('../test/fixtures/worldtree-g367-effects.json');
const before=process.argv.includes('--v397');
const reed={...first,scene:'reedgate',p:{x:9,y:11},checkpoint:{x:9,y:11},face:'up',
 owned:['staff','bow','sword','rope'],equipped:'rope',previous:'sword'};

async function sweep(page,until,drive){
 const cdp=await page.context().newCDPSession(page),buttons={};
 for(const id of ['Attack','Use','Dash']){
  const r=await page.locator('#thumb'+id).boundingBox();
  buttons[id]={x:r.x+r.width/2,y:r.y+r.height/2};
 }
 let p=buttons.Attack;
 async function touch(type,at){
  await cdp.send('Input.dispatchTouchEvent',{type:'touch'+type,touchPoints:[{...at,id:5}]});
 }
 await until(175);await touch('Start',p);
 const path=drive?['Use','Dash','Attack']:['Use','Attack'];
 let t=200;
 for(const id of path){
  const to=buttons[id];
  for(let i=1;i<=6;i++){
   await until(t+=15);
   await touch('Move',{x:p.x+(to.x-p.x)*i/6,y:p.y+(to.y-p.y)*i/6});
  }
  p=to;
 }
 return ()=>touch('End',p);
}
async function sidestep(browser,device){
 await check(browser,device,reed,async({press,tap,until,read})=>{
  await tap(0,'left',75);
  if(device==='phone'||device==='short'){
   await press(175,'tool');await press(250,'attack','Move');
  }else{
   await tap(175,'tool');await press(250,'attack');
  }
  // The second finger has already lifted before the pull finishes.
  await press(325,'up','Start',2);await press(400,'up','End',2);
  await until(1000);
  const stepped=await read();
  assert.deepEqual(stepped.p,{x:8,y:before?11:10});
  await press(1800,'attack','End');await until(2550);
  const paid=await read();
  assert.deepEqual(paid.p,stepped.p);assert.equal(paid.hp,first.hp);
  assert.equal(paid.purse.gold,3);assert.ok(paid.purse.paid.includes('alder-axe'));
  console.log(device,'side',paid.p,paid.hp,paid.purse.gold);
 });
}

async function gather(browser,device,drive){
 await check(browser,device,reed,async({page,until,press,tap,read})=>{
  const touch=device==='phone'||device==='short';
  await tap(0,'left',75);
  let release;
  if(touch)release=await sweep(page,until,drive);
  else{
   await tap(175,'attack',75);await tap(250,'tool',75);
   if(drive)await tap(325,'dash',75);
   await press(drive?400:325,'attack');
   release=()=>press(2250,'attack','End');
  }
  const rim=page.locator(touch?'#thumbUse':'#use');
  await until(525);
  assert.equal(await rim.getAttribute('data-cast')||'',before?'':'pending');
  await until(785);
  assert.equal(await rim.getAttribute('data-cast')||'','');
  await until(2250);await release();await until(3325);
  const r=await read();
  console.log(device,drive?'drive':'gather',r.p,r.hp,r.purse.gold);
  assert.ok(await page.locator('#quickGear').isHidden());
  assert.equal(r.scene,'reedgate');assert.equal(r.equipped,'rope');
  if(!before){
   assert.deepEqual(r.p,{x:drive?6:8,y:11});
   assert.equal(r.hp,first.hp);assert.equal(r.purse.gold,3);
   for(const id of ['alder-drop','alder-axe'])assert.ok(r.purse.paid.includes(id));
  }else assert.ok(r.hp<first.hp||r.purse.gold<3);
 });
}

(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROMIUM_EXECUTABLE||undefined});
 try{
  for(const device of ['phone','short','keyboard','pad']){
   await sidestep(browser,device);
   for(const drive of [false,true])await gather(browser,device,drive);
  }
 }finally{await browser.close();}
})().catch(error=>{console.error(error);process.exitCode=1;});
