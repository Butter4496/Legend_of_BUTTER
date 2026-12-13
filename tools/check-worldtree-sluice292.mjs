import fs from 'node:fs/promises';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {chromium} from '/opt/codex/cua_node/lib/node_modules/playwright/index.mjs';

const root='/workspace/.worldtree-qa/review292',repo='/workspace/Test_1030';
try{await fs.access(root+'/packaged-files.json');throw Error('Published/package evidence is immutable; use a new review version');}catch(e){if(e.code!=='ENOENT')throw e;}
const source=JSON.parse(await fs.readFile(root+'/source-whole-988.json','utf8'));
assert.equal(source.scene,'lake');assert.deepEqual(source.p,{x:10,y:10});assert.equal(source.guardianHp,8);
const modes={desktop:{width:960,height:640,mobile:false,quiet:false},portrait:{width:360,height:640,mobile:true,quiet:false},shortReduced:{width:568,height:320,mobile:true,quiet:true}};
const method='Constructed offline presentation fixtures using the real renderer, decoded original artwork and measured control DOM. The actual988 whole save supplies earned progress, but temporary guardian/support positions, warnings and clocks are deliberately constructed here. No native profile or localStorage, no native observer or writes. These are layout/playback comparisons, not an exact replay of actual988 transient combat, blind-human fun, difficulty, character-motion approval or real-device FPS evidence.';
const html=(await fs.readFile(repo+'/worldtree.html','utf8')).replace(/<script type="module"[^>]*><\/script>/,'');
const browser=await chromium.launch({executablePath:'/usr/bin/chromium',args:['--no-sandbox']});
const rows=[];
const attempt=process.argv[2]??'final';assert.match(attempt,/^[a-z0-9-]+$/);
try{outer:for(const[mode,settings]of Object.entries(modes))for(const version of ['before','after']){
 const dir=root+'/layout-'+version+'-'+mode+'-'+attempt;
 try{await fs.access(dir+'/result.json');throw Error('Existing evidence: choose a new attempt directory instead of overwriting');}catch(e){if(e.code!=='ENOENT')throw e;}
 await fs.mkdir(dir,{recursive:true});
 const graph=JSON.parse(await fs.readFile(root+'/'+(version==='before'?'before':'active')+'-graph.json','utf8'));
 const origin='http://127.0.0.1:'+(version==='before'?'4193':'4178');
 const ctx=await browser.newContext({viewport:{width:settings.width,height:settings.height},isMobile:settings.mobile,hasTouch:settings.mobile,reducedMotion:settings.quiet?'reduce':'no-preference',recordVideo:{dir:dir+'/video',size:{width:settings.width,height:settings.height}}});
 const page=await ctx.newPage(),errors=[],modules=new Map();page.on('pageerror',e=>errors.push(e.stack||e.message));
 page.on('response',r=>{const u=new URL(r.url()),n=u.pathname.slice(1);if(graph[n]){if(!modules.has(n))modules.set(n,new Set());modules.get(n).add(n+u.search);}});
 await page.route(origin+'/worldtree-sluice292-fixture.html',route=>route.fulfill({status:200,contentType:'text/html',body:html}));
 const result={mode,version,method,sourceGraphDigest:createHash('sha256').update(JSON.stringify(graph)).digest('hex'),errors,stages:{},ok:false};
 try{
  await page.goto(origin+'/worldtree-sluice292-fixture.html');
  await page.evaluate(async({source,graph})=>{
   const load=n=>import('/'+graph[n].url);
   const [{game,position},{renderer,createArtLibrary},{roomComposition},{duelClear}]=await Promise.all([load('worldtree-journey.js'),load('worldtree-journey-art.js'),load('worldtree-framing.js'),load('worldtree-duel-view.js')]);
   const s=game(source),e=s.foes.find(e=>e.guardian),support=s.foes.find(e=>e.kind==='wizard');
   Object.assign(e,{p:{x:11,y:11},phase:'wind',since:1.6,until:3,targets:[{x:10,y:10},{x:9,y:10},{x:11,y:10},{x:10,y:9},{x:10,y:11}]});
   Object.assign(support,{p:{x:8,y:12},awareness:null,phase:'rest',since:0,until:20});
   s.clock=2;s.events=[];
   document.querySelector('main').setAttribute('aria-busy','false');
   document.getElementById('arrival').hidden=true;
   for(const id of ['dash','thumbDash','use','thumbUse','snack','thumbRanged'])document.getElementById(id).hidden=false;
   const boss=document.getElementById('bossStatus');boss.hidden=false;boss.querySelector('span').textContent='돌수문 동석';boss.querySelector('small').textContent='돌껍질 단단함';
   document.getElementById('fieldNotice').hidden=true;
   const art=createArtLibrary();await art.prepare(s);await document.fonts.ready;
   const canvas=document.getElementById('field'),paint=renderer(canvas,art);
   const rect=selector=>{const r=document.querySelector(selector).getBoundingClientRect(),o=canvas.getBoundingClientRect();return r.width&&r.height?{left:r.left-o.left,right:r.right-o.left,top:r.top-o.top,bottom:r.bottom-o.top,width:r.width}:null;};
   function draw(){const before=JSON.stringify(s),frame=paint(s),c=roomComposition(s,position(s)),space={viewport:{width:canvas.clientWidth,height:canvas.clientHeight},controls:Object.fromEntries([['hud','.hud'],['start','.start'],['pad','.pad'],['thumb','.thumb'],['boss','#bossStatus']].map(([k,v])=>[k,rect(v)]))};
    if(before!==JSON.stringify(s))throw Error('Presentation mutated model');
    const f={tile:frame.tile,left:-frame.offsetX/frame.tile,top:-frame.offsetY/frame.tile};
    return {frame:f,composition:c,space,wholeClear:!!c?.landmarks&&duelClear(f,space,c,7,3),modelPure:true};
   }
   window.layout292={s,e,support,draw};draw();
  },{source,graph});
  const capture=async name=>{const v=await page.evaluate(()=>window.layout292.draw());result.stages[name]=v;await page.screenshot({path:dir+'/'+name+'.png'});return v;};
  const first=await capture('north-approach');
  if(version==='after'){assert.equal(first.composition.context,'sluice-guardian');assert.ok(first.wholeClear,mode+' first full figures and marks');}
  else if(mode==='portrait')assert.equal(first.wholeClear,false,'the old west-biased view reproduces the cropped fight');
  result.stages.motion=await page.evaluate(async()=>{
   const {s,e,draw}=window.layout292,frames=[];s.p={x:10,y:9};s.clock=3;
   for(let n=0;n<90;n++){s.clock+=1/60;s.p.y=9+Math.min(1,n/45);e.since=s.clock-.4;e.until=s.clock+.8;frames.push(draw());await new Promise(requestAnimationFrame);}
   return {frames,allClear:frames.every(f=>f.wholeClear)};
  });
  if(version==='after')assert.ok(result.stages.motion.allClear,mode+' moving approach remains clear');
  await capture('approached');
  await page.evaluate(()=>{const{s,e}=window.layout292;e.hp=3;e.targets=Array.from({length:9},(_,n)=>({x:10+n%3-1,y:11+Math.floor(n/3)-1}));s.clock+=.1;});
  const low=await capture('nine-marks');if(version==='after')assert.ok(low.wholeClear,mode+' low-health warnings');
  for(const[name,urls]of modules){assert.equal(urls.size,1,name+' canonical single module');assert.ok(urls.has(graph[name].url),name);}
  result.loadedModules=Object.fromEntries([...modules].map(([name,urls])=>[name,[...urls]]));assert.deepEqual(errors,[]);result.ok=true;
 }catch(e){result.failure=e.stack;process.exitCode=1;try{await page.screenshot({path:dir+'/failure.png'});}catch{}}
 const video=page.video();await ctx.close();result.video=await video.path();await fs.copyFile(result.video,dir+'/fixture.webm');await fs.writeFile(dir+'/result.json',JSON.stringify(result,null,2)+'\n');rows.push(result);console.log(JSON.stringify({mode,version,ok:result.ok,failure:result.failure}));
 if(!result.ok)break outer;
}}finally{await browser.close();}
await fs.writeFile(root+'/layout-ui.json',JSON.stringify({method,rows},null,2)+'\n');
assert.equal(rows.length,6);assert.ok(rows.every(r=>r.ok));
