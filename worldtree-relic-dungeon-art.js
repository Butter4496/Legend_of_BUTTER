import {bridgeCount,energy,eyeRadius,forgeIndex,mirrors,mirrorAngles,rails,rayPath,receiver,spans,sun,trialDone,trialSolid,watchers,wisps} from './worldtree-relic-trials.js?v=flow331';
import {activeDevice,bars,relayOpen} from './worldtree-relic-relay.js?v=var330';
import {vaultDepth,vaultInlay} from './worldtree-room-backdrop.js?v=petal334';
import {templeWall} from './worldtree-environment-masonry.js?v=petal334';
import {materialFill,materialPattern} from './worldtree-environment-tiles.js?v=petal334';
import {relicConduit,relicFloorPath} from './worldtree-relic-layout.js?v=flow331';
import {environmentProp} from './worldtree-environment-art.js?v=petal334';
import {worldSize} from './worldtree-render-density.js?v=quality314';
import {foeHitAlpha} from './worldtree-foe-hurt.js?v=combat201';
import {relicCastFrame,relicCastPose} from './worldtree-relic-cast-art.js?v=cycles308';
import {ifritCombatFrame} from './worldtree-ifrit-art.js?v=cycles308';
import {bossWalkFrame} from './worldtree-boss-walk.js?v=walk306';
import {npcFrame,residentShadow} from './worldtree-npc-art.js?v=duels295';
import {erpin} from './worldtree-journey-scenery.js?v=petal334';
import {RELIC_DUNGEONS,relicHint,relicGiftReady,relicDeviceCleared,relicBossPosition,relicLampLifts} from './worldtree-relic-dungeons.js?v=flow331';
import {relicDuelGround,relicDeviceGround} from './worldtree-relic-duel-effects.js?v=round333';
import {bossOpen} from './worldtree-boss-cycles.js?v=cycles308';
import {bossPose} from './worldtree-boss-feedback.js?v=impact309';

