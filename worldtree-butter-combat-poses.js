import {drawActorFrame} from './worldtree-actor-ink.js?v=ground205';
import {wearingHood} from './worldtree-hood.js?v=bounce356';
import {guardContactTime} from './worldtree-strikes.js?v=gale327';
import {BUTTER_WORLD_SIZE} from './worldtree-actor-density.js?v=focus187';
import {bossOpen} from './worldtree-boss-cycles.js?v=weave339';

// Whole-body clips include hands and weapon. Rows alternate horizontal/vertical.
const strips={hook:0,guard:8};
const cells={left:[0,0],right:[4,0],down:[0,1],up:[4,1]};
function cell(action,face,frame){
 const [col,row]=cells[face];
 return {x:(col+frame)*96,y:(strips[action]+row)*96,action,frame};
}
function cast(face,age,reach,duration){
 return cell('hook',face,age<reach*.42?0:age<reach?1:age<duration-.06?2:3);
}
export function combatCell(s,bladeReaction=false){
 const {clock,melee:m,hook:h,face,events}=s;
 if(s.finisher||s.motion?.dash||s.leap||s.glide||wearingHood(s))return null;
 if(h)return cast(h.face,clock-h.start,h.castTime,h.end-h.start);
 if(m){
  const boss=s.relicBoss??s.uros;
  if(!boss?.hp||m.weapon!=='staff'&&!(bladeReaction&&m.weapon==='sword'&&m.hit))return null;
  if(!m.hit){
   const near=Math.hypot(boss.p.x-s.p.x,boss.p.y-s.p.y)<2;
   return near&&!bossOpen(boss,clock)?cell('guard',m.face,0):null;
  }
  const contactAt=guardContactTime(events,m);
  if(contactAt==null)return null;
  const recoil=clock-contactAt;
  return {...cell('guard',m.face,recoil<.055?1:recoil<.155?2:3),contactAt};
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
