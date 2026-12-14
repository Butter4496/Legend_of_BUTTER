// Two samples per authored dot let a diagonal turn halfway through a dot.
// Only corners change. Straight lines, eyes of lamps, latches and other
// single dots stay on the original grid. No filtering of the game canvas.
export const density=2;
const wall=/_(wall|jamb|trim|sill|corner)$/;
const plant=/^(oak|alder|willow|youngOak|orchard(Low)?$|hedge|heath|roundBush|fir|ashfir|ashLean|grass|fern|boxwood|rootMass|rootArch)/;
const accents=/^(coin|apple$|lamp|seal|prism|cleat|eye|rock|arch|bowLit|plate|chest|goldLantern|.*Passage|.*Cover)/;
const mix=(a,b,f)=>Math.round(a+(b-a)*f);
function pigment(hex,name){
 if(!hex)return 0;
 if(!/^[0-9a-f]{6}$/.test(hex))throw Error(name+' '+hex);
 const n=parseInt(hex,16),r=n>>16,g=n>>8&255,b=n&255;
 // Coloured ink and reflected light on shaded faces. Retain stronger
 // contrast on mechanism states than on stonework and scenery.
 const value=(r+2*g+b)/4,shade=Math.max(0,1-value/168);
 const leaves=plant.test(name),depth=accents.test(name)?.045:wall.test(name)?.21:leaves?.15:.115;
 const bounce=leaves?[130,173,143]:[184,149,157];
 const channel=(x,i)=>mix(x,bounce[i],depth*shade);
 return ((channel(r,0)<<24)|(channel(g,1)<<16)|(channel(b,2)<<8)|255)>>>0;
}
function corner(base,other){
 // Retain the local hue at a cut edge (no dark matte on pale floors).
 if(!base)return (other&0xffffff00|184)>>>0;
 if(!other)return (base&0xffffff00|72)>>>0;
 const tint=k=>mix(base>>>k&255,other>>>k&255,.69);
 return ((tint(24)<<24)|(tint(16)<<16)|(tint(8)<<8)|255)>>>0;
}
export function finishCell(name,{w,h,data}){
 const src=data.map(row=>row.map(hex=>pigment(hex,name)));
 const out=new Uint32Array(w*h*4);
 const tiled=wall.test(name);
 for(let y=0;y<h;y++)for(let x=0;x<w;x++){
  const v=src[y][x],a=src[y-1]?.[x]??0,b=src[y][x+1]??0,c=src[y+1]?.[x]??0,d=src[y][x-1]??0;
  const start=(y*2)*w*2+x*2;
  const bend=a!==c&&b!==d&&!(tiled&&(x===0||y===0||x===w-1||y===h-1));
  out[start]=bend&&a===d&&a!==v?corner(v,a):v;
  out[start+1]=bend&&a===b&&a!==v?corner(v,a):v;
  out[start+2*w]=bend&&c===d&&c!==v?corner(v,c):v;
  out[start+2*w+1]=bend&&c===b&&c!==v?corner(v,c):v;
 }
 return out;
}
