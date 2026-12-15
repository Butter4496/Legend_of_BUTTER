// Input: the seven transparent whole-pose sheets listed in residents363/CREDITS.md.
// Run with Node and sharp. Usage: node tools/pack-worldtree-residents363.mjs <folder>
import {createRequire} from 'node:module';
import {mkdirSync} from 'node:fs';
import {join} from 'node:path';
import {fileURLToPath} from 'node:url';
const sharp=createRequire(import.meta.url)('sharp');
const out=fileURLToPath(new URL('../assets/worldtree-plush/residents363/',import.meta.url));
mkdirSync(out,{recursive:true});
// [sheet, top of each strip, [front, profile, rear] foot centres for each resident]
const residents=[
 ['gabia-naia',[0,303,595,888,1175,1463,1774],[[173,424,718],[165,420,721]]],
 ['ifrit-belita',[0,297,592,885,1178,1474,1774],[[148,427,740],[148,430,739]]],
 ['posher-maison',[0,314,610,902,1194,1488,1774],[[161,420,723],[159,417,726]]],
 ['sari-veroo',[0,304,599,894,1189,1484,1774],[[152,416,735],[152,419,737]]],
 ['mistletoe-eshur',[0,297,592,885,1178,1474,1774],[[163,435,732],[155,418,732]]]
];
const queen=['erpin','erpin-expressions'].map(id=>[id,[0,273,546,818,1086],[[282,697,1167]]]);
async function pack(sheets,name,cell,foot,height,poses){
 const layers=[];
 let row=0;
 for(const [id,cuts,anchors] of sheets){
  const {data,info}=await sharp(join(process.argv[2],id+'.png')).ensureAlpha().raw().toBuffer({resolveWithObject:true});
  const {width:w,height:h,channels}=info;
  if(h!==cuts.at(-1)||w!==(poses===4?1448:887)||channels!==4)throw Error('Wrong dimensions for '+id);
  for(let i=3;i<data.length;i+=4)if(data[i]<8)data[i]=0;
  for(const [person,anchor] of anchors.entries()){
   const cells=[];
   for(let pose=0;pose<poses;pose++)for(let dir=0;dir<3;dir++){
    const strip=pose+person*poses,top=cuts[strip],bottom=cuts[strip+1];
    const left=Math.round(dir*w/3),right=Math.round((dir+1)*w/3);
    let x0=w,y0=h,x1=-1,y1=-1;
    for(let y=top;y<bottom;y++)for(let x=left;x<right;x++){
     if(data[(y*w+x)*4+3]<100)continue;
     x0=Math.min(x0,x);x1=Math.max(x1,x);y0=Math.min(y0,y);y1=Math.max(y1,y);
    }
    if(y1-y0<220)throw Error('Missing pose in '+id);
    cells.push({x0,x1,y0,y1,pose,dir,center:anchor[dir],left,right,top,bottom});
   }
   // One uniform scale for all directions and expressions of this character.
   const scale=Math.min(height/253,...cells.map(c=>Math.min(height/(c.y1-c.y0+1),
    (cell/2-3)/Math.max(c.x1+1-c.center,c.center-c.x0))));
   for(const c of cells){
    const left=Math.max(c.left,c.x0-4),top=Math.max(c.top,c.y0-4);
    const width=Math.min(c.right,c.x1+5)-left,srcHeight=Math.min(c.bottom,c.y1+5)-top;
    const scaledWidth=Math.round(width*scale),scaledHeight=Math.round(srcHeight*scale);
    const frame=await sharp(data,{raw:{width:w,height:h,channels}}).extract({left,top,width,height:srcHeight})
     .resize(scaledWidth,scaledHeight,{fit:'fill'}).png().toBuffer();
    const x=cell/2-Math.round((c.center-left)*scale),y=foot-scaledHeight+Math.round((top+srcHeight-c.y1-1)*scale);
    if(x<0||x+scaledWidth>cell||y<0||y+scaledHeight>cell)throw Error('Overflow in '+id);
    const base=(row+c.pose)*cell+y;
    layers.push({input:frame,left:[0,1,3][c.dir]*cell+x,top:base});
    if(c.dir===1)layers.push({input:await sharp(frame).flop().png().toBuffer(),left:3*cell-x-scaledWidth,top:base});
   }
   row+=poses;
  }
 }
 await sharp({create:{width:4*cell,height:row*cell,channels:4,background:'#00000000'}})
  .composite(layers).webp({lossless:true}).toFile(join(out,name+'.webp'));
}
await pack(residents,'npcs',128,118,108,3);
await pack(queen,'erpin',160,146,134,4);
