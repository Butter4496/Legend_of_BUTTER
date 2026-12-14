// Each 64 x 64 drawing repeats over four by four world cells. The pixel grid
// matches the atlas (two world units per dot) even on high-density canvases.
const ramps={
 haul:['efbd70','bd8052','ffe18b','e9af60'],fired:['e9854f','b23f45','ffd36a','de7947'],
 grass:['a0db5d','78bb53','ceed70','92d25a'],wetGrass:['67c98e','419f82','9ae991','5abf88'],
 cinder:['ea9c95','cb7288','ffc695','ad5f80'],dirt:['f2c771','d99e56','ffdf8a','eabb69'],loam:['805146','693b40','a46846','996844'],
 paving:['e9d7aa','c9af8e','ffefc7','dfc598'],water:['279dd6','1f77c2','6be3e7','e4fff9'],
 stone:['968ab2','746895','b9acc9','8a7aa7'],wood:['d88d55','934751','ffbf75','c77952'],
 mire:['267987','235675','54b6ab','a4efc4'],cavern:['ce945f','a85c52','f9bb71','be8259'],
 ash:['b87596','945984','d899aa','ac688f'],foundry:['d7a16a','a9705c','ffd184','ce9462'],
 marble:['eae6d5','aaa4bf','ffffec','dbd7d3'],archive:['c27e80','894965','ecac87','b16d77'],
 roots:['97749c','634574','c79cae','896694'],
 relicStaff:['9481be','5f5293','c7b1e1','846fb7'],relicBow:['c38953','935452','ecad63','b37a50'],
 relicSword:['bd6559','873e55','ed9561','af5558'],relicRope:['c478a7','924983','fab1bf','b5679a'],
 relicShroud:['59b29a','377485','9ee6af','54a499'],relicCrown:['ebce92','c39b80','ffe8b3','dfbf8a']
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
   bar(0,y,64,1,1);bar(0,y+1,64,1,2);bar(x,y,1,8,1);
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
   bar(x+2,y+1,13,1,2);bar(x+1,y+2,1,step-4,2);
   bar(x+1,y+1,1,1,1);bar(x+15,y+step-1,1,1,1);
   if(variant===1){bar(x+10,y+step-2,5,1,3);bar(x+13,y+step-3,2,1,3);}
   if(variant===0){bar(x+4,y+3,3,1,2);bar(x+8,y+3,1,1,2);}
   if(!paving){
    bar(x+2,y+14,12,1,3);bar(x+14,y+3,1,11,3);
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
  const [lip,dark,mid,shine]=water?['#b6eb61','#443853','#946051','#94edff']:
   paved?['#fff3c7','#9e806d','#d3b48f','#f6d48c']:
   name==='haul'?['#e8ae62','#ab5d49','#d18848','#ffe78d']:
   name==='fired'?['#f9ad46','#8b3644','#b74740','#ffcd50']:
   witch?['#ffbf99','#aa5884','#dc7980','#ffc89e']:['#d4ef6b','#88c64b','#d9ac52','#ffdf82'];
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
     if(n%5===0)dot(x,y+4,'#643e50',2,4);
     dot(x,y+10,n%6<4?shine:'#2666ac');
    }else{
     dot(x,y,dark);
     dot(x+2*dx,y+2*dy,n%3?shine:'#2864a3');
     if(dx)dot(x-2*dx,y,lip);
    }
   }else if(paved){
    dot(x,y,dy>0?lip:dark);
    if(n%6===0)dot(x+2*dx,y+2*dy,mid);
   }else{
    dot(x,y,n%3?mid:dark);
    if(n%5===0)dot(x+2*dx,y+2*dy,mid);
    if(n%7===1)dot(x+4*dx,y+4*dy,shine);
    if(n%4===0){
     dot(x,y-2,dark);dot(x+2,y-4,lip);
     if(dx)dot(x-2*dx,y-2,lip);
    }
   }
  }
  }finally{c.restore();}
  return true;
 }catch{return false;}
}
