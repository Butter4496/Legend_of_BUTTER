import {confirmCounter,pendingCounter} from './worldtree-dodge.js?v=tempo385';
import {lightReturn} from './worldtree-treasure-links.js?v=links391';
import {DIRECTIONS} from './worldtree-world.js?v=relic23';
// Seven encounters share three seals. The last quarter of each seal is
// reserved for an exposed hit. Keep integer checkpoints for older saves.
export const BOSS_HP={staff:5,bow:5,sword:8,rope:5,shroud:8,crown:8,uros:8};
export const OPEN_SECONDS=4.8,REFORM_SECONDS=1.1;
// Subtracting an accumulated scene clock can leave a fresh 4.8 s opening
// a few ulps to either side of its limit. Only snap the two endpoints.
const PHASE_EPS=1e-9;
function phaseLeft(seconds,limit){
 if(!Number.isFinite(seconds)||seconds<=PHASE_EPS)return 0;
 return seconds>=limit-PHASE_EPS?limit:seconds;
}
const id=b=>b.id??'uros';
export const bossLevel=b=>b.hp>Math.floor(BOSS_HP[id(b)]*2/3)?1:b.hp>Math.floor(BOSS_HP[id(b)]/3)?2:3;
export const bossFloor=b=>Math.floor(BOSS_HP[id(b)]*(3-bossLevel(b))/3);
export const bossOpen=(b,time)=>!!b?.hp&&b.duel?.level===bossLevel(b)&&time+PHASE_EPS<b.duel.openUntil;
export const remainingBossHealth=b=>b.hp-(b.duel?.quarters??0)/4;
export function chipBoss(s,b,origin,at,face){
 // A genuine slip releases a new strike. Do not eat that hit in the
 // *previous* weapon's chip cooldown. Boss protection and seals still win.
 const counter=pendingCounter(s);
 if(!b.hp||b.phase==='reform'||b.phase==='leap'||b.phase==='rise'||bossOpen(b,s.clock)||
    !counter&&s.clock<(b.duel.chipUntil??0)||s.clock<b.hurtUntil)return false;
 const [dx,dy]=DIRECTIONS[b.face]??DIRECTIONS.down,x=origin.x-at.x,y=origin.y-at.y;
 const flank=x*dx+y*dy<Math.hypot(x,y)*.45;
 const room=(b.hp-bossFloor(b))*4-b.duel.quarters-1;
 if(room<=0)return false;
 const amount=Math.min(room,counter?4:flank?2:1);
 if(counter)confirmCounter(s,at);
 b.duel.quarters+=amount;
 if(b.duel.quarters>=4){b.duel.quarters-=4;b.hp--;}
 // Never cancel a cast or put a newly opened weak spot on cooldown.
 b.duel.saved=true;b.duel.chipUntil=s.clock+.32;s.revision++;
 if(b.id==='uros'&&b.hp<=4)s.root.marks=1;
 s.events.push({type:'guardHit',id:id(b),at:{...at},face,t:s.clock,life:.25,power:amount/4,flank,seal:amount===room,...(counter?{counter}:{})});
 return true;
}
export function restoreBossDuel(b,raw,clock){
 const valid=raw?.v===1&&raw.level===bossLevel(b);
 const openLeft=valid?phaseLeft(raw.openLeft,OPEN_SECONDS):0;
 const reformLeft=valid?phaseLeft(raw.reformLeft,REFORM_SECONDS):0;
 const quarters=valid&&Number.isInteger(raw.quarters)&&raw.quarters>0&&raw.quarters<4?raw.quarters:0;
 b.duel={quarters,saved:valid,level:bossLevel(b),openUntil:openLeft?clock+openLeft:0,
  returns:valid&&Number.isInteger(raw.returns)?Math.max(0,Math.min(3,raw.returns)):0,
  bound:valid&&raw.bound===true,reformUntil:reformLeft?clock+reformLeft:0};
 if(valid&&raw.hurtLeft>0&&raw.hurtLeft<=.65){b.hurtUntil=clock+raw.hurtLeft;b.hurtAt=clock-Math.max(0,raw.hurtAge??0);}
 if(valid&&b.duel.openUntil>clock){b.phase='stun';b.since=clock;b.until=b.duel.openUntil;}
 else if(valid&&b.duel.reformUntil>clock){b.phase='reform';b.since=clock;b.until=b.duel.reformUntil;}
 return b.duel;
}
export function packBossDuel(b,clock){
 if(!b.duel?.saved)return null;
 const hurtLeft=Math.max(0,(b.hurtUntil??0)-clock);
 return {v:1,...(b.duel.quarters?{quarters:b.duel.quarters}:{}),level:bossLevel(b),openLeft:phaseLeft(b.duel.openUntil-clock,OPEN_SECONDS),returns:b.duel.returns,bound:b.duel.bound,
  reformLeft:phaseLeft(b.duel.reformUntil-clock,REFORM_SECONDS),...(hurtLeft>0?{hurtLeft,hurtAge:Math.max(0,clock-(b.hurtAt??clock))}:{})};
}
export function openBossDuel(s,b){
 if(bossOpen(b,s.clock)||b.phase==='reform'||!b.hp)return false;
 Object.assign(b.duel,{saved:true,level:bossLevel(b),openUntil:s.clock+OPEN_SECONDS,reformUntil:0});
 b.phase='stun';b.since=s.clock;b.until=b.duel.openUntil;
 if((b.id==='uros'||b.id==='crown')&&b.duel.returns)lightReturn(s,b,true);
 b.shots=[];b.hazards=[];b.marks=[];b.wave=null;b.followShot=null;b.plan=null;
 s.revision++;s.events.push({type:'bossOpen',id:id(b),at:{...b.p},t:s.clock,life:OPEN_SECONDS,level:bossLevel(b)});
 return true;
}
export function reformBossDuel(s,b){
 // A timeout preserves chip damage. A completed segment starts at full guard.
 if(b.duel.level!==bossLevel(b))b.duel.quarters=0;
 Object.assign(b.duel,{saved:true,level:bossLevel(b),openUntil:0,returns:0,bound:false,reformUntil:s.clock+REFORM_SECONDS});
 if(s.gleam?.boss)s.gleam=null;
 b.phase='reform';b.since=s.clock;b.until=b.duel.reformUntil;
 b.shots=[];b.hazards=[];b.marks=[];b.wave=null;b.followShot=null;b.plan=null;
 b.broken=0;b.baited=false;b.tied=null;b.chain=0;b.guardReady=false;
 s.focus=false;s.revision++;s.events.push({type:'bossReform',id:id(b),at:{...b.p},t:s.clock,life:REFORM_SECONDS,level:bossLevel(b)});
}
export const OPAL_GEMS=[{x:9,y:8},{x:15,y:8},{x:12,y:11}];
export const NETI_COILS=[{x:9,y:7},{x:15,y:7},{x:12,y:11}];
export const BELITA_HOOKS=[{x:9,y:10},{x:15,y:10}];
export const opalNodes=b=>OPAL_GEMS.slice(0,bossLevel(b)===1?2:3);
export const netiNodes=b=>NETI_COILS.slice(0,bossLevel(b)===3?3:2);
export const ropeNodes=b=>BELITA_HOOKS.slice(0,bossLevel(b)===1?1:2);
// A completed knot stays on its own hook until struck by the pendulum.
export const supportTied=(b,i)=>b.tied===i||b.tied==='both';
export const deviceMask=b=>(1<<(id(b)==='staff'?opalNodes(b):id(b)==='bow'?netiNodes(b):ropeNodes(b)).length)-1;
export const devicesBroken=b=>(b.broken&deviceMask(b))===deviceMask(b);
export const nextOpalNode=b=>bossLevel(b)<3?null:[0,2,1].find(i=>!(b.broken&(1<<i)));
export const bossTool=b=>(b.id??'uros')==='uros'?
 b.pin||bossLevel(b)>1&&!b.duel?.bound?'rope':'crown':b.id;
