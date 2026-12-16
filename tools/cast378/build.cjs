// node tools/cast378/build.cjs /tmp/cast378 [one or more sheet names]
// Renders new, complete character drawings, without any input PNGs or rig.
'use strict'
const crypto=require('node:crypto'),fs=require('node:fs/promises'),path=require('node:path')
const sharp=require('sharp')
const {drawing}=require('./brush.cjs')
const {solidPieces}=require('./silhouette.cjs')
const {body,residents,scaleFor}=require('./actor.cjs')
const {foe,field}=require('./foes.cjs')
const sha=b=>crypto.createHash('sha256').update(b).digest('hex')
const layout={
 npcs:[residents,3,128,118],erpin:[['erpin'],9,160,146],relic:[['neti','shady'],3,160,134],ifrit:[['ifrit'],4,160,134],
 ...Object.fromEntries(['neti','shady','belita','erpin','posher','ifrit'].map(k=>['walk-'+k,[[k],4,160,134]])),
 uros:[['uros'],6,160,134],field:[field.slice(0,6),1,128,96],
 patrol:[field.slice(6,8),1,128,96],pass:[field.slice(8),1,128,96]
}
function boundary(data,width,x0,edge,alpha=32){
 let l=edge,t=edge,r=-1,b=-1
 for(let y=0;y<edge;y++)for(let x=0;x<edge;x++){
  if(data[(y*width+x+x0)*4+3]<alpha)continue
  if(x<l)l=x;if(x>r)r=x;if(y<t)t=y;if(y>b)b=y
 }
 return [l,t,r,b]
}
async function drawSheet(name,folder){
 const [cast,count,cell,foot]=layout[name],isField=foot===96,cols=isField?18:4,rows=count*cast.length
 const seen=new Set()
 const width=cols*cell,height=rows*cell,pixels=Buffer.alloc(width*height*4),bounds=[]
 for(let y=0;y<rows;y++){
  const id=cast[Math.floor(y/count)]
  let strip=''
  for(let x=0;x<cols;x++){
   const factor=isField?1:scaleFor(name)
   const data=isField?foe(id,x%3,Math.floor(x/3)):body(id,x,name,y%count)
   if(/NaN|undefined|Infinity/.test(data))throw Error([name,id,y,x,'invalid drawing'].join(' '))
   strip+='<g transform="translate('+(x+.5)*cell+' '+(foot-(isField?0:120*factor))+') scale('+factor+')">'+data+'</g>'
  }
  const data=await sharp(drawing(width,cell,strip)).resize(width,cell,{kernel:'mitchell'}).ensureAlpha().raw().toBuffer()
  data.copy(pixels,y*width*cell*4)
  for(let x=0;x<cols;x++){
   const [l,t,r,b]=boundary(data,width,x*cell,cell)
   if(l<2||t<2||r>=cell-2||b>=cell-2||r<0)throw Error([name,id,y,x,'edge',l,t,r,b].join(' '))
   // Ignore the translucent antialiasing fringe for the ground line.
   // The drone is suspended by its own rotor animation.
   const bottom=boundary(data,width,x*cell,cell,70)[3]
   if(id!=='drone'&&Math.abs(bottom-foot)>2)throw Error([name,id,y,x,'foot',bottom,foot].join(' '))
   const parts=solidPieces(data,width,x*cell,cell)
   if(parts!==1)throw Error([name,id,y,x,'disconnected drawing',parts].join(' '))
   const hash=crypto.createHash('sha256')
   for(let j=0;j<cell;j++){
    const start=(j*width+x*cell)*4
    hash.update(data.subarray(start,start+cell*4))
   }
   const key=id+'/'+(isField?x%3:x)+'/'+hash.digest('hex')
   if(seen.has(key))throw Error([name,id,y,x,'duplicate pose'].join(' '))
   seen.add(key)
   bounds.push([l,t,cell-r-1,cell-b-1])
  }
 }
 const bytes=await sharp(pixels,{raw:{width,height,channels:4}}).webp({lossless:true,effort:5}).toBuffer()
 await fs.writeFile(path.join(folder,name+'.webp'),bytes)
 const gap=[0,1,2,3].map(i=>Math.min(...bounds.map(b=>b[i])))
 console.log(name,cols*rows,'cells',bytes.length,'bytes, margin',gap.join('/'))
 return {cell,foot,cols,rows,cast,sha256:sha(bytes)}
}
async function build(folder,single){
 if(!folder)throw Error('Pass an output directory')
 await fs.mkdir(folder,{recursive:true})
 const sources={},sheets={}
 for(const file of (await fs.readdir(__dirname)).filter(f=>f.endsWith('.cjs')).sort())sources[file]=sha(await fs.readFile(path.join(__dirname,file)))
 sources['../../worldtree-cast-grips.js']=sha(await fs.readFile(path.resolve(__dirname,'../../worldtree-cast-grips.js')))
 for(const name of single.length?single:Object.keys(layout))sheets[name]=await drawSheet(name,folder)
 if(!single.length)await fs.writeFile(path.join(folder,'atlas.json'),JSON.stringify({sources,sheets},null,2)+'\n')
}
if(require.main===module)build(process.argv[2],process.argv.slice(3)).catch(error=>{console.error(error);process.exitCode=1})
module.exports={layout,boundary,drawSheet}
