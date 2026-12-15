import {vaultLamp} from './worldtree-vault-details.js?v=vault360';
import {environmentProp} from './worldtree-environment-art.js?v=petal334';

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
   rect(c,x+2,y+2,46,14,p[k]);rect(c,x+4,y,42,18,p[k]);
   rect(c,x+6,y,36,2,p[k+1]+'a6');rect(c,x+2,y+4,2,8,p[k+1]+'a6');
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
    if(i%3===0){
     rect(c,a,top+6,2,height-8,p[4]+'56');
     rect(c,a-2,top+height,6,4,p[3]);rect(c,a,top+height,2,2,p[4]+'91');
    }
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
   const a=[16,12,8,6,4,2,2,0,0,0][j];
   rect(c,x+a,top+j*2,44-2*a,2,p[3]);
   if(j>=3)rect(c,x+a+6,top+j*2,32-2*a,2,p[0]);
  }
  rect(c,x,top+20,44,56,p[3]);rect(c,x+4,top+20,36,56,p[0]);
  rect(c,x+8,top+26,28,48,p[1]);rect(c,x+20,top+14,4,60,p[0]);
  for(const a of [x+10,x+26]){
   rect(c,a,top+28,8,40,p[3]);rect(c,a+2,top+30,4,36,p[4]+'30');
   rect(c,a,top+46,8,4,p[0]);rect(c,a+2,top+30,2,8,p[4]+'44');
  }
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
  c.beginPath();c.roundRect(x-2,y-2,36,50,10);c.fillStyle=p[0];c.fill();
  if(!lip(i,j+1)){
   c.beginPath();c.roundRect(x,y+29,32,14,5);c.fillStyle=p[2];c.fill();
   rect(c,x+3,y+34,26,5,p[3]);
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
    if([a-1,a,a+1].every(roomAbove)){
     c.save();if(secret)c.globalAlpha*=.52;
     environmentProp(c,art,id+'_niche',a*32+16,y);c.restore();
    }
    if(w>=160)for(const at of [i,end-1]){
     if(!roomAbove(at))continue;
     const px=at*32+16;
     pool(c,px,y-12,p[4]);vaultLamp(c,px,y+2,true,.87);
    }
   }
   i=end-1;
  }
 }
}

// Each sanctuary has its own stone border. Keep the relief below the
// brightness of usable switches. It is painted once into the room cache.
const floorSeals={
 staff:'M0 -25Q-6 -14 -19 -7Q-21 0 -10 3Q-9 -6 0 -6Q9 -6 10 3Q21 0 19 -7Q6 -14 0 -25ZM-4 0H4L2 22H-2Z',
 bow:'M-23 -17Q-5 -18 0 -5Q7 -20 23 -17Q9 -14 2 1L23 17Q9 15 0 6Q-6 15 -23 17L-2 1ZM-3 8H3L5 24H-5Z',
 sword:'M0 -26L7 -8Q15 -10 14 -17Q29 4 12 17L4 21Q11 4 1 -1Q-10 10 -4 22C-22 17 -26 1 -19 -11Q-14 0 -11 -2Z',
 rope:'M0 0C-26 -42 -37 6 -6 4L-2 1L-16 21L-8 23L0 7L8 23L16 21L3 1C38 13 27 -41 0 0ZM-5 -3C-19 -18 -25 -1 -5 -3ZM5 -3C19 -18 25 -1 5 -3Z',
 shroud:'M0 -24Q-27 -22 -24 18L-14 12L-8 20L0 14L8 20L15 12L24 18Q27 -22 0 -24ZM-17 -3Q0 -20 17 -3Q0 13 -17 -3ZM0 -10Q-8 -3 0 4Q8 -3 0 -10Z',
 crown:'M-24 -15L-10 -6L0 -22L10 -6L24 -15L18 10H-18ZM-18 14H18V19H-18ZM0 -8L-5 0L0 6L5 0Z'
};
export function vaultInlay(c,map,id){
 const room=map.relicDungeon,open=(x,y)=>map.tiles[y]?.[x]==='.';
 const shadow=colors[id][0]+'28',light='#fff6c934',edge=colors[id][1]+'1b';
 for(let j=0;j<map.tiles.length;j++)for(let i=0;i<map.tiles[j].length;i++){
  if(!open(i,j))continue;
  for(const [dx,dy]of [[0,-1],[1,0],[0,1],[-1,0]]){
   if(open(i+dx,j+dy))continue;
   c.save();c.translate(i*32+16,j*32+16);c.rotate(Math.atan2(dx,-dy));
   rect(c,-16,-16,32,6,edge);rect(c,-16,-11,32,1,shadow);rect(c,-16,-10,32,1,light);
   rect(c,-5,-13,10,1,light);
   c.restore();
  }
 }
 if(!['boss','hall','treasure','ante'].includes(room.part))return;
 const x=400,y=272,t=room.part==='boss'?6:4,r=room.part==='boss'?76:48;
 const floor=new Path2D();
 for(let j=0;j<17;j++)for(let i=0;i<25;i++)if(open(i,j))floor.rect(i*32,j*32,32,32);
 c.save();c.clip(floor);c.translate(x,y);
 c.lineJoin='round';
 for(let q=0;q<4;q++){
  c.rotate(Math.PI/2);
  c.beginPath();c.moveTo(0,-r);c.bezierCurveTo(r*.23,-r*.63,r*.63,-r*.23,r,0);
  c.strokeStyle=shadow;c.lineWidth=4;c.stroke();
  c.translate(1,1);c.strokeStyle=light;c.lineWidth=1.6;c.stroke();c.translate(-1,-1);
  c.beginPath();c.arc(0,-r,5,0,2*Math.PI);c.fillStyle=shadow;c.fill();
  if(id!=='bow'){
   c.beginPath();c.moveTo(3,-r+2);c.lineTo(6,-r+8);c.lineTo(4,-r+10);c.lineTo(9,-r+15);
   c.strokeStyle=shadow;c.lineWidth=1;c.stroke();
  }
 }
 if(id==='bow')for(let i=-4;i<=4;i++){
  const a=r-Math.abs(i)*r/5;
  rect(c,-a-7,i*r/5,15,1.5,light);rect(c,a-13,i*r/5+4,24,1.4,shadow);
 }
 const motif=new Path2D(floorSeals[id]);
 c.scale(t/6,t/6);
 c.translate(0,2);c.fillStyle=light;c.fill(motif,'evenodd');
 c.translate(0,-2);c.fillStyle=shadow;c.fill(motif,'evenodd');
 c.strokeStyle=shadow;c.lineWidth=1.1;c.stroke(motif);
 c.restore();
}

const interiors={
 archiveHall:'archive',letterpress:'archive',firstLeaf:'archive',dispensary:'archive',
 refuge:'timber',bakery:'timber',netiStore:'timber',netiHut:'timber',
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