const T=32;
const palette={
 staff:['#353341','#736681'],bow:['#3f3633','#8f7762'],sword:['#3e3039','#8d6860'],
 rope:['#3d3343','#846e68'],shroud:['#2d4242','#6d8681'],crown:['#443b46','#958092']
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
export function relicFloor(c,map,art){
 const room=map.relicDungeon;if(!room)return false;
 const [wall,floor]=palette[room.id];
 const {width,height}=worldSize(c);if(art?.eliasAtlas)vaultDepth(c,map,art,room.id);else box(c,0,0,width,height,wall);
 for(const [y,row] of map.tiles.entries())for(const [x,tile] of row.entries()){
  const l=x*T,t=y*T;
  if(tile!=='.'){
   if(art?.eliasAtlas){templeWall(c,map,x,y,room.id,art);continue;}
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
  const material=materialFill(c,art,'relic'+room.id[0].toUpperCase()+room.id.slice(1),l,t,T,T);
  if(!material){box(c,l+1,t+1,30,30,(x+y)%2?'#ffffff08':'#2e1e270b');box(c,l,t+31,32,1,'#30263135');}
  if(row[x-1]!=='.'){box(c,l,t,4,T,'#25163025');box(c,l,t,1,T,'#25163037');}
  if(row[x+1]!=='.')box(c,l+29,t,3,T,'#25163028');
  if(map.tiles[y-1]?.[x]!=='.'){
   box(c,l,t,32,4,'#3026313d');
  }
  if(map.tiles[y+1]?.[x]!=='.')box(c,l,t+29,32,3,'#241c285a');
  if((x*17+y*13)%11<3){
   box(c,l+7,t+11,5,2,'#33283135');box(c,l+17,t+22,3,1,'#fff1ce45');
   if(room.id==='shroud'){box(c,l+8,t+22,2,7,'#526d5a');box(c,l+10,t+20,4,3,'#adc79b');}
  }
 }
 if(art?.eliasAtlas)vaultInlay(c,map,room.id,art);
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
export function relicDoor(c,map,door,locked,art){
 if(!map.relicDungeon)return false;
 const [x,y]=center(door),color=RELIC_DUNGEONS[map.relicDungeon.id].color;
 c.save();c.translate(x,y);
 c.rotate({up:0,right:Math.PI/2,down:Math.PI,left:-Math.PI/2}[door.face]);
 if(environmentProp(c,art,locked?'archLocked':'archOpen',0,0)){
  if(locked)jewel(c,0,-1,door.relicSeal?'#ffcd57':color,6);
  c.restore();return true;
 }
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
 if(['relicKeyChest','relicMasterChest','relicSupplies'].includes(obj.kind)){
  const master=obj.kind==='relicMasterChest',supply=obj.kind==='relicSupplies',open=supply?s.dungeons?.seals.has(room.id+'-supplies'):s.dungeons?.[master?'master':'keys'].has(room.id);
  if(environmentProp(c,art,open?'chestOpen':'chestClosed',x,y)){
   if(master)jewel(c,x,y-10,open?'#736476':color,3);
   if(supply&&!open)path(c,[[x-4,y-10],[x,y-8],[x+4,y-10],[x,y-5]],'#d8917b');
   return true;
  }
  box(c,x-14,y-17,28,18,ink);box(c,x-12,y-15,24,14,master?'#b48258':'#9b6c50');box(c,x-12,y-14,24,3,cream);
  box(c,x-3,y-12,6,6,open?'#655353':cream);
  if(supply&&!open){path(c,[[x-5,y-8],[x-3,y-11],[x,y-9],[x+3,y-11],[x+5,y-8],[x,y-3]],'#d28d7c',ink);}
  if(open){box(c,x-13,y-24,26,7,ink);box(c,x-11,y-22,22,4,muted);}
  return true;
 }
 if(obj.kind==='relicSign'){
  if(environmentProp(c,art,'relicSign',x,y))return true;
  box(c,x-3,y-15,6,15,ink);box(c,x-12,y-26,24,15,ink);box(c,x-10,y-24,20,11,color);
  box(c,x-6,y-20,12,2,cream);box(c,x-6,y-16,8,1,cream);return true;
 }
 if(obj.kind!=='relicPedestal')return false;
 if(!environmentProp(c,art,'pedestal',x,y)){
 path(c,[[x-12,y],[x-10,y-10],[x+10,y-10],[x+12,y]],muted,ink);
 studs(c,x,y-11,color);
 }
 if(relicGiftReady(s,room))treasure(c,art,room.id,x,y-12,34);
 else jewel(c,x,y-20,'#59505c',7);
 return true;
}
function device(c,at,tool,color,lit,art){
 const [x,y]=center(at),glow=lit?'#d0e5a1':color;
 const model={bow:lit?'bowLit':'plate',sword:'rock',rope:'cleat',crown:'prism',shroud:'eye'}[tool];
 if(model&&environmentProp(c,art,tool==='bow'?model:model+(lit?'Lit':'Idle'),x,y+(tool==='bow'?9:13)))return;
 if(tool==='bow'){
  path(c,[[x-13,y-6],[x+13,y-6],[x+13,y+9],[x-13,y+9]],lit?'#afbb8c':'#8f7a62',ink);
  box(c,x-10,y-4,20,2,'#e3c995');box(c,x-4,y-1,8,6,lit?'#dae4b0':'#cfb48b');return;
 }
 if(tool==='sword'){
  if(lit){for(const [dx,dy]of [[-8,3],[7,-2],[3,7]])path(c,[[x+dx-4,y+dy],[x+dx,y+dy-4],[x+dx+5,y+dy],[x+dx+2,y+dy+3]],'#bca28a',ink);return;}
  path(c,[[x-14,y+9],[x-16,y-5],[x-9,y-17],[x+7,y-18],[x+15,y-8],[x+14,y+7],[x+5,y+13]],'#a59083',ink);
  path(c,[[x-11,y-4],[x-6,y-13],[x+5,y-14],[x+11,y-6]],'#c4b297');
  c.strokeStyle=ink;c.lineWidth=2;c.beginPath();c.moveTo(x+2,y-16);c.lineTo(x-3,y-6);c.lineTo(x+2,y-2);c.lineTo(x-4,y+10);c.stroke();return;
 }
 if(tool==='staff'){
  if(environmentProp(c,art,lit?'lampOn':'lampOff',x,y+9,1.1))return;
  box(c,x-8,y+5,16,7,ink);box(c,x-6,y+5,12,5,color);box(c,x-3,y-9,6,17,ink);
  path(c,[[x-9,y-8],[x-8,y-22],[x+8,y-22],[x+9,y-8]],lit?'#f1d79b':'#766677',ink);
  box(c,x-6,y-19,12,2,lit?'#fff1c2':'#9d8c9c');
  if(lit)path(c,[[x-4,y-11],[x-5,y-16],[x,y-21],[x+4,y-15],[x+3,y-11]],'#fff1bc');return;
 }
 if(tool==='rope'){
  box(c,x-5,y-1,10,15,ink);box(c,x-3,y-1,6,11,'#ac8f79');
  c.lineWidth=5;c.strokeStyle=ink;c.beginPath();c.ellipse(x,y-5,9,7,0,0,Math.PI*2);c.stroke();
  c.lineWidth=2;c.strokeStyle=lit?'#f4d9a0':'#c8ac82';c.stroke();
  if(lit){c.strokeStyle='#f2d39b';c.beginPath();c.moveTo(x-12,y+2);c.lineTo(x+12,y+2);c.stroke();}return;
 }
 if(tool==='crown'){
  path(c,[[x-9,y+9],[x-7,y-13],[x+7,y-13],[x+9,y+9]],'#a59182',ink);
  path(c,[[x-7,y-13],[x,y-20],[x+7,y-13],[x,y-5]],lit?'#fff1b8':'#c8ded5',ink);box(c,x+1,y-14,2,5,'#fff8dc');return;
 }
 // An actual watcher's eye, rather than another interchangeable tool icon.
 path(c,[[x-11,y-3],[x-7,y-14],[x+6,y-14],[x+11,y-3],[x+7,y+6],[x-7,y+6]],'#807584',ink);
 path(c,[[x-8,y-4],[x,y-9],[x+8,y-4],[x,y+1]],lit?'#a5ba9c':'#ead4bd',ink);
 box(c,x-1,y-8,3,8,lit?'#879280':'#4d3e50');
}

// Inlaid brass follows the floor to the lock it controls. After activation
// a bead travels the same path, including around corners.
function conduit(c,points,lit,clock,quiet){
 const legs=[];let length=0;
 c.save();c.lineJoin='round';c.beginPath();
 for(const [i,[x,y]]of points.entries()){
  if(!i){c.moveTo(x,y);continue;}
  c.lineTo(x,y);
  const [a,b]=points[i-1],d=Math.hypot(x-a,y-b);
  if(d)legs.push({a,b,x,y,d,start:length});
  length+=d;
 }
 for(const [w,color]of [[5,'#453241ac'],[3,lit?'#82a88a':'#776059'],[1,lit?'#e1efab':'#c39a71']]){
  c.lineWidth=w;c.strokeStyle=color;c.stroke();
 }
 if(lit&&!quiet&&length){
  const t=clock*85%length,leg=legs.find(l=>t<l.start+l.d);
  const u=(t-leg.start)/leg.d,x=Math.round(leg.a+(leg.x-leg.a)*u),y=Math.round(leg.b+(leg.y-leg.b)*u);
  box(c,x-3,y-1,7,3,'#fcdf76');box(c,x-1,y-3,3,7,'#fff6c7');
 }
 c.restore();
}
function shutter(c,s,open,quiet){
 const lift=s.events.findLast(e=>e.type==='relayLift');
 const u=!open?0:!lift||quiet?1:Math.min(1,(s.clock-lift.t)/.42);
 const x=bars[0].x*T,y=bars[0].y*T,h=bars.length*T;
 box(c,x+7,y,18,h,'#43344266');
 for(const side of [8,22])box(c,x+side,y,2,h,'#aa805c');
 for(let i=0;i<6;i++)box(c,x+10,y+6+i*16,12,3,'#493543');
 const mid=Math.round((1-u)*h/2);
 for(const bottom of [false,true]){
  c.save();c.translate(x,bottom?y+h:y);if(bottom)c.scale(1,-1);
  for(const dx of [6,14,22]){
   box(c,dx-1,0,6,mid,'#322735');box(c,dx,0,4,mid,'#725564');
   box(c,dx,0,1,mid,'#c89571');
  }
  box(c,2,mid-6,28,7,ink);box(c,3,mid-5,26,4,'#a96546');box(c,3,mid-5,26,1,'#ffca74');
  for(const dx of [6,24])box(c,dx,mid-4,2,2,cream);
  c.restore();
 }
 if(!open)jewel(c,x+16,y+h/2,'#ffbd5a',8);
}
function wardLights(c,s,map,quiet){
 const room=map.relicDungeon,guard=room.part==='guard';
 const lock=guard?map.exits.find(e=>e.relicGuard):map.props.find(p=>p.kind==='relicKeyChest');
 if(!lock||!guard&&s.dungeons?.keys.has(room.id))return;
 const [x,y]=center(lock);
 for(let i=0;i<2;i++){
  const id='relic-'+room.id+(guard?'-inner-guard-':'-keeper-')+i;
  const freed=s.cleared.has(id),a=x+(i?10:-10),b=y+16;
  jewel(c,a,b,freed?'#ceef89':'#77464a',5);
  const e=!quiet&&s.events.findLast(ev=>ev.type==='foeDown'&&ev.id===id);
  if(!e)continue;
  const [ox,oy]=center(e.at),t=Math.min(1,(s.clock-e.t)/.72);
  for(let j=3;j>=0;j--){
   const u=Math.max(0,t-j*.04);
   jewel(c,ox+(a-ox)*u,oy+(b-oy)*u-24*Math.sin(u*Math.PI),'#ffe08a',5-j);
  }
 }
}
function sparks(c,s,p,quiet){
 const [x,y]=center(p);
 for(const dir of [-1,1]){
  const dy=quiet?5:Math.round(4*Math.sin(s.clock*3+dir));
  box(c,x+dir*11,y-10+dy,2,2,'#fff7b0');box(c,x+dir*8,y+dy,2,2,'#ffbd5a');
 }
}
function inset(c,x,y,w,h,r,color){
 c.fillStyle=color;c.beginPath();c.roundRect(x,y,w,h,r);c.fill();
}
function forge(c,s,quiet){
 const stops=rails.map(center),index=forgeIndex(s);
 for(const dy of [-4,4]){
  const points=stops.map(([x,y],i)=>[x+(i===1||i===2?dy:0),y+(i<2?dy:-dy)]);
  conduit(c,points,index===3,s.clock,quiet);
 }
 for(const [i,[x,y]] of stops.entries()){
  if(i===3){
   inset(c,x-13,y-13,26,26,8,ink);inset(c,x-12,y-12,24,24,7,'#e87935');inset(c,x-9,y-9,18,18,6,'#753b45');
   for(const d of [-1,1])for(const j of [-1,1])box(c,x+9*d-2,y+9*j-2,4,4,'#ffe386');
  }else jewel(c,x,y,'#bc7a4c',4);
 }
 const clink=s.events.findLast(e=>e.type==='forgeClink');
 if(clink&&index<3){
  const u=quiet?.6:((s.clock-clink.t)/clink.life);
  const [x,y]=stops[index];
  for(const n of [index-1,index+1]){
   if(!stops[n])continue;
   const [a,b]=stops[n];
   glint(c,x+(a-x)*u,y+(b-y)*u);
  }
 }
 const e=s.events.findLast(e=>e.type==='forgeSlide');
 const u=e?Math.min(1,(s.clock-e.t)/e.life):1;
 const block=e?{x:e.from.x+(e.at.x-e.from.x)*u,y:e.from.y+(e.at.y-e.from.y)*u}:rails[index];
 const [x,y]=center(block);
 inset(c,x-13,y-12,26,26,7,'#573d4c');inset(c,x-12,y-10,24,23,6,'#835759');
 inset(c,x-12,y-14,24,23,7,'#bb846b');inset(c,x-9,y-12,18,17,6,'#654555');
 for(const d of [-1,1])for(const j of [-1,1])box(c,x+d*10-1,y-4+j*9,3,3,'#ffd088');
 jewel(c,x,y-3,index===3?'#d6ff95':'#ff903f',7);
 if(index===3||e)sparks(c,s,block,quiet);
}
function spanArt(c,s,art,quiet){
 const n=bridgeCount(s);
 for(const [i,span]of spans.entries()){
  const vertical=span.face==='up',on=i<n;
  const pull=on&&!quiet&&s.events.findLast(e=>e.type==='relicRay'&&e.at===span.hook);
  // The first board lands before the first step. Number vertical boards
  // bottom-up, just like the actual crossing from the lower island.
  const planks=pull?Math.ceil((s.clock-pull.t)*52)+1:Infinity;
  for(const [k,q] of span.gap.entries()){
   const base=(vertical?span.gap.length-1-k:k)*4;
   const [x,y]=center(q);c.save();c.translate(x,y);if(vertical)c.rotate(-Math.PI/2);
   box(c,-16,-16,32,32,'#271e34');
   if(on){
    for(let j=-16;j<16;j+=8){
     const age=planks-base-(j+16)/8;
     if(age<=0)break;
     const lift=Math.max(0,3-age)*2;
     c.save();c.translate(0,-lift);
     box(c,j,-12,7,25,'#9f6247');box(c,j,-12,5,25,'#d09a68');box(c,j,-11,1,21,'#ffe0a2');c.restore();
    }
    for(const d of [-1,1]){box(c,-16,10*d-2,32,4,'#65394a');box(c,-16,10*d-1,32,2,'#e2ba77');}
   }else for(const d of [-1,1])box(c,-16,13*d,32,2,'#4d3453');
   c.restore();
  }
  const [x,y]=center(span.from);
  inset(c,x-11,y-11,22,23,9,'#633f52');inset(c,x-10,y-10,20,20,8,'#e4a561');
  inset(c,x-9,y-9,18,18,7,'#925554');box(c,x-4,y-10,7,1,'#ffdda3');
  c.save();c.translate(x,y);if(vertical)c.rotate(-Math.PI/2);
  for(const d of [-1,1])for(let j=0;j<6;j++)box(c,2-j,d*j-1,3,3,on?'#cfdfa8':'#ffda83');
  c.restore();
  device(c,span.hook,'rope','#ffdf99',on,art);
  if(i===n)sparks(c,s,span.hook,quiet);
 }
}
function glint(c,x,y){
 x=Math.round(x);y=Math.round(y);
 box(c,x-3,y-1,7,3,'#cd742d');box(c,x-1,y-3,3,7,'#ffce57');
 box(c,x-2,y,5,1,'#fff9cc');box(c,x,y-2,1,5,'#fff9cc');
}
function routeLights(c,route,clock,quiet){
 // Space the lights between cells so a doorway or floor device stays clear.
 if(route.length<2)return;
 const head=quiet?0:(clock*4.5)%(route.length+1);
 for(let i=1;i<route.length;i++){
  const a=route[i-1],b=route[i],x=(a.x+b.x+1)*16,y=(a.y+b.y+1)*16+6;
  box(c,x-2,y-2,5,5,'#553142');box(c,x-1,y-1,3,3,'#ffcd6a');
  if(!quiet&&Math.abs(head-i)<.65)glint(c,x,y);
 }
}
const hallPaths=new WeakMap(),sealPaths=new WeakMap();
function hallLights(c,s,map,quiet){
 if(!s.dungeons||s.dungeons.cleared.has(map.relicDungeon.id))return;
 const [,,,x,y]=relicHint(s,map);
 let path=hallPaths.get(map);
 if(!path||path.x!==x||path.y!==y){
  // A pedestal is solid until claimed. Lead up to it, never through it.
  const start={x:12,y:10},goal={x,y:y===8?9:y};
  path={x,y,route:relicFloorPath(map,start,goal,p=>map.exits.some(d=>p.x===d.x&&p.y===d.y&&(p.x!==x||p.y!==y)))};
  hallPaths.set(map,path);
 }
 routeLights(c,path.route,s.clock,quiet);
}
function trialArt(c,s,map,art,quiet,hero){
 const room=map.relicDungeon,id=room.id,done=trialDone(s,id);
 if(room.lanes.length){
  for(const [i,lane] of room.lanes.entries()){
   const lit=done||i===0&&s.dungeons.seals.has(id+'-relay');
   relicDeviceGround(c,s,lane,lit,quiet);
   device(c,lane.target,'bow','#dd9f63',lit,art);
  }
  if(id==='bow'&&!done){
   const level=energy(s),l=room.lanes;
   const [x,y]=center(l[0].target),[tx,ty]=center(l[1].from);
   conduit(c,[[x,y+10],[x,ty+11],[tx,ty+11]],level>0,s.clock,quiet);
   const tint=level>.3?'#fff589':'#ff864e';
   for(let i=0;i<5;i++){
    const px=x+16+i*T;
    box(c,px-4,ty+7,9,9,ink);box(c,px-3,ty+8,7,7,'#ae7449');
    box(c,px-2,ty+9,5,5,i<5*level?tint:'#5a4050');
   }
   if(level>0){
    sparks(c,s,l[1].from,quiet);
    // The floor can scroll offscreen on portrait phones.
    const [hx,hy]=center(hero);
    for(let i=0;i<5;i++){
     const a=Math.round(hx)-12+i*5,b=Math.round(hy)+14;
     box(c,a,b,5,5,ink);box(c,a+1,b+1,3,3,i<5*level?tint:'#805966');
    }
   }
   else if(s.dungeons.seals.has('bow-relay'))sparks(c,s,l[0].target,quiet);
  }
 }
 if(id==='sword')forge(c,s,quiet);
 if(id==='rope')spanArt(c,s,art,quiet);
 if(id==='shroud'&&!done){
  const past=quiet?null:watchers(s.clock-.18);
  for(const [i,eye] of watchers(s.clock).entries()){
   const [x,y]=center(eye),r=T*eyeRadius;
   c.save();c.beginPath();c.arc(x,y,r,0,Math.PI*2);c.fillStyle='#f84e6e50';c.fill();
   c.strokeStyle='#ff9d91';c.lineWidth=1.5;c.stroke();c.restore();
   if(past){
    const [a,b]=center(past[i]);
    for(const f of [.65,1,1.35])box(c,Math.round(x+(a-x)*f)-1,Math.round(y+(b-y)*f)-1,3,3,'#ffcf9c');
   }
   device(c,eye,'shroud','#ff8878',false,art);
  }
  for(const [i,q] of wisps.entries()){
   const lit=s.dungeons.trials.shroud&(1<<i);
   jewel(c,16*T+5+i*11,6*T+5,lit?'#69f3df':'#513c59',5);
   if(lit)continue;
   const [x,y]=center(q),dy=quiet?0:Math.round(2*Math.sin(s.clock*3+i));
   jewel(c,x,y+dy,'#69f3df',9);box(c,x-2,y-5+dy,4,7,'#faffd6');sparks(c,s,q,quiet);
  }
 }
 if(id==='crown'){
  const bits=done?3:mirrorAngles(s.dungeons.trials.crown),ray=rayPath(map,bits);
  const [ox,oy]=center(sun);
  box(c,ox-11,oy-11,22,22,ink);box(c,ox-9,oy-9,18,18,'#aa6257');jewel(c,ox,oy,'#ffe995',8);
  c.save();c.beginPath();
  for(const [i,p] of ray.entries()){const [x,y]=center(p);if(i)c.lineTo(x,y);else c.moveTo(x,y);}
  for(const [width,color]of [[7,'#ce643b99'],[3,'#ffcd44'],[1,'#ffffdb']]){c.strokeStyle=color;c.lineWidth=width;c.stroke();}
  c.restore();
  for(const [i,q]of mirrors.entries()){
   const [x,y]=center(q),dy=bits&(1<<i)?-1:1;
   inset(c,x-13,y-13,26,26,8,'#604250');inset(c,x-12,y-12,24,24,7,'#996452');
   for(let k=-9;k<=9;k++){box(c,x+k-1,y+k*dy-3,3,7,'#4d4254');box(c,x+k-1,y+k*dy-2,3,4,'#87cced');box(c,x+k,y+k*dy-2,1,2,'#fffde5');}
   for(const d of [-1,1])jewel(c,x+d*10,y+dy*d*10,'#ffdf9d',4);
  }
  if(!quiet&&!done){
   const u=s.clock*5%(ray.length-1),i=Math.floor(u);
   const [a,b]=center(ray[i]),[x,y]=center(ray[i+1]);
   glint(c,a+(x-a)*(u-i),b+(y-b)*(u-i));
  }
  device(c,receiver,'crown','#ffd464',done,art);
 }
}
export function relicUnder(c,s,map,quiet,art,hero=s.p){
 const room=map.relicDungeon;if(!room)return;
 const color=RELIC_DUNGEONS[room.id].color,dev=activeDevice(s,room);
 if(room.part==='entry'||room.part==='guard')wardLights(c,s,map,quiet);
 for(const e of s.events){
  if(e.type!=='relicRay')continue;
  const [x,y]=center(e.from),[tx,ty]=center(e.at);
  c.save();c.strokeStyle=room.id==='crown'?'#fff0b2':'#e2bd81';c.lineWidth=3;
  c.beginPath();c.moveTo(x,y);c.lineTo(tx,ty);c.stroke();c.restore();
 }
 if(room.part==='hall'){
  hallLights(c,s,map,quiet);
  for(const [i,side] of ['west','east'].entries()){
   const x=i?17:7,lit=s.dungeons?.seals.has(room.id+'-'+side);
   const px=x*T+16,py=9*T+16;
   const rail=12*T+16+(i?9:-9);
   conduit(c,[[px,py+6],[rail,py+6],[rail,4*T+26]],lit,s.clock,quiet);
   if(!environmentProp(c,art,lit?'sealLit':'sealIdle',px,py+12)){
   box(c,px-12,py+4,24,10,'#342b3999');box(c,px-9,py+3,18,7,color);
   jewel(c,px,py,lit?'#d8e4ac':color);
   }
   for(let n=1;n<=3;n++)box(c,px+(i?1:-1)*n*10-2,py+9,4,2,lit?'#d8e4ac':color+'90');
  }
  return;
 }
 if(room.trial&&s.dungeons){
  trialArt(c,s,map,art,quiet,hero);
  const e=s.events.findLast(e=>e.type==='sealPath');
  if(e){
   if(!sealPaths.has(e)){
    const door=map.exits.find(d=>d.relicShortcut);
    sealPaths.set(e,relicFloorPath(map,e.from,door,p=>trialSolid(s,room,p,false)));
   }
   c.save();c.globalAlpha=Math.min(1,(e.life-s.clock+e.t)*2);
   routeLights(c,sealPaths.get(e),s.clock-e.t,quiet);c.restore();
  }
  return;
 }
 if(dev){
  const lit=relicDeviceCleared(s,room),wire=relicConduit(map);
  if(room.relay){
   const open=relayOpen(s,room),first=room.relay;
   const [x,y]=center(first.target),[gx,gy]=center(bars[1]);
   conduit(c,[[x,y+8],[gx-23,y+8],[gx-23,gy],[gx,gy]],open,s.clock,quiet);
   if(open){
    relicDeviceGround(c,s,first,true,quiet);
    device(c,first.target,first.tool,color,true,art);
   }
   if(!open){
    // Dormant pits and solid props must remain visible across the bars.
    const far=room.device;
    relicDeviceGround(c,s,far,false,quiet);
    device(c,far.target,far.tool,color,false,art);
   }
   shutter(c,s,open,quiet);
  }
  if(!dev.relay&&wire.length)conduit(c,wire.map(p=>[p.x*T+16,p.y*T+24]),lit,s.clock,quiet);
  relicDeviceGround(c,s,dev,lit,quiet);
  device(c,dev.target,dev.tool,color,lit,art);
  return;
 }
 relicDuelGround(c,s,map,quiet,art);
}
function opalParasol(c,x,feet,open,wind){
 // Opal runs this trial through a jewel-lit parasol mechanism.
 const y=feet-40,raised=open?-13:2;
 box(c,x-2,y+10+raised,4,28-raised,'#b49a8a');
 box(c,x-8,feet-4,16,5,ink);
 path(c,[[x-27,y+11+raised],[x-19,y-3+raised],[x-8,y-12+raised],[x,y-16+raised],[x+13,y-10+raised],[x+23,y+1+raised],[x+27,y+11+raised]],wind?'#dca3b4':'#a782ad',ink);
 for(const d of [-1,1]){
  path(c,[[x+d*3,y-13+raised],[x+d*18,y+10+raised],[x+d*6,y+10+raised]],'#e0afcf');
  jewel(c,x+d*19,y+14+raised,'#d4b5e0',4);
 }
 jewel(c,x,y+23,open?'#ffe8ab':'#806581',open?9:5);
}
export function relicBossArt(c,s,map,art,treasure,quiet){
 const b=s.relicBoss;
 if(!b||!b.hp&&(b.phase!=='salute'||s.clock>=b.until))return;
 const {id}=map.relicDungeon;
 const [x,y]=center(relicBossPosition(s)),wind=b.phase==='wind',striking=b.phase==='rush';
 const pose=wind||striking||b.phase==='salute'?2:null;
 const feet=y+11;
 c.save();
 bossPose(c,s,b,x,feet,quiet);
 c.globalAlpha*=foeHitAlpha(b,s.clock,quiet);
 if(bossOpen(b,s.clock))c.translate(0,2);
 if(b.move?.rush&&id!=='sword'){
  const u=Math.min(1,(s.clock-b.move.start)/b.move.duration);
  c.translate(0,-Math.sin(u*Math.PI)*(b.move.rush?2.3:1));
 }
 const walking=bossWalkFrame(c,s,b,art,id,x,feet,quiet,{standing:id==='staff'});
 if(walking){c.restore();return;}
 if(id==='staff')residentShadow(c,x,feet,56);
 if(id==='staff')opalParasol(c,x,feet,b.hp&&b.broken===3&&relicLampLifts(s),wind);
 else if(id==='bow'||id==='shroud'){
  const name=id==='bow'?'neti':'shady',origin=x;
  residentShadow(c,origin,feet,52);
  relicCastFrame(c,art,name,origin,feet,b.face,relicCastPose(name,b,s.clock));
 }
 else if(id==='sword'){
  if(!ifritCombatFrame(c,s,b,art,x,feet,quiet)&&art.npcs)npcFrame(c,art,'ifrit',x,feet,b.face,pose,55);
 }else if(id==='rope'&&art.npcs){
  npcFrame(c,art,'belita',x,feet,b.face,pose,55);
 }else if(id==='crown'&&art.queenHome)erpin(c,art,x,feet,53,b.face,s.clock,wind||striking?'offer':'worn',wind||striking?1:0);
 c.restore();
}
