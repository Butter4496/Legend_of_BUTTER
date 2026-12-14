import {TERRAIN_ATLAS} from './worldtree-environment-data.js?v=assets318';

const rgb=hex=>[1,3,5].map(n=>parseInt(hex.slice(n,n+2),16));
const ramps={
 grass:['#83ad58','#749c4d','#94b867'],dirt:['#ddc18a','#c4a775','#edd49b','#9b8c76'],
 loam:['#664a32','#503d2c','#855d39','#6e7841'],paving:['#d9c99f','#bfad87','#efe0b9','#9d8b6f'],
 water:['#3d929d','#347d8d','#79c6be','#2c697d'],stone:['#92899c','#706879','#a9a0b0','#5e5968'],
 wood:['#bb8549','#9c693e','#d9a35d','#805334'],mire:['#426d60','#33594f','#568449','#7f984c'],
 cavern:['#b8a180','#a48c6e','#c8b493','#8a755f'],
 ash:['#a18b91','#897783','#b5a399','#716776'],foundry:['#bca780','#a18e70','#d2bc93','#827f71'],
 marble:['#d7d5bd','#bdc1ad','#efdfbb','#9daba2'],archive:['#ae8a83','#96767c','#c7a28c','#775f71'],
 roots:['#a18c87','#87797d','#b59f8c','#71656e'],wetGrass:['#799471','#67856d','#91a477','#52786b'],
 relicStaff:['#9488a3','#81758f','#b2a1b7','#696178'],relicBow:['#bb935f','#a07b50','#d0ab75','#80654c'],
 relicSword:['#b18b75','#987264','#c6a18a','#7c6262'],relicRope:['#aa8d9d','#92798e','#c2a3ae','#78667b'],
 relicShroud:['#86a699','#709184','#a4bb9e','#597c76'],relicCrown:['#dfcfa7','#c6b68d','#f2e2ba','#a7957a']
};
const spec={grass:[0,1,0,2],dirt:[4,5],loam:[6],paving:[7],water:[8,9,10,11],stone:[12],wood:[13],mire:[14],cavern:[15],ash:[12],foundry:[15],marble:[7],archive:[12],roots:[12],wetGrass:[0,1,0,2],relicStaff:[12],relicBow:[13],relicSword:[12],relicRope:[12],relicShroud:[12],relicCrown:[7]};
const large=new Set(['paving','stone','wood','marble','archive','roots','relicStaff','relicBow','relicSword','relicRope','relicShroud','relicCrown']);
const sources=new WeakMap(),patterns=new WeakMap();
export const ENV_TILE_BACKING_BYTES=Object.entries(spec).reduce((n,[name,ids])=>n+new Set(ids).size*32*32*4+(large.has(name)?128:64)**2*4,0);
export const ENV_TILE_BUDGET=1280*1024;
// Draw the unchanged generated texture through a small indexed material
// palette, like a tile renderer. Soft source colour drift must not make a
// checkerboard when equal grass/path/water tiles meet. Original PNGs remain.
function tile(sheet,id,material){
 let cache=sources.get(sheet);if(!cache){cache=new Map();sources.set(sheet,cache);}
 const key=id+':'+material;if(cache.has(key))return cache.get(key);
 const col=id%4,row=Math.floor(id/4),x=Math.floor(col*TERRAIN_ATLAS.width/4),y=Math.floor(row*TERRAIN_ATLAS.height/4),right=Math.floor((col+1)*TERRAIN_ATLAS.width/4),bottom=Math.floor((row+1)*TERRAIN_ATLAS.height/4);
 const canvas=document.createElement('canvas');canvas.width=canvas.height=32;const c=canvas.getContext('2d',{willReadFrequently:true});
 c.imageSmoothingEnabled=false;c.drawImage(sheet,x,y,right-x,bottom-y,0,0,32,32);
 const image=c.getImageData(0,0,32,32),d=image.data,bins=new Map();
 for(let i=0;i<d.length;i+=4){const k=(d[i]>>3)*1024+(d[i+1]>>3)*32+(d[i+2]>>3);bins.set(k,(bins.get(k)??0)+1);}
 const mode=[...bins].reduce((best,e)=>e[1]>best[1]?e:best,[0,-1])[0],base=[(mode>>10)*8+4,((mode>>5)&31)*8+4,(mode&31)*8+4],palette=ramps[material].map(rgb),origin=palette[0];
 for(let i=0;i<d.length;i+=4){
  const point=[d[i]+origin[0]-base[0],d[i+1]+origin[1]-base[1],d[i+2]+origin[2]-base[2]];
  let pick=palette[0],distance=Infinity;
  for(const color of palette){const n=(point[0]-color[0])**2+(point[1]-color[1])**2+(point[2]-color[2])**2;if(n<distance){distance=n;pick=color;}}
  d[i]=pick[0];d[i+1]=pick[1];d[i+2]=pick[2];d[i+3]=255;
 }
 c.putImageData(image,0,0);cache.set(key,canvas);return canvas;
}
export function materialPattern(c,art,name){
 const sheet=art?.terrain318;if(!sheet?.naturalWidth||!spec[name])return null;
 let cache=patterns.get(sheet);if(!cache){cache=new Map();patterns.set(sheet,cache);}
 try{
  let pattern=cache.get(name);
  if(!pattern){
   const ids=spec[name],size=large.has(name)?64:32,patch=document.createElement('canvas');patch.width=patch.height=size*2;const q=patch.getContext('2d');q.imageSmoothingEnabled=false;
   for(let j=0;j<4;j++)q.drawImage(tile(sheet,ids[j%ids.length],name),j%2*size,Math.floor(j/2)*size,size,size);
   pattern=c.createPattern(patch,'repeat');if(!pattern)return null;cache.set(name,pattern);
  }
  return pattern;
 }catch{return null;}
}
export function materialFill(c,art,name,x=0,y=0,width=800,height=544){
 const pattern=materialPattern(c,art,name);if(!pattern)return false;
 const smoothing=c.imageSmoothingEnabled;c.imageSmoothingEnabled=false;c.fillStyle=pattern;c.fillRect(x,y,width,height);c.imageSmoothingEnabled=smoothing;return true;
}
