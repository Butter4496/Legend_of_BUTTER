import {drawActorFrame} from './worldtree-actor-ink.js?v=ground205';
import {npcFrame,residentPose,residentShadow} from './worldtree-npc-art.js?v=duels295';
import {erpin} from './worldtree-journey-scenery.js?v=duels295';
import {facingColumn} from './worldtree-facing.js?v=turn11';
import {ELITE_ART} from './assets/trickcal-elites71/atlas.js';
import {RELIC_DUNGEONS,relicGiftReady,relicDeviceCleared,relicBossPoint,relicKnot,relicBowStart} from './worldtree-relic-dungeons.js?v=duels295';
import {DIRECTIONS} from './worldtree-world.js?v=relic23';

const T=32;
const palette={
 staff:['#494255','#736681'],bow:['#52453d','#8f7762'],sword:['#543f3c','#8d6860'],
 rope:['#504646','#846e68'],shroud:['#3f4f50','#6d8681'],crown:['#514759','#958092']
};
const box=(c,x,y,w,h,color)=>{c.fillStyle=color;c.fillRect(x,y,w,h);};
function path(c,points,color,stroke=null){
 c.beginPath();
 for(const [i,[x,y]] of points.entries())if(i)c.lineTo(x,y);else c.moveTo(x,y);
 c.closePath();c.fillStyle=color;c.fill();
 if(stroke){c.strokeStyle=stroke;c.lineWidth=2;c.stroke();}
}
const center=p=>[p.x*T+16,p.y*T+16];
const ink='#373236',cream='#f4dfad',muted='#75685d';
export function relicFloor(c,map){
 const room=map.relicDungeon;if(!room)return false;
 const [wall,floor]=palette[room.id];
 box(c,0,0,c.canvas.width,c.canvas.height,wall);
 for(const [y,row] of map.tiles.entries())for(const [x,tile] of row.entries()){
  const l=x*T,t=y*T;
  if(tile!=='.'){
   const adjacent=map.tiles[y+1]?.[x]==='.'||map.tiles[y-1]?.[x]==='.'||row[x-1]==='.'||row[x+1]==='.';
   if(!adjacent){
    if((x+y)%3===0)box(c,l+7,t+15,16,2,'#1b192421');
    continue;
   }
   const rim=RELIC_DUNGEONS[room.id].color;
   box(c,l,t,32,32,'#302934');box(c,l+1,t+1,30,18,wall);
   box(c,l+1,t+1,30,2,rim+'a0');box(c,l+1,t+18,30,3,'#2b263c90');
   box(c,l+3,t+24,26,5,'#fff5c015');box(c,l+9,t+6,1,11,'#2b263c70');
   if(map.tiles[y+1]?.[x]==='.'&&x%3===1){
    box(c,l+12,t+19,8,9,ink);box(c,l+14,t+19,4,6,rim);
   }
   continue;
  }
  box(c,l,t,T,T,floor);
  box(c,l+1,t+1,30,30,(x+y)%2?'#ffffff08':'#2e1e270b');
  box(c,l,t+31,32,1,'#30263135');
  if(map.tiles[y-1]?.[x]!=='.'){
   box(c,l,t,32,5,'#30263155');box(c,l,t+5,32,1,'#ffffff28');
  }
  if(map.tiles[y+1]?.[x]!=='.')box(c,l,t+29,32,3,'#241c285a');
  if((x*17+y*13)%11<3){
   box(c,l+7,t+11,5,2,'#33283135');box(c,l+17,t+22,3,1,'#fff1ce45');
   if(room.id==='shroud'){box(c,l+8,t+22,2,7,'#526d5a');box(c,l+10,t+20,4,3,'#adc79b');}
  }
  if(room.part==='boss'&&x>=9&&x<=15&&y>=6&&y<=11){
   const seam='#f2d1a54c';
   if(x===9||x===15)box(c,l+(x===9?20:11),t,2,T,seam);
   if(y===6||y===11)box(c,l,t+(y===6?16:10),T,2,seam);
  }
 }
 return true;
}
function jewel(c,x,y,color,size=8){
 path(c,[[x,y-size],[x+size,y],[x,y+size],[x-size,y]],color,ink);
 box(c,x-1,y-4,2,3,'#fff6d5');
}
function studs(c,x,y,color){
 box(c,x-12,y-4,24,8,ink);box(c,x-10,y-3,20,6,color);
 box(c,x-9,y-2,3,2,cream);box(c,x+6,y-2,3,2,cream);
}
export function relicDoor(c,map,door,locked){
 if(!map.relicDungeon)return false;
 const [x,y]=center(door),color=RELIC_DUNGEONS[map.relicDungeon.id].color;
 c.save();c.translate(x,y);
 c.rotate({up:0,right:Math.PI/2,down:Math.PI,left:-Math.PI/2}[door.face]);
 box(c,-14,-16,28,32,ink);
 box(c,-11,-13,22,27,locked?'#685157':'#453b45');
 box(c,-11,-13,22,4,color);
 box(c,-14,-14,4,24,color);box(c,10,-14,4,24,color);
 box(c,-10,12,20,3,cream);
 if(locked){
  for(let x=-8;x<10;x+=6)box(c,x,-8,2,19,cream);
  jewel(c,0,1,door.relicSeal?'#edb174':'#b38e81',5);
 }else path(c,[[-5,5],[0,-2],[5,5],[0,3]],cream);
 c.restore();
 return true;
}
export function relicProp(c,s,map,obj,x,y,art,treasure){
 const room=map.relicDungeon;if(!room)return false;
 const color=RELIC_DUNGEONS[room.id].color;
 if(obj.kind==='relicKeyChest'||obj.kind==='relicMasterChest'){
  const master=obj.kind==='relicMasterChest',open=s.dungeons?.[master?'master':'keys'].has(room.id);
  box(c,x-14,y-17,28,18,ink);box(c,x-12,y-15,24,14,master?'#b48258':'#9b6c50');box(c,x-12,y-14,24,3,cream);
  box(c,x-3,y-12,6,6,open?'#655353':cream);
  if(open){box(c,x-13,y-24,26,7,ink);box(c,x-11,y-22,22,4,muted);}
  return true;
 }
 if(obj.kind==='relicSign'){
  box(c,x-3,y-15,6,15,ink);box(c,x-12,y-26,24,15,ink);box(c,x-10,y-24,20,11,color);
  box(c,x-6,y-20,12,2,cream);box(c,x-6,y-16,8,1,cream);return true;
 }
 if(obj.kind!=='relicPedestal')return false;
 path(c,[[x-12,y],[x-10,y-10],[x+10,y-10],[x+12,y]],muted,ink);
 studs(c,x,y-11,color);
 if(relicGiftReady(s,room))treasure(c,art,room.id,x,y-12,34);
 else jewel(c,x,y-20,'#59505c',7);
 return true;
}
function arrow(c,from,to,color){
 const [x,y]=center(from),[endX,endY]=center(to),dx=Math.sign(endX-x),dy=Math.sign(endY-y);
 c.save();c.translate(x,y);c.rotate(Math.atan2(dy,dx));
 box(c,8,-1,12,2,color);path(c,[[20,-4],[26,0],[20,4]],color);
 c.restore();
}
function device(c,at,tool,color,lit){
 const [x,y]=center(at),glow=lit?'#d0e5a1':color;
 box(c,x-11,y-9,22,20,'#372f39aa');
 box(c,x-9,y-7,18,16,glow);
 if(tool==='rope'){
  c.lineWidth=3;c.strokeStyle=ink;c.beginPath();c.arc(x,y-4,7,0,Math.PI*2);c.stroke();
 }else if(tool==='staff'){
  box(c,x-3,y-10,6,12,ink);jewel(c,x,y-11,lit?cream:'#a48fb0',5);
 }else if(tool==='sword'){
  path(c,[[x+3,y-8],[x-2,y-2],[x+2,y+1],[x-5,y+8],[x-1,y+1],[x-5,y-2]],ink);
 }else if(tool==='crown'){
  path(c,[[x-7,y+4],[x-7,y-7],[x,y-11],[x+7,y-7],[x+7,y+4]],'#d4e5db',ink);
  box(c,x+1,y-6,3,7,'#fff5dd');
 }else jewel(c,x,y,lit?cream:'#514951',6);
}
export function relicUnder(c,s,map,quiet){
 const room=map.relicDungeon;if(!room)return;
 const color=RELIC_DUNGEONS[room.id].color,dev=room.device;
 for(const e of s.events){
  if(e.type!=='relicRay')continue;
  const [x,y]=center(e.from),[tx,ty]=center(e.at);
  c.save();c.strokeStyle=room.id==='crown'?'#fff0b2':'#e2bd81';c.lineWidth=3;
  c.beginPath();c.moveTo(x,y);c.lineTo(tx,ty);c.stroke();c.restore();
 }
 if(room.part==='hall'){
  for(const [i,side] of ['west','east'].entries()){
   const x=i?17:7,lit=s.dungeons?.seals.has(room.id+'-'+side);
   const px=x*T+16,py=9*T+16;
   box(c,px-12,py+4,24,10,'#342b3999');box(c,px-9,py+3,18,7,color);
   jewel(c,px,py,lit?'#d8e4ac':color);
   for(let n=1;n<=3;n++)box(c,px+(i?1:-1)*n*10-2,py+9,4,2,lit?'#d8e4ac':color+'90');
  }
  return;
 }
 if(dev){
  const lit=relicDeviceCleared(s,room);
  for(const p of dev.hazard){
   const [x,y]=center(p);
   box(c,x-12,y-10,24,20,lit?'#93ad8570':dev.tool==='bow'?'#332f3d':color+'70');
   if(dev.tool==='bow'||dev.tool==='crown')arrow(c,p,dev.target,cream);
   if(dev.tool==='shroud')box(c,x-9,y-2,18,4,'#bdd0b4aa');
  }
  const [x,y]=center(dev.from);
  studs(c,x,y+4,color);arrow(c,dev.from,dev.target,cream);
  device(c,dev.target,dev.tool,color,lit);
  return;
 }
 const boss=s.relicBoss;
 if(!boss)return;
 if(room.id==='shroud')device(c,relicKnot,'shroud',color,boss.phase==='open');
 if(room.id==='bow'){
  const from=relicBowStart;
  const [x,y]=center(from);studs(c,x,y+4,color);arrow(c,from,relicBossPoint,cream);
 }
 if(boss.phase==='wind')for(const p of boss.marks)battleTile(c,p,room.id,false,quiet);
 if(boss.phase==='strike')for(const [,marks] of boss.strikes)for(const p of marks)battleTile(c,p,room.id,false,quiet);
 for(const strike of s.events){
  if(strike.type!=='relicStrike'||strike.id!==room.id)continue;
  const u=Math.min(1,(s.clock-strike.t)/strike.life);
  c.save();c.globalAlpha=1-u;
  for(const at of strike.marks){
   battleTile(c,at,room.id,true,quiet);
   impactAccent(c,at,room.id,u,quiet);
  }
  c.restore();
 }
 for(const e of s.events){
  if(e.type!=='relicSpark')continue;
  const [x,y]=center(e.at),size=Math.max(1,Math.floor(9-10*(s.clock-e.t)));
  for(const dir of Object.values(DIRECTIONS))jewel(c,x+dir[0]*22,y+dir[1]*15,cream,size);
 }
}
function battleTile(c,p,id,strike,quiet){
 const [x,y]=center(p);
 const colors={
  staff:'#b66b95',bow:'#b77940',sword:'#bf582f',rope:'#b46a55',shroud:'#996898',crown:'#c3a13e'
 };
 const color=colors[id];
 box(c,x-14,y-14,28,28,color+(strike?'e5':quiet?'bb':'a6'));
 if(id==='crown'||id==='bow'){
  box(c,x-4,y-16,8,32,color);
  box(c,x-1,y-16,2,32,cream);
  return;
 }
 if(id==='sword'||id==='shroud'){
  path(c,[[x-12,y+9],[x+9,y-11],[x+12,y-8],[x-8,y+12]],cream);
  return;
 }
 if(id==='rope'){
  for(const off of [-6,6]){
   c.strokeStyle=cream;c.lineWidth=2;c.beginPath();c.ellipse(x+off,y,7,4,0,0,Math.PI*2);c.stroke();
  }
  return;
 }
 jewel(c,x,y,cream,strike?9:5);
}
function impactAccent(c,at,id,u,quiet){
 const [x,y]=center(at),rise=quiet?0:Math.sin(u*Math.PI)*12;
 switch(id){
  case 'staff':
   for(const side of [-1,1])jewel(c,x+side*(5+u*7),y-4-rise,'#ffd8e3',4);
   break;
  case 'bow':
   path(c,[[x+2,y-15],[x-7,y],[x-2,y],[x-4,y+10],[x+8,y-4],[x+2,y-4]],'#fff2b3');
   break;
  case 'sword':
   path(c,[[x-8,y+7],[x-10,y-1],[x-2,y-6-rise],[x,y-14-rise],[x+6,y-6],[x+10,y+6]],'#ec8f55',ink);
   box(c,x-2,y-5,4,9,'#ffe2a2');
   break;
  case 'rope':
   box(c,x-2,y-12-rise,4,13,'#59424f');jewel(c,x,y-rise,'#bb967b',8);
   break;
  case 'shroud':
   c.strokeStyle='#e7c9f2';c.lineWidth=3;c.beginPath();c.arc(x,y,13+u*5,.7,3.35);c.stroke();
   break;
  case 'crown':
   jewel(c,x,y-3,'#fadd78',9);box(c,x-3,y-10,6,8,'#fffbde');
   break;
 }
}
function opalParasol(c,x,feet,open,wind,lanternOn){
 // Opal runs this trial through a jewel-lit parasol mechanism.
 const y=feet-40,raised=open?-4:0;
 box(c,x-2,y+10,4,28,'#b49a8a');
 box(c,x-8,feet-4,16,5,ink);
 path(c,[[x-27,y+11+raised],[x-19,y-3+raised],[x-8,y-12+raised],[x,y-16+raised],[x+13,y-10+raised],[x+23,y+1+raised],[x+27,y+11+raised]],wind?'#dca3b4':'#a782ad',ink);
 for(const d of [-1,1]){
  path(c,[[x+d*3,y-13+raised],[x+d*18,y+10+raised],[x+d*6,y+10+raised]],'#e0afcf');
  jewel(c,x+d*19,y+14+raised,'#d4b5e0',4);
 }
 if(open&&lanternOn)jewel(c,x,y+21,'#ffe8ab',9);
}
function shadyBody(c,art,b,x,feet,clock,quiet){
 const active=(b.phase==='wind'||b.phase==='strike')&&art.relicShadyAttack;
 const image=active?art.relicShadyAttack:art.relicShadyIdle;
 if(!image)return;
 const clip=ELITE_ART.heroes.shady.clips[active?'attack':'idle'];
 const beat=Math.max(0,(clock-b.since)/Math.max(.01,b.until-b.since));
 const progress=active?(b.phase==='strike'?.63+Math.min(1,beat)*.35:Math.min(.62,beat*.62)):(clock%clip.duration)/clip.duration;
 const frame=quiet?(active?Math.floor(clip.count*.36):0):Math.max(0,Math.floor(clip.count*progress));
 const scale=.49;
 c.save();
 c.translate(x,feet);
 if(b.face==='left')c.scale(-1,1);
 drawActorFrame(c,image,(frame%clip.columns)*clip.width,Math.floor(frame/clip.columns)*clip.height,clip.width,clip.height,
  -clip.origin[0]*scale,-clip.origin[1]*scale,clip.width*scale,clip.height*scale,{clock,quiet,smooth:true});
 c.restore();
}
export function relicBossArt(c,s,map,art,treasure,quiet){
 const b=s.relicBoss;
 if(!b||!b.hp&&(b.phase!=='salute'||s.clock>=b.until))return;
 const {id}=map.relicDungeon;
 const [x,y]=center(relicBossPoint),open=b.phase==='open',wind=b.phase==='wind',striking=b.phase==='strike';
 const pose=wind||striking||b.phase==='salute'?2:b.phase==='recoil'?1:null;
 const feet=y+11;
 c.save();
 if(id==='staff'||id==='shroud'||id==='bow')residentShadow(c,x,feet,56);
 if(!quiet&&b.phase==='recoil')c.translate(Math.round(Math.sin((s.clock-b.since)*25)*2),0);
 if(id==='staff')opalParasol(c,x,feet,open,wind,s.lanternOn);
 else if(id==='bow'&&art.relicNeti){
  c.imageSmoothingEnabled=false;
   drawActorFrame(c,art.relicNeti,(pose??residentPose('neti',s.clock))*64,facingColumn[b.face]*64,64,64,
   x-29,feet-66,58,58,{clock:s.clock,quiet,smooth:true,inkSize:64});
  device(c,relicBossPoint,'bow','#c49256',open);
 }else if(id==='sword'&&art.npcs){
  npcFrame(c,art,'ifrit',x,feet,b.face,pose,55);
  if(wind||striking)treasure(c,art,'sword',x+(b.face==='left'?-17:17),feet-16,30);
 }else if(id==='rope'&&art.npcs){
  npcFrame(c,art,'belita',x,feet,b.face,pose,55);
  if(open)device(c,relicBossPoint,'rope','#b18a70',true);
 }else if(id==='shroud')shadyBody(c,art,b,x,feet,s.clock,quiet);
 else if(id==='crown'&&art.queenHome)erpin(c,art,x,feet,53,b.face,s.clock,wind||striking?'offer':'worn',wind||striking?1:0);
 if(b.hp)for(let i=0;i<b.hp;i++)box(c,x-(b.hp*7)/2+i*7,feet-63,5,4,cream);
 c.restore();
}
