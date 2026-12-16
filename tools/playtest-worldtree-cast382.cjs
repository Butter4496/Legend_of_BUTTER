// Compare complete unarmed bodies against the approved V373 game without
// checking it out. Optional argument: output PNG showing the live portraits.
// Default: reproduce the V382 archive. --current compares the four revised
// characters and the seven unchanged ones against the same V373 baseline.
// Requires the V373 and V382 Git objects, Playwright and Chromium.
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path')
const {execFileSync}=require('node:child_process')
const {chromium}=require(process.env.PLAYWRIGHT_MODULE||'playwright')
const repo=path.resolve(__dirname,'..'),baseline='80460df75289',restored='57a2ef680be1'
const current=process.argv.includes('--current'),output=process.argv.slice(2).find(a=>a!=='--current')

async function serveFrames(route,active){
 const file=new URL(route.request().url()).pathname.slice(1)
 if(!file)return route.fulfill({contentType:'text/html',body:'<!doctype html><body style="margin:0"></body>'})
 if(!/^worldtree-[\w-]+\.js$/.test(file)&&!/^assets\/worldtree-plush\/residents(363|383)\/(npcs|erpin)\.webp$/.test(file)
    &&file!=='assets/picnic-ui/oneMobilePop.woff2')return route.abort()
 const contentType={'.js':'text/javascript','.webp':'image/webp','.woff2':'font/woff2'}[path.extname(file)]
 const rev=active?restored:baseline
 const body=active&&current?fs.readFileSync(path.join(repo,file)):execFileSync('git',['show',rev+':'+file],{cwd:repo,maxBuffer:4*1024*1024})
 return route.fulfill({contentType,body})
}

async function expressions(page){
 const {visits}=require('./worldtree-offline/meetings.cjs')
 const names=Object.fromEntries(visits.map(([id,name])=>[id,name]))
 await page.evaluate(async ({names,current})=>{
  const {art,erpin,npcFrame}=window.castCheck
  const {speakerCell,paintSpeaker}=await import('/worldtree-speaker-portrait.js?v=cast382')
  const face=await new FontFace('pop','url(/assets/picnic-ui/oneMobilePop.woff2)').load()
  document.fonts.add(face)
  const poster=document.body.appendChild(document.createElement('canvas'))
  poster.width=1000;poster.height=922;poster.style.display='block'
  const c=poster.getContext('2d');c.imageSmoothingQuality='high'
  function label(text,x,y,px,color){
   c.fillStyle=color;c.font=px+'px pop';c.fillText(text,x,y)
  }
  c.fillStyle='#f8e9cf';c.fillRect(0,0,1000,922)
  c.fillStyle='#264f49';c.fillRect(0,0,1000,76)
  label('마을 사람들의 표정',26,52,33,'#fff5d9')
  c.textAlign='right';label(current?'버터 G    ·    V384':'버터 G    ·    V373 원화 복원',972,49,22,'#ffe1a1')
  c.textAlign='center'
  const columns=[163,273,394]
  for(const x of [20,510])for(const [i,t] of ['평소','말할 때','대화창'].entries())
   label(t,x+columns[i],111,19,'#614840')
  const portrait=document.createElement('canvas');portrait.width=portrait.height=156
  const order=['posher','mistletoe','erpin','court','eshur','gabia','naia','ifrit','belita','maison','sari','veroo']
  for(const [i,role]of order.entries()){
   const court=role==='court',id=court?'erpin':role,x=20+i%2*490,y=124+Math.floor(i/2)*132
   c.save();c.translate(x,y)
   c.fillStyle='#fff9eb';c.strokeStyle='#e2c5a1';c.lineWidth=1.5
   c.beginPath();c.roundRect(0,0,470,121,18);c.fill();c.stroke()
   label(names[id],58,id==='erpin'?58:69,21,'#583e39')
   if(id==='erpin')label(court?'왕궁':'외곽',58,83,16,'#966545')
   for(const index of [0,1]){
    art.conversation=index?{id,at:0}:null
    c.save();c.translate(columns[index],107);c.scale(2,2)
    if(id==='erpin')erpin(c,art,0,0,44,'down',.2,court?'home':'worn')
    else npcFrame(c,art,id,0,0,'down',null,46,.2)
    c.restore()
   }
   const cell=speakerCell(id,{clock:.2,scene:court?'throneHall':'hub',owned:court?['crown']:[]},art)
   if(!paintSpeaker(portrait,cell))throw Error('No portrait for '+id)
   c.beginPath();c.roundRect(columns[2]-39,21,78,78,19)
   c.fillStyle='#ffe6be';c.fill();c.clip()
   c.drawImage(portrait,columns[2]-39,21,78,78);c.restore()
  }
 },{names,current})
 await page.locator('canvas').screenshot({path:output})
}

