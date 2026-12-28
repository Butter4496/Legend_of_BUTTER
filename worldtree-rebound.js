import {shieldFaces} from './worldtree-patrol.js?v=volley252';
import {DIRECTIONS,same,shift} from './worldtree-world.js?v=relic23';

// Both the visible tell and the projectile contact use the monster's attack clock.
const runners=new Set(['raccoon','fork','raider','pumpkin']);
export const rushes=e=>runners.has(e.kind);
const opposite={left:'right',right:'left',up:'down',down:'up'};
const clamp=u=>Math.min(1,Math.max(0,u));
const lerp=(a,b,u)=>({x:a.x+(b.x-a.x)*u,y:a.y+(b.y-a.y)*u});
const round=p=>({x:Math.round(p.x),y:Math.round(p.y)});
export const catchesRush=(e,t)=>e.hp>0&&!e.warden&&runners.has(e.kind)&&(
 e.phase==='wind'&&t>=e.until-.36||e.phase==='strike'&&t-e.since<=.15);
export const facesRush=(e,face,t)=>e.face===opposite[face]&&catchesRush(e,t);
export const dashOpening=(e,t,face)=>e.hp>0&&!e.warden&&!e.shove&&(
 facesRush(e,face,t)||e.kind!=='drone'&&(e.phase==='resting'||e.phase==='stun'));
