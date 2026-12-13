import {RELIC_DUNGEONS,relicGiftReady,relicDeviceCleared,relicBossPoint,relicKnot} from './worldtree-relic-dungeons.js?v=dungeons293';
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
 if(!boss?.hp)return;
 if(room.id==='shroud')device(c,relicKnot,'shroud',color,boss.phase==='open');
 if(room.id==='crown')for(let y=8;y<=13;y++)box(c,12*T+14,y*T,4,T,'#f6dfa270');
 for(const p of boss.marks){
  const [x,y]=center(p);
  box(c,x-14,y-14,28,28,quiet?'#bd5c49aa':'#9f3e48ba');
  box(c,x-10,y-10,20,20,'#f5ab7c55');
  path(c,[[x-4,y-6],[x+4,y-6],[x+1,y+3],[x-1,y+3]],cream);
  box(c,x-1,y+6,2,2,cream);
 }
 for(const e of s.events){
  if(e.type!=='relicSpark')continue;
  const [x,y]=center(e.at),size=Math.max(1,Math.floor(9-10*(s.clock-e.t)));
  for(const dir of Object.values(DIRECTIONS))jewel(c,x+dir[0]*22,y+dir[1]*15,cream,size);
 }
}
export function relicBossArt(c,s,map,art,treasure,quiet){
 const b=s.relicBoss;if(!b?.hp)return;
 const {id}=map.relicDungeon,color=RELIC_DUNGEONS[id].color;
 const [x,y]=center(relicBossPoint),open=b.phase==='open',wind=b.phase==='wind';
 const bodyColor=open?'#d2b78e':color;
 c.save();c.translate(x,y+10);
 c.fillStyle='#30283288';c.beginPath();c.ellipse(0,0,26,7,0,0,Math.PI*2);c.fill();
 const shapes={
  staff:[[-22,-7],[-18,-26],[-11,-36],[0,-46],[11,-36],[18,-26],[22,-7],[10,-4],[0,-9],[-10,-4]],
  bow:[[-21,-11],[-23,-23],[-16,-36],[-4,-40],[14,-36],[23,-26],[21,-11],[12,-5],[-12,-5]],
  sword:[[-27,-9],[-26,-25],[-17,-35],[-8,-41],[8,-41],[17,-35],[26,-25],[27,-9],[16,-5],[-16,-5]],
  rope:[[-24,-8],[-17,-20],[-15,-33],[-6,-40],[6,-40],[15,-33],[17,-20],[24,-8],[16,-3],[-16,-3]],
  shroud:[[-25,-5],[-19,-25],[-9,-36],[0,-39],[9,-36],[19,-25],[25,-5],[13,-8],[6,-4],[-7,-9],[-16,-4]],
  crown:[[-20,-5],[-23,-18],[-18,-35],[-9,-42],[9,-42],[18,-35],[23,-18],[20,-5],[12,-2],[-12,-2]]
 };
 if(!quiet&&b.phase==='recoil')c.translate(Math.round(Math.sin(s.clock*45)*2),0);
 path(c,shapes[id],bodyColor,ink);
 box(c,-12,-27,24,9,ink);
 box(c,-8,-24,4,3,wind?'#ff9d6d':cream);box(c,4,-24,4,3,wind?'#ff9d6d':cream);
 const centreY=open?-13:-16;
 jewel(c,0,centreY,open?'#ffdf8e':id==='crown'?'#bde0d3':muted,open?8:5);
 if(open)treasure(c,art,id,22,-37,22);
 for(let i=0;i<b.hp;i++)box(c,-(b.hp*7)/2+i*7,-48,5,4,cream);
 c.restore();
}
