// Use real controls in a fresh browser context. Reconstruct the final return
// from the older G367 record without changing a player's own save.
const {chromium}=require(process.env.PLAYWRIGHT_MODULE||'playwright');
const assert=require('node:assert/strict');
const {check}=require('./playtest-worldtree-g385.cjs');
const {glass2}=require('../test/fixtures/worldtree-g367-effects.json');
const heart={...glass2,scene:'heartwell',p:{x:9,y:8},checkpoint:{x:12,y:13},face:'up',
 witch:{...glass2.witch,ties:[...glass2.witch.ties,'rootspan']},
 court:{...glass2.court,procession:true,east:true,north:true},
 root:{...glass2.root,altar:true,shown:true,valve:'north',cooled:true,crossed:true,marks:1,bound:true},
 battleHp:1,urosState:{v:1,hp:1,p:{x:9,y:7},perch:1,face:'down',
  duel:{v:1,level:3,quarters:3,openLeft:0,returns:1,bound:true,reformLeft:0}}};

async function arc(page,until){
 const cdp=await page.context().newCDPSession(page);
 async function centre(selector){
  const r=await page.locator(selector).boundingBox();
  return {x:r.x+r.width/2,y:r.y+r.height/2};
 }
 const from=await centre('#thumbAttack'),to=await centre('#thumbUse');
 async function touch(type,u){
  const x=from.x+(to.x-from.x)*u,y=from.y+(to.y-from.y)*u;
  await cdp.send('Input.dispatchTouchEvent',{type:'touch'+type,touchPoints:[{id:7,x,y}]});
 }
 await touch('Start',0);
 for(let i=1;i<=8;i++){await until(200+10*i);await touch('Move',i/8);}
 // Wait far past the normal drawer delay and through the gold return.
 await until(700);assert.ok(await page.locator('#quickGear').isHidden());
 for(let i=1;i<=8;i++){await until(2180+10*i);await touch('Move',1-i/8);}
 await until(2625);await touch('End',0);
}

async function stance(browser,device,slide){
 await check(browser,device,heart,async({press,page,read,until})=>{
  if(slide)await arc(page,until);
  else{
   await press(0,'attack');
   await press(200,'tool','Start',2);await press(275,'tool','End',2);
   await press(2625,'attack','End');
  }
  await until(2900);
  const record=await read();
  assert.equal(record.scene,'heartwell');
  assert.ok(record.root.defeated);
  assert.equal(record.equipped,'crown');
  assert.ok(record.hp>=heart.hp);
  assert.ok(await page.locator('#quickGear').isHidden());
  console.log(device,slide?'one thumb':'hold and reflect','defeated',record.hp);
 });
}

(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROMIUM_EXECUTABLE||undefined});
 try{
  for(const device of ['phone','short','keyboard','pad']){
   if(device==='phone'||device==='short')await stance(browser,device,true);
   await stance(browser,device,false);
  }
 }finally{await browser.close();}
})().catch(error=>{console.error(error);process.exitCode=1;});
