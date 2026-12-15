// Pack whole field frames from the two approved-for-preview boards.
// Inputs (G.png, K.png, back.png) and build instructions are in the atlas notes.
import {readFile, writeFile, mkdir} from 'node:fs/promises';
import {layout,poses,rearPass} from '../butter-pose-page.mjs';
import {paintPose,paintFlow} from './poses.mjs';
const {chromium}=await import(process.env.PLAYWRIGHT_PATH||'playwright');
const passing=process.argv.includes('--passing');
const folder=passing?'swing369':process.argv.includes('--swing')?'grip352/swing':process.argv.includes('--steps')?'swish357/steps':'swish357';
const output=new URL('../../assets/worldtree-plush/'+folder+'/',import.meta.url);
await mkdir(output,{recursive:true});
const browser=await chromium.launch({executablePath:process.env.CHROMIUM});
const source=async name=>'data:image/png;base64,'+(await readFile('tools/sprite-sources/look348/'+name+'.png')).toString('base64');
const faces=['down','left','right','up'];
try {
 const p=await browser.newPage();
 const back=await source('back');
 for(const name of passing?['G']:['G','K']){
  const png=await p.evaluate(async({board,back,name,layout,grips,paint,flow})=>{
   const render=Function('paintFlow','return '+paint)(Function('return '+flow)());
   const canvas=(w,h)=>Object.assign(document.createElement('canvas'),{width:w,height:h});
   const {cell,height,columns,foot,center}=layout;
   const k=name==='K';
   const load=async url=>{const im=new Image();im.src=url;await im.decode();return im};
   const front=await load(board),rear=await load(back);
   if(front.width!==1024||front.height!==1536||rear.width!==1727||rear.height!==910)throw Error('Unexpected sheet dimensions');
   // Exterior colour key stops at the connected outline. Never key inside
   // the face or the white sleeves. Coordinates include the curled tuft.
   function region(image,x,y,w,h,cx,base,scale){
    const tile=canvas(w,h),c=tile.getContext('2d');
    c.drawImage(image,x,y,w,h,0,0,w,h);
    if(image===front){
     const img=c.getImageData(0,0,w,h),d=img.data;
     const open=[0];
     while(open.length){
      const n=open.pop(),a=n*4;
      if(!d[a+3]||d[a+1]<(k?179:n/w>h-24?137:171))continue;
      d[a+3]=0;
      if(n%w)open.push(n-1);
      if(n%w!==w-1)open.push(n+1);
      if(n>=w)open.push(n-w);
      if(n<w*(h-1))open.push(n+w);
     }
     // G's daylight contact shadow is supplied by heroGroundShadow in game.
     if(!k)for(let j=0;j<w;j++)for(let i=h-26;i<h;i++){
      const a=(i*w+j)*4;
      if((j+x<(x<500?270:650)||j+x>(x<500?382:739))&&d[a+1]>105)d[a+3]=0;
     }
     c.putImageData(img,0,0);
    }
    return {tile,x:center+(x-cx)*scale,y:foot+(y-base)*scale,w:w*scale,h:h*scale};
   }
   const down=k?region(front,79,5,460,516,309,505,.25):region(front,123,5,407,520,326,508,.248);
   const left=k?region(front,560,5,435,516,711,505,.25):region(front,583,5,367,520,694,508,.248);
   const up=k?region(rear,910,0,700,900,1260,851,.154):region(rear,100,0,680,900,454,854,.149);
   const atlas=canvas(cell*columns,height*grips.length),g=atlas.getContext('2d');
   const pose=canvas(cell*3,height*3),c=pose.getContext('2d');
   c.imageSmoothingQuality='high';g.imageSmoothingQuality='high';
   for(const [r,view] of [down,left,left,up,up].slice(0,grips.length).entries())for(let i=0;i<columns;i++){
    c.clearRect(0,0,pose.width,pose.height);
    c.save();c.scale(3,3);render(c,k,view,Math.min(3,r),grips[r][i].body?8:grips[r][i].pose,grips[r][i]);c.restore();
    g.drawImage(pose,i*cell,r*height,cell,height);
   }
   return atlas.toDataURL().split(',')[1];
  },{board:await source(name),back,name,layout,grips:[...faces.map(f=>poses(f,name)),...(passing?[rearPass]:[])],paint:paintPose.toString(),flow:paintFlow.toString()});
  await writeFile(new URL(name+'.png',output),Buffer.from(png,'base64'));
 }
}finally{await browser.close()}
