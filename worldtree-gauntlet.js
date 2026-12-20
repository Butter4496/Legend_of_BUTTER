import {campaignDungeons} from './worldtree-relic-dungeons.js?v=vault360';
import {letterReady} from './worldtree-outings.js?v=letter390';
import {maxHealth} from './worldtree-health.js?v=dungeons293';

// The same doors, seals and boss actors as the adventure. Only the active
// room is reset. The campaign keeps its inventory, markers and ending.
export const roster=[
 ...campaignDungeons.map(([id,v])=>({id,name:v.boss,scene:'relic-'+id+'-boss'})),
 {id:'uros',name:'우로스',scene:'heartwell'}
];
const size=roster.length,whole=(n,a,b)=>Number.isSafeInteger(n)&&n>=a&&n<=b;
const duration=ms=>whole(ms,1,Number.MAX_SAFE_INTEGER);
export const gauntletReady=s=>letterReady(s)&&campaignDungeons.every(([id])=>s.dungeons?.cleared.has(id));
export function gauntletRecord(raw){
 const won=whole(raw?.won,1,size)?raw.won:0;
 const stars=whole(raw?.stars,0,(1<<won)-1)?raw.stars:0;
 const best=won===size&&duration(raw?.best)?raw.best:0;
 const camp=raw?.camp;
 const valid=whole(camp?.next,1,Math.min(won,size-1))&&whole(camp.hp,1,14)&&
  whole(camp.stones,0,12)&&typeof camp.bun==='boolean'&&duration(camp.ms)&&
  whole(camp.stars,0,(1<<camp.next)-1);
 return {won,stars,best,camp:valid?{
  next:camp.next,hp:camp.hp,stones:camp.stones,bun:camp.bun,ms:camp.ms,stars:camp.stars
 }:null};
}
export function packGauntlet(s){
 const r=s.gauntletRecord;
 return r?.won?{gauntlet:{...r,camp:r.camp?{...r.camp}:null}}:{};
}
export function beginGauntlet(s,progress,make){
 if(!gauntletReady(s)||s.watch||s.gauntlet)return null;
 const raw=progress(s),camp=s.gauntletRecord.camp;
 const index=camp?.next??0,{id,scene}=roster[index];
 const fight=make({
  ...raw,scene,p:{x:12,y:13},face:'up',checkpoint:null,previous:'staff',
  equipped:id==='uros'?'crown':id,hp:camp?.hp??maxHealth(s),lanternOn:true,
  thread:null,worn:false,orchard:null,relief:{},gauntlet:null,
  relicBossHp:null,relicBossState:null,battleHp:null,urosState:null,
  dungeons:{...raw.dungeons,cleared:raw.dungeons.cleared.filter(k=>k!==id)},
  root:{...raw.root,marks:0,bound:false,defeated:false,ending:false,home:false},
  purse:{...raw.purse,bun:camp?.bun??true,spare:false,stones:camp?.stones??12,drops:[]}
 },{campaign:true});
 const b=fight.relicBoss??fight.uros;
 if(fight.scene!==scene||!b?.hp||b.id!==id)return null;
 fight.gauntlet={index,prior:camp?.ms??0,stars:camp?.stars??0,start:fight.hp,hit:false,done:null};
 return fight;
}
// Capture hits even if a later snack heals the damage. The clock stops on
// lethal contact, before the salute, loading and the between-fight notebook.
export function settleGauntlet(campaign,s){
 const run=s.gauntlet;
 if(!run||run.done)return false;
 const lost=s.events.some(e=>e.type==='recover');
 if(!run.hit&&(s.hp<run.start||s.events.some(e=>e.type==='hurt')))run.hit=true;
 const b=s.relicBoss??s.uros;
 if(!lost&&b?.hp)return false;
 const record=campaign.gauntletRecord;
 run.done=lost||!b?'loss':run.index===size-1?'finish':'next';
 run.end=s.clock;
 run.ms=run.prior+Math.max(1,Math.round(s.clock*1000));
 if(run.done==='loss'){
  if(record.camp){record.camp=null;campaign.revision++;}
  return true;
 }
 if(!run.hit)run.stars|=1<<run.index;
 record.won=Math.max(record.won,run.index+1);
 record.stars|=run.stars;
 if(run.done==='finish'){
  run.newBest=!record.best||record.best>run.ms;
  if(run.newBest)record.best=run.ms;
  record.camp=null;
 }else{
  // Relic victories grant one heart. The next room's own cap is applied
  // again on entry, including extra hearts earned from optional encounters.
  const cap=maxHealth(campaign)-(run.index===size-2?1:2);
  record.camp={next:run.index+1,hp:Math.min(cap,s.hp),stones:s.purse.stones,bun:s.purse.bun,ms:run.ms,stars:run.stars};
 }
 campaign.revision++;
 return true;
}
export function fightTime(ms){
 const tenths=Math.floor(ms/100);
 return Math.floor(tenths/600)+':'+String(Math.floor(tenths/10)%60).padStart(2,'0')+'.'+tenths%10;
}
