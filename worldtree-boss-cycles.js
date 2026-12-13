// One encounter contract for all seven bosses. The authored mechanic opens a
// bounded staff window; ordinary attacks and the mechanic itself never skip it.
export const BOSS_HP={staff:5,bow:5,sword:8,rope:5,shroud:8,crown:8,uros:8};
export const OPEN_SECONDS=4.8,REFORM_SECONDS=1.1;
const id=b=>b.id??'uros';
export const bossLevel=b=>b.hp>Math.floor(BOSS_HP[id(b)]*2/3)?1:b.hp>Math.floor(BOSS_HP[id(b)]/3)?2:3;
export const bossFloor=b=>Math.floor(BOSS_HP[id(b)]*(3-bossLevel(b))/3);
export const bossOpen=(b,time)=>!!b?.hp&&b.duel?.level===bossLevel(b)&&time<b.duel.openUntil;
export function restoreBossDuel(b,raw,clock){
 const valid=raw?.v===1&&raw.level===bossLevel(b);
 const openLeft=valid&&Number.isFinite(raw.openLeft)?Math.max(0,Math.min(OPEN_SECONDS,raw.openLeft)):0;
 const reformLeft=valid&&Number.isFinite(raw.reformLeft)?Math.max(0,Math.min(REFORM_SECONDS,raw.reformLeft)):0;
 b.duel={saved:valid,level:bossLevel(b),openUntil:openLeft?clock+openLeft:0,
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
 return {v:1,level:bossLevel(b),openLeft:Math.max(0,b.duel.openUntil-clock),returns:b.duel.returns,bound:b.duel.bound,
  reformLeft:Math.max(0,b.duel.reformUntil-clock),...(hurtLeft>0?{hurtLeft,hurtAge:Math.max(0,clock-(b.hurtAt??clock))}:{})};
}
export function openBossDuel(s,b){
 if(bossOpen(b,s.clock)||b.phase==='reform'||!b.hp)return false;
 Object.assign(b.duel,{saved:true,level:bossLevel(b),openUntil:s.clock+OPEN_SECONDS,reformUntil:0});
 b.phase='stun';b.since=s.clock;b.until=b.duel.openUntil;
 b.shots=[];b.hazards=[];b.marks=[];b.wave=null;b.followShot=null;b.plan=null;
 s.revision++;s.events.push({type:'bossOpen',id:id(b),at:{...b.p},t:s.clock,life:OPEN_SECONDS,level:bossLevel(b)});
 return true;
}
export function reformBossDuel(s,b){
 Object.assign(b.duel,{saved:true,level:bossLevel(b),openUntil:0,returns:0,bound:false,reformUntil:s.clock+REFORM_SECONDS});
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
export const deviceMask=b=>(1<<(id(b)==='staff'?opalNodes(b):id(b)==='bow'?netiNodes(b):ropeNodes(b)).length)-1;
export const devicesBroken=b=>(b.broken&deviceMask(b))===deviceMask(b);
export const nextOpalNode=b=>bossLevel(b)<3?null:[0,2,1].find(i=>!(b.broken&(1<<i)));
export const bossTool=b=>(b.id??'uros')==='uros'?
 b.pin||bossLevel(b)>1&&!b.duel?.bound?'rope':'crown':b.id;
