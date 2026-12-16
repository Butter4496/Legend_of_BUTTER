// Optional in-game drawing reference. No game saves or running server.
// node tools/worldtree-offline/cast-gallery.cjs <package-dir>
const fs=require('node:fs'),path=require('node:path'),cp=require('node:child_process')
const assert=require('node:assert/strict'),{chromium}=require(process.env.PLAYWRIGHT_MODULE||'playwright')
const sharp=require('sharp')
const repo=path.resolve(__dirname,'../..'),dest=process.argv[2]
if(!dest)throw Error('Supply a destination')
fs.mkdirSync(dest,{recursive:true})
const root=path.resolve(dest,'Butter-G-383-cast'),base='http://gallery.test/'
const cast=[
 ['버터','hero',0],['겨우살이','npcs',24],['에슈르','npcs',27],['에르핀','erpin',0],['포셔','npcs',12],
 ['가비아','npcs',0],['나이아','npcs',3],['메죵','npcs',15],['사리','npcs',18],['베루','npcs',21],
 ['네티','relic',0],['이프리트','npcs',6],['벨리타','npcs',9],['셰이디','relic',3],['우로스','uros',0],
 ['불효자손','field',0],['라쿤아치','field',1],['동석','field',2],['호바깅','field',3],['머곰','field',4],
 ['루파루','field',5],['드론 S형','patrol',0],['막을레용','patrol',1],['지원할레용','pass',0],['수인 광전사','pass',1]
]
async function paint(browser,edition){
 const page=await browser.newPage({offline:true})
 // Use the same sheet URLs and prop renderer as the game.
 await page.route('**/*',route=>{
  const name=new URL(route.request().url()).pathname.slice(1)
  if(!name)return route.fulfill({contentType:'text/html',body:'<!doctype html><body></body>'})
  if(/^worldtree-[\w-]+\.js$/.test(name))return route.fulfill({path:path.join(repo,name)})
  if(/^assets\/(worldtree-plush\/(swish357\/G\.png|(cast378|residents363|residents383|cast300)\/[\w-]+\.webp)|worldtree-elias\/journey-uros\.webp)$/.test(name))
   return route.fulfill({path:path.join(repo,name)})
  return route.abort()
 })
 await page.goto(base)
 const frames=await page.evaluate(async ({actors,edition})=>{
  const {drawButter}=await import('/worldtree-sprites.js?v=bounce356')
  const {model01}=await import('/worldtree-butter-model.js?v=bounce356')
  const {frontierFrame}=await import('/worldtree-frontier-art.js')
  const {drawMonsterFrame}=await import('/worldtree-monster-frame.js')
  const {packBody}=await import('/worldtree-highpass-art.js')
  const {game}=await import('/worldtree-journey.js')
  const {groundPixel}=await import('/worldtree-patrol.js?v=volley252')
  const {nativeCast,markNative}=await import('/worldtree-native-cast.js?v=cast382')
  const actorsByKey={npcs:'npcs',erpin:'queenHome',relic:'relicCast',uros:'uros'}
  const original={npcs:'worldtree-plush/residents363/npcs.webp',erpin:'worldtree-plush/residents363/erpin.webp'}
  const sheets={}
  await Promise.all([...new Set(actors.map(a=>a[1]))].map(async k=>{
   const key=actorsByKey[k],file=edition===382&&original[k]
   const a=new Image()
   a.src='/assets/'+(file||(key?nativeCast[key][0]:'worldtree-plush/'+(k==='hero'?'swish357/G.png':'cast378/'+k+'.webp')))
   await a.decode();sheets[k]=key&&!file?markNative(a,key):a
  }))
  const c=document.createElement('canvas');c.width=244;c.height=170
  const g=c.getContext('2d');g.imageSmoothingEnabled=true;g.imageSmoothingQuality='high'
  const vals=[],x=122,y=151,faces=['down','left','right','up']
  for(const [i,[name,key,row]] of actors.entries()){
   const images=[]
   g.imageSmoothingEnabled=true;g.imageSmoothingQuality='high'
   for(const [j,face] of faces.entries())for(let pose=0;pose<3;pose++){
    g.clearRect(0,0,244,170)
    if(i===0)drawButter(g,sheets.hero,x,y,face,.4,{sourceLayout:{...model01,design:'G'},size:110,quiet:true,expression:[null,'wow','happy'][pose]})
    else if(i===14)frontierFrame(g,sheets,x,y,143,face,[0,10,7][pose],{quiet:true,armed:pose!==1})
    else if(i<15){
     // Use the actual greeting for all residents, including Ifrit.
     const queen=key==='erpin',index=queen?[0,1,4][pose]:row+pose
     const w=queen?160:128,foot=queen?146:118,scale=queen?.84:1.02
     g.drawImage(sheets[key],j*w,index*w,w,w,x-w*scale/2,y-foot*scale,w*scale,w*scale)
    }else if(i===23){
     const s=game({v:1,scene:'highpass',p:{x:8,y:8},face:'up',owned:['staff','bow','sword']})
     const e=s.foes.find(v=>v.kind==='wizard')
     e.face=face;e.phase=['rest','stun','strike'][pose];e.since=0;e.until=1;s.clock=.32;
     const p=groundPixel(e.p);g.save();g.translate(x,y);g.scale(2.48,2.48);g.translate(-p.x,-p.y)
     packBody(g,s,{companions:sheets.pass},e,true);g.restore()
    }else{
     const w=key==='field'?149:144,frame=[0,10,7][pose],t=key==='patrol'&&row===0?132:y
     drawMonsterFrame(g,sheets[key],12,frame,row*4,x-w/2,t-w*.835,w,w,{clock:0,quiet:true,phase:['rest','stun','strike'][pose],u:.42,face,kind:i===21?'drone':'actor'})
    }
    const arr=g.getImageData(0,0,c.width,c.height).data
    let xl=c.width,xr=0,yt=c.height,yb=0
    for(let k=3;k<arr.length;k+=4)if(arr[k]>70){let xx=(k>>2)%c.width,yy=Math.floor((k>>2)/c.width);xl=Math.min(xl,xx);xr=Math.max(xr,xx);yt=Math.min(yt,yy);yb=Math.max(yb,yy)}
    const box=[xl,yt,xr,yb]
    images.push([c.toDataURL('image/png').split(',')[1],box])
   }
   vals.push(images)
  }
  return vals
 },{actors:cast,edition})
 await page.close()
 for(const [k,row] of frames.entries()){
  assert.equal(row.length,12)
  for(const [i,[,[l,t,r,b]]] of row.entries()){
   assert.ok(l>0&&t>0&&r<243&&b<169&&r>l&&b>t,[cast[k][0],i,l,t,r,b])
  }
 }
 // Preserve thin strokes and colour boundaries at the native sheet resolution.
 const images=[],bounds=[]
 for(const row of frames){
  images.push(await Promise.all(row.map(async ([png])=>{
   const bytes=await sharp(Buffer.from(png,'base64')).webp({lossless:true,effort:3}).toBuffer()
   return bytes.toString('base64')
  })))
  bounds.push([0,3,6,9].map(i=>row.slice(i,i+3).map(([,box])=>box)))
 }
 return {images,bounds}
}
// Both editions and all three poses share the same centre and baseline.
function combine(views){
 const edge=(axis,op)=>op(...views.map(b=>b[axis]))
 return [edge(0,Math.min),edge(1,Math.min),edge(2,Math.max)+1,edge(3,Math.max)+1]
}
;(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROMIUM_EXECUTABLE||undefined,args:['--mute-audio']})
 try{
  // Render the actual field paintings at one common ground point.
  const current=await paint(browser,383),archived=await paint(browser,382)
  const now=current.images,prior=archived.images
  const bounds=current.bounds.map((actor,id)=>actor.map((views,face)=>combine([...views,...archived.bounds[id][face]])))
  const changed=new Set(['이프리트','가비아','나이아','에르핀'])
  for(const [i,[name]] of cast.entries()){
   if(changed.has(name))for(let j=0;j<12;j++)assert.notEqual(now[i][j],prior[i][j],name+' '+j)
   else assert.deepEqual(now[i],prior[i],name)
  }
  const names=cast.map(c=>c[0])
  const view=fs.readFileSync(path.join(__dirname,'cast-gallery.html'),'utf8').replace('NAMETOKEN',JSON.stringify(names))
  const chars=Array.from(new Set(view+names.join('')+'1234567890')).join('')
  const tmp=fs.mkdtempSync(path.join(require('node:os').tmpdir(),'butter-font-'))
  const output=path.join(tmp,'gallery.woff2')
  let font
  try{
   cp.execFileSync('pyftsubset',[path.join(repo,'assets/picnic-ui/oneMobilePop.woff2'),
    '--text='+chars,'--flavor=woff2','--output-file='+output])
   font=fs.readFileSync(output)
   assert.equal(font.toString('ascii',0,4),'wOF2')
  }finally{
   if(fs.existsSync(output))fs.unlinkSync(output)
   fs.rmdirSync(tmp)
  }
  const file=root+'.html'
  fs.writeFileSync(file,view.replace('FONTTOKEN',font.toString('base64'))
   .replace('BOUNDSTOKEN',JSON.stringify(bounds))
   .replace('FRAMETOKEN',JSON.stringify(now)).replace('BEFORETOKEN',JSON.stringify(prior.map((row,i)=>changed.has(names[i])?row:null))))
  await verify(browser,file)
 }finally{await browser.close()}
})().catch(e=>{console.error(e.stack?.slice(0,1100)??e.message);process.exitCode=1})

