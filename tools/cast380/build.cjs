// node tools/cast380/build.cjs assets/worldtree-plush/cast380 [sheet ...]
'use strict'
const fs=require('node:fs/promises')
const path=require('node:path')
const {createHash}=require('node:crypto')
const sharp=require('sharp')
const {layout:previous,boundary}=require('../cast378/build.cjs')
const {drawing}=require('../cast378/brush.cjs')
const {solidPieces}=require('../cast378/silhouette.cjs')
const {body,scaleFor}=require('./actor.cjs')
const {STAFF_ROW}=require('../../worldtree-resident-hands.js')
const sha=data=>createHash('sha256').update(data).digest('hex')
// Keep the three 18-column monster atlases in their original package.
const layout=Object.fromEntries(Object.entries(previous).filter(([name])=>!['pass','patrol','field'].includes(name)))
async function sheet(name,folder){
 const [cast,count,cell,foot]=layout[name],home=name==='npcs'
 const cols=home||name==='walk-posher'?8:4,rows=count*cast.length+(home?2:0)
 const scale=scaleFor(name),width=cols*cell,height=rows*cell
 const pixels=Buffer.alloc(width*height*4),poses=new Set()
 for(let row=0;row<rows;row++){
  const staff=home&&row>=STAFF_ROW
  const id=staff?'mistletoe':cast[Math.floor(row/count)]
  let strip=''
  for(let col=0;col<cols;col++){
   const pose=staff?row-STAFF_ROW+(col>=4?2:0):row%count
   const art=body(id,col,name,pose,staff)
   if(/NaN|undefined|Infinity/.test(art))throw Error([name,id,row,col,'invalid path'].join(' '))
   strip+='<g transform="translate('+(col+.5)*cell+' '+(foot-120*scale)+') scale('+scale+')">'+art+'</g>'
  }
  const data=await sharp(drawing(width,cell,strip)).resize(width,cell,{kernel:'mitchell'}).ensureAlpha().raw().toBuffer()
  data.copy(pixels,row*width*cell*4)
  for(let col=0;col<cols;col++){
   const x=col*cell,where=[name,id,row,col].join(' ')
   const [l,t,r,b]=boundary(data,width,x,cell)
   if(l<2||t<2||r>=cell-2||b>=cell-2||r<0)throw Error(where+' edge '+[l,t,r,b])
   const bottom=boundary(data,width,x,cell,70)[3]
   if(Math.abs(bottom-foot)>2)throw Error(where+' foot '+bottom)
   const n=solidPieces(data,width,x,cell)
   if(n!==1)throw Error(where+' islands '+n)
   const hash=createHash('sha256')
   for(let y=0;y<cell;y++){
    const start=4*(y*width+x)
    hash.update(data.subarray(start,start+4*cell))
   }
   const key=id+'/'+col%4+'/'+hash.digest('hex')
   if(poses.has(key))throw Error(where+' duplicate pose')
   poses.add(key)
  }
 }
 const bytes=await sharp(pixels,{raw:{width,height,channels:4}}).webp({lossless:true,effort:5}).toBuffer()
 await fs.writeFile(path.join(folder,name+'.webp'),bytes)
 console.log(name,rows*cols,'cels',bytes.length,'bytes')
 return {cell,foot,cols,rows,cast,sha256:sha(bytes)}
}
async function build(folder,names){
 if(!folder)throw Error('Pass an output directory')
 const sources={},sheets={}
 await fs.mkdir(folder,{recursive:true})
 const deps=['actor','brush','build','outfit','silhouette'].map(f=>'../cast378/'+f+'.cjs')
 for(const file of [...(await fs.readdir(__dirname)).filter(f=>f.endsWith('.cjs')).sort(),...deps,'../../worldtree-cast-grips.js','../../worldtree-resident-hands.js']){
  sources[file]=sha(await fs.readFile(path.resolve(__dirname,file)))
 }
 for(const name of names.length?names:Object.keys(layout))sheets[name]=await sheet(name,folder)
 if(!names.length)await fs.writeFile(path.join(folder,'atlas.json'),JSON.stringify({sources,sheets},null,2)+'\n')
}
if(require.main===module)build(process.argv[2],process.argv.slice(3)).catch(e=>{console.error(e);process.exitCode=1})
module.exports={sheet,layout}
