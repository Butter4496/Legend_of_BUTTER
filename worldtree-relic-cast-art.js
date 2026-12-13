import {drawActorFrame} from './worldtree-actor-ink.js?v=ground205';
import {facingColumn} from './worldtree-facing.js?v=turn11';
import {residentPose} from './worldtree-npc-art.js?v=duels295';

const rows={neti:0,shady:3};
const cell=128,foot=118;
export function ifritWeaponPose(s,b){
 const grips={up:[-12,-24,0],right:[15,-16,Math.PI/2],down:[10,-8,Math.PI],left:[-15,-16,-Math.PI/2]};
 const [x,y,angle]=grips[b.face],wind=b.phase==='wind';
 const u=wind?Math.min(1,(s.clock-b.since)/(b.until-b.since)):0;
 const load=1-Math.pow(1-Math.min(1,u/.72),2);
 const release=s.events.findLast(e=>e.type==='relicRelease'&&e.id==='sword'&&s.clock-e.t<.28);
 const follow=release?Math.min(1,(s.clock-release.t)/.28):1;
 return {x,y:y-(wind?load*9:0),angle:angle+(wind?-.35-load*.8:release?-1.15+follow*1.9:0),size:wind?34:29};
}
export function relicCastPose(name,boss,clock){
 const active=boss.phase==='rush'||boss.phase==='wind'&&clock-boss.since>(boss.until-boss.since)*.35;
 if(active)return 2;
 if(boss.phase==='salute')return 1;
 const pose=residentPose('neti',clock+(name==='shady'?1.3:0));
 return name==='shady'&&pose===2?0:pose;
}
export function relicCastFrame(c,art,name,x,feet,face,pose,size=52){
 const sheet=art.relicCast;if(!sheet)return false;
 drawActorFrame(c,sheet,facingColumn[face]*cell,(rows[name]+pose)*cell,cell,cell,
  Math.round(x-size/2),Math.round(feet-size*foot/cell),size,size,
  {clock:art.actorClock,quiet:art.actorQuiet??true,smooth:true,inkSize:64});
 return true;
}
export function arenaFixture(c,sheet,slot,x,y,size=64){
 if(!sheet)return false;
 c.save();c.imageSmoothingEnabled=false;
 c.drawImage(sheet,slot%4*64,Math.floor(slot/4)*64,64,64,
  Math.round(x-size/2),Math.round(y-size/2),size,size);
 c.restore();return true;
}
