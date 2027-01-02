// Source build. Run with an isolated Chromium profile and real controls.
// One checkpoint outside the palace, then a continuous walk to the cake.
const assert=require('node:assert/strict');
const fs=require('node:fs');
const {chromium}=require(process.env.PLAYWRIGHT_MODULE||'playwright');
const {check}=require('./playtest-worldtree-g385.cjs');
const shots=process.env.G407_SHOTS;
if(shots)fs.mkdirSync(shots,{recursive:true});
function driver({page,until,read,tap},device){
 let t=0;
 const wait=ms=>until(t+=ms),loc=sel=>page.locator(sel);
 const shot=async label=>{if(shots)await page.screenshot({path:shots+'/'+device+'-'+label+'.png'});};
 const press=async (sel,k,delay=150)=>{
  if(device==='keyboard'&&k)await page.keyboard.press(k);
  else if(device==='keyboard')await loc(sel).click();
  else await loc(sel).tap();
  await wait(delay);
 };
 async function reload(){
  const before=await read();
  await page.reload();await loc('main[aria-busy=false]').waitFor({state:'attached'});
  await page.evaluate(()=>document.fonts.ready);await wait(300);
  assert.deepEqual((await read()).promises,before.promises);
 }
 async function walk(path){
  for(const dir of path){
   await tap(t,({d:'down',l:'left',u:'up',r:'right'})[dir],50);
   await wait(225);
  }
 }
 async function visible(sel){
  const el=loc(sel);
  assert.ok(await el.isVisible(),sel+' missing at '+JSON.stringify(page.viewportSize()));
  const ok=await el.evaluate(el=>{
   const r=el.getBoundingClientRect();
   return r.top>=0&&r.left>=0&&r.right<=innerWidth+1&&r.bottom<=innerHeight+1&&
    [[.5,.5],[.2,.4],[.8,.6]].every(([x,y])=>el.contains(document.elementFromPoint(r.x+r.width*x,r.y+r.height*y)));
  });
  assert.ok(ok,sel+' obscured at '+JSON.stringify(page.viewportSize()));
 }
 return {page,wait,read,loc,shot,press,reload,visible,walk};
}
const sizes=[[320,568],[390,844],[460,280],[480,274],[568,320],[640,360],[844,390]];
async function cake(browser,device){
 const seed={v:1,owned:['staff'],scene:'hub',p:{x:13,y:5},face:'up'};
 await check(browser,device,seed,async ctx=>{
  const {page,wait,read,loc,shot,press,reload,visible,walk}=driver(ctx,device);
  async function rotate(...selectors){
   for(const [width,height]of device==='keyboard'?[[952,652]]:sizes){
    await page.setViewportSize({width,height});await wait(100);
    await shot(width+selectors[0].slice(1));
    for(const el of selectors)await visible(el);
   }
  }
  await press('#inspect','e',400);
  await rotate('#promiseInvite','#inspect','#journal');
  await press('#promiseInvite','g');await rotate('#promiseYes','#promiseLater','#promiseBack');
  assert.equal((await read()).promises,undefined);
  await press('#promiseLater');assert.deepEqual((await read()).promises.erpin,{later:1});
  await reload();
  await press('#inspect','e',400);await press('#promiseInvite','g');
  assert.match(await loc('#promiseLine').innerText(),/아까 넣어 둔 포크/);
  await shot('erpin-saved-forks');
  if(device==='short'){
   await page.setViewportSize({width:568,height:320});await wait(100);
   await shot('erpin-saved');await visible('#promiseYes');await visible('#promiseLater');
   await page.setViewportSize({width:844,height:390});await wait(100);
  }
  await press('#promiseYes','Enter',300);
  assert.equal((await read()).promises.erpin.plan,'cake');
  assert.ok(!(await read()).seen.includes('bakery'));
  await press('#journal');await press('[aria-controls=cast]');await press('button[data-actor=erpin]');
  await shot('cast');await press('#promiseOpen');
  assert.ok(await loc('#promiseLocate').isHidden(),'do not reveal an unvisited room');
  await press('#promiseBack');await press('#closeBook');
  await walk('dddllllluuu');await wait(2400);
  const s=await read();
  assert.equal(s.scene,'bakery',JSON.stringify([s.scene,s.p]));
  assert.equal(s.promises.erpin.plan,'cake');
  await shot('arrive');await visible('#promiseInvite');await press('#promiseInvite','g');await visible('#promiseLocate');await press('#promiseLocate');
  assert.equal(await loc('#mapRoom').inputValue(),'bakery');await shot('map');
  await press('#closeBook');await walk('lluuu');
  assert.deepEqual((await read()).p,{x:10,y:9});await shot('counter');
  await press('#inspect','e',1150);
  assert.deepEqual((await read()).promises.erpin,{kept:['cake']});
  await shot('shared');assert.ok(await loc('#speech').isVisible(),'a voice at the table');
  await press('#promiseInvite','g');await shot('cake');
  assert.match(await loc('#promiseAuthor').innerText(),/기억/);
  await reload();assert.deepEqual((await read()).promises.erpin,{kept:['cake']});
  console.log(device,'Erpin, delay, accept, walk, map, share, memory, reload');
 });
}
async function together(browser,device,trip,stops){
 const {loadCampaign}=await import('../worldtree-journey.js');
 const {SCENES}=await import('../worldtree-journey-world.js');
 const {id,room,prop,action,line}=trip;
 const o=SCENES[room].props.find(x=>x.kind===prop);
 const owned=['staff','bow','sword','rope','shroud','crown'];
 const seed={v:1,owned,scene:room,spirit:id,seen:Object.keys(SCENES),
  water:{spring:true},earth:{met:true},court:{met:true},face:'up',p:{x:o.x,y:o.y+1},
  dungeons:{cleared:owned.slice(1)},promises:stops.length?{[id]:{kept:stops}}:undefined};
 // The first shot is in a safe corner, after the local patrol was beaten.
 seed.cleared=loadCampaign(seed).foes.map(e=>e.id);
 await check(browser,device,seed,async ctx=>{
  const {loc,press,read,shot,wait,visible,reload}=driver(ctx,device);
  await wait(820);await shot(prop+'-hello');await visible('#promiseInvite');
  await press('#promiseInvite','g');await shot(prop+'-letter');
  const photo=()=>loc('#promiseArt').evaluate(c=>c.toDataURL());
  let firstPhoto;
  if(stops.length){
   assert.equal(await loc('#promiseAlbum button').count(),2);
   await press('#promiseAlbum button:first-child');
   assert.ok(await loc('#promiseYes').isHidden());
   firstPhoto=await photo();
   await press('#promiseAlbum button:last-child');
  }
  // Defer, close the game and find the same unfinished page among
  // earlier keepsakes. Do not let a fresh notification do this for us.
  const original=await photo();
  await press('#promiseLater');assert.equal((await read()).promises[id].later,1);
  await reload();await wait(800);
  assert.ok(await loc('#promiseInvite').isHidden());
  await press('#journal');await press('[aria-controls=cast]');
  await press('button[data-actor='+id+']');await press('#promiseOpen');
  await visible('#promiseYes');await visible('#promiseLater');
  await shot(prop+'-saved');
  assert.equal(await loc('#promiseLine').textContent(),trip.again(1));
  assert.ok((await photo())!==original,'the prepared object must be visible');
  if(firstPhoto){
   await press('#promiseAlbum button:first-child');
   assert.ok(firstPhoto===await photo(),'postponing a second visit must not repaint the first memory');
   await press('#promiseAlbum button:last-child');
   assert.equal(await loc('#promiseLine').textContent(),trip.again(1));
  }
  await press('#promiseYes');await shot(prop+'-yes');
  assert.equal((await read()).promises[id].plan,trip.key);
  await wait(550);await shot(prop+'-ready');
  await reload();
  assert.match(await loc('#inspect').textContent(),new RegExp(action));
  // Inspect the actual Web Audio envelopes in this isolated browser. An
  // unrelated menu tap shares a pitch with the third stone, not its decay.
  if(trip.key==='pebble')await ctx.page.evaluate(()=>{
   const proto=AudioParam.prototype,start=proto.setValueAtTime,end=proto.exponentialRampToValueAtTime;
   const first=new WeakMap();
   window.stones=[];
   proto.setValueAtTime=function(value,...rest){
    first.set(this,value);return start.call(this,value,...rest);
   };
   proto.exponentialRampToValueAtTime=function(value,...rest){
    const f=first.get(this);
    if([259,354,492].includes(f)&&value===f*.6)window.stones.push(f);
    return end.call(this,value,...rest);
   };
  });
  await press('#inspect','e',810);
  assert.deepEqual((await read()).promises[id].kept,[...stops,trip.key]);
  assert.match(await loc('#speech').textContent(),new RegExp(line.replace(/[.?]/g,'.')));
  await shot(prop+'-use');
  assert.ok(await loc('#speech').isVisible(),prop+' missing speaker');
  if(trip.key==='pebble'){
   const sample=()=>ctx.page.evaluate(()=>window.stones);
   const held=device==='short'?[492]:[259,354];
   assert.deepEqual(await sample(),held);
   await press('#journal',null,900);
   assert.deepEqual(await sample(),held,'the book must pause the next stone');
   await press('#closeBook');
  }
  await wait(1120);await shot(prop+'-pin');await visible('#promiseInvite');
  if(trip.key==='pebble')assert.deepEqual(await ctx.page.evaluate(()=>window.stones),
   device==='short'?[492]:[259,354,492],'just one sound per visible contact');
  await press('#promiseInvite','g');await shot(prop+'-card');
  assert.ok(await loc('#promiseYes').isHidden());
  assert.match(await loc('#promiseHint').innerText(),new RegExp(trip.pin));
  await reload();assert.deepEqual((await read()).promises[id].kept,[...stops,trip.key]);
  console.log(device,trip.key,'accept, reload, use, memory, resume');
 });
}
async function share(browser,device){
 const seed={v:1,owned:['staff','bow','sword','rope','shroud','crown'],scene:'refuge',
  spirit:'ifrit',p:{x:8,y:7},face:'up',purse:{bun:true},hp:1};
 await check(browser,device,seed,async ctx=>{
  const {wait,press,read,shot,loc,reload}=driver(ctx,device);
  await wait(550);await press('#snack','h',610);await shot('bread');
  assert.equal((await read()).promises.ifrit.treat,'bun');
  assert.equal((await read()).purse.bun,false);
  await reload();await press('#inspect','e',1560);
  assert.match(await loc('#speech').textContent(),/우유빵/);
  assert.equal((await read()).promises.ifrit.watch,undefined);
  await shot('guard');await wait(6200);await shot('sleep');
  console.log(device,'one bun, one watch after reload, then rest');
 });
}
// Exercise the longest deferrals in the presence of an earlier photo
// and a snack aside. A tappable centre alone can miss a clipped button.
async function replies(browser,trips){
 const {SCENES}=await import('../worldtree-journey-world.js');
 const owned=['staff','bow','sword','rope','shroud','crown'];
 const viewports=[...sizes,[320,480],[390,500],[412,570],[500,580],[360,640],[667,320]];
 for(const key of ['cake','lily','hush','ember']){
  const {id,again}=trips[key],solo=id==='erpin';
  const kept=Object.keys(trips).filter(k=>trips[k].id===id&&k!==key);
  const seed={v:1,owned,scene:'hub',spirit:solo?null:id,seen:Object.keys(SCENES),
   water:{spring:true},earth:{met:true},court:{met:true},face:'up',p:{x:13,y:5},
   dungeons:{cleared:owned.slice(1)},promises:{[id]:{later:99,kept,...(solo?{}:{treat:'bun'})}}};
  await check(browser,'phone',seed,async ctx=>{
   const {page,loc,press,visible,wait,shot}=driver(ctx,'phone');
   await wait(900);
   for(const sel of ['#journal','[aria-controls=cast]','button[data-actor='+id+']','#promiseOpen'])await press(sel);
   assert.equal(await loc('#promiseLine').innerText(),again(99));
   if(!solo)await visible('#promiseHint');
   for(const [width,height]of viewports){
    await page.setViewportSize({width,height});await wait(150);
    await shot(key+'-'+width+'x'+height);
    for(const sel of ['#promiseBack','#promiseYes','#promiseLater'])await visible(sel);
    assert.ok(await loc('#cast').evaluate(panel=>{
     const r=panel.getBoundingClientRect();
     const inside=sel=>{
      const el=panel.querySelector(sel),b=el.getBoundingClientRect();
      return !el.offsetWidth||b.left>=r.left-1&&b.top>=r.top-1&&b.right<=r.right+1&&b.bottom<=r.bottom+1;
     };
     return ['#promiseAlbum','#promiseArt','#promiseLine','#promiseHint','#promiseYes','#promiseLater'].every(inside)
      &&panel.querySelector('#promiseAuthor').offsetHeight<31;
    }),key+' clipped at '+width+'×'+height);
   }
   console.log(key,viewports.length,'sizes, both replies and the full letter visible');
  });
 }
}
// Keep both guests in the room. The single-visit start from the title
// doesn't include Erpin when Ifrit is roasting chestnuts.
async function bakery(browser,device){
 const owned=['staff','bow','sword','rope','shroud','crown'];
 const seed={v:1,scene:'bakery',p:{x:10,y:9},face:'up',spirit:'ifrit',owned,equipped:'crown',
  dungeons:{cleared:owned.slice(1)},court:{met:true},promises:{erpin:{plan:'cake'},ifrit:{plan:'toast'}}};
 for(const [side,path,x,y]of [['front','lluuu',8,6],['back','rruuuuulllld',8,4],
                              ['right','rruuuulll',9,5],['left','lllluuuur',7,5]]){
  await check(browser,device,seed,async ctx=>{
   const {page,wait,read,loc,shot,press,walk,reload}=driver(ctx,device);
   if(device==='short')await page.setViewportSize({width:480,height:274});
   await wait(850);await press('#inspect','e',2780);
   assert.deepEqual((await read()).promises,{erpin:{kept:['cake'],guest:'ifrit'},ifrit:{plan:'toast'}});
   await walk(path);
   assert.deepEqual((await read()).p,{x,y});
   assert.match(await loc('#inspect').textContent(),/군밤 굽기/);
   await press('#inspect','e',510);
   await shot('oven-'+side+'-pop');
   await wait(1330);await shot('oven-'+side+'-served');
   assert.match(await loc('#speech').textContent(),/이프리트/);
   assert.deepEqual((await read()).promises,{erpin:{kept:['cake'],guest:'ifrit'},ifrit:{kept:['toast']}});
   if(side==='front'){await reload();await shot('oven-shelf');}
   console.log(device,'cake before oven',side,'OK');
  });
 }
}
async function plates(browser,device){
 const {tripStory}=await import('../worldtree-promises.js');
 const owned=['staff','bow','sword'];
 for(const id of ['naia','gabia','ifrit'])for(const behind of [false,true]){
  const y=behind?7:9,side=behind?'back':'front';
  const seed={v:1,scene:'bakery',p:{x:10,y},face:behind?'down':'up',spirit:id,owned,
   water:{spring:true},earth:{met:true},dungeons:{cleared:['bow','sword']},court:{met:true},
   promises:{erpin:{plan:'cake'}}};
  await check(browser,device,seed,async ctx=>{
   const {page,wait,read,loc,shot,press,reload,visible}=driver(ctx,device);
   if(device==='short')await page.setViewportSize({width:480,height:274});
   await wait(820);
   const first=await read();
   assert.equal(first.spirit,id);
   await press('#inspect','e',1280);
   const s=await read(),story=tripStory(s,'cake');
   assert.deepEqual(s.promises,{erpin:{kept:['cake'],guest:id}});
   assert.deepEqual(first.purse,s.purse);
   // Speech lets taps through to the game. Check its bounds and text,
   // not whether the speech element intercepts a touch.
   await shot('plate-'+id+'-'+side);
   const speech=loc('#speech');
   assert.ok(await speech.isVisible()&&await speech.evaluate(el=>{
    const r=el.getBoundingClientRect(),line=el.querySelector('[data-line]').getBoundingClientRect();
    return r.top>=0&&r.bottom<=innerHeight+1&&r.left>=0&&r.right<=innerWidth+1&&
     line.top>=r.top&&line.bottom<=r.bottom+1&&line.left>=r.left&&line.right<=r.right+1;
   }));
   assert.ok((await speech.textContent()).includes(story.line),await speech.textContent());
   await wait(520);await shot('plate-'+id+'-'+side+'-near');
   await wait(440);await shot('plate-'+id+'-'+side+'-bite');
   await wait(1030);await visible('#promiseInvite');await press('#promiseInvite','g');assert.ok(await loc('#promiseArt').isVisible());
   await shot('plate-'+id+'-photo');
   assert.equal(await loc('#promiseLine').innerText(),story.note);
   const picture=()=>loc('#promiseArt').evaluate(c=>c.toDataURL());
   const before=await picture();await reload();
   await press('#journal');await press('[aria-controls=cast]');await press('#cheerOpen');
   await press('#cheerList [data-spirit='+(id==='gabia'?'naia':'gabia')+']');await press('#closeBook');
   await reload();
   assert.notEqual((await read()).spirit,id);
   await press('#journal');await press('[aria-controls=cast]');await press('button[data-actor=erpin]');await press('#promiseOpen');
   assert.equal(await loc('#promiseLine').innerText(),story.note);
   assert.ok(await picture()===before,'switching companions changed the drawing');
   console.log(device,id,side,'two forks for three, same album after swapping');
  });
 }
}
async function run(){
 const browser=await chromium.launch({executablePath:process.env.CHROMIUM_EXECUTABLE});
 try{
  const {trips}=await import('../worldtree-promises.js');
  const select=process.env.G407_CASES?.split(',')??[...Object.keys(trips),'share','replies','bakery','plates'];
  if(select.includes('replies'))await replies(browser,trips);
  for(const device of process.env.G407_DEVICES?.split(',')??['keyboard','short']){
   if(select.includes('plates'))await plates(browser,device);
   if(select.includes('share'))await share(browser,device);
   if(select.includes('bakery'))await bakery(browser,device);
   const visited={};
   for(const [key,trip]of Object.entries(trips)){
    const stops=visited[trip.id]??=[];
    if(select.includes(key)){
     if(key==='cake')await cake(browser,device);
     else await together(browser,device,{...trip,key},[...stops]);
    }
    stops.push(key);
   }
  }
 }
 finally{await browser.close();}
}
if(require.main===module)run().catch(e=>{console.error(e);process.exitCode=1;});
