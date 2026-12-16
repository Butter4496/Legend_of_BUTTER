'use strict'

// Count solid pieces in one cell of an RGBA strip. Transparent padding stops
// neighbours at the row ends from wrapping around to the opposite edge.
function solidPieces(pixels,width,x0,cell,alpha=70){
 const stride=cell+2,opaque=new Uint8Array(stride*stride)
 for(let y=0;y<cell;y++){
  let offset=4*(y*width+x0)+3
  for(let x=0;x<cell;x++,offset+=4){
   if(pixels[offset]>=alpha)opaque[(y+1)*stride+1+x]=1
  }
 }
 const neighbours=[-stride-1,-stride,-stride+1,-1,1,stride-1,stride,stride+1]
 const queue=new Uint32Array(cell*cell)
 let pieces=0
 for(let first=stride+1;first<opaque.length-stride;first++){
  if(!opaque[first])continue
  queue[0]=first
  opaque[first]=0
  let size=1
  for(let i=0;i<size;i++){
   const at=queue[i]
   for(const d of neighbours){
    if(!opaque[at+d])continue
    opaque[at+d]=0
    queue[size++]=at+d
   }
  }
  // A single edge sample can survive resampling a fine tip.
  if(size>1)pieces++
 }
 return pieces
}

module.exports={solidPieces}
