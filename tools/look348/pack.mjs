// Pack whole field frames from the two approved-for-preview boards.
// Inputs (G.png, K.png, back.png) and build instructions are in the atlas notes.
import {readFile, writeFile, mkdir} from 'node:fs/promises';
import {execFileSync} from 'node:child_process';
import {layout,poses,rearPass} from '../butter-pose-page.mjs';
import {hands,strokeBody,swingSteps} from '../../worldtree-butter-model.js';
import {actionCell,actionCount,actionColumns,actionSteps} from '../../worldtree-action-cels.js';
import {paintPose,paintFlow} from './poses.mjs';
const driver=await import(process.env.PLAYWRIGHT_PATH||'playwright');
const {chromium}=driver.default??driver;
const action=process.argv.includes('--action');
const advancing=process.argv.includes('--advancing'),passing=advancing||process.argv.includes('--passing');
const folder=action?'action386':passing?'swing369':process.argv.includes('--swing')?'grip352/swing':process.argv.includes('--steps')?'swish357/steps':'swish357';
const output=new URL('../../assets/worldtree-plush/'+folder+'/',import.meta.url);
await mkdir(output,{recursive:true});
const browser=await chromium.launch({executablePath:process.env.CHROMIUM});
const source=async name=>'data:image/png;base64,'+(await readFile('tools/sprite-sources/look348/'+name+'.png')).toString('base64');
const faces=['down','left','right','up'];
function strikePoses(face){
 return swingSteps.poses.map(pose=>{
  const rear=face==='up'&&rearPass.find(p=>p.pose===pose);
  return rear||{pose,...hands(face,pose,'G'),body:strokeBody(pose)};
 });
}
try {
 const p=await browser.newPage();
 const back=await source('back');
 for(const name of action||passing?['G']:['G','K']){
  const grips=action?faces.map(f=>Array.from({length:actionCount},(_,i)=>actionCell(f,i))):advancing?faces.map(strikePoses):[...faces.map(f=>poses(f,name)),...(passing?[rearPass]:[])];
  const png=await p.evaluate(async({board,back,name,layout,grips,paint,flow,steps})=>{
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
   const atlas=steps?canvas(steps.width*steps.poses.length,steps.height*steps.phases*4):
    canvas(cell*columns,height*(layout.rows??grips.length));
   const g=atlas.getContext('2d');
   const pose=canvas(cell*3,height*3),c=pose.getContext('2d');
   c.imageSmoothingQuality='high';g.imageSmoothingQuality='high';
   const temp=canvas(cell,height),t=temp.getContext('2d',{willReadFrequently:true});t.imageSmoothingQuality='high';
   for(const [r,gripRow] of grips.entries())for(const [i,hand] of gripRow.entries()){
    const view=[down,left,left,up,up][r];
    function draw(grip){
     c.clearRect(0,0,pose.width,pose.height);
     c.save();c.scale(3,3);render(c,k,view,Math.min(3,r),grip.body?8:grip.pose,grip);c.restore();
    }
    draw(hand);
    if(!steps){g.drawImage(pose,(hand.col??i)*cell,(hand.row??r)*height,cell,height);continue;}
    // Render each whole body independently. Store only the changing
    // rectangle, checking every other pixel against that exact stance.
    const pixels=()=>{
     t.clearRect(0,0,cell,height);t.drawImage(pose,0,0,cell,height);
     return new Uint32Array(t.getImageData(0,0,cell,height).data.buffer);
    };
    const base=pixels(),{x,y,width:w,height:h,phases}=steps;
    for(let j=0;j<phases;j++){
     draw({...hand,stride:{n:j*16/phases,weight:1}});
     const current=pixels();
     for(let p=0;p<current.length;p++)if(current[p]!==base[p]){
      const u=p%cell,v=Math.floor(p/cell);
      if(u<x||v<y||u>=x+w||v>=y+h)throw Error('Incomplete delta '+[r,i,j,u,v]);
     }
     g.drawImage(temp,x,y,w,h,i*w,(r*phases+j)*h,w,h);
    }
   }
   return atlas.toDataURL().split(',')[1];
  },{board:await source(name),back,name,layout:action?{...layout,columns:actionColumns,rows:8}:layout,grips,steps:advancing?(action?actionSteps:swingSteps):null,paint:paintPose.toString(),flow:paintFlow.toString()});
  const bytes=Buffer.from(png,'base64');
  if(advancing||action){
   const compressed=execFileSync('convert',['png:-','-define','webp:lossless=true','-define','webp:method=6','-quality','100','webp:-'],{input:bytes,maxBuffer:8<<20});
   await writeFile(new URL(name+(advancing?'-steps':'')+'.webp',output),compressed);
  }else await writeFile(new URL(name+'.png',output),bytes);
 }
}finally{await browser.close()}
