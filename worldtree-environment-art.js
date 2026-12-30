import {propStamp} from './worldtree-prop-art.js?v=props362';
import {woodland} from './worldtree-woodland.js?v=lantern406';
import {boulder} from './worldtree-waterside-art.js?v=petal334';
import {miniature} from './worldtree-field-miniatures.js?v=petal334';
import {ELIAS_CELLS,ELIAS_DENSITY} from './worldtree-elias-cells.js?v=soft332';
import {FOREST_ATLAS,ARCHITECTURE_ATLAS,PROPS_ATLAS,REGIONAL_ATLAS,HERITAGE_ATLAS} from './worldtree-environment-data.js?v=assets318';

// Exclude suspended decorations, wall fixtures and moving/raised parts.
const grounded=new Set(['retort','phialCase','press','witchSeat','stove','hopper','cabinet','pylon','teaTable','lyre','stoneIdol','pedestal','trolley_up','trolley_down','trolley_left','trolley_right']);
const aliases={basaltLow:'basalt',limeLow:'limestone'};
const collections={heritage:[HERITAGE_ATLAS,'heritage318'],regional:[REGIONAL_ATLAS,'regional318'],forest:[FOREST_ATLAS,'forest318'],architecture:[ARCHITECTURE_ATLAS,'architecture318'],props:[PROPS_ATLAS,'props318']};
export function environmentSprite(c,art,collection,name,x,feet,scale=1,bounds=null){
 const [atlas,key]=collections[collection]??[];
 if(art?.eliasAtlas?.naturalWidth&&!bounds&&miniature(c,name,x,feet,scale))return true;
 if(art?.eliasAtlas?.naturalWidth&&!bounds&&(name==='limestone'||name==='basalt')){
  boulder(c,x,feet,scale,name==='basalt');return true;
 }
 const cell=ELIAS_CELLS[name];
 if(art?.eliasAtlas?.naturalWidth&&cell){
  const [sx,sy,w,h,px,py]=cell;
  const [bw,bh]=bounds??atlas?.frames[name]?.size??[2*w,2*h];
  const k=Math.min(bw/w,bh/h)*scale;
  if(!bounds&&collection==='forest'&&woodland(c,name,x,feet,w*k,h*k))return true;
  // Snap the endpoints independently, keeping the threshold at the same pixel.
  const smooth=c.imageSmoothingEnabled,stamp=propStamp(name,w,h);
  c.imageSmoothingEnabled=!!stamp||(!bounds&&k!==ELIAS_DENSITY);
  if(grounded.has(name)){
   const cx=Math.round(x),y=Math.round(feet),r=Math.round(w*k*.42),ink=c.fillStyle;
   c.fillStyle='#301b4c38';c.beginPath();c.ellipse(cx,y,r,3.25,0,0,Math.PI*2);c.fill();
   c.fillStyle='#301b4c34';c.beginPath();c.ellipse(cx,y-1,Math.max(1,r*.82),2,0,0,Math.PI*2);c.fill();c.fillStyle=ink;
  }
  const d=ELIAS_DENSITY;
  const left=Math.round(x-px*k),top=Math.round(feet-py*k),dw=Math.round(w*k),dh=Math.round(h*k);
  if(stamp)c.drawImage(stamp,left,top,dw,dh);
  else c.drawImage(art.eliasAtlas,sx*d,sy*d,w*d,h*d,left,top,dw,dh);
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
// A seamless forest floor. Only the planted trees above it have crowns:
// no cut-off tree tiles under a root or across a bend in the road.
export function environmentGrove(c,art){
 const sheet=art?.eliasAtlas;if(!sheet?.naturalWidth)return null;
 if(groves.has(sheet))return groves.get(sheet);
 try{
  const cv=document.createElement('canvas');cv.width=256;cv.height=192;const q=cv.getContext('2d');
  q.fillStyle='#658f62';q.fillRect(0,0,256,192);
  // Low ground cover, fern tips and scattered light through the canopy.
  for(let i=0;i<102;i++){
   const n=Math.imul(i+1,0x9e3779b1)>>>0;
   const x=2*((n^(n>>>15))&127),y=2*((n>>>9)%96);
   const ink=['#719d63','#5b865e','#82ab60','#54805a'][n%4];
   for(const dx of [x,x<32?x+256:x-256])for(const dy of [y,y<16?y+192:y-192]){
    q.fillStyle=ink;
    if(i%4===0){
     q.beginPath();q.ellipse(dx,dy,17,5,.1,0,Math.PI*2);q.fill();
     q.beginPath();q.ellipse(dx+3,dy-3,9,5,-.2,0,Math.PI*2);q.fill();
    }else{
     q.beginPath();q.ellipse(dx,dy,4.6,1.65,.46,0,Math.PI*2);
     q.ellipse(dx+6,dy-.5,4,1.63,-.62,0,Math.PI*2);q.fill();
     if(i%3===0){q.fillStyle='#9cbe64';q.beginPath();q.ellipse(dx+2,dy-3,1.3,3,-.19,0,Math.PI*2);q.fill();}
    }
   }
  }
  const pattern=c.createPattern(cv,'repeat');if(pattern)groves.set(sheet,pattern);return pattern;
 }catch{return null;}
}

export const environmentHeritage=(c,art,name,x,feet,scale=1)=>environmentSprite(c,art,'heritage',name,x,feet,scale);
