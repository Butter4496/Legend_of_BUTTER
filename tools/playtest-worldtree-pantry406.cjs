// Check a trip to each shop with a disposable save. A purchase is committed
// before the player closes the counter. Preserve that behavior across reload.
const assert=require('node:assert/strict');
const {chromium}=require(process.env.PLAYWRIGHT_MODULE||'playwright');
const {glass2}=require('../test/fixtures/worldtree-g367-effects.json');
const {check}=require('./playtest-worldtree-g385.cjs');

const screens=[[320,568],[360,640],[390,844],[460,280],[480,274],[568,320],
 [640,360],[800,372],[844,390],[932,430],[768,1024]];
async function trade(browser,device,cart){
 const snapshot={...glass2,face:'up',scene:cart?'hub':'bakery',p:cart?{x:10,y:7}:{x:11,y:9},
  purse:{...glass2.purse,stones:3}};
 const mobile=device!=='keyboard';
 await check(browser,device,snapshot,async({page,read,until})=>{
  let t=0;
  const tap=selector=>mobile?page.locator(selector).tap():page.locator(selector).click();
  async function fit(){
   const layout=await page.locator('#pantry[open]').evaluate(root=>{
    const visible=[...root.querySelectorAll('.pantryShelf article:not([hidden])')];
    const contains=el=>{
     const b=el.getBoundingClientRect(),p=root.getBoundingClientRect();
     return b.top>=p.top&&b.left>=p.left&&b.bottom<=p.bottom&&b.right<=p.right&&
      b.bottom<=innerHeight&&b.right<=innerWidth&&b.top>=0&&b.left>=0;
    };
    const keys=[root.querySelector('[data-close]'),...visible.map(a=>a.querySelector('button'))];
    return {
     clip:Math.max(root.scrollHeight-root.clientHeight,root.scrollWidth-root.clientWidth),
     heading:contains(root.querySelector('.bookhead')),receipt:contains(root.querySelector('[data-receipt]')),
     labels:visible.map(a=>a.querySelector('h3').textContent),
     touch:keys.every(key=>{
      const r=key.getBoundingClientRect();
      return contains(key)&&r.height>=44&&r.width>=44&&key.contains(document.elementFromPoint(r.x+r.width/2,r.y+r.height/2));
     }),
     art:visible.every(a=>{
      const img=a.querySelector('canvas');
      return img&&contains(img)&&img.getContext('2d').getImageData(0,0,img.width,img.height).data.some((n,i)=>i%4===3&&n>180);
     })
    };
   });
   const labels=['우유빵','새총 짱돌'];if(!cart)labels.push('보온 보자기');
   assert.deepEqual(layout,{clip:0,heading:true,receipt:true,labels,touch:true,art:true},JSON.stringify(page.viewportSize())+' '+JSON.stringify(layout));
  }
  async function rotate(){
   if(mobile)for(const [width,height] of screens){
    await page.setViewportSize({width,height});await until(t+=100);await fit();
   }else await fit();
  }
  const open=async()=>{await tap('#inspect');await until(t+=150);};
  await open();await rotate();
  if(!cart){
   await tap('[data-buy=wrap]');await until(t+=80);
   assert.ok(await page.locator('[data-buy=wrap]').isDisabled());
   assert.equal((await read()).purse.gold,29);
   assert.match(await page.locator('#pantry [data-bread]').textContent(),/3칸/);
   await rotate();
  }
  await tap('[data-buy=stone]');await tap('[data-buy=bread]');await until(t+=100);
  const paid=await read();
  assert.equal(paid.purse.gold,cart?33:25);
  assert.equal(paid.purse.stones,9);assert.ok(paid.purse.bun);
  assert.equal(paid.purse.wrap,!cart);
  await page.reload();await page.locator('main[aria-busy=false]').waitFor({state:'attached'});
  await until(t+=500);assert.deepEqual(await read(),paid);
  await open();await fit();
  if(!cart)assert.ok(await page.locator('[data-buy=wrap]').isDisabled());
  await tap('#pantry [data-close]');await until(t+=180);
  await tap('#journal');await until(t+=150);
  assert.equal(await page.locator('#keptWrap').isVisible(),!cart);
  assert.deepEqual(await read(),paid);
 });
}
(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROMIUM_EXECUTABLE});
 try{
  for(const device of ['short','keyboard'])for(const cart of [false,true]){
   await trade(browser,device,cart);
   console.log(device,cart?'cart':'counter','art, targets, wallet, healing and saved inventory OK');
  }
 }finally{await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1;});