async function verify(browser,file){
 for(const [w,h]of [[1158,1500],[390,844],[568,320],[320,568]]){
  const c=await browser.newContext({viewport:{width:w,height:h},isMobile:w<900,hasTouch:w<900,offline:true})
  const page=await c.newPage(),errors=[]
  page.on('pageerror',e=>errors.push(e.message))
  await page.route(base+'album.html',r=>r.fulfill({path:file,contentType:'text/html; charset=utf-8'}))
  await page.goto(base+'album.html')
  await page.evaluate(async()=>{await document.fonts.ready;await Promise.all([...document.querySelectorAll('.card img')].map(i=>i.decode()))})
  assert.ok(await page.evaluate(()=>document.fonts.check('18px pop','에르핀')))
  if(w===1158){
   await page.evaluate(()=>document.body.classList.add('poster'))
   const sh=await page.evaluate(()=>document.body.scrollHeight)
   await page.setViewportSize({width:w,height:sh})
   await page.screenshot({path:root+'.png',fullPage:true})
   await page.evaluate(()=>document.body.classList.remove('poster'))
  }
  const metrics=await page.evaluate(()=>({size:[innerWidth,document.body.scrollWidth],total:document.querySelectorAll('.card').length}))
  assert.equal(metrics.size[0],metrics.size[1]);assert.equal(metrics.total,25)
  const press=async loc=>w<900?loc.tap():loc.click()
  await press(page.locator('.toolbar .row button').nth(2))
  await press(page.locator('.card').nth(5))
  await press(page.locator('dialog .row[aria-label="자세"] button').last())
  const pair=page.locator('dialog .pair')
  const ref=page.locator('dialog .butterRef')
  await press(pair)
  assert.ok(await ref.isVisible())
  assert.ok(await ref.evaluate(el=>el.src===source(0,2,2)))
  await press(page.locator('dialog .winter'))
  assert.ok(await ref.evaluate(el=>el.src===source(1,2,2)))
  const compare=page.locator('dialog .compare')
  await press(compare)
  await ref.evaluate(el=>el.decode())
  assert.ok(await ref.evaluate(el=>el.src===source(5,2,2,prior)))
  assert.equal(await pair.getAttribute('aria-pressed'),'false')
  await press(page.locator('.next'))
  await page.evaluate(()=>document.querySelector('dialog .subject').decode())
  assert.equal(await page.locator('dialog h2').textContent(),'나이아')
  assert.ok(await ref.evaluate(el=>el.src===source(6,2,2,prior)))
  assert.ok(await page.locator('.subject').evaluate(el=>el.src===source(6,2,2)))
  const box=await page.locator('dialog').boundingBox()
  assert.ok(box.height<=h&&box.width<=w)
  // Check image extents, not the transparent canvas rectangle. A comparison
  // might otherwise pass while clipping a hand or a staff on narrow screens.
  const cut=await page.evaluate(()=>{
   const failures=[]
   for(const mode of ['solo','butter','winter','prior'])for(let id=1;id<names.length;id++){
    if((mode==='prior'||mode==='winter')&&!prior[id])continue
    for(let dir=0;dir<4;dir++){
     num=id;f=dir;paired=mode==='butter'?0:mode==='winter'?1:null;compare=mode==='prior';preview()
     if(panel.scrollWidth>panel.clientWidth||panel.scrollHeight>panel.clientHeight)failures.push([mode,id,dir,'panel'])
     for(const img of panel.querySelectorAll('figure:not([hidden]) img')){
      const [l,t,r,b]=bounds[img===butterRef?paired??id:id][dir]
      const view=img.parentElement.getBoundingClientRect(),pic=img.getBoundingClientRect()
      const x=pic.x-view.x,y=pic.y-view.y,k=pic.width/244
      if(x+l*k<1||y+t*k<1||x+r*k>view.width-1||y+b*k>view.height-1)failures.push([mode,id,dir])
     }
    }
   }
   return failures
  })
  assert.deepEqual(cut,[])
  await press(page.locator('.close'))
  await page.waitForFunction(()=>document.querySelector('.toolbar .row[aria-label="자세"] button:last-child').getAttribute('aria-pressed')==='true')
  await press(page.locator('.card').first())
  assert.ok(!await pair.isVisible()&&!await ref.isVisible()&&!await compare.isVisible())
  await press(page.locator('.close'))
  await page.evaluate(()=>Promise.all([...document.querySelectorAll('.card img')].map(i=>i.decode())))
  await press(page.locator('.lineup'))
  await page.evaluate(async()=>Promise.all([...document.querySelectorAll('.oldpic img')].map(i=>i.decode())))
  assert.equal(await page.locator('.card:visible').count(),4)
  assert.equal(await page.locator('.card .oldpic img:visible').count(),4)
  assert.ok(await page.evaluate(()=>innerWidth===document.body.scrollWidth&&[...document.querySelectorAll('.oldpic')].every(el=>{
   const id=Number(el.closest('.card').dataset.id),other=el.nextElementSibling
   const a=el.getBoundingClientRect(),b=other.getBoundingClientRect()
   return el.firstChild.src===source(id,f,p,prior)&&other.firstChild.src===source(id,f,p)&&
    a.width>0&&Math.abs(a.width-b.width)<1&&Math.abs(a.y-b.y)<1&&a.right<=b.left+.01
  })))
  await press(page.locator('.toolbar .row[aria-label="방향"] button').last())
  assert.ok(await page.locator('.oldpic img').first().evaluate(el=>el.src===source(3,3,2,prior)))
  await press(page.locator('.card:visible').first())
  assert.equal(await page.locator('dialog h2').textContent(),'에르핀')
  await press(page.locator('.previous'))
  assert.equal(await page.locator('dialog h2').textContent(),'이프리트')
  assert.equal(await compare.getAttribute('aria-pressed'),'true')
  await press(page.locator('.close'))
  await press(page.locator('.lineup'))
  assert.equal(await page.locator('.card:visible').count(),25)
  assert.equal(await page.locator('.oldpic img').count(),0)
  if(w===390){
   await page.goto(base+'album.html#all')
   await page.reload()
   assert.equal(await page.locator('.card:visible').count(),4)
   await page.goto(base+'album.html#6-3-2')
   await page.reload()
   assert.equal(await page.locator('dialog h2').textContent(),'나이아')
   assert.ok(await ref.evaluate(el=>el.src===source(6,3,2,prior)))
   assert.ok(await page.locator('.subject').evaluate(el=>el.src===source(6,3,2)))
  }
  console.log(w,metrics,box.height,errors)
  assert.deepEqual(errors,[])
  await c.close()
 }
 console.log('saved',fs.statSync(file).size)
}