;(async()=>{
 const b=await chromium.launch({executablePath:process.env.CHROMIUM_EXECUTABLE||undefined})
 try{
  const results=[]
  for(const active of [false,true]){
   const p=await b.newPage({offline:true,viewport:{width:1000,height:922}})
   await p.route('**/*',r=>serveFrames(r,active))
   await p.goto('http://127.0.0.1/')
   results.push(await p.evaluate(async ({active,current})=>{
    const {npcFrame,NPC_ROWS}=await import('/worldtree-npc-art.js?v=duels295')
    const {erpin}=await import('/worldtree-journey-scenery.js?v=gather341')
    const {NATIVE_NPC}=await import('/worldtree-actor-density.js?v=focus187')
    const art={npcLayout:NATIVE_NPC,actorQuiet:true,actorClock:0},out={}
    const cast=active&&await import('/worldtree-native-cast.js?v=cast382')
    for(const [key,file]of Object.entries({npcs:'npcs',queenHome:'erpin'})){
     const im=new Image()
     im.src='/assets/'+(active?cast.nativeCast[key][0]:'worldtree-plush/residents363/'+file+'.webp')
     await im.decode()
     art[key]=active?cast.markNative(im,key):im
    }
    window.castCheck={npcFrame,erpin,art}
    const canvas=document.createElement('canvas');canvas.width=canvas.height=190
    const c=canvas.getContext('2d',{willReadFrequently:true})
    c.imageSmoothingQuality='high'
    for(const scale of [1,2,3])for(const face of ['down','left','right','up']){
     for(const role of [...Object.keys(NPC_ROWS),'worn','home','offer']){
      for(const pose of role==='offer'&&!current?[0,1]:[0,1,2]){
       c.resetTransform();c.clearRect(0,0,190,190);c.translate(95,170);c.scale(scale,scale)
       if(role in NPC_ROWS)npcFrame(c,art,role,0,0,face,pose)
       else erpin(c,art,0,0,44,face,[0,4.27,2.54][pose],role,1)
       const bytes=c.getImageData(0,0,190,190).data
       if(!bytes.some(v=>v>220))throw Error(role+' empty')
       out[[role,scale,face,pose].join('_')]=Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',bytes))).join('.')
      }
     }
    }
    return out
   },{active,current}))
   if(output&&active)await expressions(p)
   await p.close()
  }
  const [before,after]=results
  assert.equal(Object.keys(before).length,current?468:456)
  assert.deepEqual(Object.keys(before).sort(),Object.keys(after).sort())
  const revised=['gabia','ifrit','naia','worn','offer','home']
  const ids=Object.keys(before)
  const changed=ids.filter(k=>before[k]!==after[k])
  assert.deepEqual(changed,current?ids.filter(k=>revised.includes(k.split('_')[0])):[])
  console.log(ids.length,'body frames vs V373,',changed.length,'changed,',ids.length-changed.length,'identical')
 }finally{await b.close()}
})().catch(e=>{console.error(e.stack?.slice(0,920)||e.message);process.exitCode=1})
