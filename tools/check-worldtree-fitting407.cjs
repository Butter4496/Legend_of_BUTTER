// Exercise the actual G renderer on every walking and settling cel. Pixel
// reads here are for QA only. No game frame ever reads back the surface.
const {chromium}=require(process.env.PLAYWRIGHT_MODULE||'playwright');
const fs=require('node:fs'),assert=require('node:assert/strict');
const shots=process.env.G407_SHOTS;
(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROMIUM_EXECUTABLE||undefined});
 try{
  const page=await browser.newPage();
  await page.goto(new URL('worldtree.html?butter=G',process.argv[2]).href);
  await page.locator('main[aria-busy=false]').waitFor({state:'attached'});
  const {bad,total,montage}=await page.evaluate(async collect=>{
   const [{createArtLibrary},{drawCarry},{hoodedArt},{butterFrame}]=await Promise.all([
    import('./worldtree-art-library.js'),import('./worldtree-carry.js'),import('./worldtree-hood.js'),import('./worldtree-sprites.js')]);
   const art=createArtLibrary('G');await art.prepareAll();await art.ensureStudies();
   if(!art.steps||!art.butter||!art.carry||!art.studies)throw Error('missing G images');
   const dressed=hoodedArt(art),bad=[];let total=0;
   if(!dressed.garment)throw Error('plain fallback');
   const rows=document.createElement('canvas');rows.width=110*16;rows.height=106*12;
   const sheet=rows.getContext('2d');sheet.fillStyle='#d8c7aa';sheet.fillRect(0,0,rows.width,rows.height);
   const tile=document.createElement('canvas');tile.width=168;tile.height=256;
   const c=tile.getContext('2d',{willReadFrequently:true});
   for(const [r,face]of ['down','left','right','up'].entries()){
    for(const size of [52,96,128])for(let n=-1;n<22;n++){
     const time=.31,opt={size,stepSheet:art.steps,walkPhase:n<0?0:n<16?n/4:2*(n%2),settle:n<16?0:(Math.floor((n-16)/2)+.5)/3,moving:n>=0,quiet:true};
     const {top}=butterFrame(84,200,time,{...opt,sourceLayout:art.butterLayout});
     const draw=(a,id,j)=>{
      c.clearRect(0,0,168,256);
      drawCarry(c,a,84,200,face,time,opt,id);
      if(collect&&size===96&&n>=0&&n<16)sheet.drawImage(tile,29,102,110,106,110*n,(r*3+j)*106,110,106);
      return c.getImageData(0,0,168,256).data;
     };
     const source=draw(art,null,0),robe=draw(dressed,null,1),band=draw(art,'crown',2);
     // Compare unscaled alpha samples exactly. At 52 and 96 Chromium
     // prefilters a large sheet and a one-frame canvas differently. Compare
     // the boot baseline and horizontal extent at half opacity there.
     const first=168*4*Math.ceil(top+193*size/128);
     function soles(data){
      let xmax=0,xmin=168,y=0,count=0;
      for(let i=first;i<data.length;i+=4)if(data[i+3]>=128){
       const x=i/4%168;xmin=Math.min(xmin,x);xmax=Math.max(xmax,x);y=Math.floor(i/672);count++;
      }
      return {xmin,xmax,y,count};
     }
     const ref=soles(source);
     for(const [cloth,data]of [['mantle',robe],['band',band]]){
      const sole=soles(data);
      let diff=0;
      if(size===128)for(let i=first;i<source.length;i+=4)if(source[i+3]!==data[i+3])diff++;
      if(diff||!sole.count||['xmin','xmax','y'].some(k=>Math.abs(sole[k]-ref[k])>1))
       bad.push({face,n,size,cloth,diff,ref,sole});
     }
     if(face==='down'&&n===-1&&size===128){
      // A cape panel across the mouth would also go through this patch.
      for(let y=119;y<138;y++)for(let x=75;x<93;x++){
       const i=(168*y+x)*4;
       if(Math.abs(robe[i]-source[i])>8||Math.abs(band[i]-source[i])>8)bad.push({face,n,x,y});
      }
     }
     total++;
    }
   }
   return {bad,total,montage:collect&&rows.toDataURL().split(',')[1]};
  },!!shots);
  if(shots){fs.mkdirSync(shots,{recursive:true});fs.writeFileSync(shots+'/walk.png',Buffer.from(montage,'base64'));}
  assert.equal(total,276);assert.equal(bad.length,0,JSON.stringify(bad.slice(0,15)));
  console.log(total,'G poses at 52, 96 and 128, four directions, original face and both boot silhouettes preserved');
 }finally{await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1});
