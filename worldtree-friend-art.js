// Keep the same cel, feet, favourite gesture and blink that each friend
// uses at home. The traveller rides a little of her own element.
import {linger,placeAnchor,sharedCover} from './worldtree-visit-places.js?v=promise407';
import {offerBite} from './worldtree-tasting.js?v=promise407';
import {claspAt,flightAt,shareAt,passFor,cakeGuest,tasteAt} from './worldtree-visit-beats.js?v=promise407';
import {travellingParty} from './worldtree-friend-scene.js?v=promise407';
import {keepsake} from './worldtree-promises.js?v=promise407';
import {pebble,tints,souvenir} from './worldtree-souvenirs.js?v=promise407';
import {erpin} from './worldtree-journey-scenery.js?v=gather341';
import {NPC_ROWS,residentShadow,residentPose,conversationCel} from './worldtree-npc-art.js?v=duels295';
import {paintNative} from './worldtree-native-cast.js?v=cast382';
import {facingColumn,towards} from './worldtree-facing.js?v=turn11';
import {unit,out,oval,wash,glint} from './worldtree-effect-ink.js?v=ink368';

const anchor={
 // Centred horizontally, measured UP from the soles in the native unit.
 naia:[[93,68],[99,66],[28,66],[28,69]],
 gabia:[[40,76],[88,70],[40,70],[31,72]],
 ifrit:[[64,28],[53,25],[75,25],[71,22]],
 erpin:[[91,78],[94,78],[34,78],[35,80]]
};
// Let the third friend finish before the pin lifts from the same dish.
const pauseForBite=(s,v)=>v?.key==='cake'&&s.promises?.erpin?.guest?1:0;
function pin(c,s,id,x,y,face,size,v){
 const key=keepsake(s,id);if(!key)return;
 const [u,h]=anchor[id][facingColumn[face]];
 const scale=size/128;
 const age=v?.what==='kept'&&v.key===key?s.clock-v.t:9;
 const rise=unit((age-claspAt(key)-pauseForBite(s,v))/.16);if(!rise)return;
 const px=x+(u-64)*scale,py=y-h*scale;
 souvenir(c,key,px,py,scale*(.87+.16*Math.sin(Math.PI*rise))*rise,u>64?.21:-.22);
 if(!s.worn&&rise<1)glint(c,px+3,py-2,2*Math.sin(Math.PI*rise),tints(id));
}
export function homePin(c,s,o,p){
 const id=o.kind==='royalErpin'?'erpin':o.kind;
 if(!s.promises?.[id]?.kept||!Object.hasOwn(anchor,id))return;
 pin(c,s,id,o.x*32+16,o.y*32+27,towards(p.x-o.x,p.y-o.y),52);
}
function arched(c,x,y,r,angle,ink,width=.9){
 c.beginPath();c.ellipse(x,y,r,r*.63,angle,-1.1,1.1);
 wash(c,null,ink,width);
}
function current(c,id,x,y,move,t,quiet){
 if(move<.035)return;
 const [ink,trim,paper]=tints(id);
 c.save();c.translate(x,y);c.globalAlpha*=move;
 if(id==='naia'){
  oval(c,0,-1,11.5,3.2,'#93dfdca8',ink,.77);
  oval(c,1,-1.6,8.2,2.1,null,'#fbfff3',1);
  for(const i of [-1,1]){
   const a=quiet?.5:(t*2.7+(i===1?.55:0))%1;
   oval(c,i*(8+5*a),-1-Math.sin(a*3.14)*4,1.4*(1-a),2*(1-a),paper,ink,.62,i*.62);
  }
 }else if(id==='gabia'){
  c.scale(.91,.84);
  pebble(c,0,-1,10,4,'#c7916b');
  for(const i of [-1,1])pebble(c,i*10,-1+Math.sin(t*10+i)*1.25,2.8,1.95,trim);
 }else{
  oval(c,0,-.6,9,2.6,'#f2994f',ink,.71);
  for(const i of [-1,1]){
   c.save();c.scale(i,1);
   const h=7+Math.sin(t*17+i)*1.5;
   c.beginPath();c.moveTo(3,-1);c.quadraticCurveTo(10,1,11,-h);c.quadraticCurveTo(9,-h*.5,8,-h);
   c.quadraticCurveTo(7,-4,3,-1);wash(c,trim,ink,.7);
   c.restore();
  }
  oval(c,0,-1,6.6,1.5,paper);
 }
 c.restore();
}
function drowse(c,x,y,t){
 const f=.5+.5*Math.sin(t*2.9),r=1.2+f*1.52;
 oval(c,x+f,y-f*1.6,r,r*1.14,'#e5f5fff0','#747696',.72);
 oval(c,x+f-.45,y-f*1.6-.62,r*.37,r*.4,'#fff');
}
function restPose(s,a,v){
 return v?.what==='kept'&&v.key==='ember'&&s.clock-v.t>.59&&a.speed<.13&&linger(s,v)?'down':a.face;
}
function visitor(c,s,a,art,visit,quiet,tasting){
 const {id,solid}=a,x=a.x*32+16,y=a.y*32+27;
 const face=restPose(s,a,visit);
 const sheet=id==='erpin'?art.queenHome:art.npcs;
 if(!sheet||solid<.025)return;
 const age=visit?s.clock-visit.t:20;
 c.save();
 c.globalAlpha*=solid;
 if(id==='erpin'){
  erpin(c,art,x,y,44,face,s.clock,s.owned.includes('crown')?'home':'worn');
  pin(c,s,id,x,y,face,52,quiet?null:visit);
 }else{
  const moving=unit(a.speed*1.4),t=quiet?0:s.clock;
  const nap=a.nap||visit?.key==='ember'&&visit.what==='kept'&&age>1.25&&moving<.05&&linger(s,visit);
  const hearing=visit?.what==='share'&&age<1.85;
  const lift=quiet?0:moving*(id==='naia'?3.5+1.7*Math.sin(t*7):id==='gabia'?3.4+Math.abs(Math.sin(t*10))*1.9:4.3+Math.sin(t*11));
  const feet=y-lift,size=46;
  const taste=tasting?s.clock-tasting.t-tasteAt:9;
  const pose=taste>-.06&&taste<.3?1:taste>-.95&&taste<.57?2:nap||hearing&&age>1?1:hearing&&age>.4||a.attentive&&moving<.05&&age<1.2?2:
   conversationCel(art,id,s.clock)??residentPose(id,s.clock);
  residentShadow(c,x,y,size);
  current(c,id,x,y,moving,t,quiet);
  // The travelling cels use the same 128-unit anchor, without rounding to
  // the next whole world pixel on every sub-frame of a glide.
  paintNative(c,sheet,facingColumn[face]*128,(NPC_ROWS[id]+pose)*128,128,128,x-size/2,feet-118*size/128,size,size);
  pin(c,s,id,x,feet,face,size,quiet?null:visit);
  if(nap&&!quiet)drowse(c,x+6.3,feet-18.8,t);
 }
 c.restore();
}
const mote={naia:'ripple',gabia:'pebble',ifrit:'ember'};
function withdraw(c,s,a,p){
 const t=(s.clock-a.fold.at)/.29;
 if(t>=1||t<0)return;
 const f=t*t*(3-2*t),x=a.fold.x+(p.x-a.fold.x)*f,y=a.fold.y+(p.y-a.fold.y)*f;
 souvenir(c,mote[a.id],x*32+16,y*32+9-6*Math.sin(f*Math.PI),.5*(1-f),.4*f);
}
// Carry the actual keepsake to its direction-specific clasp. The ribbon of
// movement ends at the same pixel the worn pin takes over, without a pop.
function handover(c,s,v,ally,quiet){
 if(!ally||ally.solid<.85||quiet||v.what!=='kept'||!linger(s,v))return;
 const flight=(s.clock-v.t-flightAt(v.key)-pauseForBite(s,v))/.66;
 if(flight<0||flight>=1)return;
 const [u,h]=anchor[v.id][facingColumn[restPose(s,ally,v)]],scale=(v.id==='erpin'?52:46)/128;
 const k=flight*flight*(3-2*flight),tx=ally.x*32+16+(u-64)*scale,ty=ally.y*32+27-h*scale;
 const [u0,v0]=placeAnchor(v.key);
 const x=v.at.x*32+16+u0,y=v.at.y*32+27+v0-(v.key==='pebble'?12:0);
 // If Butter stands between the furniture and its recipient, pass below
 // her hands or around her shoulder. Keep the clasp clear of her eyes.
 const px=s.p.x*32+16,py=s.p.y*32+27;
 const across=(x-px)*(tx-px)<0&&Math.abs(px-tx)>15;
 const under=across&&Math.abs(y-py)<34&&Math.abs(ty-py)<36;
 const rise=under?Math.min(y,ty)-py-13:across?Math.max(19,Math.max(y,ty)-py+59):19;
 const bow=Math.abs(tx-px)<19&&Math.abs(x-px)<22?(x<px?-30:30):0;
 const arch=Math.sin(k*Math.PI);
 const size=(.60-.29*k)*unit(flight*5)*unit((1-flight)*7);
 souvenir(c,v.key,x+(tx-x)*k+arch*bow,y+(ty-y)*k-arch*rise,size,(tx<x?-1:1)*.64*arch);
}
function gift(c,s,v,p,ally,quiet){
 const t=s.clock-v.t,key=v.key;
 const [ink,trim,paper]=tints(v.id);
 if(v.what==='share'){
  if(t>1.61||!ally||ally.solid<.75||s.motion||s.melee)return;
  const f=quiet?1:out((t-shareAt)/passFor),side=Math.sign(ally.x-p.x);
  const x=(p.x+(ally.x-p.x)*f)*32+16+side*(8-15*f);
  const y=(p.y+(ally.y-p.y)*f)*32+13-Math.sin(f*Math.PI)*10;
  souvenir(c,key,x,y,.64*unit(t/.14)*unit((1.61-t)/.54),(1-f)*side*.66);
  return;
 }
 if(v.what!=='kept'||t>2.62)return;
 const x=v.at.x*32+16,y=v.at.y*32+27;
 c.save();c.translate(x,y);
 c.globalAlpha*=Math.min(unit(t/.14),unit((2.62-t)/.55));
 const f=quiet?1:out((t-.1)/.94);
 if(key==='ripple'||key==='lily'){
  for(let i=0;i<2;i++){
   const a=quiet?.54+.25*i:(t*.82+i*.5)%1;
   oval(c,0,-12,4+a*12,1.7+a*4.1,null,ink,1.22*(1-a));
   oval(c,0,-12.45,4+a*12,1.7+a*4.1,null,paper,1*(1-a));
  }
  if(key==='ripple'&&!quiet){
   const n=unit((t-.14)/.55);
   for(const side of [-1,1])souvenir(c,key,-5+side*12*n,-11-17*Math.sin(n*Math.PI),.49*Math.sin(n*Math.PI),side*(n-.5));
  }
 }else if(key==='hush'&&!quiet){
  for(const side of [-1,1]){
   const r=(t-.16)*1.43;
   for(const a of [r,r-.46,r-1.03])if(a>0&&a<1)
    arched(c,-14,-24,8+16*a,side===1?0:Math.PI,paper,1.65*(1-a));
  }
 }else if(key==='toast'||key==='ember'){
  for(let i=-1;i<=1;i+=2){
   const a=quiet?.68:(t*.86+(i===1?.42:0))%1;
   const h=key==='toast'?placeAnchor(key)[1]-5:-23;
   arched(c,i*6,h-12*a,3.5,0,'#fff5cd',1.3*(1-a));
  }
 }else if(key==='cake'&&!quiet){
  // A separate plate remains on the actual counter after this glint.
  for(const side of [-1,1])glint(c,side*(10+f*3),-26-f*6,3.3*Math.sin(unit((t-.38)/1.1)*Math.PI));
 }
 c.restore();
}
export function friendPainter(){
 const party=travellingParty();
 return (c,s,map,p,art,stack,quiet,hidden,litActor)=>{
  const frame=party(s,map,p,hidden);if(!frame)return;
  const {visitors,visit}=frame;
  const taster=visitors[cakeGuest(s,visit)];
  for(const a of Object.values(visitors)){
   if(a.solid>.02)stack.push({y:a.y,paint:()=>{
    const pose=layer=>visitor(layer,s,a,art,visit?.id===a.id?visit:null,quiet,a===taster?visit:null);
    if(litActor&&a.solid>.5)litActor(c,s,map,a,quiet,pose);
    else pose(c);
   }});
   if(a.fold&&!quiet&&s.clock-a.fold.at<.29)stack.push({y:p.y-.01,paint:()=>withdraw(c,s,a,p)});
  }
  if(visit){
   const ally=visitors[visit.id];
   stack.push({y:visit.what==='share'?p.y+1.5:visit.at.y+.01,paint:()=>gift(c,s,visit,p,ally,quiet)});
   if(visit.what==='kept')stack.push({y:p.y+2.5,paint:()=>{
    if(visit.key==='ember'||visit.key==='lily')sharedCover(c,s,visit,p,ally,quiet);
    if(taster)offerBite(c,visit,taster,s.clock-visit.t,quiet);
    handover(c,s,visit,ally,quiet);
   }});
  }
 };
}
