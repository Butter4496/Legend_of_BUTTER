// Run with Node and Playwright (or set PLAYWRIGHT_PATH to its index.mjs).
// This authors complete animation cells offline. No in-game skeletal rig.
import {writeFile} from 'node:fs/promises';
import {hands,model01} from '../../worldtree-butter-model.js';
import {paint} from './paint.mjs';
const {chromium}=await import(process.env.PLAYWRIGHT_PATH||'playwright');
const browser=await chromium.launch({executablePath:process.env.CHROMIUM});
try{
 const page=await browser.newPage();
 const data=await page.evaluate(({draw,layout,points})=>{
  const paint=Function('return '+draw)();
  const sheet=document.createElement('canvas');
  const {columns,cell,height}=layout;
  sheet.width=cell*columns;sheet.height=height*4;
  const ctx=sheet.getContext('2d');
  const cellArt=document.createElement('canvas');
  cellArt.width=cell*3;cellArt.height=height*3;
  const c=cellArt.getContext('2d');
  ctx.imageSmoothingQuality='high';
  points.forEach((row,r)=>row.forEach((p,i)=>{
   c.clearRect(0,0,cellArt.width,cellArt.height);
   c.save();c.scale(3,3);paint(c,r,i,p);c.restore();
   ctx.drawImage(cellArt,i*cell,r*height,cell,height);
  }));
  return sheet.toDataURL().split(',')[1];
 },{draw:paint.toString(),layout:model01,points:['down','left','right','up'].map(face=>Array.from({length:model01.columns},(_,i)=>hands(face,i)))});
 await writeFile(new URL('../../assets/worldtree-plush/hush344/butter.png',import.meta.url),Buffer.from(data,'base64'));
}finally{await browser.close();}
