// Run with the source server as argv[2]. All inputs hit the rendered controls
// in temporary Chromium contexts. The saved game is only seeded at page load.
const assert=require('node:assert/strict');
const {chromium}=require(process.env.PLAYWRIGHT_MODULE||'playwright');
const {check}=require('./playtest-worldtree-g385.cjs');
const {first,ifrit,glass2}=require('../test/fixtures/worldtree-g367-effects.json');

async function resize(page,width,height){
 await page.setViewportSize({width,height});
 for(let i=0;i<3;i++)await page.clock.fastForward(50);
}
async function touch(page,selector){
 const box=await page.locator(selector).boundingBox();
 assert.ok(box&&box.width>=44&&box.height>=44,selector);
 const {x,y,width,height}=box;
 await page.touchscreen.tap(x+width/2,y+height/2);
 await page.clock.fastForward(50);
}
// The wrong button can take the input even when both buttons are "visible".
async function companion(browser){
 const lake={...first,scene:'lake',p:{x:19,y:10},checkpoint:{x:22,y:10},
  owned:['staff','bow'],equipped:'bow',previous:'staff',face:'left',
  dungeons:{...first.dungeons,earned:['bow'],cleared:['bow']},seen:[...first.seen,'lake']};
 await check(browser,'short',lake,async({page,read})=>{
  await resize(page,480,274);
  await touch(page,'#inspect');
  for(const [width,height] of [[460,260],[468,270],[360,304],[490,280],[568,320],[844,390],[390,844],[480,274]]){
   await resize(page,width,height);
   const errors=await page.evaluate(()=>{
    const issues=[],boxes=[];
    for(const selector of ['.hud','#journal','#previousGear','#speech','#cheerInvite','#inspect','.pad','.thumb']){
     const el=document.querySelector(selector),r=el.getBoundingClientRect();
     if(!r.width||getComputedStyle(el).visibility!=='visible')issues.push(selector+' missing');
     if(el.matches('button')&&!el.contains(document.elementFromPoint(r.x+r.width/2,r.y+r.height/2)))
      issues.push(selector+' unreachable');
     for(const [name,other] of boxes){
      if(Math.min(r.right,other.right)-Math.max(r.left,other.left)>1&&
         Math.min(r.bottom,other.bottom)-Math.max(r.top,other.top)>1)issues.push(selector+' overlaps '+name);
     }
     boxes.push([selector,r]);
    }
    return issues;
   });
   assert.deepEqual(errors,[],width+'x'+height+' '+errors);
  }
  await touch(page,'#cheerInvite');
  assert.ok(await page.locator('#cheers').isVisible());
  await touch(page,'#cheerList [data-spirit=naia]');
  await touch(page,'#closeBook');
  assert.equal((await read()).spirit,'naia');
 });
}
async function card(page){
 return page.locator('#fieldNotice').evaluate(el=>{
  const r=el.getBoundingClientRect();
  if(el.hidden||el.dataset.fit!=='true'||getComputedStyle(el).visibility!=='visible'||
     r.top<0||r.left<0||r.bottom>innerHeight||r.right>innerWidth)return '';
  return el.innerText;
 });
}
async function treasure(browser,id){
 const index=glass2.owned.indexOf(id),owned=glass2.owned.slice(0,index);
 const scene=index?'relic-'+id+'-treasure':'witch';
 const save={...first,scene,owned,cleared:glass2.cleared.filter(key=>key.startsWith('relic-'+id+'-')),
  seen:[...first.seen,scene],equipped:owned.at(-1)??null,
  previous:owned.at(-2)??null,face:'up',intro:3,p:{x:index?12:11,y:8},
  checkpoint:index?{x:16,y:12}:{x:14,y:9},
  dungeons:{...first.dungeons,earned:owned.slice(1),cleared:owned.slice(1),
   keys:glass2.owned.slice(1,index+1),seals:index?[id+'-west']:[]}};
 await check(browser,'short',save,async({page,read,until})=>{
  await resize(page,480,274);
  await touch(page,'#inspect');
  await until(920);
  const current=await read();
  assert.ok(current.owned.includes(id),id);
  for(const [width,height] of [[480,274],[511,280],[360,304],[568,320]]){
   await resize(page,width,height);
   const body=await card(page);
   assert.ok(body.includes('획득'),id+' '+width+'x'+height+' '+body);
   assert.equal(await page.locator('#fieldNotice').getAttribute('data-icon'),id);
  }
  if(id==='staff'){
   await resize(page,480,274);
   await until(2800);
   assert.match(await card(page),/휘두르기/);
   assert.ok(await page.locator('#speech').isVisible());
   const rects=await page.locator('#fieldNotice [data-notice-body]').evaluate(span=>span.getClientRects().length);
   assert.equal(rects,1,'Keep the staff action on one line beside the attack key');
   await until(3200);
   await resize(page,360,304);
   const speech=page.locator('#speech');
   assert.ok(await speech.isVisible());
   assert.match(await speech.innerText(),/지팡이야/);
   await until(4550);
   assert.ok(await speech.isVisible());
   assert.ok((await speech.boundingBox()).height<67,'The handoff must leave Mistletoe’s face clear');
  }
 });
}
async function status(browser){
 const neti={...ifrit,scene:'relic-bow-boss',owned:['staff','bow'],equipped:'bow',previous:'staff',
  relicBossHp:5,relicBossState:{...ifrit.relicBossState,id:'bow',hp:5},
  dungeons:{...first.dungeons,keys:['bow'],master:['bow'],earned:['bow']}};
 await check(browser,'short',neti,async({page})=>{
  for(const [width,height] of [[480,274],[460,260],[490,280],[568,320],[640,300],[360,304],[390,320],[412,350],[390,844]]){
   await resize(page,width,height);
   const box=async selector=>page.locator(selector).boundingBox();
   const boss=await box('#bossStatus'),bar=await box('.bossHealth'),swap=await box('#previousGear');
   assert.ok(boss&&bar&&swap,'Neti and the staff swap are both present');
   if(width<480&&height<=420&&width<=height*1.5){
    const hud=await box('.hud'),pad=await box('.pad');
    assert.ok(pad.y-hud.y-hud.height>=80,'arena collapsed behind touch controls');
    for(const selector of ['#swap','#lanternToggle','[data-face=up]','#thumbAttack','#previousGear']){
     const target=await box(selector);
     assert.ok(target.width>=44&&target.height>=44,selector);
    }
   }
   assert.ok(bar.width>=64&&bar.x>=boss.x&&bar.x+bar.width<=boss.x+boss.width);
   assert.ok(boss.y+boss.height<=swap.y||boss.x+boss.width<=swap.x,width+'x'+height);
  }
 });
}
async function homecoming(browser){
 const home={...glass2,scene:'witch',p:{x:11,y:8},checkpoint:{x:22,y:9},
  face:'up',previous:'shroud',seen:[...glass2.seen,'heartwell','witch'],
  witch:{...glass2.witch,ties:[...glass2.witch.ties,'rootspan']},
  court:{...glass2.court,procession:true,east:true,north:true},
  root:{...glass2.root,altar:true,shown:true,valve:'north',cooled:true,crossed:true,
   marks:1,bound:true,defeated:true,ending:true,home:false}};
 await check(browser,'short',home,async({page,until,read})=>{
  await touch(page,'#inspect');
  await until(720);
  assert.equal((await read()).root.home,true);
  for(const [width,height] of [[568,320],[640,320],[480,274],[360,304],[490,274],[540,300],[667,375],[320,568],[390,844],[568,320]]){
   await resize(page,width,height);
   const speech=page.locator('#speech'),aside=speech.locator('[data-aside]');
   const separate=await card(page);
   const inline=await aside.isVisible()?await aside.innerText():'';
   const reason=width+'x'+height;
   assert.match(await speech.innerText(),/알아봤어/,reason);
   assert.equal([separate,inline].filter(t=>t.includes('손을 흔들었다')).length,1,reason);
   const box=await speech.boundingBox();
   for(const id of ['#inspect','.hud','#journal','.thumb','.pad']){
    const r=await page.locator(id).boundingBox();
    assert.ok(r&&box&&(box.x+box.width<=r.x+1||r.x+r.width<=box.x+1||
     box.y+box.height<=r.y+1||r.y+r.height<=box.y+1),reason+' '+id);
   }
  }
 });
}
async function notch(browser){
 const hearth={...first,scene:'hearth',p:{x:16,y:10},checkpoint:{x:7,y:14},
  owned:['staff','bow'],equipped:'bow',previous:'staff',face:'right',
  dungeons:{...first.dungeons,earned:['bow'],cleared:['bow']},
  water:{...first.water,spring:true},seen:[...first.seen,'hearth']};
 await check(browser,'short',hearth,async({page,until,read})=>{
  await resize(page,480,274);
  const before=await read();
  await touch(page,'#inspect');
  await until(800);
  assert.match(await card(page),/왼쪽.*칼자국/);
  await resize(page,844,390);
  assert.match(await card(page),/모서리에 길고 얇은 칼자국/);
  await resize(page,480,274);
  assert.match(await card(page),/바퀴 홈/);
  assert.deepEqual((await read()).water,before.water);
 });
}
async function reward(browser,width,height){
 // Two shroud ambushes at the dam. The reward used to be invisible
 // for the first 1.2s after the second hit in a short landscape window.
 const {ward2}=require('./worldtree-offline/scenes.json');
 await check(browser,'short',{...ward2,spirit:'gabia'},async({page,tap,until,read})=>{
  await page.setViewportSize({width,height});
  await tap(0,'up',350);await tap(450,'tool');
  await tap(3640,'right');await tap(3860,'up');await tap(4010,'attack',1300);
  await tap(5410,'down');await tap(5560,'tool');
  await tap(8540,'right');await tap(8760,'up');await tap(8910,'attack',1510);
  assert.equal((await read()).hp,10);
  for(const time of [10420,11800]){
   await until(time);
   const text=await card(page);
   assert.match(text,/최대 체력 \+1/);
   assert.match(text,/물문은 아직 잠겨 있다/);
  }
 });
}
async function wheel(browser){
 const water={...glass2,scene:'rootCellar',p:{x:12,y:9},checkpoint:{x:12,y:13},
  equipped:'staff',previous:'crown',face:'up',seen:[...glass2.seen,'nave','rootCellar'],
  court:{...glass2.court,procession:true,east:true,north:true},
  root:{...glass2.root,altar:true,shown:true,valve:'shut',cooled:false}};
 await check(browser,'short',water,async({page,tap,until,read})=>{
  await tap(0,'attack');
  await until(1000);
  assert.match(await card(page),/물길이 북쪽/);
  await until(3000);
  assert.match(await card(page),/돌문이 열렸다/);
  await resize(page,480,274);
  assert.match(await card(page),/돌문이 열렸다/);
  assert.equal((await read()).root.cooled,true);
 });
}
(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROMIUM_EXECUTABLE});
 try{
  await companion(browser);
  await status(browser);
  await reward(browser,480,274);
  await reward(browser,460,260);
  await wheel(browser);
  await notch(browser);
  await homecoming(browser);
  for(const id of glass2.owned)await treasure(browser,id);
  console.log('Companion selection, boss health, dam reward, watergate, stone clue, homecoming and six treasure cards passed on short touch screens.');
 }finally{await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1;});
