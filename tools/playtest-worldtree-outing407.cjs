// One continuous outing from a real pre-407 ending. Use a disposable
// launcher profile, import the untouched old save through the file picker,
// walk to each landmark and carry the memories through an ordinary reload.
// Usage: node tools/playtest-worldtree-outing407.cjs game.html checkpoints.json
const {chromium,webkit}=require(process.env.PLAYWRIGHT_MODULE||'playwright');
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
const {pathToFileURL}=require('node:url');
const [file,history]=process.argv.slice(2);
const old=new Map(JSON.parse(fs.readFileSync(history))).get('homeReload');
const shots=process.env.G407_SHOTS;
const dims=process.env.G407_SIZE||'952x652',mobile=dims!=='952x652';
const fileURL=process.env.G406_WEBKIT==='1';
const [width,height]=dims.split('x').map(Number);
const keys={u:'ArrowUp',l:'ArrowLeft',d:'ArrowDown',r:'ArrowRight'};
const url=fileURL?pathToFileURL(path.resolve(file)).href:'http://127.0.0.1:8976/worldtree.html';

async function outing(page){
 const {trips,tripStory}=await import('../worldtree-promises.js');
 const errors=[];
 page.on('pageerror',e=>errors.push(e.message));
 if(fileURL)await page.route(/^https?:/,r=>{errors.push(r.request().url());return r.abort();});
 else{
  await page.context().setOffline(true);
  await page.route(url,r=>r.fulfill({path:path.resolve(file),contentType:'text/html; charset=utf-8'}));
  page.on('request',r=>{if(/^https?:/.test(r.url())&&r.url()!==url)errors.push(r.url());});
 }
 const epoch=Date.UTC(2026,11,27);
 await page.clock.install({time:new Date(epoch)});
 await page.clock.pauseAt(new Date(epoch+1000));page.setDefaultTimeout(30000);
 const tap=async selector=>mobile?page.locator(selector).tap():page.locator(selector).click();
 const ready=()=>page.locator('main[aria-busy=false]').waitFor({state:'attached'});
 const key='playtest.G.369.butter.elias-treasures.v1';
 const save=()=>page.evaluate(key=>JSON.parse(localStorage.getItem(key)),key);
 const shot=async name=>{if(shots)await page.screenshot({path:path.join(shots,width+'-'+name+'.png')});};
 const coords=s=>[s.scene,s.p.x,s.p.y];
 const at=async(scene,x,y)=>{
  const s=await save();
  assert.deepEqual(coords(s),[scene,x,y]);
  assert.ok(s.hp>0&&s.root.home&&s.root.defeated);
  assert.deepEqual(s.owned,old.owned);assert.deepEqual(s.dungeons.cleared,old.dungeons.cleared);
  assert.deepEqual(errors,[]);
 };
 await page.goto(url);await page.locator('#menuG[data-records-ready]').waitFor();
 assert.ok(old.root.home&&!old.promises);assert.equal(await save(),null);
 await tap('#showRecords');const chosen=page.waitForEvent('filechooser');await tap('#recordIn');
 await (await chosen).setFiles({name:'home.json',mimeType:'application/json',buffer:Buffer.from(JSON.stringify(old))});
 await tap('#recordYes');await tap('#recordPlay');await ready();await page.evaluate(()=>document.fonts.ready);
 assert.deepEqual(await save(),old);
 const timeline=await require('./worldtree-touch-replay.cjs')(page,{width:952,height:652},[],ready);
 const wait=async ms=>{
  while(ms>0){const dt=Math.min(50,ms);await timeline.step(dt);ms-=dt;}
 };
 const press=async (ch,duration=50)=>{
  const key=keys[ch]||ch;
  if(mobile)await timeline.press([key],duration,wait);
  else{await page.keyboard.down(key);await wait(duration);await page.keyboard.up(key);}
 };
 const walk=async (path,scene,x,y)=>{
  for(const ch of path){await press(ch);await wait(150);}
  if(scene){
   await wait(1300);await at(scene,x,y);
   console.log('walked to',scene,x,y);
  }
 };
 const resume=async()=>{await page.locator('#field:focus').waitFor({state:'attached'});};
 const album=async id=>{
  await tap('#journal');await tap('[aria-controls=cast]');await tap('button[data-actor='+id+']');
  await tap('#promiseOpen');
 };
 const invite=async(id,plan)=>{
  if(id!=='erpin'&&(await save()).spirit!==id){
   await tap('#journal');await tap('[aria-controls=cast]');await tap('#cheerOpen');
   await tap('#cheerList [data-spirit='+id+']');await tap('#closeBook');await resume();await wait(100);
   assert.equal((await save()).spirit,id);
  }
  await album(id);await tap('#promiseYes');await resume();await wait(300);
  assert.equal((await save()).promises[id].plan,plan);
 };
 const kept={};
 const fulfil=async (id,plan,path)=>{
  await invite(id,plan);await walk(path);
  if(plan==='ripple'){
   // The fork patrol follows Butter all the way to the cup. The first
   // attempt can heal, but cannot spend Naia's scene while she is hiding.
   await press('e');await wait(1950);await shot('ripple-covered');
   assert.deepEqual((await save()).promises.naia,{plan:'ripple'});
   await walk('l');await guard();await walk('r');await wait(800);
   assert.equal((await save()).promises.naia.plan,'ripple');
  }
  await press('e');await wait(1950);await shot(plan);
  (kept[id]??={kept:[]}).kept.push(plan);
  if(plan==='cake'&&old.spirit)kept.erpin.guest=old.spirit;
  assert.deepEqual((await save()).promises,kept);
  console.log('kept',plan);
 };
 const jump=async ch=>{if(ch)await walk(ch);await press('v');await wait(1500);};
 const guard=async()=>{await press('z',1700);await wait(300);};

 await wait(450);await at('witch',11,8);
 await walk('drrrrrrrrrrrr','hub',2,8);
 await walk('rrruurrru','bakery',12,12);
 await fulfil('erpin','cake','uuull');await fulfil('ifrit','toast','lluuu');
 await walk('dddddrrdrrd','hub',8,6);await walk('lllddllll','witch',22,9);
 await walk('lllullluuuulllllu','refuge',12,12);
 await fulfil('ifrit','ember','uuuuullll');
 await walk('dddrrddrrd','witch',11,4);await walk('ddrdddrrrrrrrrrrr','hub',2,8);
 await walk('rrruuullll','foot',21,9);await walk('llllluuuurrrrrr','lake',2,11);
 await walk('urrrruuuuuuru','gabiaHall',5,13);
 await walk('uuruurrrrrrrrruruurrurru','basaltRun',4,13);

 // Recall the slab from the exit using the real bow, then step off at
 // the north bank. Clear the spring's guardian before asking Gabia.
 await walk('uurrrrrrrrrrruuuuuurr');await at('basaltRun',17,5);
 await jump('d');await jump('l');await jump('u');await at('basaltRun',8,5);
 await guard();await press('e');await wait(300);await at('basaltRun',8,4);
 await fulfil('gabia','pebble','urr');
 await walk('llddddddrrrrrrrddlllllllllllddd','gabiaHall',20,5);
 await walk('lldllddldlllllllllddlddd','lake',7,4);
 await walk('dddddrrrdrrrrrrrrrrrrr','falls',2,6);

 await walk('rrrrrrrrrlddddr');await at('falls',11,10);
 await jump();await at('falls',15,10);
 await walk('rrrrrrrr','millRace',3,6);
 await fulfil('naia','ripple','drddrr');
 await walk('lluuulll','falls',22,10);await walk('lllllll');await jump();
 await at('falls',11,10);
 await walk('uluuulllllllll','lake',22,10);await walk('llllllullllllll');
 await walk('lldlllldl','foot',21,5);await walk('lllllddddrrrrrr','hub',2,5);
 await walk('rrdrddrrrrruruuuuru','palaceGarden',12,13);
 await fulfil('naia','lily','uuuulllll');
 await walk('rrrrrrrrrrrrrrr','nave',4,8);
 await fulfil('gabia','hush','rrurrrrrrrrrr');
 await walk('llllddddddd','hub',17,5);await walk('llllllddldlllllllll','witch',22,9);
 const end=await save();assert.deepEqual(end.promises,kept);
 await page.reload();await page.locator('#menuG[data-records-ready]').waitFor();
 await tap('[data-start=story]');await ready();await wait(350);assert.deepEqual(await save(),end);
 for(const id of Object.keys(kept)){
  await album(id);
  const keys=kept[id].kept;
  assert.equal(await page.locator('#promiseAlbum button').count(),keys.length);
  for(const [index,k] of keys.entries()){
   if(keys.length>1)await tap('#promiseAlbum button:nth-child('+(index+1)+')');
   assert.equal(await page.locator('#promiseAuthor').innerText(),'버터의 기억');
   assert.equal(await page.locator('#promiseTitle').innerText(),trips[k].place);
   assert.equal(await page.locator('#promiseLine').innerText(),tripStory(end,k).note);
   await shot('memory-'+k);
  }
  await tap('#closeBook');await resume();await wait(100);
 }
 assert.deepEqual(errors,[]);assert.deepEqual(await save(),end);
 console.log(dims,'all seven promises in one adventure from a previous ending, home again and reload OK');
}
(async()=>{
 if(shots)fs.mkdirSync(shots,{recursive:true});
 const browser=fileURL?await webkit.launch({executablePath:process.env.WEBKIT_EXECUTABLE||undefined}):await chromium.launch({executablePath:process.env.CHROMIUM_EXECUTABLE||undefined,args:['--mute-audio']});
 const page=await browser.newPage({viewport:{width,height},isMobile:mobile,hasTouch:mobile});
 try{await outing(page);}catch(error){
  if(shots)await page.screenshot({path:path.join(shots,width+'-failure.png')}).catch(()=>{});
  throw error;
 }finally{await browser.close();}
})().catch(error=>{console.error(error);process.exitCode=1;});
