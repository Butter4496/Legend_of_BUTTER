// Offline pixel drawing vocabulary. All coordinates are source pixels.
// A dash is transparent. No inputs from the previous atlases or external art.
export const frames = new Map();
export const ink='392946', white='fff9db', butter='ffe576', gold='e89a3c';
export const bark=['49304a','80434a','bd6445','e49a53','ffd27a'];
export const jade=['253c50','18515b','188077','29ae89','65d596','bfed90'];
export const leaf=['26354f','1c5854','248356','4ab447','80d441','b2ed57','e5ff86'];
export const stone=['453657','686080','9187a0','c7bdd0','eae3dd','fffbe1'];
export const cream=['593d57','996463','c79369','edbf81','ffe1a1','fff7cd'];
export const plum=['382644','542952','803772','a04d91','d975a9','ffbca6'];
export function sprite(name,w,h,px=Math.floor(w/2),py=h-1){
 const data=Array.from({length:h},()=>Array(w).fill(null));
 if(frames.has(name))throw Error(name);
 frames.set(name,{data,w,h,px,py});
 function dot(x,y,col){
  x=Math.round(x);y=Math.round(y);
  if(x>=0&&x<w&&y>=0&&y<h)data[y][x]=col;
 }
 function box(x,y,width,height,col){
  for(let j=0;j<height;j++)for(let i=0;i<width;i++)dot(x+i,y+j,col);
 }
 function line(x,y,u,v,col){
  const n=Math.max(1,Math.abs(u-x),Math.abs(v-y));
  for(let i=0;i<=n;i++)dot(x+(u-x)*i/n,y+(v-y)*i/n,col);
 }
 function oval(x,y,a,b,col){
  for(let j=-b;j<=b;j++){
   const r=Math.floor((a+.42)*Math.sqrt(1-(j/(b+.38))**2));
   box(x-r,y+j,2*r+1,1,col);
  }
 }
 function stamp(x,y,pattern,palette,flip=false){
  for(const [j,row]of pattern.trim().split('/').entries()){
   for(let i=0;i<row.length;i++){
    const id=row[i];if(id==='-'||id==='.')continue;
    if(!palette[id])throw Error(name+' '+id);
    dot(x+(flip?row.length-i-1:i),y+j,palette[id]);
   }
  }
 }
 function rim(col){
  const outer=[];
  for(let y=0;y<h;y++)for(let x=0;x<w;x++)if(!data[y][x]&&
   (data[y][x-1]||data[y][x+1]||data[y-1]?.[x]||data[y+1]?.[x]))outer.push([x,y]);
  for(const [x,y]of outer)dot(x,y,col);
 }
 return {w,h,dot,box,line,oval,stamp,rim};
}
