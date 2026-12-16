// node tools/pack-worldtree-cast374.cjs path/to/paintings [output-directory]
// The source paintings are full bodies. Never cut-and-paste faces or limbs.
// A single ratio per design preserves relative volumes even when a sword
// points up or a bag trails behind. Register to the soles, not the canvas.
const sharp=require('sharp');
const fs=require('node:fs');
const path=require('node:path');
const {createHash}=require('node:crypto');
const assert=require('node:assert/strict');
const input=process.argv[2],output=process.argv[3]||'assets/worldtree-plush/cast374';
if(!input)throw Error('Pass the directory containing the original PNG sheets');
fs.mkdirSync(output,{recursive:true});
const sha256=data=>createHash('sha256').update(data).digest('hex');
const manifest={sources:{},sheets:{}},cache=new Map();
const gutter={
 contact:{x:[0,1254],y:[0,1254]},
 guard:{y:[0,290,547,798,1024,1280,1536]},
 wizard:{x:[0,267,591,887]},
 rose:{y:[0,311,602,888,1180,1467,1774]},
 shady:{x:[0,296,588,887]},
 uros:{y:[0,296,591,887,1175,1464,1774]},
 firestride:{y:[0,296,591,887,1183,1470,1774]}
};
async function read(name){
 if(cache.has(name))return cache.get(name);
 const file=fs.readFileSync(path.join(input,name+'.png'));
 manifest.sources[name]=sha256(file);
 const {data,info:{width,height}}=await sharp(file).ensureAlpha().raw().toBuffer({resolveWithObject:true});
 // Discard near-invisible spill. Retain antialiasing on the painted edge.
 // The water sprite has a higher matte floor than the opaque costumes.
 const floor=name==='drop'?124:14;
 for(let a=3;a<data.length;a+=4)if(data[a]<floor)data[a]=0;
 const grid=(side,n)=>Array.from({length:n+1},(_,i)=>Math.round(side*i/n));
 const sheet={data,raw:{width,height,channels:4},x:grid(width,3),y:grid(height,name.startsWith('step-')?4:6),...gutter[name]};
 cache.set(name,sheet);return sheet;
}
function bounds({data,raw,x,y},col,row){
 const x0=x[col],x1=x[col+1],y0=y[row],y1=y[row+1];
 let l=x1,t=y1,r=x0,b=y0;
 for(let j=y0;j<y1;j++)for(let i=x0;i<x1;i++)if(data[(j*raw.width+i)*4+3]>=100){
  l=Math.min(l,i);t=Math.min(t,j);r=Math.max(r,i+1);b=Math.max(b,j+1);
 }
 assert.ok(r>l&&b>t,'empty frame');
 const left=Math.max(x0,l-4),top=Math.max(y0,t-4);
 return {rect:{left,top,width:Math.min(x1,r+4)-left,height:Math.min(y1,b+4)-top},bottom:b};
}
async function pack(name,cell,foot,cols,cells){
 const rows=cells.length/cols,width=cell*cols,height=cell*rows,layers=[];
 assert(Number.isInteger(rows));
 for(const [i,{source,row,col,mirror,x,scale,dy=0}]of cells.entries()){
  const sheet=await read(source),{data,raw}=sheet;
  const {rect,bottom}=bounds(sheet,col,row);
  const w=Math.round(rect.width*scale),h=Math.round(rect.height*scale);
  const dx=Math.round(cell/2-(x-rect.left)*w/rect.width),left=mirror?cell-dx-w:dx;
  const top=Math.round(foot+dy-(bottom-rect.top)*h/rect.height);
  const pad=Math.min(left,top,cell-left-w,cell-top-h);
  const label=[name,i,source,row,col].join('/');
  assert(pad>=0,label+' x='+left+' y='+top+' size='+w+'x'+h);
  const image=sharp(data,{raw}).extract(rect).resize(w,h,{fit:'fill'}).png();
  const frame=await image.toBuffer();
  // Mirror the entire drawing, including the weapon and the gripping hand.
  layers.push({input:mirror?await sharp(frame).flop().png().toBuffer():frame,
   left:i%cols*cell+left,top:Math.floor(i/cols)*cell+top});
 }
 const bytes=await sharp({create:{width,height,channels:4,background:'#0000'}})
  .composite(layers).webp({lossless:true,effort:5}).toBuffer();
 fs.writeFileSync(path.join(output,name+'.webp'),bytes);
 manifest.sheets[name]={cell,foot,cols,rows,sha256:sha256(bytes)};
 console.log(name,width+'x'+height,bytes.length);
}
const triplet=[0,1,2],walk=[0,1,2,3],front=[0,1,1,2];
function poses(source,rows,center,scale){
 return rows.flatMap(row=>front.map((col,d)=>({source,row,col,x:center[col],scale,mirror:d===2})));
}
async function people(){
 const queen=[150,426,735],neti=[161,420,727],shady=[153,422,738],belita=[159,422,723];
 const residents=[
  ['glade',0,[153,421,734],112/276],['glade',3,[153,434,733],112/273],
  ['ifrit',0,[149,427,738],113/275],['belita',0,belita,114/271],
  ['rose',0,[173,430,717],112/267],['rose',3,[170,425,720],108/275],
  ['seam',0,[166,440,725],108/270],['seam',3,[166,439,725],108/270],
  ['home',0,[177,434,707],114/279],['home',3,[174,426,712],112/275]
 ];
 await pack('npcs',128,118,4,residents.flatMap(([source,first,x,k])=>poses(source,triplet.map(i=>i+first),x,k)));
 const erpin=(source,rows)=>poses(source,rows,queen,138/271);
 await pack('erpin',160,146,4,[
  ...erpin('erpin',[0,1]),...erpin('diadem',[0,3]),...erpin('erpin',[2]),...erpin('diadem',[1,2,4,5])
 ]);
 await pack('relic',160,134,4,[
  ...poses('neti',triplet,neti,118/272),...poses('shady',triplet,shady,118/268)
 ]);
 const fire=115/275;
 const duel=poses('ifrit',[3,4,5],[149,430,738],fire);
 duel[11]=poses('firestride',[5],[150,427,741],fire)[3]; // Keep the blade visible from the back.
 await pack('ifrit',160,134,4,[...duel,...poses('firestride',[4],[150,427,741],fire)]);
 for(const [id,source,rows,center,scale]of [
  ['neti','step-neti',walk,[194,505,880],118/304],
  ['shady','step-shady',walk,[180,506,900],118/312],
  ['belita','step-belita',walk,[202,520,882],128/329],
  ['erpin','step-erpin',walk,[191,518,886],125/315],
  ['posher','step-rose',walk,[197,523,882],126/318],
  ['ifrit','firestride',walk,[150,427,741],fire]
 ]){
  const steps=poses(source,rows,center,scale);
  // A separate whole-body painting for the opposite contact, with the belt,
  // horns, hair and tail staying on the same side as the other three steps.
  if(id==='neti')steps[8]={source:'contact',row:0,col:0,x:630,scale:119/1098};
  await pack('walk-'+id,160,134,4,steps);
 }
 const points=[[160,414,725],[160,414,725],[157,411,726],[158,413,725],[153,397,716],[168,444,736]];
 await pack('uros',160,134,4,points.flatMap((point,row)=>poses('uros',[row],point,122/282)));
}
// 18 paintings per species in phase-major order. Right is reflected on the
// canvas so the symmetric poses only occupy one slot in the decoded image.
async function creatures(){
 const cast=[
  ['fork',[144,440,736],59/219],
  ['raccoon',[140,420,727],57/221],
  ['stone',[184,516,841],55/200],
  ['pumpkin',[151,444,737],56/218],
  ['bear',[182,515,846],61/194],
  ['drop',[156,434,730],55/209],
  ['drone',[163,432,725],84/253],
  ['guard',[200,517,819],73/214],
  ['wizard',[163,449,724],69/254],
  ['raider',[159,445,729],70/259]
 ];
 function family(first,end){
  return cast.slice(first,end).flatMap(([source,x,scale])=>
   Array.from({length:6},(_,row)=>triplet.map(col=>{
    // The drone's pivot lies on its dark visor, not its antenna or feet.
    const dy=source==='drone'?-32+[18,20,19,19,22,18][row]:source==='guard'?6:0;
    return {source,row,col,x:x[col],scale,dy};
   })).flat());
 }
 await pack('field',128,96,18,family(0,6));
 await pack('patrol',128,96,18,family(6,8));
 await pack('pass',128,96,18,family(8,10));
}
(async()=>{
 await people();
 await creatures();
 fs.writeFileSync(path.join(output,'atlas.json'),JSON.stringify(manifest,null,2)+'\n');
})().catch(err=>{console.error(err);process.exitCode=1;});
