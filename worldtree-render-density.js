// Backing pixels are independent of the32px world grid and CSS layout.
export const WORLD_DENSITY=2;
export const WORLD_CACHE_BUDGET=24*1024*1024;
export const SCREEN_PIXEL_BUDGET=6*1024*1024;
export const UI_DENSITY=3;
export function screenDensity(width,height,ratio=1){
 const requested=Number.isFinite(ratio)?Math.max(1,Math.min(3,ratio)):1;
 return Math.max(1,Math.min(requested,Math.sqrt(SCREEN_PIXEL_BUDGET/Math.max(1,width*height))));
}
export function worldSize(c){return {width:c.canvas.worldWidth??c.canvas.width,height:c.canvas.worldHeight??c.canvas.height};}
export function worldSurface(width,height){
 for(const density of [WORLD_DENSITY,1]){
  const canvas=document.createElement('canvas');
  try{
   canvas.width=width*density;canvas.height=height*density;
   canvas.worldWidth=width;canvas.worldHeight=height;canvas.worldDensity=density;
   const c=canvas.getContext('2d');if(!c)throw Error('World surface unavailable');
   c.scale(density,density);c.imageSmoothingEnabled=true;c.imageSmoothingQuality='high';return canvas;
  }catch(error){canvas.width=canvas.height=0;if(density===1)throw error;}
 }
}
const uiSizes=new WeakMap();
export function uiSurface(canvas){
 let size=uiSizes.get(canvas);
 if(!size){size={width:canvas.width,height:canvas.height};uiSizes.set(canvas,size);}
 const {width,height}=size,w=width*UI_DENSITY,h=height*UI_DENSITY;
 if(canvas.width!==w||canvas.height!==h){canvas.width=w;canvas.height=h;}
 const c=canvas.getContext('2d');c.setTransform(UI_DENSITY,0,0,UI_DENSITY,0,0);
 c.clearRect(0,0,width,height);c.imageSmoothingEnabled=true;c.imageSmoothingQuality='high';return {c,width,height};
}
