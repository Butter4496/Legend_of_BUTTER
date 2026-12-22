import {movingContact} from './worldtree-contact-motion.js?v=contact208';
import {firstCover} from './worldtree-patrol.js?v=volley252';
import {BOSS_BODY_RADIUS} from './worldtree-boss-path.js?v=body307';
import {relicShot,relicHazardRadius,SHOT_STEP,RUSH_DURATION,RUSH_RADIUS,SHOT_RADIUS,FIRE_GROW,GROUND_PAD} from './worldtree-relic-attack-plan.js?v=weave339';
import {relicBossPosition} from './worldtree-relic-bosses.js?v=weave339';
import {urosArrow,coverBetween,SEED_RADIUS,WAVE_PAD,ARROW_RADIUS,WAVE_SPEED,WAVE_DURATION} from './worldtree-uros.js?v=gather341';
import {FORK_RADIUS} from './worldtree-thorn.js?v=weave339';
import {FAN_DURATION,inPageRow,pageEdge,fanX,PRESS_IMPACT_RADIUS,PAGE_SWEEP} from './worldtree-archive.js?v=dungeons293';

const distance=(p,q)=>Math.hypot(p.x-q.x,p.y-q.y);
// Forecast only committed attacks at the player's own feet. Never step
// the actor, resolve a hit, aim the next shot or change the attack plan.
export function bossApproach(s,map,hero,seconds,frame=1/60){
 const boss=s.relicBoss?.hp?s.relicBoss:s.uros;
 if(boss?.hp&&(boss.duel?.openUntil>0||boss.phase==='reform'))return Infinity;
 const now=s.clock,end=now+seconds;
 if(s.compositor)return paperTime(s,hero,frame);
 if(!boss?.hp)return Infinity;
 const view={hero,map,now,end,frame,immune:s.immuneUntil};
 return s.relicBoss?relicTime(s,boss,view):urosTime(boss,view);
}

// The frame hint is only for the last edge of a protected interval,
// point-blank releases and slow displays. Never move the real projectile.
function shotTime(view,shot,start,arrow=false,earliest=start){
 const {hero,map,frame,end,immune}=view;
 if(start>=end||shot.gone||shot.turned)return Infinity;
 const rate=arrow?1:Math.min(1,SHOT_STEP/frame);
 const span=Math.min((end-start)*rate,(arrow?5.3:5)-shot.age);
 if(span<=0)return Infinity;
 const to={x:shot.x+span*shot.vx,y:shot.y+span*shot.vy};
 const hit=movingContact(hero,hero,shot,to,arrow?ARROW_RADIUS:SHOT_RADIUS,true);
 if(!hit||firstCover(shot,hit.foe,tile=>map.tiles[tile.y]?.[tile.x]!=='.'))return Infinity;
 if(arrow&&coverBetween(map,shot,hit.foe))return Infinity;
 const flight=span*hit.u,at=start+flight/rate;
 // After a stall, assuming every future frame will be just as slow
 // can make a covered pellet look live. Allow one more sample when
 // normal travel and an on-time launch would still meet protection.
 if(frame>.05&&at>view.now+2*frame&&earliest+flight<immune)return Infinity;
 // A shot landing in hurt protection must not mask the live one behind it.
 return at>=immune?at:Infinity;
}

function groundTime(view,h,start){
 const {hero,now,immune,frame}=view;
 // Scorch burns a second time. All other marks are spent on contact.
 if(h.hit&&h.kind!=='scorch')return Infinity;
 const at=Math.max(now,immune,start,h.nextHit??0),end=h.end??start+h.duration;
 if(at>end)return Infinity;
 // The last protected tick can already be past the end of a sweep.
 if(start<immune&&now<immune&&now+frame*Math.ceil((immune-now)/frame)>end)return Infinity;
 const d=distance(hero,h.at)-GROUND_PAD;
 if(d>=h.radius)return Infinity;
 if(h.kind!=='campfire')return at;
 const fire={...h,start},inner=relicHazardRadius(fire,start);
 return Math.max(at,start+FIRE_GROW*(d-inner)/(h.radius-inner));
}

