// Run against a local server, optionally passing a V368 server as argument 2.
// Replay earned G saves in disposable contexts. Observe only the transforms
// sent to the field canvas. No access to the live game object is needed.
const assert=require('node:assert/strict');
const {chromium}=require(process.env.PLAYWRIGHT_MODULE||'playwright');
const slots=require('../test/fixtures/worldtree-g369-swing.json');
const storage='butter.elias-treasures.v1';
const modes={pc:[952,652],portraitReduced:[390,844],landscape:[844,390]};
const difference=(a,b)=>Math.abs((b-a+540)%360-180);

function observe({storage,slot}){
 localStorage.setItem(storage,JSON.stringify(slot));
 const draw=CanvasRenderingContext2D.prototype.drawImage;
 CanvasRenderingContext2D.prototype.drawImage=function(sheet,x,y,w,h,...dest){
  if(this.canvas.id==='field'&&dest.length===4){
   const staff=(x===11||x===22)&&y*33===w*4&&h*33===w*57;
   const sword=(x===133||x===266)&&y*51===w*3&&h*51===w*57;
   if(staff||sword){
    // Project a unit vector down the grip. This removes the icon's
    // diagonal even when the canvas mirrors the entire weapon.
    const m=this.getTransform(),tilt=sword?Math.atan2(9,13):0;
    const dx=Math.sin(tilt),dy=-Math.cos(tilt);
    window.lastGrip={weapon:staff?'staff':'sword',
     angle:Math.atan2(m.a*dx+m.c*dy,-(m.b*dx+m.d*dy))*180/Math.PI};
   }
  }
  return draw.call(this,sheet,x,y,w,h,...dest);
 };
}

async function play(browser,base,mode,weapon,check){
 const [width,height]=modes[mode],touch=mode!=='pc';
 const context=await browser.newContext({viewport:{width,height},isMobile:touch,hasTouch:touch,
  reducedMotion:mode.endsWith('Reduced')?'reduce':'no-preference'});
 try{
  const page=await context.newPage(),errors=[],loaded=new Set();
  page.on('pageerror',e=>errors.push(String(e)));
  page.on('response',r=>{
   if(r.status()>=400)errors.push(r.url());
   if(r.url().includes('/swing369/'))loaded.add(new URL(r.url()).pathname);
  });
  await page.addInitScript(observe,{storage,slot:slots[weapon]});
  const epoch=Date.parse('2026-12-15T07:30:00Z');
  await page.clock.install({time:new Date(epoch)});await page.clock.pauseAt(new Date(epoch+1000));
  await page.goto(new URL('worldtree.html?butter=G',base).href);
  await page.locator('main[aria-busy=false]').waitFor({state:'attached'});
  await page.evaluate(()=>document.fonts.ready);
  for(let i=0;i<4;i++)await page.clock.fastForward(50);
  const dev=touch&&await context.newCDPSession(page);
  const angles=[],results=[];
  const frame=async count=>{
   for(let i=0;i<count;i++){
    await page.clock.fastForward(i%3===1?16:17);
    const grip=await page.evaluate(()=>window.lastGrip);
    assert.equal(grip?.weapon,weapon);
    angles.push(grip.angle);
   }
  };
  async function press(key,count){
   if(touch){
    const selector=key==='z'?'#thumbAttack':key==='x'?'#thumbUse':'[data-face='+key.slice(5).toLowerCase()+']';
    const b=await page.locator(selector).boundingBox();
    await dev.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{x:b.x+b.width/2,y:b.y+b.height/2}]});
   }else await page.keyboard.down(key);
   await frame(count);
   if(touch)await dev.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});
   else await page.keyboard.up(key);
  }
  if(weapon==='sword'){await press('ArrowLeft',84);await frame(6);}
  await frame(9);
  for(const face of ['Up','Down','Left','Right']){
   await press('Arrow'+face,21);await frame(12);
   // A short tap on the equipment selector commits on release. A held
   // press opens the selector. Keyboard X and the attack pad commit on down.
   const tap=3,first=angles.length-1+(touch&&weapon==='sword'?tap:0);
   await press(weapon==='staff'?'z':'x',tap);await frame(36);
   const a=angles.slice(first),delta=a.slice(1).map((v,i)=>difference(a[i],v));
   const start=delta[0],peak=Math.max(...delta),release=delta[weapon==='sword'?20:25];
   results.push([face,...[start,peak,release].map(n=>Number(n.toFixed(2)))]);
   if(check){
    assert.ok(peak>10&&peak<46,[mode,weapon,face,peak].join(' '));
    assert.ok(release<4,'return to carry '+[mode,weapon,face,release]);
    if(face==='Up')assert.ok(a[8]<0&&a[8]>-40,'the overhead strike must pass the centre');
   }
  }
  if(check)assert.equal(loaded.size,2);
  assert.deepEqual(errors,[]);
  const saved=await page.evaluate(key=>JSON.parse(localStorage.getItem(key)),storage);
  assert.deepEqual(saved.p,{x:12,y:9});assert.equal(saved.equipped,weapon);
  console.log(check?'after':'before',mode,weapon,JSON.stringify(results));
  return saved;
 }finally{await context.close();}
}

(async()=>{
 const [candidate='http://127.0.0.1:4173/',baseline]=process.argv.slice(2);
 const browser=await chromium.launch({executablePath:process.env.CHROMIUM_EXECUTABLE||undefined,args:['--mute-audio']});
 try{
  for(const mode of Object.keys(modes))for(const weapon of Object.keys(slots)){
   const before=baseline&&await play(browser,baseline,mode,weapon,false);
   const after=await play(browser,candidate,mode,weapon,true);
   if(before)assert.deepEqual(after,before,'the full save changed');
  }
 }finally{await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1;});
