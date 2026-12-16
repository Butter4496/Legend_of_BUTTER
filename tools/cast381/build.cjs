// node tools/cast381/build.cjs assets/worldtree-plush/cast381 [sheet ...]
'use strict'
const fs=require('node:fs/promises')
const path=require('node:path')
const {createHash}=require('node:crypto')
const sharp=require('sharp')
const {drawing}=require('./ink.cjs')
const {solidPieces}=require('../cast378/silhouette.cjs')
const {actor,repertory}=require('./score.cjs')
const {castLayout,castSource,INK_DENSITY}=require('../../worldtree-cast-sheet.js')
const sha=data=>createHash('sha256').update(data).digest('hex')
const names=Object.keys(repertory)

function boundary(strip,width,x0,side,threshold=32){
 let left=side,top=side,right=-1,base=-1
 for(let y=0;y<side;y++){
  const start=(y*width+x0)*4+3
  for(let x=0;x<side;x++){
   if(strip[start+x*4]<threshold)continue
   left=Math.min(left,x);right=Math.max(right,x)
   top=Math.min(top,y);base=y
  }
 }
 return [left,top,right,base]
}

async function sheet(name,folder){
 if(!names.includes(name))throw Error('Unknown sheet '+name)
 const [cast,count,anchor]=repertory[name]
 const {cell,cols,rows,columns}=castLayout(name)
 const width=cols*cell,height=rows*cell,foot=anchor*INK_DENSITY
 const expected=count*cast.length+(name==='npcs'?2:0)
 if(expected*columns!==cols*rows||Math.max(width,height)>4096)throw Error(name+' layout')
 const pixels=Buffer.alloc(width*height*4),poses=new Set()
 for(let row=0;row<rows;row++){
  let strip=''
  const labels=[]
  for(let col=0;col<cols;col++){
   const n=row*cols+col,logical=Math.floor(n/columns)
   const {id,scale,paths}=actor(name,n%columns,logical)
   if(/NaN|undefined|Infinity/.test(paths))throw Error([name,id,logical,col,'invalid path'].join(' '))
   labels.push(id)
   strip+='<g transform="translate('+(col+.5)*cell+' '+(foot-120*scale*INK_DENSITY)+') scale('+scale*INK_DENSITY+')">'+paths+'</g>'
  }
  // Supersample the vectors directly. No intermediate small raster.
  const data=await sharp(drawing(width,cell,strip,3)).resize(width,cell,{kernel:'lanczos3'}).ensureAlpha().raw().toBuffer()
  data.copy(pixels,row*width*cell*4)
  for(let col=0;col<cols;col++){
   const x=col*cell,id=labels[col],where=[name,id,row,col].join(' ')
   const [l,t,r,b]=boundary(data,width,x,cell)
   if(l<4||t<4||r>=cell-4||b>=cell-4||r<0)throw Error(where+' edge '+[l,t,r,b])
   const bottom=boundary(data,width,x,cell,70)[3]
   if(Math.abs(bottom-foot)>2*INK_DENSITY)throw Error(where+' foot '+bottom)
   const pieces=solidPieces(data,width,x,cell)
   if(pieces!==1)throw Error(where+' islands '+pieces)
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
// A direct load into a duel has no town atlas. Pack only Mistletoe's
// six forward cels for remote lines. Copy from the lossless game atlas.
async function voice(folder){
 const home=castLayout('npcs'),{cols,rows,cell}=castLayout('voice')
 const [people,count]=repertory.npcs
 const at=people.indexOf('mistletoe')*count
 const field=await sharp(path.join(folder,'npcs.webp')).ensureAlpha().raw().toBuffer()
 const pixels=Buffer.alloc(cell*cell*cols*rows*4)
 for(let n=0;n<cols*rows;n++){
  const [x,y]=castSource(home,n>=3?4:0,at+n%3)
  for(let line=0;line<cell;line++){
   const from=((y+line)*home.cols*cell+x)*4
   const to=((Math.floor(n/cols)*cell+line)*cols+n%cols)*cell*4
   field.copy(pixels,to,from,from+cell*4)
  }
 }
 const bytes=await sharp(pixels,{raw:{width:cols*cell,height:rows*cell,channels:4}}).webp({lossless:true,effort:5}).toBuffer()
 await fs.writeFile(path.join(folder,'voice.webp'),bytes)
 return {cell,cols,rows,sha256:sha(bytes)}
}

async function build(folder,selection){
 if(!folder)throw Error('Pass an output directory')
 const sources={},sheets={}
 await fs.mkdir(folder,{recursive:true})
 const deps=['../cast378/silhouette.cjs','../../worldtree-cast-grips.js','../../worldtree-resident-hands.js','../../worldtree-cast-sheet.js']
 const files=(await fs.readdir(__dirname,{recursive:true})).filter(n=>n.endsWith('.cjs')).sort()
 for(const file of [...files,...deps]){
  sources[file]=sha(await fs.readFile(path.resolve(__dirname,file)))
 }
 for(const name of selection.length?selection:names)sheets[name]=await sheet(name,folder)
 const remote=sheets.npcs&&await voice(folder)
 if(!selection.length)await fs.writeFile(path.join(folder,'atlas.json'),JSON.stringify({sources,sheets,remote},null,2)+'\n')
}
if(require.main===module)build(process.argv[2],process.argv.slice(3)).catch(e=>{console.error(e);process.exitCode=1})
module.exports={sheet,actor,names}
