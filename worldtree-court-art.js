import {focusFacet,lightRay as courtRayInAir,litPane,paneColors,lightResponse} from './worldtree-crown-fx.js?v=ink368';
export {courtRayInAir};
import {facetInlay} from './worldtree-expedition-art.js?v=grove367';
import {brush} from './worldtree-field-miniatures.js?v=petal334';
import {drawVerges} from './worldtree-verges.js?v=gather341';
import {masonryDepth} from './worldtree-room-backdrop.js?v=bloom337';
import {environmentScenery} from './worldtree-environment-art.js?v=petal334';
import {materialFill,materialPattern} from './worldtree-environment-tiles.js?v=petal334';
import {drawWorldObject,OBJECT_EDGE} from './worldtree-object-ink.js?v=round333';
import {rect,polygon,stroke,sample,banks,bankRim,craft,sideDoor} from './worldtree-fieldcraft-art.js?v=bloom337';
import {erpin,twinkle} from './worldtree-journey-scenery.js?v=gather341';
import {GLASS_RAIL,carriageX} from './worldtree-glass.js?v=reflect247';
import {DIRECTIONS} from './worldtree-world.js?v=relic23';
import {WINDOWS,windowLive} from './worldtree-crown.js?v=dungeons293';
import {crownReturnReady} from './worldtree-crown-return.js?v=weave339';

