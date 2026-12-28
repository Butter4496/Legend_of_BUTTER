// Smoke-test the files in the *signed APK*. Android device testing still
// covers document-provider grants, the Activity and the installed WebView.
const assert=require('node:assert/strict');
const {execFileSync}=require('node:child_process');
const {createHash}=require('node:crypto');
const fs=require('node:fs'),path=require('node:path');
const {chromium}=require(process.env.PLAYWRIGHT_MODULE||'playwright');
const root='https://appassets.androidplatform.net/',base='playtest.G.369.butter.elias-treasures.v1';
const types={html:'text/html',js:'text/javascript',woff2:'font/woff2',png:'image/png',webp:'image/webp',svg:'image/svg+xml'};

async function check(apk){
 const files=new Map(),errors=[];
 const names=execFileSync('unzip',['-Z1',apk],{encoding:'utf8'}).split('\n');
 // Use the same response policy that the Activity actually ships. Running
 // these files without it can hide blocked fonts, portraits or engine code.
 const dex=execFileSync('unzip',['-p',apk,'classes.dex']).toString('latin1');
 const policy=dex.match(/default-src 'none'; [^\x00]+/)?.[0];
 assert.ok(policy?.includes("connect-src 'self'")&&policy.includes("frame-src 'none'"));
 const headers={'Content-Security-Policy':policy};
 for(const name of names.filter(n=>n.startsWith('assets/'))){
  const file=name.slice(7);
  assert.match(file,/^(worldtree\.html|g\/[0-9a-f]{16}\.(js|woff2|webp|png|svg))$/);
  const body=execFileSync('unzip',['-p',apk,name],{maxBuffer:32*1024*1024});
  if(file.startsWith('g/'))assert.equal(createHash('sha256').update(body).digest('hex').slice(0,16),file.slice(2,18));
  assert.ok(!files.has(root+file),'Duplicate APK asset: '+file);
  files.set(root+file,{body,contentType:types[file.split('.').pop()],headers});
 }
 const html=files.get(root+'worldtree.html').body.toString();
 for(const match of html.matchAll(/\.\/(g\/[0-9a-f]{16}\.\w+)/g))assert.ok(files.has(root+match[1]),match[1]);
 assert.doesNotMatch(html,/butter-worker\.js|butter\.webmanifest|Butter-G-\d+-Mobile\.html/);
 const browser=await chromium.launch({executablePath:process.env.CHROMIUM_EXECUTABLE||undefined});
 try{
  const page=await browser.newPage({isMobile:true,hasTouch:true,offline:true,viewport:{width:360,height:640}});
  page.setDefaultTimeout(20000);
  page.on('pageerror',e=>errors.push(e.message));
  page.on('console',m=>{if(m.type()==='error')errors.push(m.text());});
  page.on('download',()=>errors.push('Unexpected browser download'));
  await page.route('**/*',route=>{
   const url=route.request().url(),file=files.get(url);
   if(!file){errors.push(url);return route.abort();}
   return route.fulfill(file);
  });
  await page.addInitScript(()=>{window.ButterFiles={save:(raw,label)=>{window.backup={raw,label};}};});
  const tap=selector=>page.locator(selector).tap();
  const back=()=>page.evaluate(()=>window.butterBack());
  const title=()=>page.locator('#menuG[data-records-ready] #offlineState[data-ready=true]').waitFor();
  const field=()=>page.locator('main[aria-busy=false]').waitFor({state:'attached'});
  const read=slot=>page.evaluate(k=>localStorage.getItem(k),slot===1?base:base+'.slot'+slot);
  const snapshot=async name=>{
   if(!process.env.BUTTER_SHOTS)return;
   fs.mkdirSync(process.env.BUTTER_SHOTS,{recursive:true});
   await page.screenshot({path:path.join(process.env.BUTTER_SHOTS,name+'.png')});
  };
  await page.goto(root+'worldtree.html');await title();
  assert.equal(await page.locator('#installGame,#gameFile').count(),0);
  const art=await page.locator('#menuG .butter').boundingBox();
  assert.ok(art?.width>=90&&art.height>=78,'Title sprite collapsed');
  assert.ok(await page.locator('#gameName').evaluate(title=>{
   const stroke=getComputedStyle(title,'::before');
   return title.getAttribute('aria-label')===title.textContent&&parseFloat(stroke.webkitTextStrokeWidth)>0&&
    parseFloat(getComputedStyle(title).webkitTextStrokeWidth)===0&&parseFloat(getComputedStyle(title).fontSize)>=27;
  }),'The title outline should sit behind the letters');
  assert.equal(await back(),false);
  await snapshot('title');
  await tap('[data-group][aria-controls=combatG]');assert.equal(await back(),true);
  await tap('[data-start=story]');await field();await tap('#skip');
  await page.locator('#intro').waitFor({state:'hidden'});
  assert.equal(await page.locator('.hud :is(#attack,#use):visible').count(),0,'Duplicate touch buttons');
  assert.ok(await page.locator('.thumb button:visible').count()>0);
  await snapshot('portrait');
  const first=JSON.parse(await read(1));assert.equal(first.scene,'witch');
  await page.setViewportSize({width:760,height:360});
  await tap('[data-face=left]');
  await page.waitForFunction(([k,x])=>JSON.parse(localStorage.getItem(k)).p.x!==x,[base,first.p.x]);
  await snapshot('landscape');
  await back();await page.locator('#book[open]').waitFor();
  await back();await page.locator('#book').waitFor({state:'hidden'});
  await back();await tap('#exportPlaying');
  const story=await page.evaluate(()=>window.backup);
  assert.equal(story.label,'adventure');assert.equal(story.raw,await read(1));
  await tap('#toTitle');await title();
  assert.equal(await page.locator('[data-start=story] strong').innerText(),'모험 이어하기');
  await tap('#showRecords');await tap('#recordOut');
  const copy=await page.evaluate(()=>window.backup);
  assert.equal(copy.label,'1');assert.equal(copy.raw,story.raw);
  await tap('[data-record="2"]');
  async function choose(raw=copy.raw){
   const chooser=page.waitForEvent('filechooser');
   await tap('#recordIn');
   await (await chooser).setFiles({name:'Butter.json',mimeType:'application/json',buffer:Buffer.from(raw)});
  }
  const preview=async raw=>{await choose(raw);await page.locator('#recordYes').waitFor();};
  await preview();await back();assert.equal(await read(2),null);
  assert.equal(await page.locator('#recordsG').isVisible(),true);
  await preview();await tap('#recordYes');
  assert.deepEqual(JSON.parse(await read(2)),JSON.parse(story.raw));
  // A player coming from the previous browser build can bring a finished
  // story into an empty slot. Never overwrite the active or copied save.
  await tap('[data-record="3"]');
  await choose('{"truncated":');
  await page.locator('#recordNote').filter({hasText:'열 수 없어요'}).waitFor();
  assert.equal(await read(3),null);
  const home={...require('../../test/fixtures/worldtree-home390.json'),hp:12};
  await preview(JSON.stringify(home));
  assert.equal(await read(3),null);
  await tap('#recordYes');
  const imported=JSON.parse(await read(3));
  assert.deepEqual(imported.owned,home.owned);
  assert.equal(imported.root.home,true);
  await back();await title();await page.reload();await title();
  assert.equal(await read(1),story.raw);
  assert.deepEqual(JSON.parse(await read(2)),JSON.parse(story.raw));
  assert.deepEqual(JSON.parse(await read(3)),imported);
  await tap('[data-start=story]');await field();
  assert.equal(await page.locator('#intro').isVisible(),false);
  assert.deepEqual(JSON.parse(await read(1)).p,JSON.parse(story.raw).p);
  assert.deepEqual(errors,[]);
  console.log(files.size,'APK assets, CSP, offline touch, rotation, Back, 2 exports, bad JSON, 3 slots, old ending and resume OK');
  if(process.argv.includes('--full')){
   const {scenes,reward,retryPractice}=require('../worldtree-offline/verify.cjs');
   const start=root+'worldtree.html',campaign=JSON.parse(await read(1));
   await page.setViewportSize({width:844,height:322});
   await page.goto(start);await reward(page);await retryPractice(page,campaign);
   const count=await scenes(page,start,false);
   assert.deepEqual(JSON.parse(await read(1)),campaign);
   assert.deepEqual(errors,[]);
   console.log('Signed APK, first reward, restart and',count,'offline rehearsals, campaign intact');
  }
 }catch(error){console.error(errors.slice(0,4));throw error;}
 finally{await browser.close();}
}
check(process.argv[2]).catch(error=>{console.error(error.stack.slice(0,1200));process.exitCode=1;});
