// Play actual inputs from a disposable backpack, then check that the
// best, the cosmetic and the original save follow separate lifetimes.
const assert=require('node:assert/strict');
const {chromium}=require(process.env.PLAYWRIGHT_MODULE||'playwright');
const {fromBackpack}=require('./playtest-worldtree-rally393.cjs');

async function cup(browser,device){
 await fromBackpack(browser,device,async({page,read,action,board,pass,reaction,wait,move,tap,start,expectMark,snapshot,url})=>{
  const readCard=()=>page.evaluate(()=>JSON.parse(localStorage.getItem('worldtree-rally.v1')));
  const count=()=>board.locator('#linkCount').innerText();
  const back=async()=>{
   assert.equal(await page.locator('#linkBack').innerText(),'복귀');
   await tap('#linkBack');
   await wait();assert.ok(await board.isHidden());
   assert.deepEqual(await read(),snapshot);assert.equal(page.url(),url);
  };
  async function lane(index,beatCount=3,glint=true){
   const id=['rally-cup','rally2-cup','rally3-cup'][index];
   assert.equal(await board.getAttribute('data-link'),id);
   assert.equal(await board.getAttribute('data-started'),'false');
   assert.equal(await count(),index*3+' / 9');
   await start(['vz','xvz','xcxz'][index]);
   assert.ok(await page.locator('#linkNext').isDisabled());
   if(device==='keyboard'){
    await page.keyboard.press('n');await pass(40);
    assert.equal(await board.getAttribute('data-link'),id);
   }
   for(let hit=1;hit<=beatCount;hit++){
    await expectMark(hit===3?'홈런':'튕겨');
    if(glint){
     for(let i=0;i<20&&await action.getAttribute('data-sweet')!=='on';i++)await pass(20);
     assert.equal(await action.getAttribute('data-sweet'),'on');
     await reaction(50);
     assert.equal(await action.getAttribute('data-sweet'),'on');
    }
    await move('z');await pass(280);
    const goal=index*3+hit+' / 9';
    // A normal return can spend longer in flight to a distant target.
    for(let i=0;i<12&&await count()!==goal;i++)await pass(20);
    assert.equal(await count(),goal);
    assert.equal(await board.locator('#linkSteps [data-grade=clean]').count(),glint?hit:0);
   }
   await expectMark(beatCount===3&&index<2?'다음':'다시',2300);
   assert.equal(await board.locator('.stamps canvas').count(),9);
   assert.equal(await board.locator('.stamps [data-grade=empty]').count(),9-index*3-beatCount);
   assert.deepEqual(await read(),snapshot);assert.equal(page.url(),url);
  }
  assert.equal(await readCard(),null);
  await tap('[data-lesson=rally-cup]');await wait();
  await lane(0);await move('z');await wait();await lane(1,1);
  assert.equal((await readCard()).trail,'1111');
  await move('z');await wait();
  assert.equal(await count(),'0 / 9');
  if(device==='phone'){
   // A no-glint clear also wins the flower. A later, cleaner clear
   // improves the same nine-hit streak, without averaging attempts.
   for(let i=0;i<3;i++){
    await lane(i,3,false);
    await move('z');await wait();
   }
   assert.equal((await readCard()).trail,'000000000');
  }
  for(let i=0;i<3;i++){
   await lane(i);
   if(i<2){await move('z');await wait();}
  }
  assert.equal(await board.locator('#linkName').innerText(),'황금 9정타!');
  assert.match(await board.locator('#linkTip').textContent(),/별꽃/);
  assert.equal((await readCard()).trail,'111111111');
  await back();await page.reload();await wait();
  assert.deepEqual(await read(),snapshot);
  const pack=async()=>{await tap('#journal');await tap('[aria-controls=pack]');await tap('[data-item=bow]');};
  await pack();
  assert.match(await page.locator('[data-lesson=rally-cup]').textContent(),/9연타 · 정타 9개/);
  assert.match(await page.locator('#rallyLook strong').textContent(),/별꽃/);
  await tap('#rallyLook');
  assert.equal((await readCard()).selected,0);
  await page.reload();await wait();await pack();
  assert.match(await page.locator('#rallyLook strong').textContent(),/기본/);
  await tap('[data-lesson=rally-cup]');await wait();
  await move('z');await expectMark('다시',2200);
  assert.equal(await board.locator('#linkName').innerText(),'먼저 띄워요');
  assert.equal((await readCard()).trail,'111111111');
  await tap('#linkNext');await wait();
  assert.equal(await board.getAttribute('data-link'),'rally');
  await back();
  console.log(device,'4-hit miss, restart, nine glints, look toggle, reload, practice and original save');
 });
}
(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROMIUM_EXECUTABLE});
 try{for(const device of (process.env.G394_DEVICES||'keyboard,phone,short,pad').split(','))await cup(browser,device);}
 finally{await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1;});