const T=32,TAU=2*Math.PI,px=p=>[(p.x+.5)*T,(p.y+.5)*T];
const names='tree throne font socket fountain pane column table altar seat rose lyre glassCart leafWindow seedWindow crest'.split(' ');
const rooms=new Set(['palaceGarden','throneHall','sunPorch','nave']);
export const courtScene=id=>rooms.has(id);
// The Queen stands on the lower step. Leave a plain field of velvet behind
// her eyes, even with the crown on, and echo the crest above the town gate.
function royalSeat(c,x,y,k){
 c.save();c.translate(x,y);c.scale(k,k);
 const b=brush(c),rim='#673e50',deep='#ac5845',gold='#ffc46c',lit='#fff1ac';
 b.oval(0,0,33,5,'#54244138');
 b.path('M-22-9L-24-51C-26-70-14-80 0-80C14-80 26-70 24-51L22-9Z','#bb6742',rim,1.5);
 b.path('M-22-12L-22-54C-23-69-13-78 0-78C13-78 23-69 22-54L21-12Z',gold);
 b.path('M-19-10L-19-55Q-20-72 0-75Q20-72 19-55L19-10Z','#9f3455',rim,1.18);
 b.path('M-16-16L-16-55Q-16-69 0-71Q16-69 16-55L16-16Z','#d94858');
 b.path('M-14-62L0-51L14-62M-16-44L0-56L16-44M-16-40L0-51L16-40',null,'#bc374b',.8);
 b.path('M-12-63Q-7-69 5-68M-17-56Q-17-60-15-61',null,'#ff7a6d',1.25);
 for(const [a,h] of [[0,-52],[-12,-42],[12,-42]]){
  b.oval(a,h,1.7,1.8,'#a63449');b.oval(a,h-.6,1.1,1.05,lit);
 }
 b.box(-24,-16,48,12,4,'#c27046',rim,1.35);b.box(-24,-13,48,6,2.8,gold,deep);
 b.box(-22,-22,44,11,4.5,'#ad3552',rim,1.15);
 b.path('M-19-17Q-19-22-11-21H16Q21-21 19-17Q2-15-19-17Z','#ef6266');
 for(const side of [-1,1]){
  c.save();c.scale(side,1);
  b.path('M20-32L25-39L28-33L27-6Q31 2 24 1H18Q16-3 20-7Z','#c97244',rim,1.32);
  b.path('M21-27L25-26V-8Q21-7 21-10Z',gold);
  b.box(17,-6,12,5,2.4,gold,deep,1);b.box(18,-5,7,1.5,.75,lit);
  b.path('M14-30Q12-36 20-39Q23-45 27-40L31-35Q33-29 28-27L22-26Z',gold,rim,1.35);
  b.path('M18-32Q23-36 23-39L27-35L24-30Z',lit);
  b.path('M20-45Q21-57 20-62',null,lit,1.6);
  b.path('M21-25L23-23L21-20L19-23Z','#5cafa2',rim);
  c.restore();
 }
 b.path('M-10-74L-14-85L-6-81L0-89L6-81L14-85L10-74Q0-78-10-74Z',gold,rim,1.4);
 b.path('M-10-84L-6-81L-1-87M6-80L11-83',null,lit,1.3);
 b.path('M-4-81L0-86L4-81L0-77Z','#50aca5','#975552',.93);
 b.path('M-10-75Q0-78 10-75',null,deep,1.8);
 b.oval(-.9,-82,1,1.3,'#defbd9');c.restore();
}
function palaceRoses(c,x,y,k){
 c.save();c.translate(x,y);c.scale(k,k);
 const b=brush(c),edge='#754452';
 b.oval(0,0,14,3,'#6a405139');
 b.path('M-10-14L-8-2Q-7 1 0 1Q7 1 8-2L10-14Z','#cc804d',edge,1.13);
 b.path('M-8-11L-6-2Q-4 0 3-1L6-11Z','#ffe3a0');
 b.path('M-3-6L0-10L3-6L0-3Z','#bb6a49');
 b.box(-12,-15,24,5,2.3,'#e8a557',edge,1.24);b.box(-10,-14,16,1.3,.65,'#fff2be');
 b.path('M-9-13Q-18-13-16-22Q-14-25-10-24Q-11-32-1-28Q8-34 11-25Q19-21 15-16Q13-12 8-13Q3-10 0-15Q-6-10-9-13Z','#416d55','#474253',1.23);
 b.path('M-13-20Q-10-19-11-15Q-14-16-13-20M-5-16Q-9-16-8-20Q-3-20-5-16M8-16Q8-21 13-21Q13-16 8-16M6-26Q8-33 13-30Q12-25 6-26','#9dcd67');
 for(const [u,v,r]of [[-8,-21,.85],[7.7,-22,.92],[-1,-28,1]]){
  c.save();c.translate(u,v);c.scale(r,r);
  b.path('M-5 2Q-9-3-4-5Q0-10 4-5Q9-4 6 2Q4 8-2 6Q-6 6-5 2Z','#d84360','#803855',1.15);
  b.path('M-3 4Q-8-1-3-4Q1-7 4-3Q6-1 3 1Q0 4-2 1Q-2-1 1-1M3 1Q4 4 2 5',null,'#ff9c8c',1.45);
  b.oval(-2.2,-3,1.9,1.05,'#fff0c4',null,0,-.48);
  c.restore();
 }
 c.restore();
}
export function courtPiece(c,art,key,x,y,scale=1){
 if(key==='throne')return royalSeat(c,x,y,scale);
 if(key==='rose')return palaceRoses(c,x,y,scale);
 if(key==='tree'&&environmentScenery(c,art,'alder',x,y,scale))return;
 if(environmentScenery(c,art,key==='table'?'teaTable':key,x,y,scale))return;
 const i=names.indexOf(key),size=Math.round(128*scale);
 drawWorldObject(c,art.court,i%4*128,Math.floor(i/4)*128,128,128,Math.round(x-size/2),Math.round(y-110*scale),size,size);
}
function columnOpacity(p,x,y,scale){
 if(!p||p.y>=(y-27)/T)return 1;
 // The unchanged 128px source cell has visible bounds (47,33)-(83,114).
 // Compare its painted shaft with Butter's interpolated head/body, not an
 // entire transparent atlas cell or just the tile occupied by her feet.
 const size=Math.round(128*scale),left=Math.round(x-size/2),top=Math.round(y-110*scale);
 const hx=(p.x+.5)*T,hy=(p.y+.88)*T;
 const w=Math.max(0,Math.min(hx+15,left+83/128*size)-Math.max(hx-15,left+47/128*size));
 const h=Math.max(0,Math.min(hy-10,top+114/128*size)-Math.max(hy-44,top+33/128*size));
 return 1-.78*Math.min(1,w*h/(30*34*.5));
}
const treeBands=[[43,99],[31,111],[23,117],[14,128],[5,128],[3,127],[2,127],[5,124],[19,115],[49,89],[50,74],[48,79],[34,95],[28,102]];
function treeOpacity(p,o,x,y,scale){
 if(!p||p.y>=o.y)return 1;
 // Eight-source-pixel bands follow the original tree's alpha>=64 outline,
 // including its narrow upper corners. The canopy reaches the outer paving.
 // Follow the interpolated head/body instead of a fixed tile-distance switch.
 const size=Math.round(128*scale),left=Math.round(x-size/2),top=Math.round(y-110*scale);
 const hx=(p.x+.5)*T,hy=(p.y+.88)*T,k=size/128;let overlap=0;
 for(let i=0;i<treeBands.length;i++){
  const [a,b]=treeBands[i];
  const w=Math.max(0,Math.min(hx+15,left+b*k)-Math.max(hx-15,left+a*k));
  const h=Math.max(0,Math.min(hy-10,top+(i+1)*8*k)-Math.max(hy-44,top+i*8*k));
  overlap+=w*h;
 }
 return 1-.78*Math.min(1,overlap/(30*34*.5));
}
function ellipse(c,x,y,rx,ry,fill,edge){
 c.beginPath();c.ellipse(x,y,rx,ry,0,0,TAU);c.fillStyle=fill;c.fill();
 if(edge){c.strokeStyle=edge;c.lineWidth=OBJECT_EDGE;c.lineJoin='round';c.stroke();}
}
function diamond(c,x,y,w,h,fill,edge){polygon(c,[[x,y-h],[x+w,y],[x,y+h],[x-w,y]],fill,edge);}
function leaf(c,x,y,dx,dy,fill){
 polygon(c,[[x,y],[x+dx*.44-dy*.21,y+dy*.44+dx*.21],[x+dx,y+dy],[x+dx*.62+dy*.18,y+dy*.62-dx*.18]],fill);
}
const marble={dark:'#757983',rock:'#a5a8a7',lip:'#d9d6c7'};
function flagstones(c,clip,light=false,art={}){
 c.save();c.clip(clip);rect(c,0,0,800,544,light?'#d3d2c9':'#d0cdbc');
 const material=materialFill(c,art,'marble');
 const rows=[0,18,39,55,78];if(!material)for(let base=-4;base<544;base+=78)for(let r=0;r<4;r++){
  const y=base+rows[r],h=rows[r+1]-rows[r],offset=(Math.floor((base+4)/78)*11+r*17)%43;
  for(let x=-48+offset;x<803;x+=45){
   const k=sample(x,y);polygon(c,[[x+2,y+1],[x+42,y],[x+44,y+2],[x+43,y+h-2],[x+6,y+h-1],[x+1,y+h-3]],light?['#dbd8cd','#d4d4ca','#d5d5cb','#d2d2c9'][k%4]:['#d6d0bd','#d1ccb8','#d9d4c4','#ceccb9'][k%4]);
   if(k%4===1)stroke(c,[[x+8,y+2],[x+17,y+1],[x+25,y+2]],'#e2decc');
   if(k%7===0)stroke(c,[[x+27,y+h-1],[x+31,y+h-4],[x+34,y+h-4],[x+36,y+h-6]],light?'#c0c3bb':'#c2bdab');
  }
 }
 c.restore();
}
function arch(c,x,base,width,height){
 const L=x-width/2,R=x+width/2,top=base-height;
 polygon(c,[[L-5,base],[L-5,top+19],[L+1,top+11],[x-8,top+5],[x,top-3],[x+9,top+5],[R,top+13],[R+5,top+23],[R+5,base]],'#c7bdd0','#544263');
 polygon(c,[[L,base],[L,top+22],[L+5,top+14],[x,top+3],[R-6,top+13],[R,top+23],[R,base]],'#564866');
 stroke(c,[[L-4,top+24],[L+1,top+15],[x,top],[R-1,top+15],[R+4,top+23]],'#e0dcca',2);
 for(const side of [-1,1]){
  const xx=x+side*(width/2+2);rect(c,xx-4,base-5,8,4,'#c4c5b8');rect(c,xx-4,top+23,8,3,'#d3d2bf');
 }
}
function galleryWall(c,art,x,y,w,h,spacing=74){
 rect(c,x,y,w,h,'#b1aed1');rect(c,x,y+3,w,3,'#fff0cf');
 for(let yy=y+13;yy<y+h-4;yy+=13){
  stroke(c,[[x,yy],[x+w,yy]],yy%2?'#ccc9df':'#9187a0');
  for(let xx=x+((yy-y)%3)*13+6;xx<x+w;xx+=44)rect(c,xx,yy-8,1,8,'#938ba7');
 }
 rect(c,x,y+h-9,w,9,'#6e6389');rect(c,x,y+h-10,w,2,'#ffe8be');
 for(let xx=x+spacing/2,i=0;xx<x+w-6;xx+=spacing,i++){
  stainedGlass(c,art,xx,y+h-7,Math.min(1.04,(h-6)/105),i,spacing,h);
 }
}
function stainedGlass(c,art,x,y,k,index,spacing,h){
 c.save();const b=brush(c);
 if(index>0&&index%3===0){
  const a=x-spacing/2;
  b.box(a-6,y-h+9,12,h-5,2,'#d4cbe0','#706285',1.4);
  b.box(a-4,y-h+11,4,h-10,2,'#fff3d6');
  for(const v of [y-h+6,y-5])b.box(a-9,v,18,8,2,'#eabab0','#69537f');
 }
 if(Math.abs(x-400)>85&&index%3!==1)c.globalAlpha*=.72;
 courtPiece(c,art,'pane',x,y,k);
 c.restore();
}
function grass(c){
 rect(c,0,0,800,544,'#9cac87');
 for(let y=3;y<544;y+=16)for(let x=3;x<800;x+=23){
  const k=sample(x,y),xx=x+k%11,yy=y+(k>>>6)%8;if(k%4===0)continue;
  if(k%3===0)polygon(c,[[xx-6,yy],[xx-4,yy-3],[xx,yy-3],[xx+3,yy-5],[xx+8,yy-4],[xx+11,yy-1],[xx+6,yy+1],[xx+2,yy+1],[xx-1,yy+3]],'#a5b48e');
  else stroke(c,[[xx,yy],[xx+2,yy-1],[xx+5,yy-1]],'#8c9f7f');
 }
}
function lanternRail(c,x,y,w){
 for(let a=x;a<x+w;a+=26){
  stroke(c,[[a,y-4],[a+9,y-1],[a+18,y-1],[a+26,y-5]],'#c8baa1',1);
  rect(c,a-2,y-8,4,11,'#899691');ellipse(c,a,y-8,3,2,'#cfbd91');
 }
}
function eastCloister(c){
 // The northern wall stands just beyond the walkable lip. The return wall
 // contains the chapel door; the two pieces of glass belong to this gallery.
 const left=639,right=742,base=259;
 c.save();const b=brush(c);
 b.box(left-2,208,right-left+6,base-208,3,'#d7cad4','#64587b',1.6);
 for(let y=220;y<base;y+=12){
  stroke(c,[[left,y],[right,y]],'#b2a2b7');
  for(let x=left+7+(y%7)*3;x<right;x+=25)rect(c,x,y-10,1,10,'#b2a2b7');
 }
 b.box(left-2,211,109,11,2,'#583c755f');
 b.box(left-2,250,110,10,3,'#8b7498','#584673',1.4);
 b.path('M628 216Q649 202 665 194L730 192L754 210Q709 220 628 216Z','#8375a2','#554870',1.6);
 for(let i=0;i<6;i++)b.path('M'+(663+i*13)+' 196l'+(i*5-19)+' 16',null,'#b6acd0',2);
 b.path('M630 215Q694 219 753 210M641 251H743',null,'#ffe8bc',2.5);
 c.restore();
 // The north and south stretches end on opposite sides of the chapel threshold.
 for(const [top,bottom] of [[254,287],[325,371]]){
  polygon(c,[[732,top],[745,top-9],[748,bottom-9],[737,bottom+2],[732,bottom]],'#9daaa0','#88988f');
  for(let y=top+5;y<bottom;y+=12)stroke(c,[[736,y],[746,y-6]],'#b9c3b0');
  stroke(c,[[733,bottom],[734,top+1],[745,top-7]],'#d3d6bf',3);
 }
 // Shallow rebates below each opening support the stained-glass sills.
 for(const [x,y] of [[656,269],[725,354]]){
  polygon(c,[[x-21,y+3],[x-18,y-18],[x-13,y-25],[x,y-32],[x+14,y-25],[x+21,y-16],[x+23,y+3]],'#aab4a7','#92a292');
  stroke(c,[[x-21,y+3],[x+23,y+3]],'#d5d4ba',3);
 }
 for(const [x,y] of [[649,212],[654,215],[705,209],[730,221],[743,269]]){
  stroke(c,[[x-1,y-3],[x+3,y+4],[x+2,y+9]],'#899a84');
  leaf(c,x+1,y+3,-4,3,'#9daf8e');leaf(c,x+3,y+5,5,1,'#929f81');
 }
}
function royalGarden(c,map,art){
 if(!materialFill(c,art,'grass'))grass(c);
 galleryWall(c,art,33,19,727,91);
 // Formal plantings follow the colonnade. Leave a gap below the stained glass.
 for(const [a,b,sc] of [[76,171,.72],[721,171,.72],[80,442,.83],[717,442,.83]]){
  ellipse(c,a,b+1,39,13,'#769b58');ellipse(c,a,b-1,38,12,'#f3daa2');
  ellipse(c,a,b-2,34,10,'#699a49');
  courtPiece(c,art,'tree',a,b,sc);
  for(const d of [-1,1])craft(c,art,'daisy',a+d*22,b+4,.5);
 }
 const land=(x,y)=>map.tiles[y]?.[x]==='.';
 const frame=banks(c,map,land,marble,4,map.exits.filter(e=>e.face==='down'));
 flagstones(c,frame.clip,false,art);bankRim(c,frame,'#e2dcc6');eastCloister(c);
 drawVerges(c,map,art);
 // The old tree sits in a raised oval of turf, as in the original inner court.
 const x=368,y=254;ellipse(c,x,y+6,83,35,'#9a9d8e');ellipse(c,x,y+1,84,34,'#e1d9bb','#a5a894');
 ellipse(c,x,y-1,77,29,'#79bd55','#b4bd97');ellipse(c,x-4,y-6,64,21,'#a3db58');
 for(let i=0;i<29;i++){const a=i*TAU/29;rect(c,x+Math.cos(a)*80,y+Math.sin(a)*31,2,2,'#b5b59b');}
 for(const [a,b] of [[299,256],[426,254],[402,238],[337,272]])craft(c,art,'daisy',a,b,.55);
 lanternRail(c,311,229,108);
 for(const a of [224,511])courtPiece(c,art,'column',a,109,.64);
 for(let i=0;i<3;i++)rect(c,605+i,307+i*3,104-i*2,2,'#aeb5a7');
}
function carpet(c,pts,width){
 c.lineJoin='round';c.lineCap='butt';stroke(c,pts,'#9a8d86',width+6);stroke(c,pts,'#d1b484',width+3);
 stroke(c,pts,'#9e314a',width);stroke(c,pts,'#d34957',width-5);
 c.save();c.setLineDash([3,11]);stroke(c,pts,'#bd7770',2);c.restore();
}
function flag(c,x,y,high){
 stroke(c,[[x-16,y],[x+16,y]],'#a09077',3);
 polygon(c,[[x-12,y+2],[x+12,y+2],[x+11,y+high-5],[x+6,y+high-6],[x,y+high],[x-6,y+high-6],[x-11,y+high-5]],'#27968e','#3e4f68');
 stroke(c,[[x-8,y+5],[x-8,y+high-8],[x,y+high-4],[x+8,y+high-8],[x+8,y+5]],'#ffc865');
 diamond(c,x,y+15,3,5,'#e7d2a3');
}
function cloisterShell(c,map,art){
 const church=map.id==='nave',hall=map.id==='throneHall',ground=(x,y)=>map.tiles[y]?.[x]==='.';
 // The playable floor meets masonry on each north edge. Windows rest on
 // those sills, including the high altar, alcoves and recessed side doors.
 masonryDepth(c,'palace');
 for(let ty=0;ty<17;ty++)for(let tx=0;tx<25;tx++){
  if(!ground(tx,ty)||ground(tx,ty-1))continue;
  let end=tx+1;while(ground(end,ty)&&!ground(end,ty-1))end++;
  const x=tx*T,y=ty*T,w=(end-tx)*T,h=ty<=5?92:ty<=8?65:39;
  rect(c,x-3,y-h-2,w+6,h+4,'#51436a');rect(c,x,y-h,w,h,'#b7b6d3');
  for(let yy=y-h+6;yy<y-4;yy+=13){
   const offset=Math.abs(yy)%3*11;
   rect(c,x,yy,w,1,'#9d96bd');
   for(let xx=x+offset;xx<x+w;xx+=34)rect(c,xx,yy-7,1,7,'#9187ae');
  }
  rect(c,x,y-h,w,3,'#fff7cf');
  rect(c,x,y-12,w,12,'#7d759c');rect(c,x,y-12,w,2,'#fff1bc');rect(c,x,y-3,w,3,'#51436a');
  const width=end-tx;
  if(ty<=8&&width>=2){
   const count=Math.max(1,Math.floor(w/(church?76:64))),spacing=w/count;
   for(let i=0;i<count;i++){
    const a=x+spacing*(i+.5),sz=Math.min((h-9)/104,(spacing-11)/70);
    stainedGlass(c,art,a,y-6,sz,i,spacing,h);
    if(church||hall){
     const yy=y-h+12;
     c.beginPath();c.moveTo(a-spacing/2,yy+18);c.quadraticCurveTo(a-spacing*.35,yy+4,a,yy-6);
     c.quadraticCurveTo(a+spacing*.38,yy+4,a+spacing/2,yy+18);c.strokeStyle='#786893';c.lineWidth=3;c.stroke();
    }
   }
  }else if(width>=2){
   for(let a=x+10;a<x+w-8;a+=24){
    rect(c,a,y-23,13,9,'#97a1a2');stroke(c,[[a,y-15],[a,y-23],[a+11,y-23]],'#bbbfba');
   }
  }
  for(const side of [x,x+w-3]){rect(c,side,y-h+3,3,h-4,'#a0aaad');rect(c,side+1,y-h+5,1,h-11,'#cad0c5');}
  tx=end-1;
 }
 // Darker buttress faces give the two side aisles solid, vertical edges.
 for(let y=1;y<16;y++)for(let x=1;x<24;x++)if(ground(x,y)){
  for(const dir of [-1,1])if(!ground(x+dir,y)){
   const edge=(x+(dir>0?1:0))*T,side=edge+dir*7;
   polygon(c,[[edge,y*T-4],[side,y*T+2],[side,(y+1)*T+6],[edge,(y+1)*T]],dir<0?'#929b9e':'#9fa6a4');
   stroke(c,[[side,y*T+3],[side,(y+1)*T+5]],'#76838a');
  }
 }
}
function interior(c,map,art){
 const church=map.id==='nave',hall=map.id==='throneHall',porch=map.id==='sunPorch';
 cloisterShell(c,map,art);
 const field=(x,y)=>map.tiles[y]?.[x]==='.',frame=banks(c,map,field,marble,3);
 flagstones(c,frame.clip,true,art);bankRim(c,frame,'#e4dfc8');
 c.save();c.clip(frame.clip);
 if(hall){
  carpet(c,[[400,478],[400,157]],52);
  c.save();
  const b=brush(c);
  for(let step=0;step<3;step++){
   const y=185-step*12,w=46-step*4;
   b.box(-w+400,y,w*2,12,2.5,'#b6a3a1','#9c8991',.88);
   b.box(-w+400,y,w*2,7.7,2.3,'#f3e7cc','#b59a8b',.73);
   b.path('M'+(403-w)+' '+(y+2)+'h'+(w*2-6),null,'#fffae6',1.25);
   b.box(379,y,42,12,.75,'#a33756');
   b.box(379,y,42,7.8,.7,'#d84858');
   for(const side of [-1,1])b.box(399+side*19,y,2,12,.7,'#f8bd69');
  }
  c.restore();
 }else if(church){
  for(let yy=140;yy<460;yy+=51){
   diamond(c,400,yy,15,8,'#b7beb2');diamond(c,400,yy,11,5,'#d8d8c5');
   leaf(c,394,yy,8,-4,'#a6b5a2');
  }
 }else{
  for(const [x,y] of [[228,310],[306,245],[471,249],[557,264]])diamond(c,x,y,9,5,'#bec5b6');
 }
 // Tall windows throw light diagonally across the floor.
 for(let i=0;i<3;i++){
  const x=186+i*137,y=107+i%2*3;
  polygon(c,[[x,y],[x+18,y+1],[x+110,y+171],[x+72,y+166]],church?'#f7f5dd51':'#fff4d83b');
  polygon(c,[[x+23,y],[x+29,y],[x+123,y+169],[x+113,y+170]],'#f8f3dc30');
 }
 c.restore();
 if(hall){
  courtPiece(c,art,'throne',400,171,1.02);flag(c,325,48,42);flag(c,475,48,42);
 }else if(church){
  for(const a of [335,463])courtPiece(c,art,'lyre',a,119,.75);
 }else if(porch){
  for(const x of [335,532])flag(c,x,104,31);
 }
}
export function courtFloor(c,map,art){if(map.id==='palaceGarden')royalGarden(c,map,art);else interior(c,map,art);}
function smallDoor(c,x,y,locked){
 c.save();c.translate(x,y);
 arch(c,0,6,23,27);
 if(locked){
  for(let i=-8;i<=8;i+=5){rect(c,i,-9,2,15,'#a99976');}
  rect(c,-11,-6,22,3,'#ab9772');diamond(c,0,-5,3,4,'#d3be8d');
 }else{for(let i=0;i<3;i++)rect(c,-13-i,5+i*2,26+i*2,2,i%2?'#a3a8a1':'#dedac2');}
 c.restore();
}
export function courtDoor(c,s,art,e,locked){
 const [x,y]=px(e);
 if(!courtScene(s.scene))return false;
 if(s.scene==='palaceGarden'&&e.to==='throneHall'){
  arch(c,x,y+5,37,49);courtPiece(c,art,'crest',x,y-21,.68);
  for(let i=0;i<3;i++)rect(c,x-18-i,y+4+i*3,36+2*i,3,i===1?'#aaafa4':'#e0dcc6');
 }else if(e.face==='down'){
  for(let i=0;i<4;i++)rect(c,x-16-i,y+i*3,32+i*2,3,i%2?'#b7b9ac':'#e4deca');
 }else{
  if(e.face==='left'||e.face==='right'){
   sideDoor(c,x,y,e.face,locked,{floor:'#c9c8b5',stone:'#abb4a9',edge:'#818d8a',light:'#e4dfc8',shade:'#636e70'});
  }else smallDoor(c,x,y,locked);
  if(s.scene==='palaceGarden'&&e.to==='nave'){
   rect(c,x-9,y-18,18,4,'#a59c81');rect(c,x-8,y-18,16,1,'#d2c5a0');
   diamond(c,x-4,y-16,2.4,2.7,s.court.north?'#cfe2b5':'#93a291');
   diamond(c,x+4,y-16,2.2,2.7,s.court.east?'#efc0a6':'#ab9890');
   const sparkle=s.events.findLast(hit=>hit.type==='litWindow'),age=sparkle?s.clock-sparkle.t:2;
   if(locked||age<.55){
    const u=locked?0:Math.min(1,age/.55),length=14*(1-u);
    c.save();c.lineCap='round';
    stroke(c,[[x-8,y-3-u*3],[x-8+length,y-3-u*3]],'#887a65',3.1);
    stroke(c,[[x-8,y-4-u*3],[x-8+length,y-4-u*3]],'#cfba88',1.2);
    c.restore();
   }
  }
 }
 return true;
}
function brassChannel(c,start,end){
 const a=px(start),b=px(end);stroke(c,[a,b],'#aba995',4);stroke(c,[a,b],'#cfbf96',2);
 const dx=Math.sign(b[0]-a[0]),dy=Math.sign(b[1]-a[1]),len=Math.hypot(b[0]-a[0],b[1]-a[1]);
 for(let n=17;n<len-9;n+=33){const x=a[0]+dx*n,y=a[1]+dy*n;stroke(c,[[x-dy*2,y+dx*2],[x+dx*3,y+dy*3],[x+dy*2,y-dx*2]],'#b2aa90');}
}
function mirrorFloor(c,s){
 const w=WINDOWS[s.scene];if(!w)return;
 brassChannel(c,w.source,w.inlay);brassChannel(c,w.inlay,w.socket);const [x,y]=px(w.inlay);
 const active=windowLive(s,w),complete=s.court[w.flag];
 diamond(c,x,y,12,6,'#a5aa9d','#929b93');diamond(c,x,y,9,4,active?'#d8c497':complete?'#b9ca9f':'#bcbca6');
 leaf(c,x-4,y+2,8,-5,active?'#f3dca3':'#9fae97');
 if(s.scene==='palaceGarden'){
  const {left,right,leaf:window,y:ry}=GLASS_RAIL,[a,b]=px({x:left,y:ry}),[z]=px({x:right,y:ry});
  brassChannel(c,{x:right,y:ry},window);
  for(const h of [6,13]){
   stroke(c,[[a-10,b+h],[z+10,b+h]],'#9c967e',2.8);stroke(c,[[a-10,b+h-1],[z+10,b+h-1]],'#d0c4a2');
  }
  for(const xx of [a-9,a+9,a+31,z-9,z+9])stroke(c,[[xx,b+5],[xx+1,b+13]],'#a59478',1.6);
  for(const end of [a-13,z+13])polygon(c,[[end-2,b+4],[end,b+2],[end+3,b+4],[end+3,b+14],[end-2,b+14]],'#b4a085','#91856e');
  diamond(c,z,b+1,5,3,'#9cac94','#87977f');
  for(const [lit,at,col,edge,sign] of [[s.court.north,window,'#adcaa46b','#a3ba9988',-1],[s.court.east,w.socket,'#e0b6a369','#ceac9d88',1]]){
   if(!lit)continue;const [sx,sy]=px(at),base=sy+10;
   polygon(c,[[sx-7,base],[sx+6,base-2],[sx+sign*3-1,base+8],[sx-13+sign*2,base+12],[sx-21,base+12]],col);
   stroke(c,[[sx+1,base+1],[sx-6,base+5],[sx-15,base+10]],edge,1.2);
   stroke(c,[[sx-7,base+6],[sx-8,base+9]],edge);
  }
 }
 if(s.expedition)facetInlay(c,x,y,complete||s.focus&&Math.hypot(s.p.x-w.inlay.x,s.p.y-w.inlay.y)<.6,s.events.some(e=>e.type==='missedFacet'));
 if(active&&s.nextRay-s.clock<.55&&!s.ray){
  const [a,b]=px(w.source),r=2+Math.sin(Math.max(0,.55-(s.nextRay-s.clock))*5)*2;twinkle(c,a,b-18,r,'#fce4a6');
 }
}
export function prismActor(c,s,art,quiet){
 if(s.scene!=='palaceGarden')return null;
 return glassCartActor(c,art,{x:carriageX(s),row:GLASS_RAIL.y,clock:s.clock,move:s.prismMove,locked:s.court.procession},quiet);
}
export function glassCartActor(c,art,{x,row,clock,move:m,locked},quiet){
 const ground=(row+.88)*32;
 return {y:row+.02,paint:()=>{
  const cx=(x+.5)*32;courtPiece(c,art,'glassCart',cx,ground,.77);
  if(m){
   const u=Math.max(0,Math.min(1,(clock-m.start)/m.duration)),angle=(quiet?0:u)*Math.PI*2;
   for(const dx of [-11,12]){
    const ax=cx+dx,ay=ground-.8;stroke(c,[[ax-Math.cos(angle)*2,ay-Math.sin(angle)*1.8],[ax+Math.cos(angle)*2,ay+Math.sin(angle)*1.8]],'#eee0bc');
   }
  }
  if(locked){rect(c,cx-2,ground,4,2,'#8b7c68');rect(c,cx-1,ground+1,2,2,'#b6a67f');}
 }};
}
export function courtLight(c,s,p=s.p,quiet=false){
 if(!WINDOWS[s.scene])return;
 courtRayInAir(c,s.ray,s.events,p,quiet);courtRayInAir(c,s.leafRay,s.events,p,quiet);
}
function cake(c,x,y,scale=1){
 c.save();c.translate(x,y);c.scale(scale,scale);ellipse(c,0,0,10,3,'#e8e1c8','#a89a88');
 polygon(c,[[-6,-2],[-6,-8],[2,-12],[8,-8],[7,-2],[0,0]],'#d4ac87','#9e8174');
 stroke(c,[[-5,-5],[0,-3],[6,-5]],'#f4d5b0',2);polygon(c,[[-6,-8],[1,-12],[8,-8],[1,-5]],'#f8e5c6','#c9ab91');
 ellipse(c,2,-11,2,3,'#b97973');c.restore();
}
export function courtUnder(c,s){
 if(!courtScene(s.scene))return;
 c.save();c.lineCap=c.lineJoin='round';mirrorFloor(c,s);c.restore();
 if(s.scene==='throneHall'&&!s.owned.includes('crown')){
  const calm=s.calm;
  for(let i=0;i<3;i++){
   const a=s.clock*.36+i*TAU/3,x=400+Math.cos(a)*(23+calm*7),y=179+Math.sin(a)*8-calm*5;
   c.save();c.globalAlpha=(.59+.1*Math.sin(s.clock*2+i))*(1-calm);
   cake(c,x,y,.66+i%2*.07);c.restore();
  }
 }
}
export function courtProp(c,s,art,o,x,y,face,p=s.p){
 if(o.kind==='choirBench'){
  ellipse(c,x,y,20,3,'#7e777554');
  polygon(c,[[x-19,y-9],[x-16,y-16],[x+15,y-16],[x+19,y-12],[x+17,y-7],[x+15,y-7],[x+16,y-3],[x+12,y-1],[x+10,y-6],[x-12,y-6],[x-14,y-1],[x-17,y-2]],'#a48a73','#7d7069');
  stroke(c,[[x-16,y-13],[x+14,y-13]],'#d3b696',2);stroke(c,[[x-17,y-8],[x+16,y-8]],'#826e62');return true;
 }
 if(o.kind==='royalErpin'){
  const crowned=s.owned.includes('crown'),giving=!crowned&&s.calm>.28;
  erpin(c,art,x,y,47,face,s.clock,crowned?'home':giving?'offer':'worn',s.calm);
  return true;
 }
 if(o.kind==='leafSocket'||o.kind==='lightSocket'&&s.scene==='palaceGarden'){
  const isLeaf=o.kind==='leafSocket',lit=s.court[isLeaf?'north':'east'],scale=isLeaf?.86:.64;
  if(!isLeaf){x+=6;y+=9;}
  courtPiece(c,art,isLeaf?'leafWindow':'seedWindow',x,y,scale);
  if(lit)litPane(c,x,y-32*scale,paneColors(isLeaf));
  return true;
 }
 const piece={courtyardTree:'tree',fountain:'fountain',lightFont:'font',lightSocket:'socket',teaTable:'table',altar:'altar',kneeler:'seat',courtColumn:'column',courtRose:'rose'}[o.kind];
 if(!piece)return false;
 // The paving directly behind Maison shares her hairline at the usual
 // foot anchor. Set the garden pots back on the upper lip of their tiles.
 if(piece==='rose'&&s.scene==='palaceGarden'){
  courtPiece(c,art,piece,x,y-19,.72);
  return true;
 }
 const scale=piece==='tree'?1.12:piece==='table'?.88:piece==='font'||piece==='socket'?.83:piece==='altar'?1:piece==='column'?.95:.85;
 c.save();
 if(piece==='tree')c.globalAlpha*=treeOpacity(p,o,x,y,scale);
 if(piece==='column')c.globalAlpha*=columnOpacity(p,x,y,scale);
 courtPiece(c,art,piece,x,y,scale);c.restore();
 if(piece==='table'&&s.owned.includes('crown'))cake(c,x-3,y-22,.53);
 if(piece==='socket'&&s.court[WINDOWS[s.scene].flag]){
  litPane(c,x,y-26,paneColors(true));
 }
 if(piece==='altar'){
  for(let i=0;i<6;i++)diamond(c,x-16+i*6,y-6,2,2,i<s.owned.length?'#ebcc96':'#929589');
 }
 return true;
}
export function browCrown(c,s,x,y){
 const side=s.face==='left'?-1:s.face==='right'?1:0;
 const dy=s.motion?Math.round(Math.sin(s.clock*17))*.6:0,base=y-35+dy,w=side?11:15;
 c.save();c.translate(Math.round(x+side*2),Math.round(base));
 polygon(c,[[-w,1],[-w+1,-2],[-w*.5,-2],[0,-5],[w*.46,-2],[w-1,-2],[w,0],[w-3,2],[w*.37,0],[0,-1],[-w*.5,0],[-w+3,2]],'#e2bb76','#906c54');
 stroke(c,[[-w+2,-1],[-w*.55,-1],[0,-4],[w*.45,-1]],'#f9dda0',1);diamond(c,0,-2,2,2,s.focus?'#fff2c0':'#d6d8be');
 c.restore();
}
const lightEvents=new Set(['returnLight','crownGuard','litWindow','sunDust','quietCrown','recognized','leafGlow','splitGlass','glassSeat','sunReady']);
export function facetLight(c,s,p,quiet=false){
 if(s.focus){
  const facet=s.events.findLast(e=>e.type==='facet');
  focusFacet(c,p,s.face,crownReturnReady(s),facet?s.clock-facet.t:1,quiet,s.ray?.caught||s.secretRay?.caught);
 }
 for(const e of s.events)if(lightEvents.has(e.type))lightResponse(c,s,e,quiet);
}
