import {wayside} from './worldtree-crossroads.js?v=lantern406';
import {DIRECTIONS,shift} from './worldtree-world.js?v=relic23';
import {roadVergeAt} from './worldtree-passages.js?v=lane336';

export const TRAVEL_BUDGET=16*1024*1024;
export function departureSnapshot(s,map,seconds=0,force=false){
 const m=s.motion;
 if(!force&&(!m||s.clock+seconds+1e-8<m.start+m.duration||!m.exit&&!map.exits.some(e=>Math.abs(e.x-m.to.x)+Math.abs(e.y-m.to.y)<=(m.dash?4:1))))return null;
 return structuredClone(s);
}
export function travelKind(from,to,door,quiet=false){
 if(quiet||!door||door.trace)return 'fade';
 if(door.transfer&&!['stairs','secretStairs','relicVisit'].includes(door.transfer))return 'fade';
 if(door.road&&!door.groundEntry&&!door.transfer)return 'slide';
 // A gate inside a dungeon can lead to a completely different part of
 // another room. Its two thresholds have independent local coordinates.
 return door.arrive&&DIRECTIONS[door.face]?'passage':'fade';
}
const smooth=t=>t*t*(3-2*t);
export function passageFrame(amount,view,point,face){
 const arriving=amount>=.5;
 const u=Math.min(1,(arriving?1-amount:amount)/.46);
 const dark=smooth(Math.max(0,(u-.24)/.76));
 const [dx,dy]=DIRECTIONS[face];
 // Departure already reached the door during the last simulation step.
 // On arrival the saved position is normally one tile inside the room.
 const distance=arriving?-u:.42*u;
 const at={
  x:view.offsetX+(point.x+.5+dx*distance)*view.tile,
  y:view.offsetY+(point.y+.88+dy*distance-.055*Math.sin(u*Math.PI*2)**2)*view.tile,
  tile:view.tile*(1-.16*dark)
 };
 return {at,dark,opacity:1-dark*dark,seconds:.15*(arriving?2-u:u)};
}
export function travelOffsets(face,amount,w,h){
 const [x,y]=DIRECTIONS[face]??[0,1];
 return {old:{x:-x*w*amount,y:-y*h*amount},next:{x:x*w*(1-amount),y:y*h*(1-amount)}};
}
// Open roads share a short stretch of ground. Keep the full first and
// last view, and never blend the actor, HUD or a doorway crossing.
export function roadOverlap(face,amount,w,h,tile){
 const offset=travelOffsets(face,amount,w,h),[dx,dy]=DIRECTIONS[face];
 const span=dx?w:h;
 const width=Math.min(span*.19,1.55*tile)*4*amount*(1-amount);
 for(const [layer,side] of [[offset.old,1],[offset.next,-1]]){
  layer.x+=side*dx*width/2;layer.y+=side*dy*width/2;
 }
 return {...offset,width};
}
// Wide viewports used to pan an entire screen, including both empty
// extensions of the same road. Crop the far ends. The join still travels
// from edge to edge while the scenery moves only through the actual lane.
export function roadPan(face,amount,w,h,tile){
 const [dx,dy]=DIRECTIONS[face],span=dx?w:h;
 const t=amount*.72+smooth(amount)*.28;
 const {old:a,next:b,width}=roadOverlap(face,t,w,h,tile);
 const trim=Math.max(0,span-tile*9);
 const x=b.x+(dx<0?w:0),y=b.y+(dy<0?h:0);
 a.x+=dx*t*trim;a.y+=dy*t*trim;
 b.x-=dx*(1-t)*trim;b.y-=dy*(1-t)*trim;
 return {old:a,next:b,width,x,y,t};
}
export function roadDuration(span,tile){
 return Math.max(.32,Math.min(.71,span/tile/15));
}
function roadSlide(c,old,next,trip,actor){
 const {face,amount,w,h,from,to}=trip,tile=actor.tile;
 const {old:a,next:b,width,x,y}=roadPan(face,amount,w,h,tile);
 if(amount<=0||amount>=1){c.drawImage(amount>=1?next:old,0,0,w,h);return;}
 const [dx,dy]=DIRECTIONS[face];
 c.drawImage(old,a.x,a.y,w,h);
 // Discard the unused tail of the departing frame in the same operation
 // that feathers the join. Both sources are opaque all the way to the lip.
 const lip=c.createLinearGradient(x,y,x+dx*width,y+dy*width);
 lip.addColorStop(0,'#0000');lip.addColorStop(.5,'#0008');lip.addColorStop(1,'#000');
 c.save();c.fillStyle=lip;c.globalCompositeOperation='destination-out';
 c.fillRect(dx>0?x:0,dy>0?y:0,dx>0?w-x:dx<0?x:w,dy>0?h-y:dy<0?y:h);
 c.globalCompositeOperation='destination-over';c.drawImage(next,b.x,b.y,w,h);c.restore();
 wayside(c,{from:from.scene,to:to.scene,horizontal:!!dx,amount,tile,
  axis:dx?x+dx*width/2:y+dy*width/2,cross:dx?actor.y-tile*.38:actor.x});
}
export function travelDensity(w,h,preferred){
 return Math.min(preferred,Math.sqrt(TRAVEL_BUDGET/(Math.max(1,w*h)*4*3)));
}
// Only two captured worlds and one temporary display. No render target is
// allocated per frame; release every backing store when the handoff completes.
export function screenTravel(canvas,renderer,{scene,point,quiet=()=>false}){
 const stage=canvas.parentElement;
 let trip=null,overlay=null,old=null,next=null;
 const surface=()=>document.createElement('canvas');
 function release(){
  trip=null;stage.removeAttribute('data-screen-travel');
  if(overlay)overlay.hidden=true;
  for(const c of [overlay,old,next])if(c)c.width=c.height=0;
 }
 function draw(){
  if(!trip)return;
  const {w,h,density,type,face,amount,ready,from,to,fromView,toView,fromPoint,toPoint,seconds}=trip;
  const c=overlay.getContext('2d');c.setTransform(density,0,0,density,0,0);c.clearRect(0,0,w,h);c.imageSmoothingEnabled=true;c.imageSmoothingQuality='high';
  if(type==='slide'){
   const a={x:fromView.offsetX+(fromPoint.x+.5)*fromView.tile,y:fromView.offsetY+(fromPoint.y+.88)*fromView.tile,tile:fromView.tile};
   const b=ready?{x:toView.offsetX+(toPoint.x+.5)*toView.tile,y:toView.offsetY+(toPoint.y+.88)*toView.tile,tile:toView.tile}:a;
   const at={x:a.x+(b.x-a.x)*amount,y:a.y+(b.y-a.y)*amount,tile:a.tile+(b.tile-a.tile)*amount};
   if(ready)roadSlide(c,old,next,trip,at);
   else c.drawImage(old,0,0,w,h);
   renderer().travelPlayer(c,ready?to:from,at,ready?seconds:0);
  }else if(type==='passage'){
   const arriving=amount>=.5;
   const state=arriving?to:from;
   const pose=passageFrame(amount,arriving?toView:fromView,arriving?toPoint:fromPoint,arriving?to.face:face);
   c.drawImage(arriving?next:old,0,0,w,h);
   c.save();
   c.globalAlpha=pose.opacity;
   // Continue the current footfall instead of replaying its first cel.
   const m=state.motion;
   const elapsed=!arriving&&m?.duration ? Math.min(1,Math.max(0,(state.clock-m.start)/m.duration)):0;
   if(pose.opacity>0)renderer().travelPlayer(c,state,pose.at,pose.seconds+.15*elapsed);
   c.globalAlpha=pose.dark;c.fillStyle='#141221';c.fillRect(0,0,w,h);
   c.restore();
  }else{
   c.drawImage(ready&&amount>=.5?next:old,0,0,w,h);
   c.fillStyle='#353745';c.globalAlpha=ready?1-Math.abs(2*amount-1):0;c.fillRect(0,0,w,h);c.globalAlpha=1;
  }
 }
 return {
  get active(){return !!trip;},
  // Only the visible end of a decoded crossing accepts a short tap.
  // Never turn an old contact from the previous room into a fresh step.
  get arriving(){
   return !!trip?.ready&&trip.amount>.5&&trip.seconds+.15>=trip.duration&&
    trip.w===canvas.clientWidth&&trip.h===canvas.clientHeight;
  },
  inward(face){
   // A tap just before landing must not bounce straight into a second
   // transition. A physical hold can still take that exit as usual.
   const map=scene(trip.to.scene),p=trip.to.p,next=shift(p,...DIRECTIONS[face]);
   const door=q=>map.exits.find(e=>e.x===q.x&&e.y===q.y)??roadVergeAt(map,q);
   const out=door(next);
   return door(p)?.face!==face&&!out?.groundEntry&&out?.face!==face;
  },
  capture(s,seconds=0,force=false){
   const state=departureSnapshot(s,scene(s.scene),seconds,force),view=renderer()?.view;
   return state&&view?{state,view:{...view},point:point(s)}:null;
  },
  fallback(id,p){const view=renderer()?.view;return view?{state:{scene:id},point:p,view:{...view},fallback:true}:null;},
  depart(before,s,trial){
   if(!before||before.state.scene===s.scene||!renderer())return;
   release();
   const w=canvas.clientWidth,h=canvas.clientHeight,density=travelDensity(w,h,canvas.width/w);
   if(!overlay){overlay=surface();overlay.id='screenTravel';overlay.setAttribute('aria-hidden','true');overlay.hidden=true;canvas.after(overlay);old=surface();next=surface();}
   for(const c of [overlay,old,next]){c.width=Math.max(1,Math.floor(w*density));c.height=Math.max(1,Math.floor(h*density));}
   const from=before.state,map=scene(from.scene),destination=scene(s.scene),door=from.motion?.exit??map.exits.filter(e=>e.to===s.scene).sort((a,b)=>Math.hypot(a.x-before.point.x,a.y-before.point.y)-Math.hypot(b.x-before.point.x,b.y-before.point.y))[0];
   const type=before.fallback?'fade':travelKind(map,destination,door,quiet()),face=door?.face??from.face??s.face;
   if(type!=='fade')renderer()(from,trial,{view:{tile:before.view.tile,left:-before.view.offsetX/before.view.tile,top:-before.view.offsetY/before.view.tile},hidePlayer:true,exit:door});
   old.getContext('2d').drawImage(canvas,0,0,old.width,old.height);
   trip={w,h,density,type,face,amount:0,seconds:0,ready:false,from,to:s,fromView:before.view,fromPoint:before.point};
   overlay.hidden=false;stage.dataset.screenTravel='loading';draw();
  },
  arrive(s,trial){
   if(!trip)return renderer()(s,trial);
   const view=renderer()(s,trial,{hidePlayer:trip.type!=='fade'});
   next.getContext('2d').drawImage(canvas,0,0,next.width,next.height);
   const span=DIRECTIONS[trip.face]?.[0]?trip.w:trip.h;
   const duration=trip.type==='passage' ? .44 : trip.type==='fade' ? .28 : roadDuration(span,view.tile);
   Object.assign(trip,{to:s,toView:view,toPoint:point(s),ready:true,duration});
   stage.dataset.screenTravel=trip.type+'-'+trip.face;draw();return view;
  },
  frame(seconds,trial){
   if(!trip)return false;
   if(trip.w!==canvas.clientWidth||trip.h!==canvas.clientHeight){release();return false;}
   // The artwork may finish decoding in a hidden tab, where showField
   // skips painting. Only a visible, playable room supplies positive time.
   if(!trip.ready&&seconds>0)this.arrive(trip.to,trial);
   if(trip.ready){
    trip.seconds+=Math.max(0,Math.min(.1,seconds));
    // Even at low frame rates paint one fully dark frame before revealing the exit.
    if(trip.type==='passage'&&trip.amount<.5)trip.seconds=Math.min(trip.seconds,trip.duration/2);
    trip.amount=Math.min(1,trip.seconds/trip.duration);
   }
   if(trip.amount>=1){const state=trip.to;release();renderer()(state,trial);return false;}
   draw();return true;
  },
  cancel:release
 };
}
