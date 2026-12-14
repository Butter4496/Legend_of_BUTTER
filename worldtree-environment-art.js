import {ELIAS_CELLS} from './worldtree-elias-cells.js?v=elias319';
import {FOREST_ATLAS,ARCHITECTURE_ATLAS,PROPS_ATLAS,REGIONAL_ATLAS,HERITAGE_ATLAS} from './worldtree-environment-data.js?v=assets318';

const aliases={basaltLow:'basalt',limeLow:'limestone'};
const collections={heritage:[HERITAGE_ATLAS,'heritage318'],regional:[REGIONAL_ATLAS,'regional318'],forest:[FOREST_ATLAS,'forest318'],architecture:[ARCHITECTURE_ATLAS,'architecture318'],props:[PROPS_ATLAS,'props318']};
export function environmentSprite(c,art,collection,name,x,feet,scale=1,bounds=null){
 const [atlas,key]=collections[collection]??[];
 const cell=ELIAS_CELLS[name];
 if(art?.elias319?.naturalWidth&&cell){
  const [sx,sy,w,h,px,py]=cell;
  const [bw,bh]=bounds??atlas?.frames[name]?.size??[2*w,2*h];
  const k=Math.min(bw/w,bh/h)*scale;
  // Snap the endpoints independently, keeping the threshold at the same pixel.
  const smooth=c.imageSmoothingEnabled;
  c.imageSmoothingEnabled=false;
  c.drawImage(art.elias319,sx,sy,w,h,Math.round(x-px*k),Math.round(feet-py*k),Math.round(w*k),Math.round(h*k));
  c.imageSmoothingEnabled=smooth;
  return true;
 }
 const sheet=art?.[key],frame=atlas?.frames[name];
 if(!sheet?.naturalWidth||!frame)return false;
 const [sx,sy,sw,sh]=frame.source,[px,py]=frame.pivot,[width,height]=bounds??frame.size;
 const k=Math.min(width/sw,height/sh)*scale,smoothing=c.imageSmoothingEnabled;
 // These sprites already have deliberate coloured contours. Keep the new
 // whole source and its planted pivot, without adding the old automatic rim.
 c.imageSmoothingEnabled=false;
 c.drawImage(sheet,sx,sy,sw,sh,Math.round(x-px*k),Math.round(feet-py*k),sw*k,sh*k);
 c.imageSmoothingEnabled=smoothing;return true;
}
export const environmentScenery=(c,art,name,x,feet,scale=1)=>environmentSprite(c,art,'forest',aliases[name]??name,x,feet,scale)||environmentRegional(c,art,name,x,feet,scale);
export const environmentRegional=(c,art,name,x,feet,scale=1)=>environmentSprite(c,art,'regional',name,x,feet,scale);
export const environmentProp=(c,art,name,x,feet,scale=1)=>environmentSprite(c,art,'props',name,x,feet,scale);
export const environmentFurniture=(c,art,name,x,feet,scale=1)=>environmentSprite(c,art,'architecture',name,x,feet,scale);

const groves=new WeakMap();
export const ENV_GROVE_BACKING_BYTES=256*192*4;
// A finite, seamless background stand made from complete original trees.
// The caller paints it only behind the existing ground/forest silhouette.
// It adds neither objects nor collision, and is built once per decoded sheet.
export function environmentGrove(c,art){
 const sheet=art?.elias319;if(!sheet?.naturalWidth)return null;
 if(groves.has(sheet))return groves.get(sheet);
 try{
  const cv=document.createElement('canvas');cv.width=256;cv.height=192;const q=cv.getContext('2d');
  q.imageSmoothingEnabled=false;q.fillStyle='#355e52';q.fillRect(0,0,256,192);
  const wrap=(n,d)=>(n%d+d)%d;
  for(let row=-2;row<6;row++)for(let col=-2;col<6;col++){
   const x=wrap(col,4),y=wrap(row,4),name=['oak','oakLean','alder'][(x+y*3)%3];
   environmentScenery(q,art,name,col*64+(y%2)*32+[0,4,-3,2][x],row*48+71,1.09);
  }
  // Receding canopy is quieter than the individual trees at the playable
  // edge. This is a flat lighting layer, without blurring the source pixels.
  q.fillStyle='#1d5656';q.globalAlpha=.13;q.fillRect(0,0,256,192);q.globalAlpha=1;
  const pattern=c.createPattern(cv,'repeat');if(pattern)groves.set(sheet,pattern);return pattern;
 }catch{return null;}
}

export const environmentHeritage=(c,art,name,x,feet,scale=1)=>environmentSprite(c,art,'heritage',name,x,feet,scale);
