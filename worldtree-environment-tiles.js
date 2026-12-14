import {brush} from './worldtree-field-miniatures.js?v=petal334';
// All materials repeat every four world cells, independent of source density.
const ramps={
 haul:['eabd82','c6946b','f9da9d','e5b77c'],fired:['e59269','c55d58','ffca85','df8664'],
 grass:['a8d875','86bf68','d0ea8d','9ed071'],wetGrass:['77c69a','59ac90','a4e19e','6cc096'],
 cinder:['e7a5a2','ce8396','fbcaa9','d5959b'],dirt:['efca84','daad70','fbe0a0','e9c280'],loam:['8a6056','764f50','aa785c','966951'],
 paving:['e7d6b0','ceba99','f9ebc7','e1ceaa'],water:['3fa6d0','348ac2','85dfe5','dcf7f4'],
 stone:['9b90b2','82799c','b7acc7','9285aa'],wood:['d69464','ae695d','f9bf83','cb885d'],
 mire:['3a858f','33687d','6db6af','b4e7cd'],cavern:['d09e71','b67b64','efbe81','c49169'],
 ash:['b9819d','a26c92','d499aa','b17a98'],foundry:['d9aa78','b7886e','f2cc98','d3a273'],
 marble:['ebe5d8','c3bdc9','fbf9e9','e1dbd5'],archive:['c78a8c','a16574','e5a987','ba7e83'],
 roots:['9f80a3','7e608b','c39fb3','947699'],
 relicStaff:['a091c8','7769a0','c2b5d9','9585bf'],relicBow:['c89463','a46a56','e6b77c','b9855c'],
 relicSword:['c07568','a0525f','e49874','b46962'],relicRope:['c587ac','a56192','e9b0c2','b979a5'],
 relicShroud:['6ab6a3','4a8891','9adaaf','61ab9f'],relicCrown:['e8cf9b','cba989','f9e5b9','dfc291']
};
const patterns=new WeakMap();
const field=new Set(['grass','dirt']);
const size=name=>field.has(name)?128:80;
export const ENV_TILE_BACKING_BYTES=Object.keys(ramps).reduce((sum,name)=>sum+size(name)**2*4,0);
export const ENV_TILE_BUDGET=1280*1024;

