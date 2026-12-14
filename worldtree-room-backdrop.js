import {environmentProp} from './worldtree-environment-art.js?v=apple322';

// Four values for distant masonry, plus the local reflected light. These are
// deliberately darker than the outlines of the playable floor.
const colors={
 staff:['#1d1933','#26203e','#30294a','#403261','#ac8dea'],
 bow:['#26182d','#322036','#402b3d','#5a3640','#ffbb59'],
 sword:['#25172c','#341a30','#46213a','#672839','#ff8240'],
 rope:['#241731','#301b3c','#40234a','#5b305b','#ec78bf'],
 shroud:['#112437','#142e40','#193b4b','#21505c','#53d2c1'],
 crown:['#22203b','#2c284e','#383460','#4b4070','#ffd77d'],
 palace:['#282449','#322f5a','#3b3d6a','#525383','#9de5ef'],
 archive:['#251b36','#30213e','#432c4b','#553251','#ffaa56'],
 timber:['#241b31','#342037','#45283c','#593447','#ffa252'],
 shaft:['#19192f','#21213d','#2f2e52','#45436b','#7bcfdb']
};
function rect(c,x,y,w,h,col){c.fillStyle=col;c.fillRect(x,y,w,h);}
function mix(x,y){
 let n=Math.imul(x+721,374761393)^Math.imul(y+151,668265263);
 n=Math.imul(n^(n>>>13),1274126177);return(n^(n>>>16))>>>0;
}
export function masonryDepth(c,id){
 const p=colors[id],wood=id==='timber'||id==='bow';
 rect(c,0,0,800,544,p[0]);
 for(let j=0;j<28;j++){
  const y=j*20,offset=j%2?24:0;
  for(let i=-1;i<17;i++){
   const n=mix(i,j),x=i*48+offset,k=n%8===0?2:1;
   rect(c,x+2,y+2,46,16,p[k]);rect(c,x+4,y,42,18,p[k]);
   rect(c,x+4,y,40,2,p[k+1]);rect(c,x+2,y+2,2,10,p[k+1]);
   if(n&1)rect(c,x+12,y+14,18,2,p[0]+'60');
   if(n%5===1){rect(c,x+10,y+4,10,2,p[2]);rect(c,x+8,y+6,4,2,p[2]);}
  }
 }
 if(wood)for(let x=22;x<800;x+=126){
  rect(c,x,0,22,544,p[0]);rect(c,x+4,0,12,544,p[2]);rect(c,x+6,0,2,544,p[3]);
  for(let y=44;y<544;y+=142){rect(c,x-2,y,24,12,p[0]);rect(c,x,y,20,6,p[3]);rect(c,x+8,y+2,4,4,p[1]);}
 }
 // The recesses live entirely in the backdrop, with no collision silhouettes.
 for(let x=52;x<800;x+=142)for(let y=40;y<544;y+=174){
  if(mix(x,y)%3===1)continue;
  const top=y+(mix(x,y)%4)*10;
  if(id==='shroud'||id==='sword'){
   // Old channels in the forge, trailing moss in the drowned vaults.
   for(let i=0;i<6;i++){
    const a=x+i*6,r=mix(a,y),height=16+2*(r%24);
    rect(c,a,top,4,height,p[0]);rect(c,a+2,top,2,height-4,p[2]);
    if(i%2)rect(c,a-2,top+height-6,4,4,p[3]);
   }
   continue;
  }
  if(wood||id==='archive'){
   rect(c,x-2,top,62,68,p[0]);
   for(let row=0;row<3;row++){
    const bottom=top+20+row*22;
    rect(c,x,bottom,58,2,p[3]);
    for(let i=0;i<7;i++){
     const h=10+mix(i,row+y)%4*2,a=x+i*8+2;
     rect(c,a,bottom-h,6,h,p[1+i%2]);rect(c,a,bottom-h+2,6,2,p[3]);
    }
   }
   continue;
  }
  for(let j=0;j<10;j++){
   const a=20-j*2;
   rect(c,x+a,top+j*2,44-2*a,2,p[3]);
   if(j>=3)rect(c,x+a+6,top+j*2,32-2*a,2,p[0]);
  }
  rect(c,x,top+20,44,56,p[3]);rect(c,x+4,top+20,36,56,p[0]);
  rect(c,x+8,top+26,28,48,p[1]);rect(c,x+20,top+14,4,60,p[0]);
  rect(c,x-4,top+76,52,6,p[0]);rect(c,x-2,top+76,48,2,p[3]);
 }
}
function pool(c,x,y,light){
 for(const r of [36,26,14]){
  for(let i=-r;i<=r;i+=2){
   const a=2*Math.round(Math.sqrt(r*r-i*i)/2);
   rect(c,x-a,y+i,a*2,2,light+'12');
  }
 }
}
// The room outline, including concave corners, comes from the live tiles.
// Shadows/raised ornaments are behind the walls, never painted over devices.
export function vaultDepth(c,map,art,id,secret=false){
 masonryDepth(c,id);
 const p=colors[id],open=(x,y)=>map.tiles[y]?.[x]==='.',gap=secret?0:1;
 const lip=(x,y)=>open(x,y)||(!secret&&(open(x+1,y)||open(x-1,y)||open(x,y+1)||open(x,y-1)));
 for(const [j,row] of map.tiles.entries())for(let i=0;i<row.length;i++){
  if(!lip(i,j))continue;
  const x=i*32,y=j*32;
  rect(c,x-4,y-4,42,54,p[0]);
  if(!lip(i,j+1)){
   rect(c,x,y+32,32,12,p[2]);rect(c,x+2,y+34,28,6,p[3]);
   rect(c,x+4,y+36,10,2,p[2]);rect(c,x,y+44,32,2,p[1]);
  }
 }
 for(let j=1;j<map.tiles.length;j++){
  for(let i=0;i<map.tiles[j].length;i++){
   if(!open(i,j)||open(i,j-1))continue;
   let end=i+1;
   while(open(end,j)&&!open(end,j-1))end++;
   const x=i*32,y=(j-gap)*32,w=(end-i)*32;
   const roomAbove=(a)=>!lip(a,j-gap-1)&&!lip(a,j-gap-2);
   if(w>=96){
    for(let dx=0;dx<w;dx+=32){
     if(!roomAbove(i+dx/32))continue;
     rect(c,x+dx,y-16,32,16,p[0]);rect(c,x+dx,y-14,30,10,p[3]);rect(c,x+dx,y-12,28,8,p[2]);
     rect(c,x+dx+6,y-10,16,2,p[1]);
    }
    const a=i+Math.floor((end-i-1)/2);
    if([a-1,a,a+1].every(roomAbove))environmentProp(c,art,id+'_niche',a*32+16,y);
    if(w>=160)for(const at of [i,end-1]){
     if(!roomAbove(at))continue;
     const px=at*32+16;
     pool(c,px,y-12,p[4]);environmentProp(c,art,'goldLantern',px,y+2,.73);
    }
   }
   i=end-1;
  }
 }
}

