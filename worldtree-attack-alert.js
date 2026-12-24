import {wash,unit} from './worldtree-effect-ink.js?v=ink368';
import {staffCounterCue} from './worldtree-strikes.js?v=gale327';
import {rushes} from './worldtree-rebound.js?v=gale327';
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

// Distance from the transparent cell edge to the painted ear or headgear.
const headInset={drone:21,raccoon:16,wizard:8};
// CSS pixels. Reserve the complete stamped shape even while the opening
// changes, so the warning does not jump when the shot goes out of range.
export function alertPosition({where,e,top},hero,{tile,offsetX,offsetY,frame,prompt},occupied=[]){
 const {width,height}=frame.viewport,scale=tile/32;
 // Select the pocket against the resting silhouette. Otherwise a one-pixel
 // rise under the lesson strip can flip the mark to the opposite rotor.
 const drone=e.kind==='drone';
 const rest=drone?droneFrame(groundPixel(where),0,true).y:top;
 const bob=(top-rest)*scale;
 const x=(where.x+.5)*tile+offsetX,y=rest*scale+offsetY;
 const feet=(where.y+.88)*tile+offsetY;
 const radius=(drone?28:21)*scale;
 if(x+radius<0||x-radius>width||(drone?y+44*scale:feet)<0||y>height)return;
 const hx=(hero.x+.5)*tile+offsetX,hy=(hero.y+.88)*tile+offsetY;
 const half=BUTTER_WORLD_SIZE*scale/2;
 const blocks=[...Object.values(frame.controls),frame.score,frame.swap,prompt,...occupied,
  {left:hx-half,right:hx+half,top:hy-2*half,bottom:hy+3}];
 const size=Math.max(.92,Math.min(1.5,.96*scale**.64));
 const wide=Math.ceil((rushes(e)&&!e.warden?25:20)*size),high=Math.ceil(16*size);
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
 // The aerial changes sides when the drone faces right. Use the opposite
 // rotor, keeping the centre clear for its muzzle lights and manual aim.
 const crown=y+(headInset[e.kind]??11)*scale-high;
 if(drone){
  const rotor=place(x+(e.face==='right'?1:-1)*(5*scale+wide),crown,3*scale);
  if(rotor)return rotor;
 }else{
  const above=place(x,crown,3*scale);
  if(above)return above;
  // Adjacent actors can touch at the edge of Butter's hair. Slide just
  // enough to clear her before resorting to a full shoulder offset.
  const shift=half+wide+3-Math.abs(x-hx);
  if(shift>0&&shift<=21*scale){
   const ear=place(x+side*shift,crown,3*scale);
   if(ear)return ear;
  }
 }
 // If Butter is directly above a grounded foe, the normal brow position
 // belongs to her silhouette. Tuck the warning down at the foe's cheek.
 // A tiny point on its inner edge associates the warning with this foe.
 if(!drone&&feet>hy+tile*.65&&feet-hy<tile*2&&Math.abs(x-hx)<tile*.8){
  const cy=Math.max(feet-19*scale,hy+high+6);
  if(cy<feet-5*scale)for(const sign of [side,-side]){
   const cheek=place(x+sign*(Math.max(27,18*scale)+wide),cy);
   if(cheek)return {...cheek,cheek:sign};
  }
 }
 for(const lift of [3,16,32]){
  // At the top of a four-tile approach the head can be cropped. Stay
  // beside its visible body, clearing the wider hero only in close melee.
  const cy=Math.max(high+3,y+lift*scale);
  const near=cy+high>=hy-2*half-2&&cy-high<=hy+5;
  const gap=near?Math.max(radius,half+3-Math.abs(x-hx)):radius;
  for(const sign of [side,-side]){
   const shoulder=place(x+sign*(gap+wide),cy);
   if(shoulder)return shoulder;
  }
 }
 // A wide "open chest" button can cover both shoulders on a short screen.
 // Keep the mark aligned with the visible enemy, just above the button.
 if(prompt&&x+wide>prompt.left&&x-wide<prompt.right&&Math.abs(crown-prompt.top)<tile*1.5){
  const clear=place(x,prompt.top-high-4);
  if(clear)return clear;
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
  if(view.tells)view.tells.push({x:(pos.left-offsetX)/tile,y:(pos.top-offsetY)/tile,
   w:(pos.right-pos.left)/tile,h:(pos.bottom-pos.top)/tile,gap:3});
  c.save();
  c.translate((pos.cx-offsetX)*32/tile,(pos.cy-offsetY)*32/tile);
  c.scale(pos.size*32/tile,pos.size*32/tile);
  const cut=e===target,rush=staffCounterCue(e,time);
  if(pos.cheek){
   const lip=cut?(rush?20:16):rush?12:7;
   c.save();c.scale(pos.cheek,1);
   c.beginPath();c.moveTo(-lip,4);c.quadraticCurveTo(-lip-6,4,-lip-11,2);
   c.quadraticCurveTo(-lip-8,7,-lip+1,10);c.closePath();
   wash(c,null,paper,2.9);wash(c,cut?'#ffb538':'#fa5947',ink,1.3);
   c.restore();
  }
  attackMark(c,cut,rush,time-e.since,quiet);
  c.restore();
 }
}
