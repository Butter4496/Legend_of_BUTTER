import {drawActorFrame} from './worldtree-actor-ink.js?v=ground205';
import {STAFF} from './worldtree-strikes.js?v=gale327';
import {BUTTER_WORLD_SIZE} from './worldtree-actor-density.js?v=focus187';
import {bossOpen} from './worldtree-boss-cycles.js?v=weave339';

// Whole-body clips include hands and weapon. Rows alternate horizontal/vertical.
const strips={hook:0,shroud:2,staff:4,sword:6,guard:8};
const cells={left:[0,0],right:[4,0],down:[0,1],up:[4,1]};
function cell(action,face,frame){
 const [col,row]=cells[face];
 return {x:(col+frame)*96,y:(strips[action]+row)*96,action,frame};
}
function cast(face,age,reach,duration){
 return cell('hook',face,age<reach*.42?0:age<reach?1:age<duration-.06?2:3);
}
export function combatCell(s){
 const {clock,melee:m,hook:h,face,events}=s;
 if(s.finisher||s.motion?.dash||s.leap||s.glide)return null;
 if(h)return cast(h.face,clock-h.start,h.castTime,h.end-h.start);
 if(m){
  const age=clock-m.start;
  if(m.fromShroud){
   // Use the actual contact flag, including hit stop and a missed strike.
   return cell(m.weapon,m.face,m.hit?(age<STAFF.wind+.10?2:3):(age<STAFF.wind*.43?0:1));
  }
  const boss=s.relicBoss??s.uros;
  if(m.weapon!=='staff'||!boss?.hp)return null;
  if(!m.hit){
   const near=Math.hypot(boss.p.x-s.p.x,boss.p.y-s.p.y)<2;
   return near&&!bossOpen(boss,clock)?cell('guard',m.face,0):null;
  }
  const hit=events.findLast(e=>e.t>=m.start+STAFF.wind-1e-8&&
   (e.type==='guardHit'||e.type==='relicDeflect'||e.type==='urosShield'));
  if(!hit)return null;
  const recoil=clock-hit.t;
  return cell('guard',m.face,recoil<.055?1:recoil<.155?2:3);
 }
 if(s.worn){
  const veil=events.findLast(e=>e.type==='veil'&&e.on);
  const age=veil?clock-veil.t:Infinity;
  // Let the normal full two-step gait carry the mantle during walking.
  if(s.motion&&age>=.18)return null;
  return cell('shroud',face,age<.07?0:age<.15?1:age<.22?2:age<.32?3:2);
 }
 if(s.motion)return null;
 const rope=events.findLast(e=>e.type==='throwRope'||e.type==='relicTied');
 if(rope&&!rope.hook&&clock-rope.t<.28)return cast(face,clock-rope.t,.12,.28);
 return null;
}

export function drawCombatPose(ctx,atlas,s,x,feetY,quiet=true){
 if(!atlas||atlas.naturalWidth!==768||atlas.naturalHeight!==960)return false;
 const pose=combatCell(s);
 if(!pose)return false;
 // Native body is 112/128 units high. Standing atlas soles are at (48,76).
 const unit=BUTTER_WORLD_SIZE*112/(128*52);
 if(s.clock<s.immuneUntil&&Math.floor(s.clock*12)%2)ctx.globalAlpha*=.6;
 drawActorFrame(ctx,atlas,pose.x,pose.y,96,96,x-48*unit,feetY-76*unit,96*unit,96*unit,
  {clock:s.clock,quiet,smooth:true,inkSize:96});
 return true;
}