// Inlaid, flush stonework. It uses the room tint, no item silhouette or
// lit trigger colour. Keep the mechanism and battle layers above it.
export function vaultInlay(c,map,id,art){
 const room=map.relicDungeon,open=(x,y)=>map.tiles[y]?.[x]==='.';
 const p=colors[id];
 const wide=room.part==='boss'||room.part==='hall';
 if(!wide&&room.part!=='treasure')return;
 const floor=new Path2D();
 for(let y=0;y<17;y++)for(let x=0;x<25;x++)if(open(x,y))floor.rect(x*32,y*32,32,32);
 c.save();c.clip(floor);
 const x=400,y=272,r=room.part==='boss'?96:room.part==='hall'?64:48;
 // Fragmented corners, deliberately flat and low contrast. No circle or
 // outline suggesting a hit box, target or timing cue.
 for(const sx of [-1,1])for(const sy of [-1,1]){
  c.save();c.translate(x,y);c.scale(sx,sy);
  rect(c,0,0,r,r,p[0]+'0f');
  for(let a=0;a<r;a+=16){
   rect(c,a,r-6,12,2,p[0]+'38');rect(c,r-6,a,2,12,p[0]+'38');
   rect(c,a,r-4,12,2,'#fff6c846');rect(c,r-4,a,2,12,'#fff6c846');
  }
  rect(c,r-20,r-20,16,16,p[0]+'39');
  rect(c,r-18,r-18,12,12,'#ffe7ad36');rect(c,r-14,r-14,4,4,p[0]+'45');
  c.restore();
 }
 c.globalAlpha=.16;
 environmentProp(c,art,id+'_trim',x,y+18,1.12);
 c.restore();
}

const interiors={
 archiveHall:'archive',letterpress:'archive',firstLeaf:'archive',dispensary:'archive',
 bakery:'timber',netiStore:'timber',netiHut:'timber',
 throneHall:'palace',sunPorch:'palace',nave:'palace',
 stackroom:'rope',witchCourt:'rope',loomhouse:'shroud'
};
// Tall viewports can see beyond the cached room. Retain only the last visible
// backing tile and keep the joints registered to the room origin.
const depthWidth=400,depthHeight=272;
export const DEPTH_BACKING_BYTES=depthWidth*depthHeight*4;
export function roomBackdrop(){
 let pattern,theme;
 return (c,map,x,y,w,h)=>{
  if(x>=0&&y>=0&&x+w<=800&&y+h<=544)return;
  const id=map.relicDungeon?.id??map.secret??interiors[map.id];
  if(!colors[id])return;
  if(id!==theme){
   const tile=document.createElement('canvas');tile.width=depthWidth;tile.height=depthHeight;
   const q=tile.getContext('2d');q.scale(.5,.5);masonryDepth(q,id);
   pattern=c.createPattern(tile,'repeat');
   if(!pattern)return;
   pattern.setTransform({a:2,d:2});theme=id;
  }
  c.fillStyle=pattern;c.fillRect(x,y,w,h);
 };
}