// Weight is a game stat. A full two points of advantage are needed to
// dislodge a patrol. A timed counter gets the full throw, never bypasses mass.
export const BUTTER_WEIGHT=10,MIN_PUSH_GAP=2;
// Wind from the refined bow adds momentum without changing Butter's mass.
// Even the heaviest regular patrol moves, but still travels less far.
const WIND_FORCE=6;
export function dashThrow(e,weight,t,face,strong=false){
 if(e.sentry||e.guardian||e.warden||e.finishReturn||e.shove&&e.phase!=='stun')return 0;
 const advantage=BUTTER_WEIGHT-weight;
 const gap=strong?Math.max(MIN_PUSH_GAP,advantage+WIND_FORCE):advantage;
 if(!Number.isFinite(gap)||gap<MIN_PUSH_GAP)return 0;
 return dashOpening(e,t,face)||gap>=6?4:gap>=4?3:2;
}
export const barriers={
 gallery:{x:21,y:8,key:'oreChute',label:'배출구의 금 간 판자 밀기',opened:'판자가 꺾이고 돌추가 굴러떨어졌다. 아래에서 시간문 톱니가 맞물린다.'}
};
export function breakBarrier(s,at,cause,face){
 const bar=barriers[s.scene];
 if(!bar||!at||!same(bar,at)||s.trails[bar.key])return false;
 s.trails[bar.key]=true;s.revision++;s.events.push({type:'breakBarrier',at:{x:bar.x,y:bar.y},cause,face,t:s.clock,life:1.1});return true;
}
export function rushBarrier(s,e){
 const bar=barriers[s.scene];
 if(!bar||s.trails[bar.key]||!e.tip||e.kind!=='raccoon'&&e.kind!=='raider')return;
 const next=shift(e.tip,...DIRECTIONS[e.face]);
 if(same(next,bar)&&Math.abs(bar.x-e.p.x)+Math.abs(bar.y-e.p.y)<=e.spec.reach){
  breakBarrier(s,bar,'rush',e.face);s.events.push({type:'bodyImpact',at:{...e.tip},face:e.face,t:s.clock});
 }
}
export function flyingPosition(e,t){
 const shove=e.shove;if(!shove)return null;
 const u=clamp((t-e.since)/(e.until-e.since));
 if(e.phase==='tumble')return lerp(shove.from,shove.end,u*(2-u));
 if(e.phase==='righting')return lerp(shove.end,shove.home,u);
 return e.p;
}
export function launchFoe(s,e,face,at,solid,cause,{distance=cause==='weight'?2:4,surface,peers,strong=false,tied=false}={}){
 const [dx,dy]=DIRECTIONS[face],cell=round(at);
 let end=cell,wall=null,bank=null;
 for(let i=1;i<=distance;i++){
  const next=shift(cell,dx,dy,i);
  if(solid(next)){
   const material=surface?.(s,next)??'wall';
   if(material==='water'){bank=end;end=next;}
   else if(material==='wall')wall=next;
   break;
  }
  if([s.p,s.motion?.from,s.motion?.to].some(p=>p&&Math.hypot(next.x-p.x,next.y-p.y)<.68))break;
  end=next;
 }
 // A recoil at point-blank range still has a short, readable impact pose.
 // Recover where the impact left the creature. Its regular navigation can
 // then walk around bodies and obstacles instead of sliding back through them.
 e.shove={from:{...at},end,home:{...end},face,wall,bank,cause,peers,touched:new Map()};
 e.phase='tumble';e.since=s.clock;e.until=s.clock+.12+.069*Math.hypot(end.x-at.x,end.y-at.y);
 e.tip=null;e.targets=[];e.connected=true;e.hitAt=s.clock;e.hitFace=face;
 s.events.push({type:'rebound',at:{...at},face,cause,t:s.clock,...(strong?{gust:true}:{}),...(tied?{tied:true}:{})});
}
function bodyContact(a,b,p,q){
 // Closest approach of two moving bodies over this tick, including a long frame.
 const x=a.x-p.x,y=a.y-p.y,dx=(b.x-a.x)-(q.x-p.x),dy=(b.y-a.y)-(q.y-p.y);
 const length=dx*dx+dy*dy,u=length?clamp(-(x*dx+y*dy)/length):0;
 return (x+dx*u)**2+(y+dy*u)**2<.73**2;
}
// Use only the wall and collisions already reached by this flight. Another
// patrol can still enter its path before it touches down.
export function landingPower(e){
 const q=e.shove;
 const base=q.touched.size||q.cause==='weight'?2:1;
 if(q.cause==='reply')return Math.max(q.power,base);
 if(q.bank)return e.hp;
 if(!q.wall)return base;
 return q.cause==='bow'?base+1:2;
}
export function advanceShove(s,e,before,loc,hurt,down){
 const shove=e.shove;
 if(e.phase==='tumble'){
  const from=loc(e,before),to=loc(e,s.clock);
  for(const other of s.foes){
   if(other===e||!other.hp||shove.peers?.has(other.id)||shove.touched.has(other.id)||other.shove||!bodyContact(from,to,loc(other,before),loc(other,s.clock)))continue;
   // A protected contact still counts as a physical collision. Only a
   // real wound belongs to a follow-up from this particular launch.
   const reply=shove.cause==='reply';
   if(reply&&(other.guardian||other.warden||other.sentry||other.hook||other.finishAt||other.finishReturn||
      shieldFaces(other,shove.face)))continue;
   const hp=other.hp,at=loc(other,s.clock);
   hurt(s,other,2,shove.face,'collision');
   if(reply&&other.hp&&other.hp<hp){
    // Cancel an uncommitted swing / charge, never a projectile in flight.
    other.brake={from:at,start:s.clock};other.p=round(at);
    other.tip=null;other.targets=[];other.connected=true;
    other.phase='stun';other.since=s.clock;other.until=s.clock+.78;
   }
   shove.touched.set(other.id,other.hp<hp?s.clock:null);
   if(!other.hp)down?.(other);
   s.events.push({type:'bodyImpact',at:loc(other,s.clock),face:shove.face,t:s.clock});
  }
  if(s.clock<e.until)return;
  breakBarrier(s,shove.wall,'foe',shove.face);e.p={...shove.end};
  const slam=shove.wall&&shove.cause==='bow';
  if(shove.wall)s.events.push({type:'bodyImpact',at:{...e.p},face:shove.face,t:s.clock,...(slam?{wall:shove.wall}:{})});
  // Settle damage once so the initial hit's immunity cannot eat the bonus.
  hurt(s,e,landingPower(e),shove.face,'collision');
  if(!e.hp){if(shove.touched.size)s.purse.treats.add(e.id);down?.(e);e.shove=null;return;}
  e.phase='stun';e.since=s.clock;e.until=s.clock+(e.guardian&&shove.cause==='weight'?1.8:.85);
 }else if(s.clock>=e.until){
  if(e.phase==='stun'&&!same(shove.end,shove.home)){
   e.phase='righting';e.since=s.clock;e.until=s.clock+.18*Math.hypot(shove.end.x-shove.home.x,shove.end.y-shove.home.y);
  }else{
   e.p={...shove.home};e.shove=null;e.phase='rest';e.tip=null;e.targets=[];e.since=s.clock;e.until=s.clock+.38;
  }
 }
}