function paint(q,name){
 const [base,dark,light,shade]=ramps[name].map(color=>'#'+color);
 const b=brush(q);
 q.fillStyle=base;q.fillRect(0,0,128,128);
 if(name==='grass'||name==='wetGrass'){
  for(const [x,y,r]of [[21,26,13],[96,81,18],[37,104,14],[73,10,8],[114,42,9]]){
   b.oval(x,y,r,4.3,shade+'c8');
   b.oval(x-4,y-2,r*.58,5.2,shade+'9b',null,0,-.14);
   b.oval(x-3,y-6,2.5,.81,light+'ac');
  }
  for(const [i,[x,y]]of [[9,17],[58,10],[105,24],[33,48],[79,59],[9,86],[54,97],[110,105],[23,117],[95,78],[60,68]].entries()){
   q.save();q.translate(x,y);q.scale(i%2?1:-1,i%3?.81:1);
   b.path('M-5 -3Q-1 -3 0 0Q0 -4 4 -5L1 0Q-3 1 -5 -3',dark);
   b.path('M1 -3L3 -5M-4 -3L-3 -2',null,light,1.1);
   if(i%3===0)b.oval(5,-1,1.7,.7,light);
   q.restore();
  }
  for(const [x,y]of [[30,9],[79,27],[10,55],[57,45],[92,97],[48,115],[119,70],[26,75],[84,114]]){
   b.oval(x,y,1.9,.86,light);b.oval(x+4,y-2,.8,.8,light);
  }
 }else if(name==='water'||name==='mire'){
  for(const [x,y,n]of [[5,11,11],[73,9,22],[27,26,20],[94,44,25],[8,66,30],[58,82,24],[79,102,34],[25,116,13],[55,54,11]]){
   q.save();q.translate(x,y);q.scale(n/20,1);
   b.path('M0 1 Q6 -2 14 0L20 -1',null,dark+'af',1.6);
   b.path('M2 0Q5 -2 12 -1',null,light,1.25);
   b.oval(16,-2,2,.7,shade+'bf');q.restore();
  }
 }else if(['haul','fired','cinder','dirt','loam','foundry','cavern'].includes(name)){
  for(const [x,y,w]of [[21,68,17],[96,20,20],[43,105,13],[76,48,15],[104,96,8]]){
   b.oval(x,y,w,4,shade+'91',null,0,-.05);
   b.oval(x+3,y-1,w*.45,5,shade+'65');
  }
  for(const [x,y,n]of [[12,7,3],[72,15,2],[85,23,4],[28,32,2],[114,42,3],[66,52,2],[6,68,4],[80,84,2],[12,114,2],[52,118,3],[92,98,3],[110,10,2],[40,80,4],[104,73,2]]){
   b.oval(x,y+1,n,.95,light+'bf');b.oval(x,y,n*.93,1.2,dark+'e0');
   if(n>2)b.oval(x+6,y-2,1,.8,dark);
  }
 }else if(name==='wood'||name==='relicBow'){
  q.fillStyle=dark;q.fillRect(0,0,128,128);
  for(let row=0;row<8;row++){
   const a=[4,56,100,34,80,20,72,110][row],y=row*16;
   for(const x of [a-128,a]){
    b.box(x+.6,y+.7,126.8,14.6,2.3,row%3?base:shade);
    b.box(x+2,y+1,123,1,1,light+'9a');
    b.box(x+4,y+4,28+row*5,1,.5,light+'88');
    b.box(x+50,y+10,36,1,.5,dark+'63');
    for(const dx of [4,124])b.oval(x+dx,y+8,1,1,dark+'cb');
    if(row%3===1){b.oval(x+35,y+9,7,2,null,dark+'77');b.oval(x+36,y+9,3,1,dark+'a4');}
   }
  }
 }else{
  const paving=name==='paving',step=paving?16:32;
  q.fillStyle=dark;q.fillRect(0,0,128,128);
  for(let y=0;y<128;y+=step)for(let x=paving&&y%32?-16:0;x<128;x+=32){
   const variant=((x+128)/16*3+y/step)%5;
   b.box(x+.7,y+.65,30.6,step-1.3,3.45,variant===2?shade:base);
   b.box(x+3,y+1.5,variant===3?13:21,1.35,.7,light+'bd');
   b.box(x+1.6,y+3,1.2,paving?4:11,.6,light+'99');
   b.box(x+8,y+step-3,18,1.45,.7,dark+'66');
   if(variant===0){b.oval(x+9,y+6,2.3,.85,light);b.oval(x+15,y+5,1,.8,light);}
   if(paving)continue;
   q.save();q.translate(x,y);
   if(['relicStaff','relicRope','relicShroud'].includes(name)){
    b.path('M4 11Q10 10 11 4 M21 28Q22 22 28 21',null,dark+'85',1.2);
    if(name==='relicRope')b.path('M21 4Q22 10 28 11 M4 21Q10 22 11 28',null,dark+'85',1.2);
    if(name==='relicShroud')b.oval(22,8,3,1.5,light+'80',null,0,-.65);
   }
   if(name==='marble'||name==='relicCrown')b.path('M6 23Q11 21 19 15',null,light+'9b',1.2);
   if(['roots','ash','relicSword'].includes(name)&&variant===1)b.path('M22 1L19 6L21 8L17 12',null,dark+'8c',1.1);
   q.restore();
  }
 }
}
export function materialPattern(c,art,name){
 const sheet=art?.eliasAtlas;
 if(!sheet?.naturalWidth||!ramps[name])return null;
 if(!patterns.has(sheet))patterns.set(sheet,new Map());
 const cache=patterns.get(sheet);
 if(cache.has(name))return cache.get(name);
 try{
  const patch=document.createElement('canvas');patch.width=patch.height=size(name);
  const q=patch.getContext('2d'),k=128/size(name);q.scale(1/k,1/k);paint(q,name);
  const pattern=c.createPattern(patch,'repeat');
  if(pattern){pattern.setTransform({a:k,d:k});cache.set(name,pattern);}
  return pattern;
 }catch{return null;}
}
export function materialFill(c,art,name,x=0,y=0,width=800,height=544){
 const pattern=materialPattern(c,art,name);if(!pattern)return false;
 const smoothing=c.imageSmoothingEnabled;c.imageSmoothingEnabled=true;c.fillStyle=pattern;c.fillRect(x,y,width,height);c.imageSmoothingEnabled=smoothing;return true;
}

