// Play the four approaches with normal input and carry each catch to a real cleat.
// Usage: [G407_SHOTS=/tmp/cord] node tools/playtest-worldtree-rope407.cjs URL
const fs=require('node:fs'),assert=require('node:assert/strict');
const {check}=require('./playtest-worldtree-g385.cjs');
const {chromium}=require(process.env.PLAYWRIGHT_MODULE||'playwright');
const shots=process.env.G407_SHOTS;
if(shots)fs.mkdirSync(shots,{recursive:true});
const owned=['staff','bow','sword','rope'];
const lanes=[
 ['ashmarket',12,10,'right',1210,'east',14,10],
 ['ashmarket',21,10,'left',1210,'east',19,10],
 ['belfry',12,4,'down',2440,'bell',12,6],
 ['belfry',12,13,'up',2440,'bell',12,11]
];
async function exercise(browser,device,[scene,x,y,face,ready,id,tx,ty]){
 const seed={v:1,scene,p:{x,y},face,owned,equipped:'rope',water:{spring:true,rubble:true},archive:{clasps:3,water:true,print:true},
  witch:{shelf:'right'},dungeons:{cleared:owned.slice(1)},cleared:['ash-wick','ash-eaves']};
 const touch=device==='short'||device==='phone';
 await check(browser,device,seed,async({tap,press,until,page,read})=>{
  const start=ready+(touch?50:0);
  const shot=async tag=>{if(shots)await page.screenshot({path:shots+'/'+device+'-'+face+'-'+tag+'.png'});};
  await until(ready);await shot('before');
  // The windup lasts only 50 ms. Observe the hand before the next
  // whole-body pose, including on touch where use commits on release.
  await press(ready,'tool');
  if(touch)await press(start,'tool','End');
  for(const t of [15,30,45,50,65,105,144,182,240,320]){
   if(!touch&&t===50)await press(ready+50,'tool','End');
   await until(start+t);await shot(t);
   if(t===65)assert.equal(await page.locator('#fieldNotice').isHidden(),true,'no catch before impact');
   if(t===182)assert.match(await page.locator('#fieldNotice').textContent(),/둑의 고리/);
  }
  assert.deepEqual((await read()).witch.ties,[]);
  await tap(start+360,face,220);await until(start+708);
  const at=await read();
  assert.deepEqual(at.p,{x:tx,y:ty});
  assert.deepEqual(at.witch.ties,[]);await shot('cleat');
  await tap(start+775,'tool');await until(start+1130);
  const tied=await read();
  assert.ok(tied.witch.ties.includes(id),device+' '+face+' did not catch '+id);
  await shot('tied');
  await tap(start+1200,face,210);await until(start+1575);
  const crossing=await read();
  assert.equal(crossing.scene,scene);assert.deepEqual(crossing.witch.ties,[id]);
  assert.equal(Math.abs(crossing.p.x-tx)+Math.abs(crossing.p.y-ty),2);
  await shot('crossed');
  console.log(device,scene,face,'cast, catch, carry, tie and cross',JSON.stringify(crossing.p));
 });
}
(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROMIUM_EXECUTABLE||undefined});
 try{
  for(const device of (process.env.G407_DEVICES||'keyboard,short,phone').split(','))
   for(const lane of lanes)await exercise(browser,device,lane);
 }finally{await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1});
