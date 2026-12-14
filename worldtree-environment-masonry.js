import {brush} from './worldtree-field-miniatures.js?v=petal334';
import {environmentSprite} from './worldtree-environment-art.js?v=petal334';
import {materialPattern} from './worldtree-environment-tiles.js?v=petal334';

// Connected, pixel-registered masonry. These paints use the existing span and
// threshold geometry; they do not invent extra platforms, doors or collisions.
const stone={edge:'#655774',shade:'#938599',face:'#d2c3b1',light:'#faedce',joint:'#b5a197',cap:'#ecdab7'};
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
 if(profile==='corner'){
  c.save();c.translate(left,top);const b=brush(c);
  b.box(0,0,32,32,3,edge);b.box(3,2,26,28,3,shade);
  b.box(6,5,20,21,2,face,edge,1.2);
  for(const a of [9,15,21])b.box(a,7,2,15,1,light);
  for(const a of [1,21]){
   b.box(1,a,30,8,2,face,edge,1.3);b.box(3,a+1,26,2,1,light);
  }
  c.restore();return;
 }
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
  rect(c,x-1,top-8,11,7,p.edge);rect(c,x,top-10,9,9,p.edge);rect(c,x,top-8,9,7,p.face);rect(c,x+1,top-9,7,2,p.light);rect(c,x+7,top-7,2,6,p.shade);
 }
 return true;
}
export function masonryBridge(c,art,id,left,right,top,height){
 if(!art?.eliasAtlas)return false;
 const w=right-left,bottom=top+height,wood=id!=='southwall',steel=id==='freightCut';
 c.save();const b=brush(c);
 b.box(left-3,top,w+6,height+7,5,'#474567a0');
 if(!wood){
  b.box(left,top,w,height+10,4,stone.shade,stone.edge,1);
  b.box(left,top,w,height,3,materialPattern(c,art,'paving')??stone.face);
  for(let x=left+10;x<right-24;x+=43){
   c.save();c.translate(x,bottom);
   b.path('M0 10C1 -3 25 -3 26 10Z','#285984');
   b.path('M-1 9C1 -5 25 -5 27 9',null,stone.edge,4);
   b.path('M-1 9C1 -5 25 -5 27 9',null,stone.face,2.75);
   b.box(9,-2,8,5,1.6,stone.cap,stone.edge);c.restore();
  }
  for(const y of [top-3,bottom-3]){
   b.box(left-1,y,w+2,5.4,2,stone.cap,stone.edge);
   b.box(left,y+.5,w,1.6,.8,stone.light);
   for(let a=left+18;a<right-9;a+=22)b.box(a,y+.55,.8,4,.38,stone.joint);
   for(const x of [left,right-5]){
    b.box(x-2,y-4,9,9,2.7,stone.face,stone.edge);
    b.oval(x+2.5,y-4,5.5,3.2,stone.cap,stone.edge,.88);
    b.oval(x+1,y-5,3,1,stone.light);
   }
  }
 }else if(!steel){
  b.box(left,top,w,height+3,3,'#815052','#623e4b');
  for(let x=left+1,i=0;x+4<right;x+=9,i++){
   b.box(x,top,8.4,height,1.6,i%3?'#df9c61':'#d58b53','#8d5150',.68);
   b.box(x+1,top+2,1,height-4,.5,'#ffd688');
   b.box(x+4,top+7,1,i%2?8:13,.5,'#b56c4b');
   for(const y of [top+3,bottom-4])b.oval(x+4,y,.96,.9,'#7d4a48');
  }
  for(const y of [top-1,bottom-1]){
   for(let x=left+2;x<right;x+=28){
    if(x+28<right){
     c.save();c.translate(x,y);
     b.path('M0 -4Q14 2 28 -4',null,'#723e43',2.7);
     b.path('M0 -4Q14 2 28 -4',null,'#faca7e',1.25);c.restore();
    }
    b.box(x-2.4,y-6,5.8,11,2,'#a15d45','#6a3846');
    b.oval(x+.5,y-6,3.4,2.3,'#ffda96','#6a3846');
   }
  }
 }else{
  const p=['#615e7b','#94a4b7','#c3dad9','#453a50'];
  rect(c,left,top,w,height,p[0]);
  for(let x=left+1,i=0;x<right;x+=16,i++){
   const board=Math.min(14,right-x);rect(c,x,top+1,board,height-2,p[1]);rect(c,x,top+1,1,height-2,p[2]);
   if(board>=7){
    for(const row of [top+10,bottom-18]){
     rect(c,x+2,row,board-4,8,p[0]);rect(c,x+2,row,board-6,6,'#7282a1');
     rect(c,x+2,row+8,board-4,2,p[2]);
    }
    rect(c,x+2,top+26,board-4,8,'#737f9e');
    for(const a of [2,8])rect(c,x+a,top+28,4,4,p[2]);
   }
   for(const y of [top+3,bottom-5])rect(c,x+2,y,2,2,p[3]);
  }
  for(const y of [top-2,bottom-2]){
   rect(c,left,y,w,3,p[3]);rect(c,left,y,w,1,p[2]);
   for(let x=left+2;x<right;x+=28){rect(c,x,y-4,4,9,p[0]);rect(c,x,y-5,4,2,p[2]);}
  }
 }
 c.restore();return true;
}
