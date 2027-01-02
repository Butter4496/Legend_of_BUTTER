// Test the short starts with real controls and only the self-contained
// HTML response. The page cannot fetch art or write a campaign in rehearsal.
// Usage: node tools/worldtree-offline/verify-returns.cjs OUTPUT [--full]
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const {chromium}=require(process.env.PLAYWRIGHT_MODULE||'playwright');
const folder=process.argv[2],shots=process.env.G405_SHOTS;
const attachment='http://127.0.0.1:8975/worldtree.html';
const data=fs.readFileSync(path.resolve(folder,process.argv.includes('--full')?'Butter-G-407-Mobile.html':'Butter-G-407-Play.html'));
const visit='950 invite !letter 110 yes 440 inspect 1970';
const friends={
 cake407:'760 inspect 1950',ripple407:visit,lily407:visit,pebble407:visit,hush407:visit,toast407:visit,ember407:visit,
 share407:'750 snack 1280 inspect 1700'
};
const starts={
 ...friends,
 lure407:'160 lure 350 !heard 500 r:850 165',
 rails405:'150 r:200 100 v:50 350 !over d:50 100 r:650 100 u:50 100 v:50 300 550',
 bell405:'250 x:50 230 !rise 530 r:650 100 1300',
 veil405:'250 x:50 300 r:50 180 r:50 180 r:50 180 !under r:50 180 r:50 180 r:50 180 r:50 180 r:50 180',
 mirror405:'250 x:50 300 l:50 100 1250 !left 950 r:50 100 2100',
 breeze405:'350 !pulse x:50 740',
 bump405:'2500 reply 250 !hit 1500',
 ore405:'800 sp:50 350 !down 890',
 loft405:'200 u:50 250 x:50 100 swap 180 x:50 180 !pull 50 z:2410 120'
};
const verified={
 cake407:s=>s.promises?.erpin?.kept?.join()==='cake',
 toast407:s=>s.promises?.ifrit?.kept?.join()==='toast',
 lily407:s=>s.promises?.naia?.kept?.join()==='ripple,lily',
 hush407:s=>s.promises?.gabia?.kept?.join()==='pebble,hush',
 share407:s=>!s.purse.bun&&s.promises?.ifrit?.treat==='bun'&&!s.promises.ifrit.watch&&s.hp>3,
 ripple407:s=>s.promises?.naia?.kept.join()==='ripple',
 pebble407:s=>s.promises?.gabia?.kept.join()==='pebble',
 ember407:s=>s.promises?.ifrit?.kept.join()==='toast,ember',
 lure407:s=>s.purse.stones===23&&s.p.x===11&&s.p.y===7,
 rails405:s=>s.dungeons.seals.includes('bow-east')&&s.dungeons.seals.includes('bow-relay'),
 bell405:s=>s.scene==='relic-rope-hall'&&s.p.x===8&&s.p.y===5&&s.dungeons.seals.includes('rope-practice'),
 veil405:s=>s.worn&&s.p.x===18&&s.dungeons.seals.includes('shroud-passage'),
 mirror405:s=>s.dungeons.seals.includes('crown-passage')&&!s.dungeons.westBeam,
 breeze405:s=>s.secrets.found.includes('bow'),
 bump405:s=>s.hp===5&&s.cleared.includes('fruit-fork')&&s.cleared.includes('orchard-run'),
 ore405:s=>s.hp===3&&s.purse.stones===9,
 loft405:s=>s.hp===6&&s.purse.gold===4&&s.cleared.includes('loft-shield')&&s.cleared.includes('loft-scout')
};
const controls={r:'ArrowRight',d:'ArrowDown',u:'ArrowUp',l:'ArrowLeft',sp:'Space',x:'x',z:'z',v:'v'};
async function run(browser,width,height){
 const mobile=width<900;
 const page=await browser.newPage({viewport:{width,height},isMobile:mobile,hasTouch:mobile,offline:true,reducedMotion:width===480?'reduce':'no-preference'});
 await page.route(attachment,r=>r.fulfill({body:data,contentType:'text/html; charset=utf-8'}));
 const errors=[];
 page.on('pageerror',e=>errors.push(e.message));
 page.on('request',r=>{if(/^https?:/.test(r.url())&&r.url()!==attachment)errors.push(r.url().slice(0,100));});
 const epoch=Date.UTC(2026,11,25);
 await page.clock.install({time:new Date(epoch)});await page.clock.pauseAt(new Date(epoch+1000));
 page.setDefaultTimeout(12000);
 const press=async button=>mobile?button.tap():button.click();
 const snap=async name=>{if(shots)await page.screenshot({path:path.join(shots,width+'-'+name+'.png')});};
 const ready=()=>page.locator('main[aria-busy=false]').waitFor({state:'attached'});
 const touch=mobile&&await require('../worldtree-touch-replay.cjs')(page,{width:952,height:652},[],ready);
 const cdp=mobile&&await page.context().newCDPSession(page);
 const advance=async ms=>{
  while(ms>0){
   const dt=Math.min(ms,25);
   if(touch)await touch.step(dt);else await page.clock.fastForward(dt);
   ms-=dt;
  }
 };
 async function reply(){
  if(mobile){
   for(const [selector,kind,time] of [['#thumbDodge','Start',75],['#thumbAttack','Move',100],['#thumbAttack','End',0]]){
    const r=await page.locator(selector).boundingBox();
    await cdp.send('Input.dispatchTouchEvent',{type:'touch'+kind,touchPoints:[{x:r.x+r.width/2,y:r.y+r.height/2,id:1}]});
    await advance(time);
   }
  }else{
   await page.keyboard.press('Shift');await advance(75);await page.keyboard.down('z');await advance(100);await page.keyboard.up('z');
  }
 }
 async function lure(){
  if(mobile){
   // Finger targets measured on the west bank. Leave the patrol and
   // landing in frame while pulling straight down from Butter's body.
   const {x,y}=require('../worldtree-touch-replay.cjs').bankPoint(width,height);
   const send=(type,dy)=>cdp.send('Input.dispatchTouchEvent',{type:'touch'+type,touchPoints:[{x,y:y+dy,id:9}]});
   await send('Start',0);await advance(65);await send('Move',61);await advance(330);
   await snap('lure407-aim');
   assert.equal(await page.locator('#thumbRanged').getAttribute('data-state'),'aim');
   assert.ok(await page.locator('#fieldNotice').isHidden());
   await send('End',61);
  }else{
   await page.keyboard.down('f');await advance(395);await snap('lure407-aim');
   assert.equal(await page.locator('#ranged').getAttribute('data-state'),'aim');
   assert.ok(await page.locator('#fieldNotice').isHidden());
   await page.keyboard.up('f');
  }
 }
 // Check the two small controls on a real shot, while the recovery ring
 // still runs through the bottom half of the button. Allow one pixel of
 // glyph padding when checking the lower corners against the inner edge.
 async function checkRecovery(){
  const info=await page.evaluate(()=>{
   const range=document.getElementById('thumbRanged');
   const safe=sel=>{
    const label=document.querySelector(sel),key=label.parentElement;
    const box=key.getBoundingClientRect(),text=label.getBoundingClientRect();
    const ring=getComputedStyle(key,'::after');
    const band=parseFloat(ring.getPropertyValue('--wait-band'))||4;
    const radius=box.width/2-parseFloat(getComputedStyle(key).borderLeftWidth)-parseFloat(ring.left)-band;
    const edge=Math.hypot(text.width/2-1,text.bottom-1-box.y-box.height/2);
    return text.width>0&&edge<radius;
   };
   return [Number(range.style.getPropertyValue('--wait'))>0,document.getElementById('thumbStoneCount').innerText,
    safe('#thumbStoneCount'),safe('#thumbDodge span')];
  });
  assert.deepEqual(info,[true,'23',true,true],width+'px recovery arc over the count or dodge');
 }
 const read=()=>page.evaluate(()=>JSON.parse(window.g369store.getItem('butter.elias-treasures.v1')));
 const choose=async (selector,ms=100)=>{await press(page.locator(selector));await advance(ms);};
 const records=()=>page.evaluate(()=>[1,2,3].map(n=>localStorage.getItem('playtest.G.369.butter.elias-treasures.v1'+(n===1?'':'.slot'+n))));
 // Read the actual notebook, including the small landscape scroll panel.
 // A borrowed chapter is still in the DOM for returning to the adventure.
 const {tripStory}=await import('../../worldtree-promises.js');
 async function notes(){
  await choose('#journal');
  const panel=page.locator('#scenePaper');
  assert.ok(await panel.isVisible());
  assert.ok(await page.locator('#notes .entrySpread').isHidden());
  const spill=await panel.evaluate(p=>[p,...p.querySelectorAll('button:not([hidden]),p,h2')].some(e=>
   e.scrollWidth>e.clientWidth+1||e.tagName==='BUTTON'&&e.offsetHeight<44));
  assert.equal(spill,false,'text overflow or small button in rehearsal note');
  return page.locator('#sceneLine').innerText();
 }
 async function readPhoto(s,key){
  const line=tripStory(s,key).note;
  assert.equal(await page.locator('#sceneLine').innerText(),line);
  assert.ok(await page.locator('#scenePhoto').isVisible());
  assert.ok(await page.locator('#scenePhoto').evaluate(c=>c.getContext('2d').getImageData(100,80,1,1).data[3]>0));
  assert.ok(await page.locator('#sceneParty').isHidden());
  await choose('#sceneRead');
  assert.ok(await page.locator('#promisePage').isVisible());
  assert.equal(await page.locator('#promiseLine').innerText(),line);
 }
 // Run the shipped two-person start and invite each elemental from the
 // actual notebook. No injected seed, helper change or scenario URL.
 async function table(){
  await page.goto(attachment);await page.locator('#offlineState[data-ready=true]').waitFor();
  await page.evaluate(()=>document.fonts.ready);
  const before=await records();
  await press(page.locator('[aria-controls=friendsG]'));
  await press(page.locator('[data-start=cake407]'));await ready();await advance(400);
  for(const guest of ['naia','gabia','ifrit']){
   assert.equal((await read()).spirit,undefined);
   assert.deepEqual((await read()).promises,{erpin:{plan:'cake'}});
   await notes();
   assert.equal(await page.locator('#sceneParty').innerText(),'동행 고르기');
   if(guest==='naia'){
    await choose('[aria-controls=cast]');await choose('#cheerOpen');
   }else await choose('#sceneParty');
   await choose('#cheerList [data-spirit='+guest+']');
   await choose('[aria-controls=notes]');
   assert.equal(await page.locator('#sceneParty').innerText(),{naia:'나이아',gabia:'가비아',ifrit:'이프리트'}[guest]+' · 바꾸기');
   await snap('calling-'+guest);
   await choose('#closeBook');
   assert.equal((await read()).spirit,guest);
   await advance(560);await choose('#inspect',1630);await snap('serving-'+guest);
   const s=await read();
   assert.deepEqual(s.promises,{erpin:{kept:['cake'],guest}});
   const story=tripStory(s,'cake');
   assert.ok((await page.locator('#speech').textContent()).includes(story.line));
   await advance(1440);await choose('#promiseInvite');await snap('dinner-'+guest);
   assert.equal(await page.locator('#promiseLine').innerText(),story.note);
   await choose('[aria-controls=notes]');await snap('memory-'+guest);
   await readPhoto(s,'cake');
   await choose('[aria-controls=notes]');await press(page.locator('#restartPractice'));await ready();await advance(250);
   assert.deepEqual(await records(),before);
  }
 }
 if(process.env.G407_TABLE==='1'){
  await table();assert.deepEqual(errors,[]);await page.close();
  console.log(width+' × '+height,'all three cake guests, pictures, retries and record isolation OK');return;
 }
 // The conversation tab starts before any promise. Walk into the bakery
 // without restoring, writing or substituting a checkpoint along the way.
 async function invitation(){
  await page.goto(attachment);await page.locator('#offlineState[data-ready=true]').waitFor();
  await page.evaluate(()=>document.fonts.ready);
  const before=await records();
  await press(page.locator('[aria-controls=meetG]'));
  await press(page.locator('[data-start=talk-erpin]'));await ready();await advance(525);
  assert.equal((await read()).promises,undefined);
  await choose('#inspect',550);await choose('#promiseInvite');await choose('#promiseLater',700);
  assert.deepEqual((await read()).promises.erpin,{later:1});
  await choose('#inspect',650);await choose('#promiseInvite');await snap('postponed');
  assert.match(await page.locator('#promiseLine').innerText(),/아까 넣어 둔 포크/);
  await choose('#promiseYes',400);assert.equal((await read()).promises.erpin.plan,'cake');
  const walk=async path=>{
   for(const d of path){
    const key=controls[d];
    if(touch)await touch.press([key],50,advance);
    else{await page.keyboard.down(key);await advance(50);await page.keyboard.up(key);}
    await advance(225);
   }
  };
  await walk('dddllllluuu');await advance(1500);
  assert.equal((await read()).scene,'bakery');
  await walk('lluuu');assert.deepEqual((await read()).p,{x:10,y:9});
  await choose('#inspect',1850);await snap('slices');
  assert.deepEqual((await read()).promises.erpin,{kept:['cake']});
  await choose('#promiseInvite');await snap('postcard');
  assert.match(await page.locator('#promiseAuthor').innerText(),/버터의 기억/);
  assert.deepEqual(await records(),before);
 }
 if(process.env.G407_INVITATION==='1'){
  await invitation();assert.deepEqual(errors,[]);await page.close();
  console.log(width+' × '+height,'first meeting, delay, promise, continuous walk, cake and postcard OK');return;
 }
 const list=Object.entries(starts),tested=new Set();
 for(const [id,steps] of list){
  await page.goto(attachment);await page.locator('#offlineState[data-ready=true]').waitFor();
  await page.evaluate(()=>document.fonts.ready);
  if(id===list[0][0])await snap('title');
  const panel=id in friends?'friendsG':'freshG';
  await press(page.locator('[aria-controls='+panel+']'));await page.locator('#'+panel).waitFor();
  if(!tested.has(panel)){
   tested.add(panel);
   await snap(id in friends?'friends':'practice');
   const bad=await page.evaluate(panel=>[...document.querySelectorAll('[data-group],#'+panel+' button')].filter(el=>{
    const r=el.getBoundingClientRect();return r.x<0||r.y<0||r.right>innerWidth||r.bottom>innerHeight||r.height<44||el.scrollWidth>el.clientWidth+1||!el.contains(document.elementFromPoint(r.x+r.width/2,r.y+r.height/2));
   }).map(el=>el.textContent),panel);
   assert.deepEqual(bad,[],width+' covered or clipped buttons '+bad);
   assert.equal(await page.locator('#friendsG button,#freshG button').count(),list.length);
  }
  await press(page.locator('[data-start='+id+']'));await ready();await page.clock.fastForward(100);
  await snap(id+'-start');
  if(id==='lure407')await page.locator('#fieldNotice[data-fit=true]').waitFor();
  for(const t of steps.split(' ')){
   if(t.startsWith('!')){
    if(t==='!heard'&&mobile)await checkRecovery();
    if(t==='!left')assert.equal((await read()).dungeons.westBeam,true);
    if(t==='!pulse')assert.deepEqual((await read()).secrets.found,[]);
    await snap(id+'-'+t.slice(1));
   }
   else if(t==='invite')await press(page.locator('#promiseInvite'));
   else if(t==='yes')await press(page.locator('#promiseYes'));
   else if(t==='inspect')await press(page.locator('#inspect'));
   else if(t==='snack')await press(page.locator('#snack'));
   else if(t==='lure')await lure();
   else if(t==='swap')await press(page.locator('#previousGear'));
   else if(t==='reply')await reply();
   else if(t.includes(':')){
    const [ch,ms]=t.split(':'),key=controls[ch];
    if(touch)await touch.press([key],+ms,advance);
    else{await page.keyboard.down(key);await advance(+ms);await page.keyboard.up(key);}
   }else await advance(+t);
  }
  await snap(id+'-finish');
  const s=await read();
  assert.ok(verified[id](s),width+' '+id+' '+s.scene+' '+JSON.stringify(s.p)+' HP '+s.hp);
  const line=await notes();await snap(id+'-notes');
  if(id in friends&&id!=='share407')await readPhoto(s,id.slice(0,-3));
  else if(id==='share407')assert.equal(await page.locator('#sceneCaption').innerText(),'이프리트의 답례');
  else if(id==='lure407')assert.equal(await page.locator('#sceneCaption').innerText(),'돌이 떨어진 곳');
  else assert.match(line,/이어졌어|디딜 곳|넘어왔어|문에 닿았어|찾았어|조용해졌어|광석이 내려와서|초소가 비었어/,id);
  if(id==='loft405'){
   await press(page.locator('#restartPractice'));await ready();await advance(100);
   const reboot=await read();
   assert.deepEqual(reboot.quickPair,['shroud','rope']);
   assert.equal(reboot.purse.gold,0);assert.equal(reboot.cleared.length,0);
  }
  assert.equal(await page.evaluate(()=>localStorage.getItem('playtest.G.369.butter.elias-treasures.v1')),null);
 }
 assert.deepEqual(errors,[]);await page.close();
 console.log(width+' × '+height,list.length,'starts, action outcomes, notebook, replay and record isolation OK');
}
(async()=>{
 if(shots)fs.mkdirSync(shots,{recursive:true});
 const browser=await chromium.launch({executablePath:process.env.CHROMIUM_EXECUTABLE||undefined,args:['--mute-audio']});
 try{for(const d of (process.env.G405_SIZES||'480x274,952x652').split(','))await run(browser,...d.split('x').map(Number));}
 finally{await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1;});
