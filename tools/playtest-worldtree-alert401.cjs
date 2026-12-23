// Read the finished field, including the last frames when a shot would arrive
// too late. The original save and the practice room use independent clocks.
const assert=require('node:assert/strict');
const {chromium}=require(process.env.PLAYWRIGHT_MODULE||'playwright');
const {check}=require('./playtest-worldtree-g385.cjs');
const {fromBackpack}=require('./playtest-worldtree-rally393.cjs');
const {first}=require('../test/fixtures/worldtree-g367-effects.json');

async function frame(page,mobile){
 return page.evaluate(touch=>{
  const field=document.getElementById('field'),{width:w,height:h}=field;
  const data=field.getContext('2d').getImageData(0,0,w,h).data;
  let red=0,gold=0,left=w,right=0,last=0;
  for(let i=0;i<data.length;i+=4){
   if(data[i]===244&&data[i+1]===72&&data[i+2]===63){
    const x=i/4%w;
    left=Math.min(left,x);right=Math.max(right,x);red++;last=i;
   }else if(data[i]===255&&data[i+1]===191&&data[i+2]===57)gold++;
  }
  const button=document.getElementById(touch?'thumbRanged':'ranged');
  const scale=field.clientWidth/w;
  return {warn:red>8,cut:gold>4,open:button.dataset.cut==='open',
   bottom:field.getBoundingClientRect().top+(1+Math.floor(last/4/w))*field.clientHeight/h,
   width:(right-left)*scale,x:(left+right)*scale/2};
 },mobile);
}

async function drone(browser,device){
 await fromBackpack(browser,device,async({page,mobile,tap,pass,wait,read,snapshot,board})=>{
  await tap('[data-lesson=parry]');await wait();await pass(900);
  assert.equal(await board.getAttribute('data-guide'),'shoot');
  await tap('#linkNext');await wait();
  assert.equal(await board.getAttribute('data-link'),'parry-fast');
  let last='',center;
  const transitions=[];
  for(let ms=0;ms<2080;ms+=25){
   await pass(25);
   const f=await frame(page,mobile);
   assert.equal(f.cut,f.open,device+' gold must match the control at '+ms);
   const status=f.warn?f.cut?'interrupt':'too late':'clear';
   if(status!==last){transitions.push(status);last=status;}
   if(!f.warn)continue;
   center??=f.x;
   assert.ok(Math.abs(f.x-center)<3,device+' warning jumped to the other side');
  }
  assert.deepEqual(transitions,['clear','interrupt','too late','clear']);
  assert.equal(await board.getAttribute('data-rally'),'miss');
  await tap('#linkBack');await wait();assert.deepEqual(await read(),snapshot);
 },{save:first,tool:'staff'});
}

async function patrol(browser,device,stones){
 const mobile=device!=='keyboard';
 const save={...first,p:{x:12,y:3},purse:{...first.purse,stones}};
 await check(browser,device,save,async({page,press,until,read})=>{
  await until(675);
  const start=await frame(page,mobile);
  assert.ok(start.warn&&!start.open&&!start.cut);
  await until(1100);
  const rush=await frame(page,mobile);
  assert.ok(rush.warn&&rush.width>start.width*1.6,'the second stem appears at staff timing');
  assert.equal(rush.open,!!stones);assert.equal(rush.cut,!!stones);
  if(!stones)return;
  await press(1140,'shot');await until(1225);
  const stopped=await frame(page,mobile);
  assert.ok(!stopped.warn&&!stopped.cut);
  await press(2775,'shot','End');await until(3250);
  const after=await read();
  assert.equal(after.hp,first.hp);assert.equal(after.purse.gold,1);
 });
}

async function chest(browser){
 const save={...first,scene:'relic-bow-entry',checkpoint:{x:12,y:13},p:{x:16,y:6},face:'down'};
 await check(browser,'short',save,async({page,until,read})=>{
  const button=page.locator('#inspect');
  await until(300);
  const box=await button.boundingBox();
  assert.ok(box?.height>=44);
  for(const ms of [700,875,1350,1600]){
   await until(ms);
   const f=await frame(page,true);
   assert.ok(f.warn);
   assert.equal(f.cut,ms<1600);assert.equal(f.open,f.cut);
   assert.ok(f.bottom<box.y,'a canvas warning must also clear the DOM button');
   assert.deepEqual(await button.boundingBox(),box);
  }
  await page.touchscreen.tap(box.x+box.width/2,box.y+box.height/2);
  await until(1650);
  // Both keepers are alive. A tap should explain the lock and leave
  // the remaining wind-up visible, without granting the dungeon key.
  assert.match(await page.locator('#fieldNotice').textContent(),/문지기/);
  assert.ok((await frame(page,true)).warn);
  assert.ok(!(await read()).dungeons.keys.includes('bow'));
 });
}

(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROMIUM_EXECUTABLE});
 try{
  for(const device of ['short','phone','keyboard']){
   await drone(browser,device);
   await patrol(browser,device,6);
   await patrol(browser,device,0);
   console.log(device,'continuous tell, release, staff window, interruption, empty pouch, original campaign');
  }
  await chest(browser);
  console.log('short','bow keeper and fixed, tappable chest prompt');
 }finally{await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1;});
