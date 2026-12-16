// The game still poses actors in 128/160-unit cells. Only the source
// rectangle changes. Packing pairs of NPC rows side by side keeps both
// axes within 4096 without shrinking a single frame.
const decoded=new WeakMap();
export const INK_DENSITY=2;
export function castLayout(name){
 if(name==='voice')return {columns:3,unit:128,cell:128*INK_DENSITY,cols:3,rows:2};
 const home=name==='npcs';
 const columns=home||name==='walk-posher'?8:4;
 const rows=home?32:name==='erpin'?9:name==='relic'||name==='uros'?6:4;
 const unit=home?128:160,cell=unit*INK_DENSITY,cols=home?16:columns;
 return {columns,unit,cell,cols,rows:columns*rows/cols};
}
export function registerCastSheet(sheet,name){
 const layout=castLayout(name);
 if(sheet.naturalWidth!==layout.cell*layout.cols||sheet.naturalHeight!==layout.cell*layout.rows){
  throw Error('Invalid cast sheet '+name);
 }
 decoded.set(sheet,layout);
}
export function highResolutionCast(sheet){return decoded.has(sheet);}
export function expandedCast(sheet){
 return highResolutionCast(sheet)||sheet?.naturalWidth===1024;
}
export function castSource(layout,col,row){
 const index=row*layout.columns+col;
 return [(index%layout.cols)*layout.cell,Math.floor(index/layout.cols)*layout.cell];
}
export function paintCast(c,sheet,sx,sy,x,y,width,height){
 const layout=decoded.get(sheet);
 if(!layout)return false;
 const {unit,cell}=layout;
 const [u,v]=castSource(layout,sx/unit,sy/unit);
 // Draw once, straight from the original ink. The low-resolution moving
 // outline used by the smaller sprites leaves a second rim at high DPI.
 const smoothing=c.imageSmoothingEnabled,quality=c.imageSmoothingQuality;
 c.imageSmoothingEnabled=true;c.imageSmoothingQuality='high';
 c.drawImage(sheet,u,v,cell,cell,x,y,width,height);
 c.imageSmoothingEnabled=smoothing;c.imageSmoothingQuality=quality;
 return true;
}
