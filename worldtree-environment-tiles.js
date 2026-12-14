// Each 64 x 64 drawing repeats over four by four world cells. The pixel grid
// matches the atlas (two world units per dot) even on high-density canvases.
// Closely spaced midtones keep mortar and grain behind the interactive pieces.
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
export const ENV_TILE_BACKING_BYTES=Object.keys(ramps).length*64*64*4;
export const ENV_TILE_BUDGET=1280*1024;

function paint(q,name){
 const palette=ramps[name].map(color=>'#'+color);
 function bar(x,y,w,h,i){
  q.fillStyle=palette[i];
  q.fillRect(x,y,w,h);
  if(x+w>64)q.fillRect(x-64,y,w,h);
 }
 bar(0,0,64,64,0);
 if(name==='grass'||name==='wetGrass'){
  // Soft, stepped clusters keep the smallest grass distinct from cuttable plants.
  for(const [x,y,w] of [[6,12,13],[42,38,16],[12,50,10],[35,4,7]]){
   bar(x,y,w,4,3);bar(x+3,y-2,w-6,8,3);bar(x-2,y+1,4,2,3);
   bar(x+w-3,y-1,6,2,3);bar(x+1,y-1,3,1,2);bar(x+5,y-3,3,1,2);
  }
  // Low clover and scattered light flecks share the turf palette.
  for(const [x,y] of [[9,16],[45,40],[32,25],[18,57]]){
   bar(x,y,2,2,1);bar(x+2,y-1,2,2,3);bar(x,y-1,2,1,2);bar(x+3,y-2,2,1,2);
  }
  // Three kinds of low, non-interactive blades. No black rim like cuttable grass.
  for(const [x,y]of [[2,9],[28,4],[50,13],[18,23],[40,31],[1,44],[25,51],[53,54]]){
   bar(x,y,1,2,1);bar(x+1,y+1,1,2,1);bar(x+3,y,1,2,1);bar(x+4,y-1,1,2,1);
   bar(x+1,y,1,1,2);bar(x+3,y-1,1,1,2);
   if(x%2===0){bar(x+6,y+2,1,2,1);bar(x+7,y+1,1,2,2);}
  }
  for(const [x,y]of [[12,4],[40,7],[6,27],[28,34],[59,37],[42,47],[14,57],[37,61]]){
   bar(x,y,2,1,2);bar(x+3,y-1,1,1,2);
  }
 }else if(name==='water'||name==='mire'){
  for(const [x,y]of [[3,23],[37,48],[25,5]]){
   bar(x,y,17,1,1);bar(x+7,y+1,14,1,1);bar(x+4,y-1,6,1,2);
   bar(x+18,y,6,1,2);bar(x+23,y-1,3,1,2);
  }
  for(const [x,y,n]of [[0,4,5],[33,11,8],[17,23,6],[46,30,4],[4,38,7],[26,53,5],[55,57,6]]){
   bar(x,y,n,1,1);bar(x+n,y-1,3,1,1);bar(x+1,y-1,n-2,1,2);bar(x+n+1,y-2,3,1,2);
   if(n>6){bar(x+2,y-1,3,1,3);bar(x+3,y-3,1,4,3);}
  }
 }else if(['haul','fired','cinder','dirt','loam','foundry','cavern'].includes(name)){
  if(name!=='cinder')for(const [x,y]of [[3,32],[44,9],[18,54],[34,24]]){
   bar(x,y,14,3,3);bar(x+4,y-1,7,5,3);bar(x+13,y+1,3,1,3);
   bar(x+2,y-1,2,1,2);bar(x+6,y+1,3,1,1);
  }
  for(const [x,y,n]of [[6,3,3],[38,8,2],[40,10,5],[14,16,2],[57,21,3],[33,26,3],[1,34,4],[40,42,2],[6,57,2],[26,59,3],[46,49,4],[55,5,2],[20,40,5]]){
   bar(x,y,n,1,1);bar(x+1,y+1,n,1,2);
   if(n>3){bar(x+1,y-1,n-2,1,1);bar(x+6,y-2,1,1,1);}
  }
 }else if(name==='wood'||name==='relicBow'){
  for(let row=0;row<8;row++){
   const x=[2,28,50,17,40,10,36,55][row],y=row*8;
   bar(0,y,64,1,1);bar(0,y+1,64,1,3);bar(x,y,1,8,1);
   bar((x+2)%64,y+1,18+row*3,1,2);bar(x,y+1,1,1,3);
   bar(x+2,y+3,1,1,1);bar((x+61)%64,y+3,1,1,1);
   if(row%3===1){bar((x+11)%64,y+4,7,1,3);bar((x+13)%64,y+3,3,3,3);bar((x+14)%64,y+4,2,1,1);}
   bar((x+21)%64,y+2,9,1,2);bar((x+53)%64,y+4,6,1,3);
   bar((x+32)%64,y+6,14,1,3);bar((x+39)%64,y+5,5,1,3);
  }
 }else{
  const paving=name==='paving',step=paving?8:16;
  for(let y=0;y<64;y+=step)for(let a=0;a<64;a+=16){
   const x=a+(paving&&y%16?8:0),variant=(a/16*3+y/step)%5;
   bar(x,y,16,step,1);bar(x+1,y+1,15,step-1,variant===2?3:0);
   bar(x+2,y+1,variant===3?6:11,1,2);bar(x+1,y+2,1,paving?2:7,2);
   bar(x+1,y+1,1,1,1);bar(x+15,y+step-1,1,1,1);
   if(variant===1){bar(x+10,y+step-2,5,1,3);bar(x+13,y+step-3,2,1,3);}
   if(variant===0){bar(x+4,y+3,3,1,2);bar(x+8,y+3,1,1,2);}
   if(!paving){
    bar(x+4,y+14,9,1,3);bar(x+14,y+5,1,8,3);
    if(variant===3){bar(x+1,y+1,3,1,1);bar(x+1,y+2,1,2,1);bar(x+3,y+2,3,1,2);}
    if(name==='relicStaff'||name==='relicRope'||name==='relicShroud'){
     const vines=name==='relicShroud',ribbon=name==='relicRope';
     const len=ribbon?5:vines?3:2;
     for(let i=0;i<len;i++){
      bar(x+2+i,y+2+len-i,1,1,3);bar(x+14-i,y+14-len+i,1,1,3);
      if(ribbon){bar(x+13-i,y+2+len-i,1,1,3);bar(x+2+i,y+14-len+i,1,1,3);}
     }
     if(vines&&variant<2){bar(x+10,y+3,3,2,3);bar(x+9,y+5,2,2,3);bar(x+11,y+3,1,1,2);}
    }
    if(name==='marble'||name==='relicCrown'){
     for(let j=0;j<4;j++){bar(x+3+j*2,y+11-j,2,1,3);bar(x+5+j*2,y+11-j,1,1,2);}
    }
    if(name==='roots'||name==='ash'||name==='relicSword'){
     bar(x+10,y+1,1,2,1);bar(x+9,y+3,1,1,1);
     if(variant===1){bar(x+8,y+4,1,2,1);bar(x+9,y+5,1,2,2);}
    }
   }
   if(!paving&&name!=='ash'){
    for(const [dx,dy]of [[1,1],[15,1],[1,15],[15,15]])bar(x+dx,y+dy,1,1,1);
   }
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
  const patch=document.createElement('canvas');patch.width=patch.height=64;
  paint(patch.getContext('2d'),name);
  const pattern=c.createPattern(patch,'repeat');
  if(pattern){pattern.setTransform({a:2,d:2});cache.set(name,pattern);}
  return pattern;
 }catch{return null;}
}
export function materialFill(c,art,name,x=0,y=0,width=800,height=544){
 const pattern=materialPattern(c,art,name);if(!pattern)return false;
 const smoothing=c.imageSmoothingEnabled;c.imageSmoothingEnabled=false;c.fillStyle=pattern;c.fillRect(x,y,width,height);c.imageSmoothingEnabled=smoothing;return true;
}

// Draw all branches into one low-resolution coverage mask, so a crossing
// never has a fringe across the middle. Only for the static room background.
export function terrainEdge(c,art,name,trace){
 const pattern=materialPattern(c,art,name);if(!pattern)return false;
 try{
  const w=400,h=272,mask=document.createElement('canvas');mask.width=w;mask.height=h;
  const q=mask.getContext('2d',{willReadFrequently:true});q.scale(.5,.5);
  q.lineJoin=q.lineCap='round';trace(q);
  const bytes=q.getImageData(0,0,w,h).data;
  mask.width=mask.height=0;
  const inside=(x,y)=>bytes[4*(Math.min(h-1,Math.max(0,y))*w+Math.min(w-1,Math.max(0,x)))+3]>=128;
  const water=name==='water',paved=name==='paving',witch=name==='cinder';
  const [lip,dark,mid,shine]=water?['#bfe38a','#52506a','#a47660','#a6e4f1']:
   paved?['#f7e8be','#b89a79','#d1b994','#f6d48c']:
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
     band.rect(2*run,2*y,2*(x-run+Number(on)),2);run=-1;
    }
    if(!on)continue;
    const north=!inside(x,y-1),south=!inside(x,y+1),east=!inside(x+1,y),west=!inside(x-1,y);
    if(north||south||east||west){
     const n=((x*17+y*29)^(x*y*3+y*7))&31;
     spots.push([2*x,2*y,n,north?1:south?-1:0,west?1:east?-1:0]);
    }
   }
  }
  c.save();
  try{
  c.imageSmoothingEnabled=false;c.fillStyle=pattern;c.fill(band);
  const dot=(x,y,color,w=2,h=2)=>{c.fillStyle=color;c.fillRect(x,y,w,h);};
  // Long banks have a soil face on the north and reflected light at the toe.
  for(const [x,y,n,dy,dx]of spots){
   if(water){
    if(dy===1){
     dot(x,y,dark,2,10);dot(x,y,mid,2,6);dot(x,y,lip);
     if(n%5===0)dot(x,y+4,'#785768',2,4);
     dot(x,y+10,n%6<4?shine:'#4088af');
    }else{
     dot(x,y,dark);
     dot(x+2*dx,y+2*dy,n%3?shine:'#4182af');
     if(dx)dot(x-2*dx,y,lip);
    }
   }else if(paved){
    dot(x,y,dy>0?lip:dark,2,dy?1:2);
    if(n%6===0)dot(x+2*dx,y+2*dy,mid);
   }else{
    // Small broken shoulders soften the transition into turf. Preserve
    // the full path footprint under all of these one-dot accents.
    dot(x,y,n%3?mid:dark,dx?1:2,dy?1:2);
    if(n%5===0)dot(x+2*dx,y+2*dy,mid);
    if(n%7===1)dot(x+4*dx,y+4*dy,shine);
    if(n%6===0){
     dot(x,y-2,dark);dot(x+2,y-3,lip,2,1);
     if(dx)dot(x-2*dx,y-2,lip);
    }
   }
  }
  }finally{c.restore();}
  return true;
 }catch{return false;}
}
