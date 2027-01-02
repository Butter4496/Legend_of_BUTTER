import {doorSill,kitchenRunner,preserves,shopDisplay,shopWindow,teaCups} from './worldtree-bakeshop.js?v=promise407';
import {brush} from './worldtree-field-miniatures.js?v=petal334';
import {drawFront} from './worldtree-street.js?v=lantern406';
import {teaSet} from './worldtree-interior-details.js?v=bloom337';
import {masonryDepth} from './worldtree-room-backdrop.js?v=bloom337';
import {environmentSprite,environmentFurniture} from './worldtree-environment-art.js?v=petal334';
import {materialFill} from './worldtree-environment-tiles.js?v=petal334';
import {drawWorldObject} from './worldtree-object-ink.js?v=round333';
import {npcFrame} from './worldtree-npc-art.js?v=duels295';
import {banks,bankRim,rect,polygon,stroke,sample} from './worldtree-fieldcraft-art.js?v=bloom337';
import {warmWrap} from './worldtree-pantry-art.js?v=crag76';

const T=32,TAU=2*Math.PI;
const shops={palaceGarden:[0,1.13,.76],nave:[1,.95,.95],bakery:[2,.61,.76]};
const counter=['bread','pastry','till','oven','chair','flour','rack'];
export function streetFront(c,art,index,x,y,sx,sy=sx){
 const w=160*sx,h=144*sy;
 const size=index===0?Math.min(w/180,h/98):index===1?Math.min(w/138,h/146):Math.min(w/104,h/97);
 if(drawFront(c,['palace','chapel','bakery'][index],x,y,Math.min(1,size)))return;
 if(environmentSprite(c,art,'architecture',['palaceFront','chapelFront','bakeryFront'][index],x,y,1,[160*sx,144*sy]))return;
 drawWorldObject(c,art.village,index*160,0,160,144,Math.round(x-80*sx),Math.round(y-130*sy),Math.round(160*sx),Math.round(144*sy));
}
function furnishing(c,art,key,x,y,scale=1){
 if(environmentFurniture(c,art,key,x,y,scale))return;
 const i=counter.indexOf(key),h=Math.round(64*scale);
 drawWorldObject(c,art.village,i*64,144,64,64,Math.round(x-h/2),Math.round(y-57*scale),h,h);
}
function vines(c,x,y){
 const pts=[[x,y],[x+12,y+2],[x+20,y-1],[x+27,y+2],[x+40,y+1],[x+46,y+6],[x+46,y+13],[x+40,y+18]];
 stroke(c,pts,'#829575',2);
 for(let i=1;i<pts.length;i++){const [a,b]=pts[i],v=i%2?1:-1;polygon(c,[[a,b],[a+2,b+4*v],[a+7,b+6*v],[a+6,b+2*v]],i%3?'#87a680':'#a1b28b');}
}
function kitchenShell(c,map){
 masonryDepth(c,'timber');
 const open=(x,y)=>map.tiles[y]?.[x]==='.';
 for(let y=0;y<17;y++)for(let x=0;x<25;x++){
  if(!open(x,y)||open(x,y-1))continue;
  let end=x+1;while(open(end,y)&&!open(end,y-1))end++;
  const left=x*T,base=y*T,w=(end-x)*T,h=y<7?83:39,top=base-h;
  rect(c,left-3,top-2,w+6,h+4,'#493047');
  rect(c,left,top,w,h,'#edcc8f');rect(c,left,top,w,6,'#a45c40');rect(c,left,top+2,w,2,'#fff4b3');
  // The lower scallops match the awning. Keep the cornice above the windows.
  c.save();
  const b=brush(c);
  for(let a=left+7;a<=left+w-7;a+=12){
   b.box(a-6,top+4,12,9,4.8,(a-left)%24===7?'#e77a55':'#ffe8b1','#a66550');
  }
  b.box(left,top+2,w,5,2,'#b36045','#84444a');
  b.box(left+1,top+2,w-2,2,1,'#ffda8a');c.restore();
  rect(c,left,base-18,w,16,'#ac6441');rect(c,left,base-18,w,2,'#c4aa81');
  for(let a=left+5;a<left+w;a+=16){rect(c,a,base-14,1,10,'#9a5145');}
  rect(c,left,base-4,w,4,'#663749');rect(c,left,base-5,w,1,'#d1b88e');
  for(const a of [left+1,left+w-6]){rect(c,a,top+2,5,h-5,'#884842');rect(c,a+1,top+4,1,h-10,'#c2ad84');}
  if(w>196&&y<7){
   // Windows run along the display side of Eshur's shop, as in the original bakery.
   for(const a of [left+w-108,left+w-40])shopWindow(c,a,base-15);
   const a=left+24;
   c.save();c.translate(a,top);
   const cabinet=brush(c);
   cabinet.path('M0 78V43C0 9 53 9 53 43V78Z','#659779','#593d4e',1.6);
   cabinet.path('M5 78V44C5 16 48 16 48 44V78Z','#4d5648','#36584c',1.2);
   cabinet.path('M4 37Q9 21 28 20',null,'#acd693',1.3);
   for(const shelf of [46,64]){
    preserves(c,12,shelf,3);
    cabinet.box(8,shelf,37,3,1,'#e9ae6a','#703f49',1);
   }
   c.restore();
   vines(c,a+46,top+13);
  }else if(w>=50&&y<=7){
   preserves(c,left+12,base-26,Math.min(4,Math.floor((w-22)/10)));rect(c,left+7,base-26,w-17,3,'#b6774b');
  }
  x=end-1;
 }
 return open;
}
function parquet(c,clip,art){
 c.save();c.clip(clip);rect(c,0,0,800,544,'#ba9a76');
 const material=materialFill(c,art,'wood');
 // Diagonal parquet boards come in staggered blocks, with a darker border at the walls.
 const planks=['#c3a27d','#bda07e','#c7a881','#c1a17b','#ba9978'];
 if(!material)for(let y=116;y<452;y+=21)for(let x=165;x<649;x+=43){
  const row=Math.floor((y-116)/21),col=Math.floor((x-165)/43),k=sample(col,row),right=(row+col)%2,last=right?1:-1;
  for(let n=0;n<3;n++){
   const x0=x+n*14.3,u=x0+(right?7:-7);
   polygon(c,[[x0,y+1],[x0+13,y+1],[u+13,y+20],[u,y+20]],planks[(k+n)%5]);
   if((n+k)%3===1)stroke(c,[[x0+3,y+3],[x0+4+last,y+7],[u+5,y+16]],'#d0b58e');
  }
 }
 kitchenRunner(c);
 for(const [x,w] of [[419,38],[479,36],[544,28]]){
  polygon(c,[[x,125],[x+w,125],[x+79,322],[x+23,314]],'#f6dfac40');
  polygon(c,[[x+w+2,126],[x+w+7,126],[x+93,320],[x+86,321]],'#fff0bd2a');
 }
 c.restore();
}
export function bakeryFloor(c,map,art){
 const open=kitchenShell(c,map),frame=banks(c,map,open,{dark:'#746756',rock:'#907962',lip:'#b89c76'},3);
 parquet(c,frame.clip,art);bankRim(c,frame,'#ccae86');
}
export function villageDoor(c,s,art,e){
 const x=(e.x+.5)*T,y=(e.y+.5)*T;
 if(s.scene==='hub'&&Object.hasOwn(shops,e.to)){
  const [index,sx,sy]=shops[e.to];streetFront(c,art,index,x,y+11,sx,sy);return true;
 }
 if(s.scene!=='bakery')return false;
 doorSill(c,x,y);
 return true;
}
export function bakeryProp(c,s,art,o,x,y,face){
 if(s.scene!=='bakery')return false;
 if(o.kind==='eshur'){
  npcFrame(c,art,'eshur',x,y,face);
  return true;
 }
 if(o.kind==='breadWrap'){
  shopDisplay(c,x,y,'wrap');
  if(!s.purse.wrap)warmWrap(c,x,y-26,27);
  else{
   const purchase=s.events.findLast(e=>e.type==='warmWrap'),age=purchase?s.clock-purchase.t:Infinity;
   if(age<.55){c.save();c.globalAlpha=1-age/.55;warmWrap(c,x,y-26-age*24,27);c.restore();}
   c.save();const ticket=brush(c);
   ticket.box(x-6,y-22,12,8,1.6,'#fff5c9','#994f46',1);
   stroke(c,[[x-3,y-18],[x-1,y-16],[x+3,y-20]],'#52735e',1.5);c.restore();
  }
  return true;
 }
 const key={breadDisplay:'bread',pastryTable:'pastry',bakeryTill:'till',bakeOven:'oven',flourSack:'flour',bakeryRack:'rack',teaChair:'chair',teaStand:'till'}[o.kind];
 if(!key)return false;
 if(o.kind==='teaStand'||key==='chair')teaSet(c,x,y,o.kind==='teaStand',o.y<10);
 else if(key==='oven')furnishing(c,art,key,x,y-1,1.1);
 else if(key==='pastry'&&s.promises?.erpin?.kept?.includes('cake')){
  const cut=s.events.findLast(e=>e.type==='visit'&&e.what==='kept'&&e.key==='cake');
  shopDisplay(c,x,y-1,key,cut&&!art.actorQuiet?s.clock-cut.t:2);
 }else shopDisplay(c,x,y-1,key);
 if(o.kind==='teaStand')teaCups(c,x,y);
 if(o.kind==='bakeOven'){
  const warm=s.events.findLast(e=>e.type==='ovenWarm'),u=warm?Math.max(0,1-(s.clock-warm.t)/.8):0;
  for(let i=0;i<3;i++){
   const r=(Math.sin(s.clock*5+i*2)+1)*.5,a=x-5+i*4;
   polygon(c,[[a,y-9],[a-2,y-12],[a,y-12-r*(5+u*7)],[a+2,y-11]],i===1?'#f0b97a':'#dc986e');
  }
 }else if(key==='bread'){
  for(let i=0;i<2;i++){
   const r=(s.clock*.67+i*.48)%1,a=x-5+i*9+Math.sin(r*5)*1.6;
   c.save();c.globalAlpha=.38*Math.sin(r*Math.PI);stroke(c,[[a,y-27-r*10],[a+1.5,y-30-r*10],[a-1,y-33-r*10]],'#fae6c3',1.5);c.restore();
  }
 }
 return true;
}
