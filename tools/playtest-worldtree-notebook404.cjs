// Playwright against the source server. Rotate the same open notebook and
// exercise real touch targets. Only a throwaway context sees this fixture.
const assert=require('node:assert/strict');
const {chromium}=require(process.env.PLAYWRIGHT_MODULE||'playwright');
const {glass2}=require('../test/fixtures/worldtree-g367-effects.json');
const {check}=require('./playtest-worldtree-g385.cjs');

async function notebook(browser){
 await check(browser,'short',glass2,async({page,read})=>{
  const original=await read();
  const frame=async()=>{await page.clock.fastForward(50);await page.clock.fastForward(50);};
  async function use(selector){
   const b=page.locator(selector).first(),box=await b.boundingBox();
   assert.ok(box,selector);
   const {x,y,width,height}=box;
   assert.ok(await b.evaluate(el=>{
    const r=el.getBoundingClientRect();
    return el.contains(document.elementFromPoint(r.x+r.width/2,r.y+r.height/2));
   }),selector+' is outside the tap area');
   await page.touchscreen.tap(x+width/2,y+height/2);
   await frame();
  }
  async function measure(selector){
   return page.locator(selector).evaluate(el=>{
    const panel=document.getElementById('atlas'),r=el.getBoundingClientRect(),p=panel.getBoundingClientRect();
    const visible=Math.min(r.bottom,p.bottom)-Math.max(r.top,p.top);
    return {width:Math.round(r.width),height:Math.round(r.height),visible:Math.max(0,Math.round(visible)),
     overflow:panel.scrollWidth-panel.clientWidth,scroll:panel.scrollTop};
   });
  }
  // Measure one painted exit in browser pixels, including the canvas
  // scale. A tap just inside its finger target should follow it on rotation.
  await page.evaluate(()=>{
   const ctx=document.getElementById('localChart').getContext('2d'),paint=ctx.fillText;
   ctx.fillText=function(text,x,y,...args){
    if(text==='2'){
     const at=this.getTransform().transformPoint({x,y});
     this.canvas.dataset.exitX=at.x;this.canvas.dataset.exitY=at.y;
    }
    return paint.call(this,text,x,y,...args);
   };
  });
  await use('#journal');
  await use('[aria-controls=atlas]');
  for(const [width,height] of [[568,320],[480,274],[844,390],[640,360],[740,352],[390,844]]){
   await page.setViewportSize({width,height});await frame();
   await use('#localView');
   const local=await measure('#localChart');
   assert.ok(local.width>=180&&local.visible>=local.height-1&&local.overflow<2,width+' local '+JSON.stringify(local));
   if(width===568){
    const [x,y]=await page.locator('#localChart').evaluate(c=>{
     const r=c.getBoundingClientRect();
     return [r.left+c.dataset.exitX*r.width/c.width,r.top+c.dataset.exitY*r.height/c.height];
    });
    await page.touchscreen.tap(x,y+17);await frame();
    assert.equal(await page.locator('[data-exit="2"]').getAttribute('aria-pressed'),'true');
   }
   await page.locator('#passages button').first().evaluate(el=>el.scrollIntoView({block:'nearest'}));
   await frame();await use('#passages button');
   assert.ok(await page.locator('#routeDetail').isVisible());
   if(width>height){
    const note=await measure('#routeDetail'),chart=await measure('#localChart');
    assert.ok(note.visible>=note.height-1&&chart.visible>=chart.height-1,width+' passage '+JSON.stringify({note,chart}));
   }
   await page.locator('#atlas').evaluate(el=>el.scrollTop=0);await frame();
   await use('#regionView');
   assert.ok(await page.locator('#regionDiagram').isVisible());
   if(width>height){
    const conflicts=await page.evaluate(()=>{
     const select=document.getElementById('mapArea'),initial=select.value,overlaps=[];
     const choose=value=>{select.value=value;select.dispatchEvent(new Event('change'));};
     for(const option of select.options){
      choose(option.value);
      const nodes=Array.from(document.querySelectorAll('#regionDiagram button'),b=>b.getBoundingClientRect());
      for(const [i,a] of nodes.entries())for(const b of nodes.slice(i+1)){
       if(Math.min(a.right,b.right)-Math.max(a.left,b.left)>1&&
          Math.min(a.bottom,b.bottom)-Math.max(a.top,b.top)>1)overlaps.push(option.value);
      }
     }
     choose(initial);return overlaps;
    });
    assert.deepEqual(conflicts,[],width+' overlapping rooms');
   }
   await use('#worldView');
   const world=await measure('#chart');
   assert.ok(world.visible>=world.height-1&&world.overflow<2,width+' world '+JSON.stringify(world));
   console.log(width+'×'+height,'local',local.visible+'/'+local.height,'world',world.visible+'/'+world.height);
  }
  // A rotated phone can reserve space at only one edge. Subtracting
  // both insets from the width alone would still center on the full screen.
  const cdp=await page.context().newCDPSession(page);
  await page.setViewportSize({width:844,height:390});
  for(const [left,right] of [[59,0],[0,59],[47,47]]){
   await cdp.send('Emulation.setSafeAreaInsetsOverride',{insets:{left,right,top:0,bottom:21}});
   await frame();
   const box=await page.locator('#book').boundingBox();
   assert.ok(box.x>=left&&box.x+box.width<=844-right&&box.y>=0&&box.y+box.height<=390-21,
    'notebook outside safe edges '+JSON.stringify({left,right,box}));
   await use('#localView');
   const chart=await measure('#localChart');
   assert.ok(chart.visible>=chart.height-1&&chart.overflow<2,'local chart under notch');
  }
  await use('#closeBook');
  assert.deepEqual(await read(),original);
 });
}
(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROMIUM_EXECUTABLE});
 try{await notebook(browser);}finally{await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1;});
