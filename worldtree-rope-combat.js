import {DIRECTIONS,shift} from './worldtree-world.js?v=relic23';
import {firstCover,shieldFaces} from './worldtree-patrol.js?v=volley252';
import {refined} from './worldtree-treasure-growth.js?v=weave339';
import {foeInvulnerable} from './worldtree-foe-hurt.js?v=combat201';
import {breakWeave} from './worldtree-highpass.js?v=dungeons293';

const gap=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y);
const cell=p=>({x:Math.round(p.x),y:Math.round(p.y)});
const castTime=.09;
export function hookedPosition(h,t){
 const u=Math.max(0,Math.min(1,(t-h.start-castTime)/(h.end-h.start-castTime)));
 const k=u*u*(3-2*u);
 return {x:h.from.x+(h.to.x-h.from.x)*k,y:h.from.y+(h.to.y-h.from.y)*k};
}
function occupied(s,e,p,loc){
 return s.foes.some(other=>other!==e&&other.hp>0&&
  (gap(loc(other,s.clock),p)<.72||other.phase==='step'&&gap(other.to,p)<.72||
   other.shove&&gap(other.shove.end,p)<.72));
}
export function castHook(s,solid,loc){
 if(s.hook||s.motion||s.finisher||s.lootRope||s.clock<s.attackReady||s.clock<s.hookReady)return false;
 const [dx,dy]=DIRECTIONS[s.face],to=shift(s.p,dx,dy);
 if(solid(to))return false;
 // Pick the first actual body. Never shoot through a guard to hook its ally.
 let e,from,nearest=refined(s,'rope')?5.25:4.25;
 for(const foe of s.foes){
  if(!foe.hp||foe.finishAt)continue;
  const p=loc(foe,s.clock),x=p.x-s.p.x,y=p.y-s.p.y,d=x*dx+y*dy;
  if(d<.35||d>nearest||Math.abs(x*dy-y*dx)>.65)continue;
  e=foe;from=p;nearest=d;
 }
 if(!e||nearest<1.45||e.guardian||e.sentry||e.warden||e.shove||e.finishReturn||e.phase==='strike'||
    shieldFaces(e,s.face)||foeInvulnerable(e,s.clock)||solid(cell(from))||firstCover(s.p,from,solid)||
    firstCover(from,to,solid)||occupied(s,e,to,loc))return false;
 const h={id:e.id,scene:s.scene,face:s.face,castTime,start:s.clock,end:s.clock+castTime+.09+nearest*.044,
  from:{...from},to,home:{...s.p}};
 breakWeave(s,e);
 e.hook=h;s.hook=h;e.p=cell(from);e.tip=null;e.targets=[];e.connected=true;
 e.phase='snared';e.since=s.clock;e.until=h.end;s.hookReady=h.end+.55;
 s.events.push({type:'throwRope',hit:true,hook:true,at:h.home,to:h.from,t:s.clock});
 return true;
}
function releaseHook(s,e,at,landed){
 const h=s.hook;s.hook=null;
 if(s.buffer?.hook){if(landed)s.buffer.readyAt=s.clock;else s.buffer=null;}
 if(!e)return;
 delete e.hook;
 if(!e.hp||e.shove||e.finishAt)return;
 e.p=at;e.phase='stun';e.since=s.clock;e.until=s.clock+(landed?.56:.12);
 if(landed)s.events.push({type:'hookLand',id:e.id,at,face:h.face,t:s.clock,life:.24});
}
export function cancelHook(s){
 if(!s.hook)return;
 const e=s.foes.find(f=>f.hook===s.hook);
 releaseHook(s,e,e?.p,false);
}
export function advanceHook(s,solid,loc){
 const h=s.hook;if(!h)return;
 const e=s.foes.find(f=>f.hook===h);
 if(!e?.hp||e.shove||e.phase!=='snared'||h.scene!==s.scene||gap(s.p,h.home)>0||
    solid(h.to)||occupied(s,e,h.to,loc)||firstCover(loc(e,s.clock),h.to,solid))return cancelHook(s);
 // Keep a last legal resting point for a manual release or a moving obstruction.
 const p=cell(loc(e,s.clock));
 if(solid(p)||occupied(s,e,p,loc))return cancelHook(s);
 e.p=p;
 if(s.clock+1e-8>=h.end)releaseHook(s,e,h.to,true);
}
