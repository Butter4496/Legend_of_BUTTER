import {nativeName,paintNative} from './worldtree-native-cast.js?v=cast382';
import {paintCast} from './worldtree-cast-sheet.js?v=cast381';
import {NATIVE_BUTTER} from './worldtree-actor-density.js?v=focus187';
// A faint moving ink edge, drawn UNDER the unchanged complete source cell.
// The face, body, feet and pose remain at their normal coordinates. This is
// presentation only: its clock is the paused simulation clock, never RNG/rAF.
export const INK_HZ=6;
export const INK_BUDGET=4*1024*1024;
export const INK_LIMIT=128;
const offsets=[[-.75,0],[0,-.75],[.75,0],[0,.6]];
const sources=new WeakMap(),entries=new Map();let nextId=0,bytes=0;
export function inkOffset(clock=0,seed=0){
 const phase=((Math.floor(clock*INK_HZ)+seed)%offsets.length+offsets.length)%offsets.length;
 return {phase,x:offsets[phase][0],y:offsets[phase][1]};
}
export function actorInkCacheInfo(){return {entries:entries.size,bytes,limit:INK_LIMIT,budget:INK_BUDGET};}
// Whole poses and their ink masks share the same bounded collection. A
// portable sheet may have a multi-megabyte data URL; never join it into
// the key on every frame. Changing an image source still retires its id.
function tile(sheet,sx,sy,sw,sh,inkSize,cel){
 if(!globalThis.document?.createElement||!(sheet.naturalWidth??sheet.width)||!(sheet.complete??true)||sw>320||sh>320)return null;
 const shrink=inkSize?Math.min(1,inkSize/Math.max(sw,sh)):1,mw=Math.round(sw*shrink),mh=Math.round(sh*shrink);
 const url=sheet.currentSrc||sheet.src;
 let source=sources.get(sheet);
 if(!source||source.url!==url){source={id:++nextId,url};sources.set(sheet,source);}
 const key=[source.id,sx,sy,sw,sh,inkSize,cel].join('|');
 const cached=entries.get(key);
 if(cached&&cached.canvas.width===mw&&cached.canvas.height===mh){entries.delete(key);entries.set(key,cached);return cached.canvas;}
 if(cached){entries.delete(key);bytes-=cached.bytes;}
 const cost=mw*mh*4;if(cost>INK_BUDGET)return null;
 try{
  const canvas=document.createElement('canvas');canvas.width=mw;canvas.height=mh;
  const c=canvas.getContext('2d');if(!c)return null;
  c.imageSmoothingEnabled=shrink<1;c.drawImage(sheet,sx,sy,sw,sh,0,0,mw,mh);
  if(inkSize){
   c.globalCompositeOperation='source-in';c.fillStyle='#69515a';c.fillRect(0,0,mw,mh);
   c.globalCompositeOperation='source-over';
  }
  if(c.isContextLost?.())return null;
  canvas.addEventListener?.('contextlost',()=>{
   if(entries.get(key)?.canvas===canvas){entries.delete(key);bytes-=cost;}
  },{once:true});
  while(entries.size>=INK_LIMIT||bytes+cost>INK_BUDGET){
   const [old,entry]=entries.entries().next().value;entries.delete(old);bytes-=entry.bytes;entry.canvas.width=entry.canvas.height=0;
  }
  entries.set(key,{canvas,bytes:cost});bytes+=cost;return canvas;
 }catch{return null;}
}
// On a busy canvas a large atlas can force a flush on the next state
// change. Others draw the atlas faster than a canvas. Only switch after
// three consecutive slow draws, and fall back if copying is slow too.
const costs=new WeakMap();
function largePose(c,sheet,sx,sy,sw,sh,x,y,width,height){
 const view=c.getTransform?.();
 // Preserve image prefiltering at half size and below, e.g. low DPR.
 if(!view||Math.abs(view.a*width)<=sw/2||Math.abs(view.d*height)<=sh/2||!globalThis.performance?.now)return false;
 let cost=costs.get(c);
 if(!cost){cost={slow:0,cache:false,skip:false};costs.set(c,cost);}
 if(cost.skip)return false;
 const body=cost.cache&&tile(sheet,sx,sy,sw,sh,0);
 if(cost.cache&&!body)return false;
 const start=performance.now();
 c.save();
 if(body)c.drawImage(body,x,y,width,height);
 else c.drawImage(sheet,sx,sy,sw,sh,x,y,width,height);
 c.restore();
 cost.slow=performance.now()-start>=2?cost.slow+1:0;
 if(cost.slow===3){
  cost.slow=0;
  if(cost.cache)cost.skip=true;
  else cost.cache=true;
 }
 return true;
}
export function drawActorFrame(c,sheet,sx,sy,sw,sh,x,y,width,height,{clock=0,quiet=true,smooth=false,seed=0,inkSize=128,cel}={}){
 if(nativeName(sheet))return paintNative(c,sheet,sx,sy,sw,sh,x,y,width,height);
 if((sw===128||sw===160)&&sw===sh&&paintCast(c,sheet,sx,sy,x,y,width,height))return;
 const smoothing=c.imageSmoothingEnabled;c.imageSmoothingEnabled=smooth;
 if(!quiet){
  const mask=tile(sheet,sx,sy,sw,sh,Math.max(1,Math.min(128,inkSize)),cel);
  if(mask){
   const edge=inkOffset(clock,seed+Math.floor(sx/sw)+Math.floor(sy/sh)*7);
   c.save();c.globalAlpha*=.32;
   c.drawImage(mask,x+edge.x*width/mask.width,y+edge.y*height/mask.height,width,height);c.restore();
  }
 }
 // Never retain a mutable canvas (blink, outfit or moving-attack buffers).
 const large=sw===NATIVE_BUTTER.cell&&sh===NATIVE_BUTTER.height&&
  (sheet.naturalWidth*sheet.naturalHeight>=1024*1024||
   globalThis.ImageBitmap&&sheet instanceof ImageBitmap&&sheet.width*sheet.height>=1024*1024);
 if(!large||!largePose(c,sheet,sx,sy,sw,sh,x,y,width,height))
  c.drawImage(sheet,sx,sy,sw,sh,x,y,width,height);
 c.imageSmoothingEnabled=smoothing;
}
