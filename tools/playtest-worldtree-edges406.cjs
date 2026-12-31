// The viewport can extend beyond the cached painting at these exits. Inspect
// the underlying field, since the mobile HUD can hide the missing background.
const assert=require('node:assert/strict');
const {chromium}=require(process.env.PLAYWRIGHT_MODULE||'playwright');
const {glass2}=require('../test/fixtures/worldtree-g367-effects.json');
const {check}=require('./playtest-worldtree-g385.cjs');
const edges=[
 ['cache',21,7],['entry',12,14],['gallery',17,6],['serviceHall',20,6],
 ['netiCave',4,10],['gabiaHall',5,13],['basaltRun',4,13],['hearth',7,14],
 ['ashmarket',3,10],['rainStacks',20,12],['belfry',8,13]
];
async function inspect(browser,[scene,x,y]){
 const p={x,y};
 await check(browser,'phone',{...glass2,scene,p,checkpoint:p},async({page,until,read})=>{
  const state=await read();
  assert.equal(state.scene,scene);
  assert.deepEqual(state.p,p);
  let time=0;
  for(const [width,height] of [[844,390],[390,844]]){
   await page.setViewportSize({width,height});await until(time+=300);
   const empty=await page.locator('#field').evaluate(canvas=>{
    const {width:w,height:h}=canvas;
    const {data}=canvas.getContext('2d').getImageData(0,0,w,h);
    let count=0;
    for(let i=0;i<data.length;i+=4)if(data[i]===53&&data[i+1]===55&&data[i+2]===69)count++;
    return count/(w*h);
   });
   assert.ok(empty<.001,scene+' '+width+'×'+height+' uncovered '+(empty*100).toFixed(2)+'%');
  }
  console.log(scene,'both edges painted');
 });
}
(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROMIUM_EXECUTABLE});
 try{for(const edge of edges)await inspect(browser,edge);}
 finally{await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1;});
