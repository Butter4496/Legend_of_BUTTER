// Pass the source URL and a G367_PROGRESS archive made with the ordinary route.
// Use fresh browser storage. Nobody's personal slot or live party is touched.
const assert=require('node:assert/strict');
const fs=require('node:fs');
const {chromium,webkit}=require(process.env.PLAYWRIGHT_MODULE||'playwright');
const key='butter.elias-treasures.v1';
const records=JSON.parse(fs.readFileSync(process.argv[3],'utf8'));
const saves=Object.fromEntries(records);
const tools=['staff','bow','sword','rope','shroud','crown'];
function beforeGift(id){
 const n=records.findIndex(([step])=>step===id);
 const before=records[n-1][1],after=records[n][1];
 // Some route legs include the last guard *and* the pickup. Keep the real
 // cleared room, chest position and purse, but undo just the equipment grant.
 return {...after,owned:before.owned,equipped:before.equipped,previous:before.previous,
  lanternOn:before.lanternOn,dungeons:{...after.dungeons,earned:before.dungeons.earned}};
}
const screens={small:[320,568],phone:[390,844],short:[568,320],keyboard:[952,652],
 compact:[644,297],narrow:[511,360],wide:[844,390],
 square:[320,320],slice:[420,370],window:[320,480]};
const campaign=new URL('worldtree.html?butter=G',process.argv[2]);
async function run(browser,device){
 const [width,height]=screens[device],mobile=device!=='keyboard';
 const page=await browser.newPage({viewport:{width,height},isMobile:mobile,hasTouch:mobile,deviceScaleFactor:1.5});
 const errors=[];
 try{
  page.on('pageerror',e=>errors.push(e.message));
  const initial=Date.UTC(2026,11,10);
  await page.clock.install({time:new Date(initial)});await page.clock.pauseAt(new Date(initial+1000));
  const step=async ms=>{
   while(ms>0){const dt=Math.min(40,ms);await page.clock.fastForward(dt);ms-=dt;}
  };
  const tap=async selector=>{
   const el=page.locator(selector);
   if(mobile)await el.tap();else await el.click();
   await step(100);
  };
  const read=()=>page.evaluate(k=>JSON.parse(localStorage.getItem(k)),key);
  const loaded=async()=>{
   await page.locator('main[aria-busy=false]').waitFor({state:'attached'});
   await page.evaluate(()=>document.fonts.ready);await step(240);
  };
  // Navigation itself reloads the engine, with the selected record already
  // in place before any module can autosave.
  await page.addInitScript(k=>{
   const seed=sessionStorage.getItem('encounter');
   if(seed)localStorage.setItem(k,seed);
  },key);
  await page.goto(campaign.href);await loaded();
  const meet=async save=>{
   await page.evaluate(v=>sessionStorage.setItem('encounter',JSON.stringify(v)),save);
   await page.reload();await loaded();
   assert.ok(await page.locator('#inspect').isVisible());
   if(mobile)await tap('#inspect');else await page.keyboard.press('e');
  };
  const area=async id=>{
   const el=page.locator(id);
   assert.ok(await el.isVisible(),device+' '+id+' not visible');
   const {width,height}=page.viewportSize();
   const b=await el.boundingBox();
   assert.ok(b.x>=-1&&b.y>=-1&&b.x+b.width<=width+1&&b.y+b.height<=height+1,device+' '+id);
   return b;
  };
  const separate=(a,b)=>assert.ok(a.x+a.width<=b.x+1||b.x+b.width<=a.x+1||
   a.y+a.height<=b.y+1||b.y+b.height<=a.y+1,device+' '+JSON.stringify([a,b]));
  async function invitation(id,box){
   const before=await read(),button=await area('#cheerInvite');
   assert.ok(button.width>=44&&button.height>=44);
   separate(button,box);
   for(const el of await page.locator('#journal,#previousGear,.thumb button,#inspect').all()){
    if(await el.isVisible())separate(button,await el.boundingBox());
   }
   // Keep the same speaker or gift on screen through orientation changes.
   // On WebKit the first paint can precede the ResizeObserver callback.
   if(device==='short'){
    for(const [w,h] of [screens.small,screens.compact,[480,320],screens.window,screens.phone,screens.short]){
     await page.setViewportSize({width:w,height:h});await step(68);
     const note=await area(id==='ifrit'?'#fieldNotice':'#speech');
     const invite=await area('#cheerInvite');
     separate(invite,note);
     for(const el of await page.locator('#journal,.hud,#previousGear,.thumb button,.pad,#inspect').all()){
      if(!await el.isVisible())continue;
      const r=await el.boundingBox();
      separate(note,r);separate(invite,r);
     }
    }
   }
   assert.equal(await page.locator('#cheerInvite').getAttribute('data-spirit'),id);
   if(mobile)await tap('#cheerInvite');else await page.keyboard.press('g');
   await step(120);
   assert.equal(await page.locator('#cheerList :focus').getAttribute('data-spirit'),id);
   assert.deepEqual(await read(),before,'seeing a helper is not a choice');
   await tap('#cheerTry');await loaded();
   assert.equal(await page.locator('#linkDrill').getAttribute('data-link'),
    id==='ifrit'?'chain-help-ifrit':'chain-orchard-'+id);
   assert.deepEqual(await read(),before);
   await tap('#linkBack');await loaded();
   assert.ok(await page.locator('#cheerInvite').isHidden(),'do not reopen an accepted invitation');
   assert.deepEqual(await read(),before,'a guest must not displace the chosen spirit');
  }
  for(const id of tools){
   // In split screen, the staff handoff has the only unoccupied strip
   // until the speaker starts. Check each of the two beats in order.
   const staged=id==='staff'&&width<470&&height<=540;
   await meet(beforeGift(id));await step(staged?1120:2240);
   const save=await read(),card=page.locator('#fieldNotice');
   assert.equal(save.owned.at(-1),id);
   assert.equal(await card.getAttribute('data-icon'),id);
   assert.equal(await card.getAttribute('data-fit'),'true',device+' '+id);
   const rect=await area('#fieldNotice'),text=await card.innerText();
   assert.match(text,/획득/);assert.doesNotMatch(text,/공격로/);
   if(id==='sword')await invitation('ifrit',rect);
   else assert.ok(await page.locator('#cheerInvite').isHidden());
   if(id==='staff'){
    if(staged){
     assert.ok(await page.locator('#speech').isHidden());
     assert.match(text,/등불/);
     await step(1120);
    }
    const speech=await area('#speech');
    if(await card.isVisible())separate(speech,await area('#fieldNotice'));
    for(const el of await page.locator('.hud,#journal,#inspect,.pad,.thumb').all()){
     if(await el.isVisible())separate(speech,await el.boundingBox());
    }
    if(device==='small'){
     assert.ok(speech.y+speech.height<=169,'leave the speaker visible');
     assert.ok(rect.y>=280,'do not cover Butter');
    }
   }
  }
  for(const id of ['naia','gabia']){
   await meet(id==='naia'?{...saves.lake,p:{x:19,y:10}}:{...saves.gabia,p:{x:5,y:11},spirit:'naia'});
   await step(400);
   const speech=await area('#speech');
   if(device==='small')assert.ok(speech.y+speech.height<=188,'leave the speaker and Butter visible');
   if(id==='gabia')assert.equal((await read()).spirit,'naia');
   await invitation(id,speech);
  }
  assert.deepEqual(errors,[]);
  console.log(device,'six real pickups, readable cards, first conversations and three guest trials');
 }finally{await page.close();}
}
(async()=>{
 const browser=await (process.env.WK?webkit:chromium).launch({executablePath:process.env.WK?webkit.executablePath():process.env.CHROMIUM_EXECUTABLE});
 try{
  for(const device of (process.env.G397_DEVICES||'small,short,phone,keyboard,square,compact').split(','))await run(browser,device);
 }finally{await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1;});
