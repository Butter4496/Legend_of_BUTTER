import {nativeName} from './worldtree-native-cast.js?v=cast382';
import {brush} from './worldtree-field-miniatures.js?v=petal334';
import {sidePrize} from './worldtree-reward-art.js?v=ink368';
import {lockClick} from './worldtree-device-art.js?v=ink368';
import {glint,honey,mint,rose,settle,unit,oval,wash} from './worldtree-effect-ink.js?v=ink368';
import {bed,workshop,fragments} from './worldtree-interior-details.js?v=bloom337';
import {masonryDepth} from './worldtree-room-backdrop.js?v=bloom337';
import {environmentScenery} from './worldtree-environment-art.js?v=petal334';
import {materialFill,materialPattern} from './worldtree-environment-tiles.js?v=petal334';
import {drawWorldObject} from './worldtree-object-ink.js?v=round333';
import {npcFrame,residentStride} from './worldtree-npc-art.js?v=duels295';
import {CART_HAND_X,CART_HAND_Y,CART_FRONT_Y} from './worldtree-resident-hands.js?v=cast380';
import {banks,bankRim,polygon,rect,sample,stroke,sideDoor} from './worldtree-fieldcraft-art.js?v=bloom337';
import {towards} from './worldtree-facing.js?v=turn11';
import {AID_ROUTE,aidPosition,delivered,flaskStatus,CLINIC_UNBAR_SECONDS} from './worldtree-relief.js?v=dungeons293';

