// Optional endgame. Drive all six fights through real buttons in a
// disposable browser context. Can use an unmodified V389 campaign return.
const {chromium}=require(process.env.PLAYWRIGHT_MODULE||'playwright');
const fs=require('node:fs'),assert=require('node:assert/strict');
const {check}=require('./playtest-worldtree-g385.cjs');
const folder=process.env.G390_SHOTS;
if(folder)fs.mkdirSync(folder,{recursive:true});
const snap=(p,name)=>folder&&p.screenshot({path:folder+'/'+name+'.png',scale:'css'});
const story=process.env.G390_ROUTE?new Map(require(process.env.G390_ROUTE)).get('home'):require('../test/fixtures/worldtree-home390.json');
const gear=['staff','bow','sword','rope','shroud','crown'];
const lines=fs.readFileSync(__dirname+'/worldtree-g367.keys','utf8').trim().split('\n').filter(t=>t&&t[0]!=='#');
const marks=new Map(lines.map((v,i)=>[v.split('@')[1].split(' ')[0],i]));
const matchups=[['neti','netiDown',600],['ifrit','fireDown',950],['belita','bellwin',600],['shade','shadeWin2',600],['cBoss','queenWin',1000],['uros','down',750]];
function route(start,end){
 const cmds=lines.slice(marks.get(start)+1,marks.get(end)+1).map(l=>l.split('@')[0]).join('').trim().split(/\s+/);
 // From a fresh bell the third decoy must leave to the right.
 if(start==='shade')return [...cmds.slice(0,cmds.indexOf('z:2210')+1),'3100','x:50','65','r:335','1110','l:50','125','z:1820'];
 return cmds;
}
async function run(browser,d){
 await check(browser,d,story,async({page,read})=>{
  page.setDefaultTimeout(10000);
  const mobile=d!=='keyboard';
  const ready=()=>page.locator('main[aria-busy=false]').waitFor({state:'attached'});
  const pad=mobile&&await require('./worldtree-touch-replay.cjs')(page,{width:952,height:652},gear,ready);
  const pic=label=>snap(page,d+'-'+label);
  async function wait(ms){
   for(;ms>0;ms-=50){
    const f=Math.min(50,ms);
    if(pad)await pad.step(f);else await page.clock.fastForward(f);
   }
  }
  const tap=async sel=>{
   await page.locator(sel).evaluate(el=>el.scrollIntoView({block:'nearest',behavior:'instant'}));
   const r=await page.locator(sel).boundingBox();assert.ok(r,'missing '+sel);
   const p=[r.x+r.width/2,r.y+r.height/2];
   if(mobile)await page.touchscreen.tap(...p);else await page.mouse.click(...p);
   await ready();await wait(50);
  }
  const begin=async(label="")=>{
   await tap('#journal');await pic('book'+label);await tap('#openGauntlet');await pic('board'+label);
  }
  const keycode={l:'ArrowLeft',r:'ArrowRight',u:'ArrowUp',d:'ArrowDown'};
  async function op(cmd){
   if(/^\d+$/.test(cmd))return wait(Number(cmd));
   const [chars,ms]=cmd.split(':'),keys=chars.split('+').map(k=>keycode[k]||k);
   if(pad)return pad.press(keys,Number(ms),wait);
   for(const k of keys)await page.keyboard.down(k);
   await wait(Number(ms));
   for(const k of keys)await page.keyboard.up(k);
  }
  await begin();
  const old=await read();
  // Observe the first match without changing what reaches the browser.
  await page.evaluate(()=>{
   const set=Storage.prototype.setItem;window.campaignWrites=0;
   Storage.prototype.setItem=function(key,value){
    if(key==='butter.elias-treasures.v1')window.campaignWrites++;
    return set.call(this,key,value);
   };
  });
  for(let i=0;i<matchups.length;i++){
   const [start,end,lead]=matchups[i];
   await tap('#nextFight');await wait(lead);await pic(start+'-start');
   const moves=route(start,end);
   let took=false;
   for(const input of moves){
    await op(input);
    if(!took&&input.startsWith('z:')){took=true;await pic(start+'-hit');}
   }
   await wait(1580);await pic(start+'-done');
   const st=await read();
   if(i===0)assert.equal(await page.evaluate(()=>window.campaignWrites),1);
   assert.equal(st.gauntlet.camp?.next??6,i+1);
   assert.equal(await page.locator('#book').getAttribute('data-gauntlet'),i<5?'next':'finish',start);
   assert.equal(st.gauntlet.won,i+1);
   const {gauntlet,...same}=st,{gauntlet:unused,...plain}=old;
   assert.deepEqual(same,plain);
   if(i===1){
    await tap('#restFight');await page.reload();await ready();await wait(200);
    assert.deepEqual(await read(),st);await begin('-resume');assert.match(await page.locator('#gauntletTitle').innerText(),/벨리타/);
   }
  }
  const record=await read();
  assert.equal(record.gauntlet.stars,3);
  assert.ok(record.gauntlet.best>100000&&record.gauntlet.best<180000);
  await tap('#restFight');await wait(400);await pic('back');
  assert.deepEqual(await read(),record);
  // Pause after taking damage, then quit. Only the previous checkpoint
  // should persist even if food was used. Retry and let Neti win.
  await begin('-again');await tap('#nextFight');await wait(6800);
  const hp=async()=>Number(await page.locator('#hp').getAttribute('aria-valuenow'));
  const wounded=await hp();
  assert.ok(wounded>0&&wounded<10);
  await tap('#snack');assert.ok(await hp()>wounded);
  await tap('#journal');await pic('rest');
  const mode=()=>page.locator('#book').getAttribute('data-gauntlet');
  assert.equal(await mode(),'pause');
  const clock=await page.locator('#fightTime').innerText();
  await wait(2500);
  assert.equal(await page.locator('#fightTime').innerText(),clock);
  assert.match(await page.locator('#fightStats').innerText(),/남은 빵 없음/);
  await tap('#restFight');assert.deepEqual(await read(),record);
  await begin('-retry');await tap('#nextFight');
  for(let i=0;i<38&&!(await mode());i++)await wait(1000);
  assert.equal(await mode(),'loss');
  await pic('loss');await tap('#nextFight');assert.equal(await hp(),10);
  await tap('#journal');await tap('#restFight');
  await page.reload();await ready();await wait(250);
  assert.deepEqual(await read(),record);
  console.log(d,'six victories, reload, pause, snack, loss and retry',record.gauntlet);
 })
}
;(async()=>{
 const b=await chromium.launch({executablePath:process.env.CHROMIUM_EXECUTABLE,args:['--mute-audio']});
 try{for(const d of (process.env.G390_DEVICES||'keyboard,phone,short').split(','))await run(b,d)}
 finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