// Draw all branches into one world-pixel coverage mask, so a crossing
// never has a fringe across the middle. Only for the static room background.
export function terrainEdge(c,art,name,trace){
 const pattern=materialPattern(c,art,name);if(!pattern)return false;
 try{
  const w=800,h=544,mask=document.createElement('canvas');mask.width=w;mask.height=h;
  const q=mask.getContext('2d',{willReadFrequently:true});
  q.lineJoin=q.lineCap='round';trace(q);
  const bytes=q.getImageData(0,0,w,h).data;
  mask.width=mask.height=0;
  const inside=(x,y)=>bytes[4*(Math.min(h-1,Math.max(0,y))*w+Math.min(w-1,Math.max(0,x)))+3]>=128;
  const paved=name==='paving',witch=name==='cinder';
  const [lip,dark,mid,shine]=paved?['#f7e8be','#b89a79','#d1b994','#f6d48c']:
   name==='haul'?['#e8ae62','#b9775e','#d18848','#ffe78d']:
   name==='fired'?['#f9ad46','#a34c50','#b74740','#ffcd50']:
   witch?['#ffbf99','#b8728b','#dc7980','#ffc89e']:['#cee987','#9dc769','#dfb871','#ffe3a0'];
  const band=new Path2D(),spots=[];
  for(let y=0;y<h;y++){
   let run=-1;
   for(let x=0;x<w;x++){
    const on=inside(x,y);
    if(on&&run<0)run=x;
    if(run>=0&&(!on||x===w-1)){
     band.rect(run,y,x-run+Number(on),1);run=-1;
    }
    if(!on)continue;
    const north=!inside(x,y-1),south=!inside(x,y+1),east=!inside(x+1,y),west=!inside(x-1,y);
    if(north||south||east||west){
     const n=((x*17+y*29)^(x*y*3+y*7))&31;
     spots.push([x,y,n,north?1:south?-1:0,west?1:east?-1:0]);
    }
   }
  }
  c.save();
  try{
  c.imageSmoothingEnabled=true;c.fillStyle=pattern;c.fill(band);
  const dot=(x,y,color,w=1,h=1)=>{c.fillStyle=color;c.fillRect(x,y,w,h);};
  // The path remains continuous under the flecks along its shoulder.
  for(const [x,y,n,dy,dx]of spots){
   if(paved){
    dot(x,y,dy>0?lip:dark);
    if(n%9===0)dot(x+dx,y+dy,mid);
   }else{
    dot(x,y,mid+'c0');
    if(n%5===0)dot(x+dx*2,y+dy*2,mid+'b0',1.5,1);
    if(n%11===1)dot(x+4*dx,y+4*dy,shine,1.8,1);
    if(n%12===0){
     dot(x-dx,y-dy,dark+'ad',1.5,1.6);dot(x-2*dx,y-2*dy,lip,2,1);
    }
   }
  }
  }finally{c.restore();}
  return true;
 }catch{return false;}
}
