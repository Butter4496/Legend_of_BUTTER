// Offline pixel drawing vocabulary. All coordinates are source pixels.
// A dash is transparent. No inputs from the previous atlases or external art.
export const frames = new Map();
export const ink='42344e', white='fff9db', butter='ffe576', gold='e89a3c';
export const bark=['573d51','885154','b77553','dca763','fbd693'];
export const jade=['304855','2f6266','34847b','4cab8c','81ce9c','c6ebaa'];
export const leaf=['314753','316955','3e8b58','64b64f','94cf57','bde873','e7f999'];
export const stone=['534766','776e8a','9b90aa','cdc4d2','eae3dd','fffbe1'];
export const cream=['684960','a36f68','cd9c71','edc68f','ffe1a1','fff7cd'];
export const plum=['493451','643960','8c4d7e','aa6396','d975a9','ffbca6'];
export function sprite(name,w,h,px=Math.floor(w/2),py=h-1){
 const data=Array.from({length:h},()=>Array(w).fill(null));
 if(frames.has(name))throw Error(name);
 const frame={data,w,h,px,py};
 frames.set(name,frame);
 function dot(x,y,col){
  x=Math.round(x);y=Math.round(y);
  if(x>=0&&x<w&&y>=0&&y<h)data[y][x]=col;
 }
 function box(x,y,width,height,col){
  for(let j=0;j<height;j++)for(let i=0;i<width;i++)dot(x+i,y+j,col);
 }
 // Rounded silhouettes for woodwork and stone, in source coordinates.
 function softBox(x,y,width,height,radius,col){
  const r=Math.min(radius,Math.floor(width/2),Math.floor(height/2));
  for(let j=0;j<height;j++){
   const dy=Math.max(0,r-.5-Math.min(j,height-1-j));
   const inset=Math.round(r-Math.sqrt(r*r-dy*dy));
   box(x+inset,y+j,width-2*inset,1,col);
  }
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
  // Keep automatic ink separate from the hand-drawn interior accents.
  frame.rim=new Uint8Array(w*h);
  for(const [x,y]of outer){dot(x,y,col);frame.rim[y*w+x]=1;}
 }
 return {w,h,dot,box,softBox,line,oval,stamp,rim};
}
