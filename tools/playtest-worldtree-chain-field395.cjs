// Pass a source server URL and the checkpoint file from G367_PROGRESS.
// Add --v394 when the server hosts the unmodified V394 source tree.
const assert=require('node:assert/strict');
const fs=require('node:fs');
const {chromium}=require(process.env.PLAYWRIGHT_MODULE||'playwright');
const {check}=require('./playtest-worldtree-g385.cjs');

// Start with real campaign equipment, patrols, drops and world flags.
// Only the starting square and Butter's facing differ from the room entry.
const fights=[
 {key:'first',x:7,y:8,face:'up',times:[[210,60],[630,65],[1090,70],[1610,68]],end:2820,
  ids:['fruit-fork','orchard-run','fruit-pit'],marks:['','','잇기','끝타'],gold:[1,4],land:[7,9]},
 {key:'works',x:16,y:7,face:'right',times:[[200,80],[675,80],[1150,80],[2120,80]],end:3480,
  ids:['yard-drone','yard'],marks:['','','','잇기'],gold:[2,3],land:[14,7]},
 {key:'reed',x:7,y:12,face:'left',times:[[210,60],[655,65],[1090,65]],end:2420,
  ids:['alder-axe','alder-drop'],marks:['','','잇기'],gold:[2,3],land:[6,12]}
];
async function replay(browser,device,saves,previous){
 const action=device==='phone'||device==='short'?'#thumbAttack':'#attack';
 const totals={attacks:0,defeated:0,damage:0,gold:0};
 for(const {key,x,y,face,times,end,ids,marks,gold,land} of fights){
  assert.ok(saves[key],'Missing campaign checkpoint '+key);
  const start={...saves[key],p:{x,y},face};
  await check(browser,device,start,async({page,tap,until,read})=>{
   for(const [i,[ms,duration]] of times.entries()){
    await until(ms);
    const paw=await page.locator(action).getAttribute('data-paw');
    assert.equal(paw||'',previous?'':marks[i],device+' '+key+' at '+ms);
    await tap(ms,'attack',duration);
   }
   await until(end);
   const s=await read();
   const down=s.patrolDown.filter(id=>!start.patrolDown.includes(id));
   assert.equal(s.scene,start.scene);
   assert.deepEqual(s.owned,start.owned);
   assert.equal(s.equipped,start.equipped);
   assert.deepEqual(down,previous?ids.slice(0,1):ids,key);
   assert.deepEqual(s.p,previous?start.p:{x:land[0],y:land[1]},key);
   assert.equal(start.hp-s.hp,previous?1:0,key);
   assert.equal(s.purse.gold-start.purse.gold,gold[previous?0:1],key);
   totals.attacks+=times.length;
   totals.defeated+=down.length;
   totals.damage+=start.hp-s.hp;
   totals.gold+=s.purse.gold-start.purse.gold;
  });
 }
 console.log(previous?'V394':'V395',device,totals);
}
module.exports={fights};
if(require.main===module)(async()=>{
 const saves=Object.fromEntries(JSON.parse(fs.readFileSync(process.argv[3],'utf8')));
 const browser=await chromium.launch({executablePath:process.env.CHROMIUM_EXECUTABLE});
 try{
  for(const device of (process.env.G395_DEVICES||'keyboard,phone,short,pad').split(',')){
   await replay(browser,device,saves,process.argv.includes('--v394'));
  }
 }finally{await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1;});
