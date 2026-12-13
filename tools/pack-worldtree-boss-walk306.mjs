// Uniform whole-frame packing only. No limb slicing, recoloring, facial edits,
// generated gait warps or per-pose resizing. Source PNGs stay untouched.
import {readFile,writeFile} from 'node:fs/promises';
import {createHash} from 'node:crypto';
import {execFileSync} from 'node:child_process';
const {chromium}=await import(process.env.PLAYWRIGHT_MODULE||'playwright');
const root='assets/worldtree-plush/boss-walk306/';
const sources={
 neti:{source:'exec-4d73aba1-e77d-41f9-9846-2bf0aa31cb03.png',feet:[294,289,293,290]},
 ifrit:{source:'exec-e4a8e26f-eece-48df-a697-771b3138dc65.png',feet:[284,285,281,284]},
 shady:{source:'exec-3127c110-7ad9-4bea-a8ac-12aaa4f535a7.png',feet:[284,283,282,283]},
 belita:{source:'exec-ab217399-1fdd-468c-83c7-13b645e0bfd3.png',feet:[293,291,291,294]},
 erpin:{source:'exec-386cf663-f749-424e-8a40-f71f12bae9da.png',feet:[289,287,289,288]},
 opal:{source:'exec-c22e7952-c583-4e19-b5c4-167a17f5e4ea.png',feet:[300,293,297,294]},
 uros:{source:'exec-6d4fc680-a124-42ca-91d7-12852991a5e2.png',feet:[284,281,277,283]}
};
const hash=data=>createHash('sha256').update(data).digest('hex');
const browser=await chromium.launch({executablePath:process.env.CHROMIUM_EXECUTABLE||'/usr/bin/chromium',args:['--no-sandbox']});
const metadata={version:306,cell:160,unit:128,foot:[80,134],columns:4,rows:4,faces:['down','left','right','up'],
 phases:['leftContact','rightPass','rightContact','leftPass'],hoverPhases:['leftTrail','settleLeft','rightTrail','settleRight'],
 method:'Complete authored source cells; one scale per sheet, fixed centre, measured row-level ground baseline. Only alpha below8 discarded.',characters:{}};
try{
 const page=await browser.newPage();
 for(const [name,spec] of Object.entries(sources)){
  const input=await readFile((process.argv[2]||'/workspace/generated_images')+'/'+spec.source);
  const result=await page.evaluate(async({data,feet})=>{
   const image=new Image();image.src='data:image/png;base64,'+data;await image.decode();
   if(image.width!==1254||image.height!==1254)throw Error('Expected original 4x4 sheet');
   const clean=document.createElement('canvas');clean.width=image.width;clean.height=image.height;
   const raw=clean.getContext('2d');raw.drawImage(image,0,0);const original=raw.getImageData(0,0,image.width,image.height);
   for(let i=3;i<original.data.length;i+=4)if(original.data[i]<8)original.data[i]=0;
   raw.putImageData(original,0,0);
   const out=document.createElement('canvas');out.width=640;out.height=640;const c=out.getContext('2d');
   c.imageSmoothingEnabled=true;c.imageSmoothingQuality='high';const scale=128/(image.width/4);
   for(let row=0;row<4;row++)for(let col=0;col<4;col++){
    const l=Math.round(col*image.width/4),t=Math.round(row*image.height/4),w=Math.round((col+1)*image.width/4)-l,h=Math.round((row+1)*image.height/4)-t;
    c.save();c.beginPath();c.rect(col*160,row*160,160,160);c.clip();
    c.drawImage(clean,l,t,w,h,col*160+80-w/2*scale,row*160+134-feet[row]*scale,w*scale,h*scale);c.restore();
   }
   const pixels=c.getImageData(0,0,640,640);let gutter=160;
   for(let i=3;i<pixels.data.length;i+=4)if(pixels.data[i]<8)pixels.data[i]=0;
   for(let y=0;y<640;y++)for(let x=0;x<640;x++)if(pixels.data[(y*640+x)*4+3]>=32)gutter=Math.min(gutter,x%160,y%160,159-x%160,159-y%160);
   c.putImageData(pixels,0,0);
   return {png:out.toDataURL('image/png').split(',')[1],gutter,scale};
  },{data:input.toString('base64'),feet:spec.feet});
  if(result.gutter<3)throw Error('Clipped source '+name+' gutter '+result.gutter);
  const png=Buffer.from(result.png,'base64');await writeFile(root+name+'.png',png);
  execFileSync('convert',[root+name+'.png','-define','webp:lossless=true',root+name+'.webp']);
  const webp=await readFile(root+name+'.webp');
  metadata.characters[name]={source:spec.source,sourceSha256:hash(input),sourceFeet:spec.feet,scale:result.scale,minGutter:result.gutter,
   files:{png:{bytes:png.length,sha256:hash(png)},webp:{bytes:webp.length,sha256:hash(webp)}}};
 }
 await writeFile(root+'atlas.json',JSON.stringify(metadata,null,2)+'\n');
 console.log(JSON.stringify(Object.fromEntries(Object.entries(metadata.characters).map(([name,v])=>[name,{bytes:v.files.webp.bytes,minGutter:v.minGutter}]))));
}finally{await browser.close();}
