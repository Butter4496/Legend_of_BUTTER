// A travelling companion has no tile in the simulation. It traces the
// player's last few *completed* steps. Reversing in a corridor folds the
// companion into a charm instead of asking either actor to walk through a wall.
import {watchAt,toastLand,tasteAt,cakeGuest} from './worldtree-visit-beats.js?v=promise407';
import {blocked,exitLocked} from './worldtree-journey.js?v=shed342';
import {towards} from './worldtree-facing.js?v=turn11';
import {DIRECTIONS} from './worldtree-world.js?v=relic23';
import {pendingHere,quietVisit,trips,friendName,takingCover} from './worldtree-promises.js?v=promise407';
import {unit} from './worldtree-effect-ink.js?v=ink368';

const home={naia:'lake',gabia:'gabiaHall',ifrit:'hearth'};
const gap=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y);
const shift=(p,x,y)=>({x:p.x+x,y:p.y+y});
const mix=(a,b,r)=>shift(a,(b.x-a.x)*r,(b.y-a.y)*r);
const point=p=>({x:Math.round(p.x),y:Math.round(p.y)});
const seen=new WeakMap();
const cakeSeat={x:8.95,y:7.34};
const residents=new Set(['erpin','royalErpin','eshur','naia','ifrit','gabia','mistletoe',
 'maison','sari','veroo','posher','wardPosher','belita','neti']);