const parts=['shop','stair','shelves','retort','cot','chest','press','basin','ruin','ash','lamp','phial','down','left','right','up','bellArch','stackDoor'];
const ink='#432642',wood='#803b4d',cream='#fff2b0';
const xy=(x,y)=>[(x+.5)*32,(y+.72)*32];
export function pharmacyPiece(c,art,kind,x,foot,k=1){
 if(kind==='cot')return bed(c,x,foot,true);
 if(kind==='retort'||kind==='press')return workshop(c,x,foot,kind==='press');
 if(environmentScenery(c,art,({shop:'herbalist',cot:'quilt',chest:'phialCase',ash:'ashHeap',lamp:'mineLamp',down:'trolley_down',left:'trolley_left',right:'trolley_right',up:'trolley_up'})[kind]??kind,x,foot,k))return;
 const i=parts.indexOf(kind),size=Math.round(96*k);
 drawWorldObject(c,art.apothecary,(i%4)*96,(i>>2)*96,96,96,Math.round(x-size/2),Math.round(foot-82*k),size,size);
}
function ellipse(c,x,y,rx,ry,color,width=0){
 c.beginPath();c.ellipse(x,y,rx,ry,0,0,Math.PI*2);
 if(width){c.lineWidth=width;c.strokeStyle=color;c.stroke();}else{c.fillStyle=color;c.fill();}
}
function dryingHerbs(c,x,y){
 stroke(c,[[x-21,y],[x-8,y+3],[x+6,y+3],[x+22,y-1]],'#967764',2);
 for(const [k,h] of [[-13,7],[-4,11],[8,8],[15,6]]){
  stroke(c,[[x+k,y+2],[x+k-1,y+h],[x+k+1,y+h+4]],'#898973',2);
  stroke(c,[[x+k-3,y+h-2],[x+k,y+h+2],[x+k+3,y+h-4]],'#a7a580',2);
 }
}
function window(c,x,y,lit){
 const glow=lit?'#f2bd73':'#977884';
 polygon(c,[[x-17,y],[x-17,y-17],[x-12,y-25],[x-3,y-29],[x+3,y-29],[x+12,y-26],[x+17,y-18],[x+17,y]],wood,ink);
 polygon(c,[[x-13,y-3],[x-13,y-16],[x-8,y-22],[x,y-25],[x+8,y-21],[x+13,y-16],[x+13,y-3]],glow,ink);
 if(lit){
  stroke(c,[[x-11,y-16],[x-5,y-20],[x-1,y-21]],'#f9dfa2',2);
  stroke(c,[[x,y-25],[x,y-3]],wood,2);
  stroke(c,[[x-12,y-14],[x+12,y-14]],wood,2);
 }else{
  for(let k=-10;k<=10;k+=7)stroke(c,[[x+k,y-18],[x+k,y-3]],'#745c66',2);
  stroke(c,[[x-12,y-4],[x+10,y-18]],'#b79082',3);
 }
 rect(c,x-19,y,38,4,'#c59e85');rect(c,x-16,y+4,32,2,'#583753');
}
export function pharmacyFloor(c,map,art,lit){
 masonryDepth(c,'archive');
 const land=(x,y)=>map.tiles[y]?.[x]==='.',p={dark:'#6d545b',rock:'#a4847c',lip:'#c5a387'};
 const coast=banks(c,map,land,p,9);c.save();c.clip(coast.clip);
 rect(c,0,0,800,544,'#b49479');
 const material=materialFill(c,art,'wood');
 if(!material)for(let y=0;y<544;y+=15){
  rect(c,0,y,800,1,'#9b7e70');
  for(let x=(y%3===0?16:57)+(y%4)*13;x<800;x+=95){
   const k=sample(x,y);rect(c,x,y+1,1,14,'#a38472');
   if(k%3===0)stroke(c,[[x+9,y+9],[x+19,y+8],[x+27,y+9]],'#bd9e82');
  }
 }
 // Woven runner follows the actual front entrance and the west waiting area.
 const rug=(points,w)=>{
  c.save();c.lineJoin='round';stroke(c,points,'#997a6c',w+6);stroke(c,points,'#dbb596',w+3);stroke(c,points,'#ae7777',w);c.restore();
 };
 rug([[400,440],[400,292],[288,292]],25);
 for(const [x,y] of [[400,325],[400,375],[352,292],[313,292]]){
  polygon(c,[[x-4,y],[x,y-3],[x+4,y],[x,y+3]],'#d2a187');
 }
 c.restore();bankRim(c,coast,'#c8a890');
 for(let y=0;y<map.tiles.length;y++)for(let x=0;x<map.tiles[y].length;x++){
  if(!land(x,y)||land(x,y-1))continue;
  const a=x*32,b=y*32;
  rect(c,a,b-49,32,49,'#a87f79');rect(c,a,b-46,32,4,'#ba9286');rect(c,a,b-15,32,9,'#8c6969');
  rect(c,a,b-52,32,5,wood);rect(c,a,b-51,32,2,'#ffce83');rect(c,a,b-5,32,5,'#ad5c5d');
  if(x%3===0){rect(c,a+1,b-46,5,41,'#89475c');rect(c,a+2,b-46,1,37,'#ecaf73');}
 }
 for(const x of [311,402,513])pharmacyPiece(c,art,'shelves',x,122,.91);
 window(c,365,114,lit);window(c,459,113,lit);
 dryingHerbs(c,246,151);dryingHerbs(c,558,150);
 // The circular lamp is suspended over the dispensary in the original Witch Hall.
 stroke(c,[[371,37],[381,61],[396,69],[416,60],[427,37]],wood,2);
 ellipse(c,399,65,39,9,'#662c4a',4);ellipse(c,399,63,39,9,'#ffbf5f',3);
 for(const x of [367,384,412,431]){rect(c,x-1,62,3,8,'#aa8364');ellipse(c,x,70,3,3,lit?'#ffe19a':'#ee9360');}
}
// Outside the walkable bank. Split beams and dressed brick belong to the
// same masonry as the quay. Keep the ash cool so it never reads as a pickup.
function fallenBeam(c,x,y,angle,scale){
 c.save();c.translate(x,y);c.rotate(angle);c.scale(scale,scale);
 const b=brush(c);
 b.path('M-27 -5H20L28 -2L22 0L26 3L15 5H-27Z','#795367','#422842',1.5);
 b.path('M-26 -4H20L24 -2H-26Z','#bd8080');
 b.path('M-26 1L-6 0L-11 2H13L21 4H-26Z','#56374f');
 b.path('M-27 -5L-21 -3V5H-27Z','#38263d');
 b.box(-17,-5.5,4,11,1.3,'#986e83','#452843',1);
 b.box(-16,-4,2,3,.7,'#efbd92');
 b.path('M-8 -2L5 -1M10 1L13 0L18 1',null,'#dfa080',.9);
 c.restore();
}
function brokenPier(c){
 const b=brush(c),edge='#432a45';
 b.box(-29,-8,28,9,2,'#79526a',edge,1.4);
 b.box(-29,-11,29,5,1.8,'#c28b88',edge,1.3);
 b.path('M-26 -11V-34L-20 -36L-15 -29L-11 -31L-4 -27V-11Z','#916783',edge,1.5);
 b.path('M-25 -33L-20 -34L-16 -27L-11 -29L-9 -27V-12H-25Z','#c7969c');
 b.path('M-25 -33L-20 -35L-15 -29L-11 -30L-6 -27L-13 -26L-16 -24Z','#f3c291');
 b.path('M-16 -25L-18 -20L-15 -18L-18 -13M-24 -19H-18M-14 -20H-5',null,'#704660',1.2);
 b.path('M-23 -30V-23M-26 -9H-17',null,'#ffdaaa',1.4);
}
export function burntBank(c,art,id){
 const piles=id==='belfry'?[[109,154,.9],[206,121,.6],[575,139,.88],[684,165,.7],[604,352,.74],[174,394,.95]]:
  [[49,123,.83],[263,115,.82],[393,80,.64],[516,128,.76],[757,135,.9],[47,245,.86],[265,443,.95],[685,456,.83]];
 for(const [i,[x,y,k]] of piles.entries()){
  c.save();c.translate(x,y);c.scale(i%2?-k:k,k);
  ellipse(c,0,1,36,6,'#1d132b96');
  if(i%3===1){
   fallenBeam(c,-4,-8,-.21,1);fragments(c,10,1,.76);
  }else{
   if(i%3===0)brokenPier(c);else fallenBeam(c,-5,-11,-.42,.9);
   fallenBeam(c,3,-13,.39,1);
   fragments(c,-13,1,.65);fragments(c,18,0,i%3===2?.85:.5);
  }
  c.restore();
 }
}
function shutter(c,x,y,lit){
 polygon(c,[[x-7,y+1],[x-7,y-5],[x-5,y-10],[x,y-12],[x+5,y-10],[x+7,y-6],[x+7,y]],lit?'#edb663':'#876d7a',ink);
 if(lit){
  stroke(c,[[x,y-10],[x,y+1]],'#876359',1.5);stroke(c,[[x-5,y-4],[x+6,y-4]],'#946d60');
  for(const k of [-1,1]){rect(c,x+k*12-2,y-9,5,12,'#a77f80');rect(c,x+k*12-1,y-8,2,10,'#c6988d');}
 }else{
  for(let k=-4;k<=4;k+=4)rect(c,x+k,y-6,1,6,'#6c5665');
  stroke(c,[[x-6,y],[x+6,y-8]],'#c39b86',2);
 }
}
function stairBar(c,x,y,lift=0){
 c.save();c.globalAlpha*=1-lift;
 stroke(c,[[x-19,y-9-lift*22],[x+10,y-15-lift*12]],ink,5);
 stroke(c,[[x-19,y-10-lift*22],[x+10,y-16-lift*12]],'#b58671',3);
 rect(c,x-3,y-16-lift*16,4,5,'#dec38e');c.restore();
}
export function pharmacyDoor(c,s,art,e,locked){
 const [x,y]=xy(e.x,e.y);
 if(s.scene==='ashmarket'&&e.to==='belfry'){pharmacyPiece(c,art,'bellArch',x,y+2,.86);return true;}
 if(s.scene==='ashmarket'&&e.to==='stackroom'){pharmacyPiece(c,art,'stackDoor',x,y+4,.89);return true;}
 if(s.scene==='ashmarket'&&e.to==='refuge'||s.scene==='refuge'&&e.to==='dispensary'){
  sideDoor(c,x,y-5,e.face,locked,{floor:'#ae8e79',stone:'#a08087',edge:'#69545c',light:'#d6b38f',shade:'#554654'});
  if(e.aid)pharmacyPiece(c,art,'phial',x-20,y-24,.35);
  return true;
 }
 if(s.scene==='ashmarket'&&e.to==='dispensary'){
  pharmacyPiece(c,art,'shop',x+12,y+2,.99);shutter(c,x+30,y-13,delivered(s));return true;
 }
 if(s.scene==='dispensary'&&e.to==='refuge'){
  sideDoor(c,x,y-5,e.face,locked,{floor:'#ae8e79',stone:'#a08087',edge:'#69545c',light:'#d6b38f',shade:'#554654'});
  if(locked)stairBar(c,x,y);
  else{
   const event=s.events.findLast(e=>e.type==='clinicUnbar'),age=event?s.clock-event.t:Infinity;
   if(age>=0&&age<CLINIC_UNBAR_SECONDS)stairBar(c,x,y,age/CLINIC_UNBAR_SECONDS);
   pharmacyPiece(c,art,'phial',x+22,y-8,.37);stroke(c,[[x-12,y+5],[x-5,y+4],[x-9,y+3]],cream);
  }
  return true;
 }
 if(s.scene==='dispensary'&&e.to==='ashmarket'){
  for(let k=0;k<3;k++){rect(c,x-16-k,y-4+k*4,32+k*2,3,'#987464');rect(c,x-14-k,y-4+k*4,28+k*2,1,'#e5c59e');}
  return true;
 }
 return false;
}
function posher(c,art,face,pose,x,y){
 npcFrame(c,art,'posher',x,y,face,pose);
}
function medicineCart(c,x,y,face,spin){
 c.save();c.translate(x,y);
 const b=brush(c),profile=face==='left'||face==='right',edge='#6d4255';
 if(face==='left')c.scale(-1,1);
 b.oval(0,0,15,3.3,'#4e324647');
 // The medicine sits in a low padded tray below the pusher's chin.
 for(let i=-1;i<=1;i++){
  c.save();c.translate(i*9,-16+(i===0?1:0));
  c.rotate(i*.075);
  b.box(-2.18,-7,4.36,4,.93,'#eab375',edge,.8);
  b.box(-2.84,-5.4,5.68,2.2,1.09,'#f9d49a',edge,.83);
  b.oval(0,1,4.51,5,'#f6d8bb',edge,1);
  b.oval(0,1.55,3.96,3.97,i?'#d25063':'#925990');
  b.oval(-1.6,-1,1.28,1.7,'#fff2cd');
  b.path('M.6 3L2.9 1.6',null,'#ffbe8d',1.1);
  c.restore();
 }
 b.box(-14.6,-14,29.2,10,2.65,'#9a5463',edge,.99);
 b.box(-14.25,-13,28.5,3.1,1.6,'#ffca82',edge,.74);
 b.box(-13.6,-9.65,27.2,3.4,1.5,'#db906d',null);
 b.path('M0 -13L3 -10L0 -6L-3 -10Z','#ffde91',edge,.8);
 for(const d of [-1,1]){
  c.save();c.translate(d*(profile?8.25:12),-3.8);
  if(!profile)c.scale(.62,1);
  b.oval(0,0,4.6,4.6,'#715263',edge,.9);
  b.oval(0,-.2,3.1,3.1,'#ca9477',edge,.78);
  c.rotate(spin);
  b.path('M-2.7 0H2.7M0 -2.7V2.7',null,'#ffe396',.88);
  b.oval(0,0,1.41,1.41,'#efb667',edge,.65);
  c.restore();
 }
 c.restore();
}
// Join the handle to the outstretched hand. The bar stays under her fingers
// in profile, and in front of the cloak when she pushes towards the player.
function pushBar(c,px,py,cx,cy,face,frame,art,step){
 if(face==='up')return;
 const front=face==='down',sign=face==='left'?-1:1;
 const original=nativeName(art.walkPosher)==='npcs';
 const k=46/128*(original?art.npcLayout.scale:1);
 const center=original?64:80;
 const left=Math.round(px-center*k),top=Math.round(py-(original?118:134)*k);
 const lift=step!=null&&step%2&&!art.actorQuiet?1.8:0;
 const hand=original?80-lift:front?CART_FRONT_Y:CART_HAND_Y[frame];
 const x=left+(front?center:center+sign*(original?20:CART_HAND_X))*k,y=top+hand*k;
 c.save();c.lineCap='round';c.lineJoin='round';
 for(const [tone,width] of [['#6d4255',2.65],['#ffc37d',1.18]]){
  c.beginPath();
  if(original&&front){
   c.moveTo(x-7.3,y+1.6);c.lineTo(cx-10,cy-10);
   c.moveTo(x+5,y+1.6);c.lineTo(cx+10,cy-10);
   c.moveTo(x-7.3,y+1.6);c.lineTo(x+5,y+1.6);
  }else if(front){
   c.moveTo(x-5.15,y+1);c.lineTo(cx-10,cy-10);
   c.moveTo(x+5.15,y+1);c.lineTo(cx+10,cy-10);
   c.moveTo(x-5.5,y+1);c.lineTo(x+5.5,y+1);
  }else{
   c.moveTo(x-3*sign,y);c.lineTo(x+4*sign,y);c.lineTo(cx-6*sign,cy-9);
  }
  c.strokeStyle=tone;c.lineWidth=width;c.stroke();
 }
 c.restore();
}
// Wheel axle and planted heels, relative to the one occupied route point.
// Leave the bottles visible beyond the brim when travelling north.
const offsets={left:[-13,0,12,-1],right:[13,0,-12,-1],up:[4,-20,-3,12],down:[0,6,0,-10]};
export function reliefCart(c,s,art,quiet){
 const at=aidPosition(s);if(!at)return;
 const [x,y]=xy(at.x,at.y),{at:index,u}=s.relief;
 const here=AID_ROUTE[index],prev=AID_ROUTE[index-1];
 // While waiting at a bend Posher is still holding the incoming handle.
 // Round the corner over the first part of the next step, even after reload.
 const from=prev?towards(here.x-prev.x,here.y-prev.y):at.face;
 const a=offsets[from],b=offsets[at.face],t=unit(u/.72),v=t*t*(3-2*t);
 const turning=from==='up'?.76:at.face==='up'?.24:.5;
 const face=v<turning?from:at.face,mix=i=>a[i]+v*(b[i]-a[i]);
 const cx=x+mix(0),cy=y+mix(1),px=x+mix(2),py=y+mix(3);
 const push=at.moving&&!quiet,phase=push?Math.floor((index+u)*3)%3:0;
 const drawCart=()=>medicineCart(c,cx,cy+(phase===1?.45:0),face,quiet?0:(index+u)*7);
 const frame=at.moving?Math.floor((index+u)*2.5)%4:1;
 const step=at.moving?frame:null;
 const drawPosher=()=>{
  // The cart travels at a distance-based cadence. Keep the forward grip
  // while parked and do not swap her walking frame for the talking pose.
  if(!art.walkPosher){posher(c,art,face,2,px,py);return;}
  residentStride(c,art,art.walkPosher,px,py,face,nativeName(art.walkPosher)?step:frame,46,true);
 };
 if(face==='up'){drawCart();drawPosher();}
 else{
  if(face!=='down')pushBar(c,px,py,cx,cy,face,frame,art,step);
  drawPosher();
  if(face==='down')pushBar(c,px,py,cx,cy,face,frame,art,step);
  drawCart();
 }
 if(!at.moving&&index>1&&!quiet){
  const blink=(s.clock*.7)%3;if(blink<.45)glint(c,cx+8,cy-20,2.45*Math.sin(blink*Math.PI/.45),honey);
 }
}
const devices={sickCot:['cot',.88],phialCrate:['chest',.72],wardBasin:['basin',.74],herbPress:['press',.8],still:['retort',.9]};
export function pharmacyProp(c,s,art,o,x,y,quiet){
 if(o.kind==='wardPosher'){
  const near=Math.abs(o.x-s.p.x)+Math.abs(o.y-s.p.y)<=3,phase=s.clock%4.2;
  const face=near?towards(s.p.x-o.x,s.p.y-o.y,'down'):phase<3?'right':'down';
  posher(c,art,face,null,x,y);
  if(delivered(s)&&!flaskStatus(s))pharmacyPiece(c,art,'phial',x,y-40,.55);
  return true;
 }
 const item=devices[o.kind];if(!item)return false;pharmacyPiece(c,art,item[0],x,y,item[1]);
 if(o.kind==='still'&&delivered(s)){
  ellipse(c,x-6,y-13,4,2,'#e8a256');
  if(!quiet)for(let j=0;j<3;j++){
   const u=(s.clock*.64+j/3)%1,w=2+u*4,a=x+8+Math.sin(u*5+j)*3,b=y-37-u*16;
   c.save();c.globalAlpha=.56*(1-u);stroke(c,[[a-w,b+2],[a,b],[a+w,b-1]],cream,1.5);c.restore();
  }
 }
 if(o.kind==='sickCot'&&delivered(s)){
  polygon(c,[[x-16,y-14],[x-8,y-18],[x-3,y-16],[x-4,y-11],[x-13,y-9]],'#859d7e',ink);
 }
 return true;
}
function emptyPhial(c){
 c.beginPath();c.moveTo(-2,-7);c.lineTo(-2,-4);
 c.bezierCurveTo(-11,2,-5,8,0,8);c.bezierCurveTo(5,8,11,2,2,-4);
 c.lineTo(2,-7);c.closePath();wash(c,'#ccf6edd9','#615068',1);
 oval(c,0,-7,3.55,1.42,'#fff6cd','#615068',1);
 oval(c,-3.1,.6,1.3,2.4,'#fffcef',null,0,.54);
}
export function pharmacyEffects(c,s,art,p=s.p,quiet=false){
 for(const e of s.events){
  if(!['loadPhials','takeMedicine','aidArrive','flaskGift','flaskRefill','flaskSave'].includes(e.type))continue;
  const age=s.clock-e.t,life=Math.min(1.14,e.life??1);
  if(age<0||age>=life)continue;
  const [x,y]=xy(e.at.x,e.at.y),u=age/life;
  if(e.type==='aidArrive'){
   lockClick(c,x,y,age,quiet,true,21);
   if(age>=.21&&age<.84)glint(c,x+15,y-29,quiet?3:4.3*Math.sin((age-.21)*Math.PI/.63),mint);
  }else if(e.type==='loadPhials'){
   c.save();c.globalAlpha*=unit((1-u)*4);
   const shift=quiet?0:8*(1-u);
   pharmacyPiece(c,art,'phial',x+16,y-14-shift,.53);
   lockClick(c,x+16,y-20,age-.46,quiet,true,8);
   c.restore();
  }else{
   const spent=e.type==='flaskSave';
   if(spent&&age<.55)settle(c,x,y+5,age/.55,quiet,17,mint);
   sidePrize(c,p,{x,y:y-(spent?2:11)},u,quiet,side=>{
    if(spent&&u>=.36){c.save();c.scale(.79,.79);emptyPhial(c);c.restore();}
    else pharmacyPiece(c,art,'phial',0,9,.54);
    if(spent){
     const h=quiet?7:3+10*unit(u*2.1);
     c.beginPath();c.moveTo(7*side-3,-h);c.lineTo(7*side+3,-h);
     c.moveTo(7*side,-h-3);c.lineTo(7*side,-h+3);
     wash(c,null,mint[0],4);wash(c,null,mint[2],2.3);
    }
   },{face:e.face,big:e.type==='flaskGift',colors:spent?null:e.type==='flaskRefill'?rose:honey});
  }
 }
}
