// The viewport can extend beyond the cached painting at these exits. Inspect
// the underlying field, since the mobile HUD can hide the missing background.
// G406_ROUTE points to a completed G367_PROGRESS test run for an atlas sweep.
// G406_SHOTS optionally writes real field captures at both orientations.
const assert=require('node:assert/strict');
const fs=require('node:fs'),path=require('node:path');
const {chromium}=require(process.env.PLAYWRIGHT_MODULE||'playwright');
const {glass2}=require('../test/fixtures/worldtree-g367-effects.json');
const {check}=require('./playtest-worldtree-g385.cjs');
const key='butter.elias-treasures.v1';
const edges=[
 ['cache',21,7],['entry',12,14],['gallery',17,6],['serviceHall',20,6],
 ['netiCave',4,10],['gabiaHall',5,13],['basaltRun',4,13],['hearth',7,14],
 ['ashmarket',3,10],['rainStacks',20,12],['belfry',8,13]
];
async function samples(){
 const file=process.env.G406_ROUTE;
 if(!file)return edges.map(([scene,x,y])=>({...glass2,scene,p:{x,y},checkpoint:{x,y}}));
 const {SCENES}=await import('../worldtree-journey-world.js');
 const run=JSON.parse(fs.readFileSync(file,'utf8')),finished=run.at(-1)[1];
 assert.equal(finished.owned.length,6,'Use a complete test run, including the trip home');
 const score=({p})=>Math.max(Math.abs(p.x-12)*.65,Math.abs(p.y-8));
 const byRoom=new Map();
 for(const [,state] of run){
  const old=byRoom.get(state.scene);
  if(!old||score(state)>score(old))byRoom.set(state.scene,state);
 }
 // For optional branches and rooms crossed without saving, use the actual
 // entrance from the world graph. These are visual probes, not progression.
 const rooms=Object.values(SCENES),doors=rooms.flatMap(room=>room.exits);
 for(const room of rooms){
  const scene=room.id;
  if(byRoom.has(scene)||room.relicDungeon?.id==='staff')continue;
  const entrance=doors.find(e=>e.to===scene);
  assert.ok(entrance?.arrive,'No entrance to '+scene);
  byRoom.set(scene,{...finished,scene,p:entrance.arrive,checkpoint:room.spawn??entrance.arrive,
   face:entrance.arriveFace??entrance.face,seen:[...new Set([...finished.seen,scene])]});
 }
 return [...byRoom.values()];
}
async function inspect(browser,saves){
 await check(browser,'phone',saves[0],async({page,until,read})=>{
  let time=0;
  for(const save of saves){
   if(save!==saves[0]){
    await page.evaluate(([k,s])=>localStorage.setItem(k,JSON.stringify(s)),[key,save]);
    await page.reload();
    await page.locator('main[aria-busy=false]').waitFor({state:'attached'});
    await page.evaluate(()=>document.fonts.ready);
   }
   const {scene,p}=save;
   for(const [width,height] of [[844,390],[390,844]]){
    await page.setViewportSize({width,height});await until(time+=300);
    const state=await read();
    assert.equal(state.scene,scene);assert.deepEqual(state.p,p,scene);
    const empty=await page.locator('#field').evaluate(canvas=>{
     const {width:w,height:h}=canvas;
     const {data}=canvas.getContext('2d').getImageData(0,0,w,h);
     // Fallback colours from paintFloor. Isolated matching pixels in
     // the actors or HUD are harmless. A stripe of exposed canvas isn't.
     const blank=new Set([0x353745,0x514b54,0x9dc5c2,0x7bb8b2,0x9cac87,0x9ba4a8]);
     let count=0;
     for(let i=0;i<data.length;i+=4){
      if(blank.has((data[i]<<16)+(data[i+1]<<8)+data[i+2]))count++;
     }
     return count/(w*h);
    });
    if(process.env.G406_SHOTS){
     const dir=path.resolve(process.env.G406_SHOTS,width+'x'+height);
     fs.mkdirSync(dir,{recursive:true});
     await page.screenshot({path:path.join(dir,scene+'.png')});
    }
    assert.ok(empty<.001,scene+' '+width+'×'+height+' uncovered '+(empty*100).toFixed(2)+'%');
   }
   console.log(scene,'both orientations painted');
  }
 });
}
(async()=>{
 const saves=await samples();
 const browser=await chromium.launch({executablePath:process.env.CHROMIUM_EXECUTABLE});
 try{await inspect(browser,saves);console.log(saves.length,'rooms checked');}
 finally{await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1;});