export function visitingSpeaker(s,line){
 const visit=s.events?.findLast(e=>e.type==='visit'&&e.scene===s.scene&&friendName(e.id)===line.name);
 if(!visit)return;
 const pos=seen.get(s)?.[visit.id];
 if(pos&&pos.solid>.5)return {x:pos.x+.5,foot:pos.y+27/32,height:pos.id==='erpin'?1.46:1.31,remote:false};
 // A note can be answered from another room. Even when the sheet is
 // loading, a reply must remain legible and never attach to a random NPC.
 return {x:s.p.x+.5,foot:s.p.y+.84,height:1.36,remote:true};
}
function clear(s,map,p){
 const t=point(p);
 return !blocked(s,t)&&!map.exits.some(o=>o.x===t.x&&o.y===t.y);
}
function passage(s,map,a,b){
 const n=Math.ceil(gap(a,b)*4);
 for(let i=1;i<=n;i++)if(!clear(s,map,mix(a,b,i/n)))return false;
 return true;
}
// When the oven comes into reach Ifrit goes ahead to tend it. Starting
// on the approach keeps the answer beside her even on an immediate tap.
// There is room to stand at the open side, clear of the counter and HUD.
function byTheFire(s,map,p,oven){
 if(oven?.kind!=='bakeOven'||gap(p,oven)>3.2)return;
 const side=p.y===oven.y&&p.x!==oven.x;
 const edge=side?shift(oven,.18*Math.sign(oven.x-p.x),1.04):shift(oven,1.16,.04);
 if(clear(s,map,edge))return edge;
}
function emptySide(s,map,p,prior,focus,guest){
 // Prefer the back of the actual approach, then a side with a clear view
 // of the landmark. Never stand on a door or in front of Butter's face.
 const [dx,dy]=DIRECTIONS[s.face];
 let best,score=Infinity;
 for(const [x,y] of [[-1.48,.08],[1.48,.08],[-1.22,-1.02],[1.22,-1.02],[-1.26,.94],[1.26,.94],[0,1.85],[0,-1.85]]){
  const q=shift(p,x,y);
  const d=focus?gap(q,focus):0;
  if(focus&&d<1.09||guest&&gap(q,cakeSeat)<1.32)continue;
  if(map.props.some(o=>residents.has(o.kind)&&gap(q,o)<1.21))continue;
  const rate=(prior?gap(q,prior)*.72:0)+d*1.15+Math.max(0,(x*dx+y*dy))+(x===0?1.8:0);
  if(rate>=score||!passage(s,map,p,q)||prior&&gap(prior,q)>3.2)continue;
  if(prior&&(!passage(s,map,prior,q)||gap(mix(prior,q,.5),p)<.91))continue;
  best=q;score=rate;
 }
 // Coming round the far side of the counter can leave no direct line
 // to an empty seat. Follow the ordinary fold behind Butter in that case.
 return best??(guest&&prior?emptySide(s,map,p,null,focus,guest):null);
}
function trackBehind(path,p,length){
 let a=p;
 for(let i=path.length-1;i>=0;i--){
  const b=path[i],d=gap(a,b);
  if(d>=length&&d>.001)return mix(a,b,length/d);
  length-=d;a=b;
 }
 return a;
}
function trail(s,map,p,id,actor,danger,visit,guest,tasting){
 const atRest=!s.motion&&!s.hook&&!s.leap&&!s.glide&&!s.melee;
 const origin=point(s.p);
 if(!actor||actor.id!==id||actor.last>s.clock||s.clock-actor.last>.4||gap(origin,actor.origin)>1.01){
  const start=emptySide(s,map,origin,null,null,guest)??origin;
  actor={...start,id,origin,last:s.clock,stopped:s.clock,solid:0,face:'down',path:[start,origin],speed:0};
 }
 const dt=Math.min(.08,s.clock-actor.last);
 actor.last=s.clock;
 if(gap(origin,actor.origin)>.1){
  actor.path.push(origin);actor.origin=origin;
  if(actor.path.length>6)actor.path.shift();
  actor.stopped=s.clock;actor.seat=null;
 }
 if(!atRest){actor.stopped=s.clock;actor.seat=null;}
 const idle=s.clock-actor.stopped;
 const key=visit?.what==='kept'?visit.key:pendingHere(s,id);
 const spot=key&&map.props.find(o=>o.kind===trips[key].prop);
 const focus=spot&&gap(p,spot)<3.15?spot:null;
 const share=visit?.what==='share'&&s.clock-visit.t<1.85;
 // At the back of the cake counter Butter is between Erpin and Eshur.
 // Leave the spirit a place by the till, not on top of the baker.
 const till=guest&&origin.x===10&&origin.y===7&&shift(origin,1.44,-.12);
 const counter=till&&clear(s,map,till)?till:
  !share&&!tasting&&visit?.what!=='watch'&&byTheFire(s,map,origin,spot);
 if(counter)actor.seat=null;
 else if(atRest&&(idle>.38||focus||share)){
  if(!actor.seat||focus!==actor.focus||actor.share!==share){
   actor.focus=focus;actor.share=share;
   actor.seat=emptySide(s,map,origin,actor,focus,guest)??trackBehind(actor.path,p,1.7);
  }
 }
 const goal=counter||actor.seat||trackBehind(actor.path,p,1.89);
 const d=gap(actor,goal);
 const obstacle=d>.01&&!passage(s,map,actor,goal);
 const dx=goal.x-actor.x,dy=goal.y-actor.y;
 const speed=actor.seat?3.7:Math.min(10.4,6.67+3*d);
 if(!obstacle&&d>.005){
  const advance=Math.min(1,speed*dt/d);
  actor.x+=advance*dx;actor.y+=advance*dy;
 }else if(obstacle&&actor.solid<.05&&clear(s,map,goal)){
  actor.x=goal.x;actor.y=goal.y;
 }
 const walking=d>.065&&!obstacle;
 actor.speed+=((walking?1:0)-actor.speed)*Math.min(1,dt*12);
 const distance=gap(actor,p);
 const watch=s.hp<=2||visit?.what==='watch'||s.events.some(e=>e.type==='restHeal');
 const awake=focus||share||visit||danger||watch;
 const nodOff=idle>7&&idle%15<12&&!awake;
 const served=visit?.what==='kept'&&visit.key==='toast'&&s.clock-visit.t>=toastLand;
 const look=tasting?.at??(focus&&!served&&idle<1.8?focus:p);
 actor.face=walking?towards(dx,dy,actor.face):towards(look.x-actor.x,look.y-actor.y,actor.face);
 if(!walking&&nodOff)actor.face='down';
 else if(atRest&&!walking&&visit?.what==='watch'&&s.clock-visit.t>=watchAt&&gap(visit.at,p)<1.5){
  // Turn from the person we thanked to the nearest open door. A locked
  // passage or a secret wall is never pointed out by a travelling friend.
  if(actor.guard!==visit){
   actor.guard=visit;
   actor.door=map.exits.filter(e=>!e.to.startsWith('secret')&&!exitLocked(s,e))
    .sort((a,b)=>gap(actor,a)-gap(actor,b))[0];
  }
  const door=actor.door;
  actor.face=door?towards(door.x-actor.x,door.y-actor.y):towards(actor.x-p.x,actor.y-p.y);
 }else if(atRest&&!walking&&watch&&idle>1.05&&!focus&&!share&&!visit)actor.face=towards(actor.x-p.x,actor.y-p.y);
 const hide=danger||obstacle||distance>3.7;
 const room=Math.hypot(actor.x-p.x,(actor.y-p.y)*.72);
 const covered=map.props.some(o=>residents.has(o.kind)&&gap(actor,o)<.99);
 const target=hide||covered?0:unit((room-.88)/.32);
 if(danger&&!actor.alert&&actor.solid>.72)actor.fold={at:s.clock,x:actor.x,y:actor.y};
 actor.alert=!!danger;
 actor.solid+=Math.max(-dt*10,Math.min(dt*5.8,target-actor.solid));
 actor.solid=Math.min(actor.solid,unit((room-.55)/.5));
 // Erpin stays at the counter until the player walks out even after
 // cutting the cake. Don't let a walking companion cross her face.
 if(guest)actor.solid=Math.min(actor.solid,unit((gap(actor,cakeSeat)-.62)/.47));
 actor.nap=nodOff;actor.attentive=!!focus||!!share||s.hp<=2;

 return actor;
}
export function travellingParty(){
 let last,scene,actor,guest;
 return function step(s,map,p,hidden=false){
  if(last!==s||scene!==s.scene){
   last=s;scene=s.scene;actor=guest=null;
  }
  if(hidden||!quietVisit(s)||s.worn||map.relicDungeon||s.scene.startsWith('secret')){
   seen.delete(s);actor=null;return;
  }
  const id=s.spirit;
  if(!id||s.scene===home[id])actor=null;
  if(!id&&!guest&&!s.promises){seen.delete(s);return;}
  if(s.scene==='bakery'&&pendingHere(s,'erpin'))guest=true;
  const visitors={};
  if(guest){
   visitors.erpin={...cakeSeat,id:'erpin',solid:unit((gap(p,cakeSeat)-.4)*1.7),face:towards(p.x-cakeSeat.x,p.y-cakeSeat.y)};
  }
  const visit=s.events.findLast(e=>e.type==='visit'&&e.scene===s.scene);
  if(visit?.id==='erpin'&&visit.what==='kept')guest=true;
  if(id&&s.scene!==home[id]){
   const danger=takingCover(s,p);
   const age=visit?s.clock-visit.t:0;
   const tasting=age>=.46&&age<tasteAt+.85&&cakeGuest(s,visit)===id?visit:null;
   actor=trail(s,map,p,id,actor,danger,visit?.id===id?visit:null,guest,tasting);
   visitors[id]=actor;
   if(tasting&&visitors.erpin&&actor.solid>.75)
    visitors.erpin.face=towards(actor.x-cakeSeat.x,actor.y-cakeSeat.y);
  }
  seen.set(s,visitors);
  return {visitors,visit};
 };
}
