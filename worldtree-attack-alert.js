import {wash,unit} from './worldtree-effect-ink.js?v=ink368';
import {staffCounterCue} from './worldtree-strikes.js?v=gale327';
import {BUTTER_WORLD_SIZE} from './worldtree-actor-density.js?v=focus187';
import {groundPixel} from './worldtree-patrol.js?v=volley252';
import {droneFrame} from './worldtree-patrol-geometry.js?v=volley252';

// Follow the committed action, not the "noticed Butter" event or a timer
// started by the renderer. In particular a drone can still cancel its aim.
export function windingUp(e,time){
 return e.hp>0&&e.phase==='wind'&&time>=e.since&&time<e.until&&
  !e.sunk&&!e.healing&&!e.finishReturn&&!(e.warden&&e.fooled);
}

const ink='#61293c',paper='#fff8d8',red='#f4483f';
function bang(c){
 c.beginPath();
 c.moveTo(-2.45,1.4);c.lineTo(-4,-8.3);
 c.bezierCurveTo(-4.75,-13.3,4.75,-13.3,4,-8.3);
 c.lineTo(2.45,1.4);c.bezierCurveTo(2.1,3.45,-2.1,3.45,-2.45,1.4);
 c.closePath();
 c.moveTo(2.8,8.7);c.arc(0,8.7,2.8,0,Math.PI*2);
 wash(c,null,paper,3.8);wash(c,red,ink,1.6);
 c.beginPath();c.moveTo(-1.65,-8.5);c.lineTo(-1.2,-5);
 wash(c,null,'#ffdec1',1.35);
}
function burst(c,rush){
 for(const dir of [-1,1]){
  c.save();c.scale(dir,1);
  if(rush)c.translate(5,0);
  c.beginPath();c.moveTo(7,-3);
  c.quadraticCurveTo(6.5,-5.5,10,-11.5);
  c.quadraticCurveTo(13,-14.5,15.3,-10.5);
  c.quadraticCurveTo(16,-8.8,14,-7.3);
  c.quadraticCurveTo(9.5,-3.8,7,-3);
  c.closePath();
  c.moveTo(7,2);c.quadraticCurveTo(10.5,-1.95,15,-2.2);
  c.quadraticCurveTo(17.5,-2,16.8,1);
  c.quadraticCurveTo(17,3.8,14,3.3);
  c.lineTo(7,2);
  c.closePath();
  wash(c,null,paper,3);wash(c,'#ffbf39','#743445',1.35);
  c.restore();
 }
}
// The red stem is always the warning. Only add gold around it when THIS
// enemy can be interrupted. The small second stroke is the staff press cue.
export function attackMark(c,cut=false,rush=false,age=0,quiet=true){
 const pop=quiet?0:Math.sin(Math.PI*unit(age/.16));
 c.save();c.scale(1+pop*.05,1+pop*.1);
 if(cut)burst(c,rush);
 c.save();c.translate(rush?-4:0,0);c.rotate(rush?-.05:-.12);
 bang(c);c.restore();
 if(rush){
  c.translate(6.5,1.8);c.rotate(.24);c.scale(.78,.78);bang(c);
 }
 c.restore();
}

// CSS pixels. Reserve the complete stamped shape even while the opening
// changes, so the warning does not jump when the shot goes out of range.
export function alertPosition({where,e,top},hero,{tile,offsetX,offsetY,frame},occupied=[]){
 const {width,height}=frame.viewport,scale=tile/32;
 // Select the pocket against the resting silhouette. Otherwise a one-pixel
 // rise under the lesson strip can flip the mark to the opposite rotor.
 const drone=e.kind==='drone';
 const rest=drone?droneFrame(groundPixel(where),0,true).y:top;
 const bob=(top-rest)*scale;
 const x=(where.x+.5)*tile+offsetX,y=rest*scale+offsetY;
 const feet=(where.y+.88)*tile+offsetY;
 if(x<0||x>width||feet<0||y>height)return;
 const hx=(hero.x+.5)*tile+offsetX,hy=(hero.y+.88)*tile+offsetY;
 const half=BUTTER_WORLD_SIZE*scale/2;
 const blocks=[...Object.values(frame.controls),frame.score,frame.swap,...occupied,
  {left:hx-half,right:hx+half,top:hy-2*half,bottom:hy+3}];
 const size=Math.max(.92,Math.min(1.5,.96*scale**.64));
 const wide=Math.ceil((drone?20:25)*size),high=Math.ceil(16*size);
 const side=x<hx?-1:1;
 const place=(cx,cy,slack=0)=>{
  const left=cx-wide,right=cx+wide;
  if(left<2||right>width-2)return;
  let lo=high+2,hi=height-high-2;
  for(const r of blocks){
   if(!r||left>=r.right+2||right<=r.left-2)continue;
   if(cy>=r.bottom)lo=Math.max(lo,r.bottom+high+2);
   else hi=Math.min(hi,r.top-high-2);
  }
  if(lo>hi||cy+slack<lo||cy>hi)return;
  cy=Math.max(lo,Math.min(hi,cy+bob));
  return {cx,cy,size,left,right,top:cy-high,bottom:cy+high};
 };
 // The aerial and muzzle both have their own animations. Use the little
 // pocket over the left rotor instead of covering the nose or the lesson.
 const crown=y+(drone?21:e.kind==='raccoon'?16:11)*scale-high;
 if(drone){
  const rotor=place(x-5*scale-wide,crown,3*scale);
  if(rotor)return rotor;
 }else{
  const above=place(x,crown,3*scale);
  if(above)return above;
 }
 // In vertical melee the whole hero is wider than the charging creature.
 const gap=Math.max((drone?28:21)*scale,half+3-Math.abs(x-hx));
 for(const lift of [3,16,32]){
  for(const sign of [side,-side]){
   const shoulder=place(x+sign*(gap+wide),y+lift*scale);
   if(shoulder)return shoulder;
  }
 }
 return place(x,y-high);
}

export function attackAlerts(c,foes,hero,time,target,quiet,view){
 const {tile,offsetX,offsetY}=view,occupied=[];
 for(const body of foes){
  const {e}=body;
  if(!windingUp(e,time))continue;
  const pos=alertPosition(body,hero,view,occupied);
  if(!pos)continue;
  occupied.push(pos);
  c.save();
  c.translate((pos.cx-offsetX)*32/tile,(pos.cy-offsetY)*32/tile);
  c.scale(pos.size*32/tile,pos.size*32/tile);
  attackMark(c,e===target,staffCounterCue(e,time),time-e.since,quiet);
  c.restore();
 }
}
