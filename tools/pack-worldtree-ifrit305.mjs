// Pack completed ImageGen whole-body keys. One scale, fixed centres and row
// foot baselines. No repainting, limb rig, weapon overlay or per-cell resizing.
import {readFile,writeFile} from 'node:fs/promises';
import {createHash} from 'node:crypto';
import {execFileSync} from 'node:child_process';
const {chromium}=await import(process.env.PLAYWRIGHT_MODULE||'playwright');
const source=process.argv[2];if(!source)throw Error('Pass the generated PNG path');
const input=await readFile(source),hash=data=>createHash('sha256').update(data).digest('hex');
const footRows=[284,287,288,292],scale=.4;
const browser=await chromium.launch({executablePath:process.env.CHROMIUM_EXECUTABLE||'/usr/bin/chromium',args:['--no-sandbox']});
try{
 const page=await browser.newPage();
 const packed=await page.evaluate(async({data,footRows,scale})=>{
  const image=new Image();image.src='data:image/png;base64,'+data;await image.decode();
  if(image.width!==1254||image.height!==1254)throw Error('Unexpected 4 by 4 source');
  const out=document.createElement('canvas');out.width=512;out.height=512;const c=out.getContext('2d');
  c.imageSmoothingEnabled=true;c.imageSmoothingQuality='high';
  for(let row=0;row<4;row++)for(let col=0;col<4;col++){
   const left=Math.round(col*image.width/4),top=Math.round(row*image.height/4);
   const width=Math.round((col+1)*image.width/4)-left,height=Math.round((row+1)*image.height/4)-top;
   c.save();c.beginPath();c.rect(col*128,row*128,128,128);c.clip();
   c.drawImage(image,left,top,width,height,col*128+64-width*.5*scale,row*128+118-footRows[row]*scale,width*scale,height*scale);
   c.restore();
  }
  const pixels=c.getImageData(0,0,512,512);
  for(let i=3;i<pixels.data.length;i+=4)if(pixels.data[i]<8)pixels.data[i]=0;
  c.putImageData(pixels,0,0);return out.toDataURL('image/png').split(',')[1];
 },{data:input.toString('base64'),footRows,scale});
 const png=Buffer.from(packed,'base64');
 await writeFile('assets/worldtree-plush/ifrit305/atlas.png',png);
 execFileSync('convert',['assets/worldtree-plush/ifrit305/atlas.png','-define','webp:lossless=true','assets/worldtree-plush/ifrit305/atlas.webp']);
 const webp=await readFile('assets/worldtree-plush/ifrit305/atlas.webp');
 const meta={version:305,cell:128,unit:128,foot:[64,118],faces:['down','left','right','up'],poses:['ready','wind','contact','recover'],scale,sourceFootRows:footRows,
  source:{name:source.split('/').at(-1),sha256:hash(input),size:[1254,1254]},
  packing:'Whole-body keys with the sword baked into both hands. One uniform scale; row-level fixed foot baselines, fixed cell centres. Alpha below8 only is discarded.',
  references:['Current native187 Ifrit whole poses','Original Ifrit portrait','Current treasure sword'],
  files:{'atlas.png':{bytes:png.length,sha256:hash(png)},'atlas.webp':{bytes:webp.length,sha256:hash(webp)}}};
 await writeFile('assets/worldtree-plush/ifrit305/atlas.json',JSON.stringify(meta,null,2)+'\n');
 console.log(JSON.stringify(meta.files));
}finally{await browser.close();}
