// These rooms use whole source poses. Match their canvas treatment to the
// field cast without changing the source images or redrawing their bodies.
const ink=[91,63,69],sampleScale=.79,margin=2;
const highlightWarm=[10,2,-11],shadowWarm=[7,-2,-7];
const frames=new Map(),sourceIds=new WeakMap(),cacheLimit=72,cachePixels=350000;
let nextId=0,pixels=0;
function renderCell(sheet,sx,sy,sw,sh,width,height){
 const w=Math.round(width*sampleScale),h=Math.round(height*sampleScale);
 if(!globalThis.document?.createElement||w<1||h<1)return null;
 let sourceId=sourceIds.get(sheet);
 if(!sourceId){sourceId=++nextId;sourceIds.set(sheet,sourceId);}
 const key=[sourceId,sx,sy,sw,sh,w,h].join('/');
 if(frames.has(key)){
  const cached=frames.get(key);frames.delete(key);frames.set(key,cached);return cached;
 }
 const canvas=document.createElement('canvas');canvas.width=w+margin*2;canvas.height=h+margin*2;
 const c=canvas.getContext('2d',{willReadFrequently:true});if(!c)return null;
 const pitch=canvas.width,area=pitch*canvas.height;
 c.imageSmoothingEnabled=true;
 c.drawImage(sheet,sx,sy,sw,sh,margin,margin,w,h);
 let source;
 try{source=c.getImageData(0,0,pitch,canvas.height).data;}catch{return null;}
 const output=c.createImageData(pitch,canvas.height),rgba=output.data;
 for(let y=1;y<canvas.height-1;y++)for(let x=1;x<pitch-1;x++){
  const i=(y*pitch+x)*4;
  const a=source[i+3]/255;
  const surround=Math.max(source[i-1],source[i+7],source[i+3-pitch*4],source[i+3+pitch*4]);
  const backing=Math.min(1,surround/208)*(1-a),opacity=a+backing;
  if(opacity<.06)continue;
  const light=source[i]*.21+source[i+1]*.72+source[i+2]*.07;
  const band=(Math.round(light/18)*18-light)*.88;
  const warm=light>140?highlightWarm:shadowWarm;
  const shadow=light<110?.11:.03;
  for(let channel=0;channel<3;channel++){
   const color=(source[i+channel]+band+warm[channel])*(1-shadow)+ink[channel]*shadow;
   rgba[i+channel]=(color*a+ink[channel]*backing)/opacity;
  }
  rgba[i+3]=Math.round(opacity*255);
 }
 c.putImageData(output,0,0);
 while(frames.size&&(frames.size>=cacheLimit||pixels+area>cachePixels)){
  const [old,entry]=frames.entries().next().value;
  pixels-=entry.canvas.width*entry.canvas.height;
  frames.delete(old);entry.canvas.width=entry.canvas.height=0;
 }
 const frame={canvas,w,h};frames.set(key,frame);pixels+=area;
 return frame;
}

export function drawRelicCast(c,sheet,sx,sy,sw,sh,x,y,width,height){
 if(!sheet)return;
 const frame=renderCell(sheet,sx,sy,sw,sh,width,height);
 c.save();c.imageSmoothingEnabled=false;
 if(frame){
  const dx=width/frame.w,dy=height/frame.h;
  c.drawImage(frame.canvas,Math.round(x)-margin*dx,Math.round(y)-margin*dy,frame.canvas.width*dx,frame.canvas.height*dy);
 }else c.drawImage(sheet,sx,sy,sw,sh,x,y,width,height);
 c.restore();
}

export function drawEliteRelicPose(c,sheet,clip,frame,x,feet,scale,direction=1,pivotX=clip.origin[0],bounds=[0,0,clip.width,clip.height]){
 const [left,top,width,height]=bounds;
 c.save();c.translate(x,feet);
 if(direction<0)c.scale(-1,1);
 drawRelicCast(c,sheet,(frame%clip.columns)*clip.width+left,Math.floor(frame/clip.columns)*clip.height+top,width,height,
  (left-pivotX)*scale,(top-clip.origin[1])*scale,width*scale,height*scale);
 c.restore();
}

export function arenaFixture(c,sheet,slot,x,y,size=64){
 if(!sheet)return false;
 c.save();c.imageSmoothingEnabled=false;
 c.drawImage(sheet,slot%4*64,Math.floor(slot/4)*64,64,64,
  Math.round(x-size/2),Math.round(y-size/2),size,size);
 c.restore();return true;
}
