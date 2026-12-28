import {DIRECTIONS,same,shift} from './worldtree-world.js?v=relic23';

// This load hangs off the west side of the yard. A local visit owns its
// timer. It never edits the floor, equipment, campaign seals or checkpoints.
export const ORE_PIN={x:9,y:7};
const fall=.28,hold=2.6,raise=.54;
export const inYard=s=>s.scene==='works'&&!!s.dungeons;
export const oreSolid=(s,p)=>!!s.oreLift?.down&&inYard(s)&&same(ORE_PIN,p);
export const oreTarget=(s,p)=>!s.oreLift&&inYard(s)&&same(ORE_PIN,p);

export function releaseOre(s){
 if(!oreTarget(s,ORE_PIN))return;
 s.oreLift={start:s.clock,down:false};
}
export function oreDepth(s){
 const q=s.oreLift;
 if(!q)return 0;
 if(q.down)return 1;
 if(q.rise!=null){
  const t=Math.min(1,(s.clock-q.rise)/raise);
  return q.depth*(1-t*t*(3-2*t));
 }
 return Math.min(1,(s.clock-q.start)/fall)**2;
}
export function updateOre(s,loc){
 const q=s.oreLift;
 if(!q)return;
 if(q.rise!=null){
  if(s.clock-q.rise>=raise)s.oreLift=null;
  return;
 }
 if(q.down){
  if(s.clock-q.start>=fall+hold){q.rise=s.clock;q.depth=1;q.down=false;}
  return;
 }
 if(s.clock-q.start<fall)return;
 // Lift back immediately if someone is already underneath. Include both
 // ends of a committed move and any reel, launch or landing in progress.
 const under=p=>p&&Math.hypot(p.x-ORE_PIN.x,p.y-ORE_PIN.y)<.74;
 if([s.p,s.motion?.from,s.motion?.to,s.leap].some(under)||s.hook||s.finisher||
    s.foes.some(e=>e.hp&&(under(e.p)||under(loc(e,s.clock))||e.phase==='step'&&under(e.to)||e.shove||e.hook))){
  q.rise=s.clock;q.depth=.68;return;
 }
 q.down=true;
 s.events.push({type:'oreFall',at:{...ORE_PIN},t:s.clock});
}
// New routes already see the solid load. Stop a run committed before it
// fell only at the swept leading edge, never by stunning the whole lane.
export function stopOreRush(s,e,before,loc){
 if(!s.oreLift?.down||e.kind!=='raccoon'||e.phase!=='strike'||!e.tip)return false;
 const [dx,dy]=DIRECTIONS[e.face],a=loc(e,before),b=loc(e,s.clock);
 const depth=p=>(ORE_PIN.x-p.x)*dx+(ORE_PIN.y-p.y)*dy;
 if(Math.abs((ORE_PIN.x-a.x)*dy-(ORE_PIN.y-a.y)*dx)>.5||depth(a)<0||depth(b)>.74)return false;
 const from=shift(ORE_PIN,-dx,-dy,.74);
 e.p=shift(ORE_PIN,-dx,-dy);e.brake={from,start:s.clock};
 e.phase='stun';e.since=s.clock;e.until=s.clock+.87;e.tip=null;e.targets=[];e.connected=true;
 s.events.push({type:'bodyImpact',at:shift(ORE_PIN,-dx,-dy,.48),face:e.face,t:s.clock,ore:true});
 return true;
}
