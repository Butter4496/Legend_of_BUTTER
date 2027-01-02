// The same equipped walk to both sides of a real lamp, including a
// reversal and a blocked step in the south passage. Run on a source build.
const {check}=require('./playtest-worldtree-g385.cjs');
const {chromium}=require(process.env.PLAYWRIGHT_MODULE||'playwright');
const assert=require('node:assert/strict'),fs=require('node:fs');
const shots=process.env.G407_SHOTS;
if(shots)fs.mkdirSync(shots,{recursive:true});
const owned=['staff','bow','sword','rope','shroud','crown'];
async function turn(browser,device,item){
 const hood=item==='shroud';
 const seed={v:1,scene:'netiHut',rig:{docked:true,open:true},p:{x:10,y:12},face:'right',owned,
  equipped:item,worn:hood,lanternOn:true,dungeons:{cleared:owned.slice(1)}};
 await check(browser,device,seed,async({read,until,page,press,tap})=>{
  const shot=async tag=>{if(shots)await page.screenshot({path:shots+'/'+device+'-'+item+'-'+tag+'.png'});};
  let t=250;
  await until(t);await shot('start');
  const first=await read();
  assert.equal(first.scene,'netiHut');assert.equal(first.equipped,item);
  if(hood)assert.equal(first.worn,true);
  async function cross(dir,x,y,label=dir){
   await press(t,dir);const stride=hood?198:150;
   for(let i=1;i<=8;i++){
    await until(t+Math.round(stride*i/4));
    if(i===6)await press(t+Math.round(stride*1.5),dir,'End');
    if(shots)await shot(label+i);
   }
   t+=stride*2+110;await until(t);await shot(label+'-stop');
   const s=await read();assert.deepEqual(s.p,{x,y},device+' '+item+' '+label);assert.equal(s.face,dir);
  }
  await cross('right',12,12);
  await tap(t,'right');await until(t+=285);
  assert.deepEqual((await read()).p,{x:12,y:12});await shot('blocked');
  await cross('up',12,10);await cross('left',10,10);await cross('down',10,12);
  await press(t,'left');await press(t+75,'left','End');await press(t+75,'right');
  await press(t+132,'right','End');await until(t+=570);await shot('reverse');
  let state=await read();
  assert.deepEqual(state.p,{x:10,y:12});
  if(item==='staff'){
   await tap(t,'tool');await until(t+=430);await shot('off');
   assert.equal((await read()).lanternOn,false);
   await tap(t,'tool');await until(t+=475);await shot('on');
   assert.equal((await read()).lanternOn,true);
  }
  if(item!=='crown'){
   await tap(t,'up');await tap(t+230,'down');await until(t+=495);
   await tap(t,'attack');await until(t+110);await shot('windup');
   await until(t+220);await shot('contact');await until(t+=760);await shot('after');
   if(hood)assert.ok(!(await read()).worn);
  }
  state=await read();await page.reload();await page.locator('main[aria-busy=false]').waitFor({state:'attached'});
  await until(t+450);
  const next=await read();
  for(const key of ['p','face','owned','equipped','lanternOn','litLamps','worn','dungeons','hp'])assert.deepEqual(next[key],state[key],key);
  console.log(device,item,'4 directions, two strides, blocked, reverse, use and reload OK');
 });
}
(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROMIUM_EXECUTABLE||undefined});
 try{
  for(const d of (process.env.G407_DEVICES||'keyboard,short,phone').split(','))
   for(const item of (process.env.G407_ITEMS||'staff,crown,shroud').split(','))await turn(browser,d,item);
 }finally{await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1;});