function rushTime(hero,from,to,start,duration){
 const radius=Math.max(BOSS_BODY_RADIUS-1e-7,RUSH_RADIUS);
 const hit=movingContact(hero,hero,from,to,radius,true);
 return hit?start+duration*hit.u:Infinity;
}

function relicTime(s,b,view){
 const {hero,now,end,frame}=view;
 let next=Infinity;
 for(const h of b.hazards)next=Math.min(next,groundTime(view,h,h.start));
 for(const p of b.shots)next=Math.min(next,shotTime(view,p,now));
 const m=b.move;
 if(m?.rush)next=Math.min(next,rushTime(hero,relicBossPosition(s),m.to,now,m.start+m.duration-now));
 if(b.followShot&&b.followShot.at<end){
  const shot=relicShot(relicBossPosition(s,b.followShot.at),b.followShot.target);
  next=Math.min(next,shotTime(view,shot,b.followShot.at));
 }
 const plan=b.plan;
 if(!plan||b.until>end||b.phase!=='wind'&&!m?.leap)return next;
 // Resolve hazards on landing. A freshly released swing or projectile
 // instead starts testing for contact on the next simulation step.
 if(plan.leap&&!m?.leap)return next;
 const start=now+frame*Math.ceil((b.until-now)/frame);
 if(plan.dash)next=Math.min(next,rushTime(hero,plan.dash.from,plan.dash.to,start,RUSH_DURATION));
 for(const h of plan.hazards)next=Math.min(next,groundTime(view,h,start+h.wait));
 for(const p of plan.shots)next=Math.min(next,shotTime(view,p,start,false,b.until));
 return next;
}

function urosTime(b,view){
 const {hero,map,now,end,frame}=view;
 let next=Infinity;
 for(const p of b.shots)next=Math.min(next,shotTime(view,p,now,true));
 if(b.phase==='aim'&&b.until<end)next=Math.min(next,shotTime(view,urosArrow(b.p,b.aim),b.until+frame/2,true));
 if(b.phase==='forkAir'&&distance(hero,b.pin.at)<FORK_RADIUS)next=Math.min(next,b.until);
 for(const m of b.marks)if(!m.fell&&distance(hero,m)<SEED_RADIUS)next=Math.min(next,m.fire);
 if(b.wave&&!b.wave.hit){
  const wave=b.wave,d=distance(hero,wave.origin);
  if(d>=wave.radius-WAVE_PAD&&!coverBetween(map,wave.origin,hero)){
   const start=b.phase==='rootWind'?b.until:b.since;
   const at=start+Math.max(0,d-WAVE_PAD)/WAVE_SPEED;
   if(at<=start+WAVE_DURATION)next=Math.min(next,at);
  }
 }
 return next;
}

function paperTime(s,hero,frame){
 const e=s.compositor;
 if(e.phase==='poise'&&distance(hero,e.aim)<PRESS_IMPACT_RADIUS)return e.until;
 if(e.phase!=='fan'&&e.phase!=='ruffle'||e.swept||!inPageRow(e,hero))return Infinity;
 const live=e.phase==='fan',start=live?s.clock:e.until+frame/2,span=live?e.until-start:FAN_DURATION;
 const first=live?fanX(s):pageEdge(s,0),last=pageEdge(s,1);
 // Pages test their edge once per frame, not a swept body. Skip a
 // starting column the sheet will already have left on its first tick.
 if(span<=0)return Infinity;
 const edge=first+(last-first)*Math.min(1,frame/span);
 if(Math.sign(last-first)*(edge-hero.x)>=PAGE_SWEEP.reach)return Infinity;
 const hit=movingContact(hero,hero,{x:first,y:hero.y},{x:last,y:hero.y},PAGE_SWEEP.reach,true);
 return hit?start+span*hit.u:Infinity;
}
