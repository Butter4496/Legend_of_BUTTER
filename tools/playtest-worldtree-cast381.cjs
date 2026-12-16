// Run with Playwright against a locally served checkout of worldtree.html.
// The sewing room and garden use their own guests. The two extra
// groups in town and the bakery exist only in this isolated browser context. They
// use the normal map's prop dispatch, y sorting, occlusion and NPC clocks.
// No data or code is installed in the running game or in a user's profile.
const {chromium}=require(process.env.PLAYWRIGHT_MODULE||'playwright')
const assert=require('node:assert/strict')
const fs=require('node:fs/promises'),path=require('node:path')
const url=new URL('worldtree.html?butter=G',process.argv[2]||'http://127.0.0.1:4173/')
const dir=process.argv[3]
const stages={
 hub:{x:13,y:5,id:'erpin',speaker:'에르핀',guests:[['gabia',11,5],['naia',15,5],['belita',15,7],['ifrit',11,7]]},
 bakery:{x:10,y:7,id:'eshur',speaker:'에슈르',guests:[['mistletoe',8,7],['erpin',12,7],['belita',13,6]]},
 loomhouse:{x:14,y:6,id:'sari',speaker:'사리'},
 palaceGarden:{x:7,y:11,face:'right',id:'maison',speaker:'메죵'}
}
// For the four V383 subjects, put the style reference in the same
// group at the same zoom. This affects only the in-browser fixture.
if(process.env.CAST_WINTER){
 stages.hub.guests=[['gabia',11,5],['naia',15,5],['mistletoe',15,7],['ifrit',11,7]]
 stages.bakery.guests=[['mistletoe',8,7],['erpin',12,7],['naia',13,6],['gabia',8,9],['ifrit',12,9]]
}
const screens={desktop:[952,652,1],mobile:[390,844,2],landscape:[668,340,2]}
const slot='butter.elias-treasures.v1'

