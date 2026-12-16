import {drawActorFrame} from './worldtree-actor-ink.js?v=ground205';
import {facingColumn} from './worldtree-facing.js?v=turn11';
import {residentPose} from './worldtree-npc-art.js?v=duels295';

const rows={neti:0,shady:3};
const cell=128,foot=118;
export function relicCastPose(name,boss,clock){
 const active=boss.phase==='rush'||boss.phase==='wind'&&clock-boss.since>(boss.until-boss.since)*.35;
 if(active)return 2;
 if(boss.phase==='stun')return 1;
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
