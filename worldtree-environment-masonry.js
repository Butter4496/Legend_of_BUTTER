import {environmentSprite} from './worldtree-environment-art.js?v=pixel328';
import {materialPattern} from './worldtree-environment-tiles.js?v=pixel328';

// Connected, pixel-registered masonry. These paints use the existing span and
// threshold geometry; they do not invent extra platforms, doors or collisions.
const stone={edge:'#493d59',shade:'#857994',face:'#cebdad',light:'#fff4cc',joint:'#aa9293',cap:'#eddaac'};
const chapel={edge:'#53675f',shade:'#849587',face:'#b5c3a8',light:'#e4e4bd',joint:'#98aa93',cap:'#cbd4b1'};
const temples={
 staff:['#454153','#706580','#a190a6','#c4b5be'],bow:['#4d433f','#85694f','#b38c60','#dec08b'],
 sword:['#46323b','#7b5656','#a77b68','#d1aa84'],rope:['#45384d','#7b617c','#a8899a','#ceb0b7'],
 shroud:['#344b4a','#567d73','#87a08c','#bdd0a9'],crown:['#5b4b50','#9f8874','#cdb992','#efdcaf']
};
const rect=(c,x,y,w,h,col)=>{c.fillStyle=col;c.fillRect(Math.round(x),Math.round(y),Math.round(w),Math.round(h));};
export function templeWall(c,map,x,y,id,art){
 const [edge,shade,face,light]=temples[id],left=x*32,top=y*32;
 const open=(a,b)=>map.tiles[b]?.[a]==='.';
 const leftOpen=open(x-1,y),rightOpen=open(x+1,y),north=open(x,y-1),south=open(x,y+1);
 const beside=leftOpen||rightOpen;
 if(!north&&!south&&!beside)return;
 const profile=beside&&(north||south)?'corner':south?(x%3===0?'trim':'wall'):north?'sill':'jamb';
 if(art?.eliasAtlas){
  c.save();
  if(leftOpen&&!rightOpen&&profile==='jamb'){c.translate(2*left+32,0);c.scale(-1,1);}
  const drawn=environmentSprite(c,art,'regional',id+'_'+profile,left+16,top+32);
  c.restore();
  if(drawn)return;
 }
 rect(c,left,top,32,32,edge);rect(c,left,top+1,32,25,shade);
 rect(c,left,top+3,32,18,face);rect(c,left,top+2,32,2,light);
 rect(c,left,top+13,32,1,shade);
 for(const [dx,dy]of [[(x%2)*16,4],[(1-x%2)*16,14]]){rect(c,left+dx,top+dy,1,8,shade);rect(c,left+dx+2,top+dy+1,11,1,light);}
 rect(c,left,top+24,32,3,shade);rect(c,left,top+27,32,2,edge);
 if(open(x,y+1)){
  rect(c,left,top+29,32,2,light);rect(c,left,top+31,32,1,edge);
  if(x%4===1){rect(c,left+12,top+5,7,22,edge);rect(c,left+13,top+4,5,21,shade);rect(c,left+13,top+4,5,2,light);}
 }
 if(open(x-1,y)){rect(c,left,top+2,2,30,light);rect(c,left+2,top+4,1,28,edge);}
 if(open(x+1,y)){rect(c,left+29,top+4,3,28,edge);rect(c,left+29,top+2,3,2,light);}
}
export function masonryWall(c,art,left,right,feet,{sacred=false,height=32,battlements=true}={}){
 if(!art?.eliasAtlas)return false;
 const p=sacred?chapel:stone,w=right-left,top=feet-height;
 rect(c,left-1,top-2,w+2,height+6,p.edge);rect(c,left,top,w,height,p.face);
 for(let row=0,y=top+4;y<feet-4;y+=9,row++){
  rect(c,left,y,w,1,p.joint);
  for(let x=left+(row%2?11:0);x<right;x+=25){rect(c,x,y+1,1,8,p.joint);if(x+3<right)rect(c,x+2,y+2,Math.min(14,right-x-3),1,p.light);}
 }
 rect(c,left,feet-4,w,4,p.shade);rect(c,left,feet,w,2,p.edge);
 rect(c,left-2,top-3,w+4,6,p.shade);rect(c,left-2,top-3,w+4,2,p.light);rect(c,left,top-1,w,2,p.cap);
 if(battlements)for(let x=left+5;x<right-10;x+=22){
  rect(c,x-1,top-10,11,9,p.edge);rect(c,x,top-9,9,8,p.face);rect(c,x,top-9,9,2,p.light);rect(c,x+7,top-7,2,6,p.shade);
 }
 return true;
}
export function masonryBridge(c,art,id,left,right,top,height){
 if(!art?.eliasAtlas)return false;
 const w=right-left,bottom=top+height,wood=id!=='southwall',steel=id==='freightCut';
 rect(c,left-3,top,w+6,height+7,'#33355a');
 if(!wood){
  rect(c,left,top,w,height,materialPattern(c,art,'paving')??stone.face);
  rect(c,left,bottom,w,10,stone.shade);rect(c,left,bottom,w,2,stone.light);
  for(let x=left+10;x<right-24;x+=43){
   c.beginPath();c.moveTo(x,bottom+11);c.lineTo(x+1,bottom+7);c.lineTo(x+6,bottom+2);c.lineTo(x+18,bottom+2);c.lineTo(x+25,bottom+7);c.lineTo(x+26,bottom+11);c.closePath();c.fillStyle='#214774';c.fill();
   rect(c,x+6,bottom+1,12,2,stone.cap);rect(c,x+1,bottom+5,4,3,stone.face);rect(c,x+20,bottom+5,4,3,stone.face);
  }
  for(const y of [top-3,bottom-3]){
   rect(c,left-1,y,w+2,5,stone.edge);rect(c,left,y,w,2,stone.light);rect(c,left,y+2,w,2,stone.cap);
   for(const x of [left,right-5]){rect(c,x-2,y-4,9,8,stone.shade);rect(c,x-2,y-5,9,3,stone.light);}
  }
 }else{
  const p=steel?['#545476','#8c9fb5','#bde0db','#302841']:['#80434a','#cf7b43','#ffd27a','#49304a'];
  rect(c,left,top,w,height,p[0]);
  for(let x=left+1,i=0;x<right;x+=steel?16:9,i++){
   const board=Math.min(steel?14:7,right-x);rect(c,x,top+1,board,height-2,p[1]);rect(c,x,top+1,1,height-2,p[2]);
   if(steel){
    for(const row of [top+10,bottom-18]){
     rect(c,x+2,row,board-4,8,p[0]);rect(c,x+2,row,board-6,6,'#7282a1');
     rect(c,x+2,row+8,board-4,2,p[2]);
    }
    rect(c,x+2,top+26,board-4,8,'#737f9e');
    for(const a of [2,8])rect(c,x+a,top+28,4,4,p[2]);
   }else if(i%3===1)rect(c,x+3,top+9,1,Math.max(1,height-17),p[0]);
   for(const y of [top+3,bottom-5])rect(c,x+2,y,2,2,p[3]);
  }
  for(const y of [top-2,bottom-2]){
   rect(c,left,y,w,3,p[3]);rect(c,left,y,w,1,p[2]);
   for(let x=left+2;x<right;x+=28){rect(c,x,y-4,4,9,p[0]);rect(c,x,y-5,4,2,p[2]);}
  }
 }
 return true;
}