async function play(browser,mode,scene){
 const [width,height,deviceScaleFactor]=screens[mode],mobile=mode!=='desktop'
 const context=await browser.newContext({viewport:{width,height},deviceScaleFactor,isMobile:mobile,hasTouch:mobile})
 try{
  const errors=[],page=await context.newPage()
  page.on('pageerror',e=>errors.push(e.message))
  page.on('response',r=>{if(!r.ok())errors.push(r.status()+' '+r.url())})
  const {x,y,face='up',guests,speaker,id}=stages[scene]
  const garden=scene==='palaceGarden'
  const save={v:1,scene,p:{x,y},face,owned:['staff','bow','sword','rope']}
  if(!guests){
   save.owned.push('shroud')
   save.veil={stitches:3,hemmed:true,reached:garden,latch:garden}
   save.court={inside:garden}
  }
  await page.addInitScript(({slot,save})=>{
   localStorage.setItem(slot,JSON.stringify(save))
  },{slot,save})
  if(guests)await page.route(/worldtree-journey-world\.js(\?|$)/,async route=>{
   const response=await route.fetch()
   const props=guests.map(([kind,x,y])=>({kind,x,y}))
   const add='\nSCENES.'+scene+'.props.push(...'+JSON.stringify(props)+');'
   await route.fulfill({response,body:await response.text()+add})
  })
  await page.route(/worldtree-journey-art\.js(\?|$)/,async route=>{
   const response=await route.fetch()
   const source=await response.text()
   const needle='art.actorClock=s.clock;'
   assert.ok(source.includes(needle))
   await route.fulfill({response,body:source.replace(needle,'globalThis.stage381={s,art,draw};'+needle)})
  })
  // Collect actual cells painted in a single field frame. The test works
  // for the archived 1x sheet as well as the current packed 2x sheet.
  await page.addInitScript(()=>{
   const proto=CanvasRenderingContext2D.prototype,draw=proto.drawImage
   window.cast381=[];window.mallet381=0
   proto.drawImage=function(image,...args){
    if(this.canvas.id==='field'&&args.length===8&&image.src?.match(/\/(treasures\.png|treasure-studies\.webp)/)){
     const k=image.naturalWidth===768?2:1
     if(args[0]===11*k&&args[1]===4*k&&args[2]===33*k&&args[3]===57*k)window.mallet381++
    }
    if(this.canvas.id==='field'&&args.length===8&&image.src?.match(/\/(npcs|erpin)\.webp/)){
     const [x,y,w]=args,col=x/w,row=y/w
     const key=image.src.includes('/npcs.webp')?'npcs':'erpin'
     const logical=key==='npcs'&&image.naturalWidth===4096?row*2+Math.floor(col/8):row
     const id=key==='erpin'?key:['gabia','naia','ifrit','belita','posher','maison','sari','veroo','mistletoe','eshur'][Math.floor(logical/3)]
     window.cast381.push([id,col%4,logical,col%8>=4,args[6]])
    }
    return draw.call(this,image,...args)
   }
  })
  const epoch=Date.parse('2026-12-16T00:00:00Z')
  await page.clock.install({time:new Date(epoch)})
  await page.clock.pauseAt(new Date(epoch+1000))
  await page.goto(url.href)
  await page.locator('main[aria-busy=false]').waitFor({state:'attached',timeout:20000})
  await page.evaluate(()=>document.fonts.ready)
  const frames=dir&&path.join(dir,mode+'-'+scene)
  if(frames)await fs.mkdir(frames,{recursive:true})
  const trace=[],capture=async tick=>{
   const state=await page.evaluate(slot=>{
    const {s,draw}=window.stage381
    const bubble=document.getElementById('speech')
    const bounds=bubble.getBoundingClientRect()
    const visible=!bubble.hidden&&getComputedStyle(bubble).visibility==='visible'
    const texts=visible?[...bubble.querySelectorAll('[data-line],[data-portrait]:not([hidden]),[data-speaker]')].flatMap(el=>[...el.getClientRects()]):[]
    const cover=visible?[...document.querySelectorAll('.hud,.start,.pad,.thumb,#inspect,#bossStatus')].flatMap(k=>{
     const b=k.getBoundingClientRect()
     if(!b.width||!b.height||getComputedStyle(k).visibility!=='visible')return []
     const dx=Math.min(b.right,bounds.right)-Math.max(b.left,bounds.left),dy=Math.min(b.bottom,bounds.bottom)-Math.max(b.top,bounds.top)
     return dx>1&&dy>1?[[k.id||k.className,Math.round(dx*dy)]]:[]
    }):[]
    const inside=texts.every(r=>r.left>=bounds.left&&r.right<=bounds.right&&r.top>=bounds.top&&r.bottom<=bounds.bottom)
    const inView=!visible||bounds.left>=0&&bounds.top>=0&&bounds.right<=innerWidth+.5&&bounds.bottom<=innerHeight+.5
    const held=window.mallet381;window.mallet381=0
    return {scene:s.scene,t:s.clock,player:s.p,view:draw.view,poses:window.cast381.splice(0),held,
     cover,name:visible?bubble.querySelector('[data-speaker]').textContent:null,
     portrait:visible&&!!bubble.querySelector('[data-portrait]:not([hidden])'),inside,inView,
     saved:JSON.parse(localStorage.getItem(slot))}
   },slot)
   assert.equal(state.scene,scene)
   assert.ok(state.inside&&state.inView,'bubble overflow in '+scene+' at '+tick)
   if(!process.env.CAST_ARCHIVE)assert.deepEqual(state.cover,[],mode+' controls cover '+scene+' dialogue at '+tick)
   trace.push(state)
   if(frames&&(process.env.CAST_MOVIE||[0,8,15,29,40,57,71].includes(tick)))
    await page.screenshot({path:path.join(frames,String(tick).padStart(4,'0')+'.png')})
  }
  const cdp=await context.newCDPSession(page)
  const input=async(key,down)=>{
   if(!mobile)return page.keyboard[down?'down':'up'](key)
   if(!down)return cdp.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]})
   const control=key==='e'?'#inspect':'[data-face='+key.slice(5).toLowerCase()+']'
   const b=await page.locator(control).boundingBox()
   assert.ok(b,control)
   await cdp.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{x:b.x+b.width/2,y:b.y+b.height/2,id:1}]})
  }
  const first=garden?'ArrowDown':'ArrowRight'
  const actions={4:['e',true],5:['e',false],36:[first,true],42:[first,false],
   47:['ArrowLeft',true],58:['ArrowLeft',false],62:['ArrowRight',true],69:['ArrowRight',false]}
  await page.clock.fastForward(240)
  for(let i=0;i<76;i++){
   if(actions[i])await input(...actions[i])
   await page.clock.fastForward(80)
   await capture(i)
  }
  assert.deepEqual(errors,[])
  const poses=trace.flatMap(e=>e.poses)
  const appeared=[...new Set(poses.map(p=>p[0]))]
  const expected=guests?[id,...guests.map(g=>g[0])]:
   mode==='desktop'||garden?['maison','sari','veroo']:[id]
  for(const id of expected){
   assert.ok(appeared.includes(id),id+' missing')
   assert.ok(new Set(poses.filter(p=>p[0]===id).map(v=>v.slice(1,4).join('/'))).size>1,id+' never moved')
  }
  assert.ok(trace.some(e=>e.name===speaker),'no dialogue for '+speaker+' in '+scene)
  if(!guests)assert.equal(trace.at(-1).saved.veil.latch,garden)
  if(garden){
   assert.ok(trace.every(f=>f.saved.equipped==='staff'))
   const hello=trace.slice(8,34)
   assert.ok(hello.every(f=>f.name===speaker))
   assert.ok(hello.every(f=>process.env.CAST_ARCHIVE?f.held>0:f.held===0),'staff crossed a face')
   assert.ok(trace.slice(42,57).some(f=>f.held>0),'staff did not return on leaving')
  }
  if(!process.env.CAST_ARCHIVE)assert.ok(trace.filter(e=>e.name===speaker).every(e=>e.portrait))
  assert.ok(new Set(trace.map(e=>e.player.x)).size>=3)
  console.log(mode,scene,appeared.join('/'),trace.filter(t=>t.name===speaker).length,'speaking frames')
  if(frames)await fs.writeFile(path.join(frames,'log.json'),JSON.stringify(trace))
 }finally{await context.close()}
}
;(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROMIUM_EXECUTABLE||undefined,args:['--mute-audio']})
 try{
  for(const mode of process.argv.slice(4).length?process.argv.slice(4):Object.keys(screens)){
   for(const scene of Object.keys(stages))await play(browser,mode,scene)
  }
 }finally{await browser.close()}
})().catch(error=>{console.error(error);process.exitCode=1})
