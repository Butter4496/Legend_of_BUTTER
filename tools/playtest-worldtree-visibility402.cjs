// Run against the source server. All saves belong to fresh browser contexts.
// Check the rendered HUD and real inputs, including crossing the counter
// window and rotating with both a boss meter and an edible apple visible.
const assert=require('node:assert/strict');
const {chromium}=require(process.env.PLAYWRIGHT_MODULE||'playwright');
const {check}=require('./playtest-worldtree-g385.cjs');
const {first,ifrit,glass2}=require('../test/fixtures/worldtree-g367-effects.json');

function state(button){
 const css=getComputedStyle(button),edge=getComputedStyle(button,'::after');
 const r=button.getBoundingClientRect();
 return {disabled:button.disabled,blocked:button.dataset.blocked,phase:button.dataset.state,
  cut:button.dataset.cut,stance:button.dataset.stance,wait:Number(button.style.getPropertyValue('--wait')),
  opaque:css.opacity==='1',lock:edge.backgroundImage.includes('svg')&&edge.opacity==='1'&&edge.maskImage==='none',
  center:[r.x+r.width/2,r.y+r.height/2],width:r.width,height:r.height};
}
const action=(page,device,name)=>page.locator(device==='keyboard'?'#'+name:'#thumb'+name[0].toUpperCase()+name.slice(1)).evaluate(state);

async function pouch(browser,device){
 await check(browser,device,{...first,purse:{...first.purse,stones:0}},async({page,until})=>{
  await until(1100);
  const shot=await action(page,device,'ranged');
  assert.ok(shot.disabled&&shot.opaque&&!shot.wait&&!shot.cut);
  assert.equal(shot.blocked,'empty');
  const count=page.locator(device==='keyboard'?'#stoneCount':'#thumbStoneCount');
  assert.equal(await count.innerText(),'0');
  assert.ok(await count.evaluate(e=>getComputedStyle(e).backgroundColor!=='rgba(0, 0, 0, 0)'));
 });
 await check(browser,device,first,async({page,until,read,counter})=>{
  await until(1100);
  const sling=await action(page,device,'ranged'),start=await action(page,device,'dodge');
  assert.equal(sling.cut,'open');assert.equal(sling.blocked,'');
  assert.ok(!start.disabled&&!start.lock);
  await counter(1350);
  const won=await action(page,device,'dodge');
  assert.ok(won.opaque&&!won.lock&&won.phase==='counter');
  await until(1995);
  const wait=await action(page,device,'dodge');
  assert.ok(wait.opaque&&wait.disabled&&!wait.lock&&wait.wait>0&&wait.wait<1);
  assert.equal(wait.blocked,'wait');
  await until(2430);
  const ready=await action(page,device,'dodge');
  assert.ok(ready.opaque&&!ready.disabled&&!ready.lock&&!ready.wait&&!ready.blocked);
  assert.deepEqual(ready.center,start.center);
  assert.equal((await read()).purse.gold,1);
 });
}
async function stance(browser,device){
 await check(browser,device,glass2,async({page,tap,until})=>{
  const free=await action(page,device,'dodge');
  await tap(320,'tool',135);await until(500);
  const held=await action(page,device,'dodge');
  assert.ok(!free.disabled&&held.disabled&&held.lock&&held.opaque);
  assert.equal(held.blocked,'lock');
  assert.equal((await action(page,device,'use')).stance,'on');
  await tap(825,'tool',110);await until(1000);
  const released=await action(page,device,'dodge');
  assert.equal((await action(page,device,'use')).stance,'');
  assert.ok(!released.disabled&&!released.lock&&!released.blocked);
  assert.deepEqual(free.center,released.center);
 });
}
async function dash(browser,device){
 await check(browser,device,ifrit,async({page,tap,until})=>{
  const start=await action(page,device,'dash');
  await tap(175,'dash',75);await until(275);
  const active=await action(page,device,'dash');
  assert.ok(active.opaque&&active.phase==='active');
  await until(520);
  const waiting=await action(page,device,'dash');
  assert.ok(waiting.opaque&&waiting.phase==='waiting'&&waiting.wait>0);
  await until(815);
  const ready=await action(page,device,'dash');
  assert.ok(!ready.wait&&!ready.disabled&&ready.opaque);
  assert.deepEqual(ready.center,start.center);
 });
}

function layout(){
 const q=s=>document.querySelector(s),rect=s=>q(s).getBoundingClientRect();
 const overlaps=(a,b)=>a.left<b.right-.25&&a.right>b.left+.25&&a.top<b.bottom-.25&&a.bottom>b.top+.25;
 const issues=[];
 const hp=q('#hp'),digits=getComputedStyle(hp,'::before').content;
 if(!digits.includes(hp.getAttribute('aria-valuenow')))issues.push('health');
 if(rect('#hp .meter').width<24||rect('#hp .meter').right>rect('.condition').right)issues.push('meter');
 const blocks=['.condition','#snack','#bossStatus','.start','#swap','#lanternToggle','#thumbAttack','#thumbDash','#thumbDodge','#thumbRanged','#thumbUse','.pad'];
 for(const [i,id] of blocks.entries()){
  const a=rect(id);
  if(!a.width||a.left<-.5||a.top<-.5||a.right>innerWidth+.5||a.bottom>innerHeight+.5)issues.push(id+' outside');
  if(q(id).matches('button')&&(a.width<44||a.height<44))issues.push(id+' small');
  for(const other of blocks.slice(i+1))if(overlaps(a,rect(other)))issues.push(id+' overlaps '+other);
 }
 for(const el of q('.pad').querySelectorAll('button')){
  const r=el.getBoundingClientRect();
  if(r.width<44||r.height<44)issues.push('pad small');
 }
 return issues;
}
async function rotate(browser){
 await check(browser,'short',{...ifrit,hp:2,orchard:{count:3}},async({page,until,read})=>{
  let time=0;
  for(const size of ['568x320','480x274','667x375','740x360','844x390','320x568','360x640','390x844','430x932','568x320']){
   const [width,height]=size.split('x').map(Number);
   await page.setViewportSize({width,height});await until(time+=100);
   assert.deepEqual(await page.evaluate(layout),[],size);
  }
  const hp=page.locator('#hp'),food=page.locator('#snack'),where=await food.boundingBox();
  assert.equal(await hp.getAttribute('aria-valuenow'),'2');
  await page.touchscreen.tap(where.x+where.width/2,where.y+where.height/2);await until(time+125);
  assert.equal(await hp.getAttribute('aria-valuenow'),'3');
  assert.equal((await read()).hp,3);
  assert.deepEqual(await food.boundingBox(),where);
 });
}
(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROMIUM_EXECUTABLE||undefined});
 try{
  await rotate(browser);
  console.log('Compact arena health, food and touch targets after rotation OK');
  for(const device of ['short','phone','keyboard']){
   await stance(browser,device);
   await dash(browser,device);
   await pouch(browser,device);
   console.log(device,'stance, dash, ammunition, interrupt, counter and recovery OK');
  }
 }finally{await browser.close();}
})().catch(error=>{console.error(error);process.exitCode=1;});
