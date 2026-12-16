// node tools/pack-worldtree-residents383.cjs [output directory]  (sharp 0.35.5)
// The source sheets live in tools, never in the game's download list.
const {mkdirSync}=require('node:fs');
const path=require('node:path');
const sharp=require('sharp');

const source=path.join(__dirname,'sprite-sources/worldtree-residents383');
const folder=path.join(__dirname,'../assets/worldtree-plush');
const dest=process.argv[2]||path.join(folder,'residents383');
mkdirSync(dest,{recursive:true});

// Each source has a square grid. Scale the whole grid cell uniformly and
// register the planted centre, not the bounding box of a hat, staff or blade.
// A single registration per direction keeps even the talking hand and blink
// from changing the silhouette's position. A lunge keeps its authored lean.
const erpin={span:146,x:[228,169,197],feet:[394,392,394]};
const sheets={
 gabia:{span:118,x:[239,196,190],feet:[396,396,396],rows:[0,1,2]},
 naia:{span:117,x:[219,176,197],feet:[395,395,395],rows:[3,4,5]},
 ifrit:{span:118,x:[229,176,183],feet:[395,395,395],rows:[6,7,8]},
 erpin:{...erpin,rows:[0,1,4]},
 'erpin-home':{...erpin,rows:[2,5,6]},
 'erpin-offer':{...erpin,rows:[3,7,8]},
 'ifrit-offer':{span:118,x:[229,176,183],feet:[396,396,396],rows:[0,1,2]},
 'ifrit-duel':{span:124,x:[150,145,162,151],ground:[288,284,277,280],rows:[0,1,2,3]},
 'ifrit-walk':{span:118,x:[153,136,158,150],ground:[299,299,295,296],rows:[0,1,2,3]}
};

async function pack(name,unit,foot,sources,original){
 const width=4*unit,rows=sources.flatMap(id=>sheets[id].rows);
 const height=unit*(original?30:rows.length);
 const atlas=Buffer.alloc(width*height*4);
 if(original){
  // Copy the seven unchanged residents directly, without another resample.
  const first=rows.length*unit;
  const rest=await sharp(path.join(folder,original)).extract({left:0,top:first,width,height:height-first}).raw().toBuffer();
  rest.copy(atlas,first*width*4);
 }
 for(const id of sources){
  const {span,x,feet,ground,rows}=sheets[id],n=x.length;
  const {data,info}=await sharp(path.join(source,id+'.png')).ensureAlpha().raw().toBuffer({resolveWithObject:true});
  if(info.width!==1254||info.height!==1254)throw Error('Check source grid of '+id);
  for(let i=3;i<data.length;i+=4)if(data[i]<8)data[i]=0;
  const stride=info.width/n,side=Math.ceil(stride),scale=span/side;
  for(const [pose,row] of rows.entries())for(const [dir,cx] of x.entries()){
   const cel=await sharp(data,{raw:info})
    .extract({left:Math.floor(dir*stride),top:Math.floor(pose*stride),width:side,height:side})
    .resize(span).raw().toBuffer();
   const left=unit/2-Math.round(cx*scale);
   const top=foot-Math.round((feet?.[dir]??ground[pose])*scale);
   // In a 3-column sheet the right view mirrors a complete left-facing
   // painting. Both combat sheets already contain all four directions.
   const cols=n===4?[dir]:[[0],[1,2],[3]][dir];
   for(let p=0;p<span*span;p++){
    if(cel[p*4+3]<8)continue;
    const sx=left+p%span,sy=top+Math.floor(p/span);
    if(sx<1||sx>=unit-1||sy<1||sy>=unit-1)throw Error('Clipped '+[id,row,dir,sx,sy]);
    for(const col of cols){
     const px=col*unit+(n===3&&col===2?unit-1-sx:sx);
     const index=((row*unit+sy)*width+px)*4;
     atlas.writeUInt32LE(cel.readUInt32LE(p*4),index);
    }
   }
  }
 }
 await sharp(atlas,{raw:{width,height,channels:4}}).webp({lossless:true}).toFile(path.join(dest,name+'.webp'));
}

(async()=>{
 await pack('npcs',128,118,['gabia','naia','ifrit'],'residents363/npcs.webp');
 await pack('erpin',160,146,['erpin','erpin-home','erpin-offer']);
 await pack('ifrit-offer',128,118,['ifrit-offer']);
 await pack('ifrit-duel',128,118,['ifrit-duel']);
 await pack('ifrit-walk',160,134,['ifrit-walk']);
})().catch(error=>{console.error(error);process.exitCode=1;});
