import {visitingSpeaker} from './worldtree-friend-scene.js?v=promise407';
import {voices} from './worldtree-apostles.js?v=cast396';
import {cameraBounds} from './worldtree-camera.js?v=lane336';
import {NATIVE_NPC} from './worldtree-actor-density.js?v=focus187';
import {speakerPortrait} from './worldtree-speaker-portrait.js?v=cast382';
import {RELIC_DUNGEONS,relicBossPosition} from './worldtree-relic-dungeons.js?v=weave339';
import {position,activeProp} from './worldtree-journey.js?v=shed342';
import {SCENES} from './worldtree-journey-world.js?v=gather341';
import {aidPosition} from './worldtree-relief.js?v=dungeons293';
import {blockerKey,endingLandmarks,actionNoticeZones} from './worldtree-notice-space.js?v=shed342';
import {bossScale} from './worldtree-boss-feedback.js?v=weave339';

const speakers={...voices};
for(const {boss} of Object.values(RELIC_DUNGEONS))speakers[boss]??=[];
const residents=new Set(Object.values(speakers).flat());
const clamp=(n,lo,hi)=>Math.max(lo,Math.min(n,Math.max(lo,hi)));
export function speechLine(text){
 const quote=/^([^“\n]+)“([^”]*)”([\s\S]*)$/.exec(text);
 const name=quote?.[1].trim();
 return speakers[name]?{name,body:quote[2],aside:quote[3].trim()}:null;
}
// On a short screen there is room for either the final narration or the
// speaker beside the controls. Keep the two original lines together there.
const smallReturn=typeof matchMedia==='function'&&matchMedia('(any-pointer:coarse) and (max-height:345px), (any-pointer:coarse) and (max-width:489px) and (max-height:620px)');
export function inlineHomecoming(s,line){
 return !!(smallReturn?.matches&&line?.aside&&line.name==='겨우살이'&&s?.scene==='witch'&&s.root?.home);
}
// Show the existing exchange first, then allow the complete original dialogue
// its original reading duration. Only this presentation record gets a timer;
// world clocks, input, progress and the message itself remain untouched.
export function dialogueRecord(s,text,record=null,{notice=s.notice,duration=null,singlePanel=false}={}){
 const same=record?.state===s&&record.notice===notice&&record.scene===s.scene;
 const holding=same&&!text&&record.gift&&(record.waiting||s.clock<record.until);
 if(!same||!holding&&record.text!==text){
  const line=speechLine(text),event=s.events.findLast(e=>e.type==='acquire');
  const gift=line&&event&&!event.stowed&&s.clock>=event.t&&s.clock-event.t<2?event:null;
  const reading=duration??(Number.isFinite(s.messageUntil)?Math.max(0,s.messageUntil-s.clock):0);
  record={state:s,notice,scene:s.scene,text,line,gift,waiting:!!gift,duration:reading,until:duration===null?s.messageUntil:s.clock+reading};
 }
 // On a tiny split screen the first controls and the speaker must share
 // one space. Give the controls one extra second only while standing still.
 if(record.waiting){
  const delay=singlePanel&&record.gift.id==='staff'&&!s.motion?3:2;
  if(record.gift.stowed||s.clock-record.gift.t>=delay)record={...record,waiting:false,until:s.clock+record.duration};
 }
 return record;
}
// Telepathy can arrive while a small field has no room beside a live tell.
// Keep one scene-local presentation, counting only the time it was readable.
// No story message, heard flag, input or simulation clock is extended.
export function telepathyRecord(s,dialogue,previous=null){
 if(previous?.state!==s||previous.scene!==s.scene)previous=null;
 if(dialogue.line&&dialogue.line.name!=='겨우살이')return null;
 if(dialogue.line&&previous?.notice!==dialogue.notice){
  return {state:s,scene:s.scene,notice:dialogue.notice,line:dialogue.line,remaining:dialogue.duration,at:s.clock,shown:false};
 }
 if(!previous)return null;
 return {...previous,remaining:Math.max(0,previous.remaining-(previous.shown?Math.max(0,s.clock-previous.at):0)),at:s.clock,shown:false};
}
// Feet and whole-cell height match the field renderer, including the moving cart.
const heightOf=(size=46,queen=false)=>size*NATIVE_NPC.scale*(queen?1.05*146/160:NATIVE_NPC.foot/NATIVE_NPC.unit)/32;
function standingActor(prop){
 const queen=prop.kind==='erpin'||prop.kind==='royalErpin';
 const size=prop.kind==='erpin'?44:queen||prop.kind==='mistletoe'?47:46;
 return {x:prop.x+.5,foot:prop.y+27/32,height:heightOf(size,queen),remote:false};
}
export function speechActor(s,line){
 const room=SCENES[s.scene].relicDungeon;
 if(room?.part==='boss'&&s.relicBoss?.hp&&RELIC_DUNGEONS[room.id].boss===line.name)
  return {x:relicBossPosition(s).x+.5,foot:relicBossPosition(s).y+.84,height:1.7*bossScale(room.id),remote:false};
 const kinds=speakers[line.name],prop=kinds&&SCENES[s.scene].props.find(o=>kinds.includes(o.kind)&&activeProp(s,o));
 if(prop)return standingActor(prop);
 const cart=line.name==='포셔'&&aidPosition(s);
 if(cart){
  const [dx,dy]={left:[-1,0],right:[1,0],up:[0,-1],down:[0,1]}[cart.face];
  return {x:cart.x+.5+(-dx*10+(dx===0?-6:0))/32,foot:cart.y+.72+(-dy*9-1)/32,height:heightOf(),remote:false};
 }
 if(line.name!=='겨우살이')return visitingSpeaker(s,line)??null;
 const p=position(s);
 return {x:p.x+.5,foot:p.y+.84,height:1.36,remote:true};
}
const overlap=(a,b)=>Math.max(0,Math.min(a.x+a.w,b.x+b.w)-Math.max(a.x,b.x))*Math.max(0,Math.min(a.y+a.h,b.y+b.h)-Math.max(a.y,b.y));
// A tail should meet its speaker, even if clamping the bubble to a safe
// screen edge would otherwise put it over another person's head.
function reachesActor(r,actor){
 const vertical=r.side==='above'||r.side==='below';
 if(vertical){
  const tip=r.side==='above'?r.y+r.h+13:r.y-13;
  return Math.abs(tip-(r.side==='above'?actor.top:actor.bottom))<=9&&
   actor.x>=r.x+18-actor.half&&actor.x<=r.x+r.w-18+actor.half;
 }
 const tip=r.side==='left'?r.x+r.w+13:r.x-13;
 return Math.abs(tip-(actor.x+(r.side==='left'?-actor.half:actor.half)))<=9&&
  r.y+18<=actor.bottom&&r.y+r.h-18>=actor.top;
}

export function bubblePosition(actor,size,bounds,obstacles,previous){
 const {w,h}=size,{x,top,bottom}=actor,gap=13,mid=(top+bottom)/2;
 const candidates=[
  {side:'above',x:x-w/2,y:top-h-gap},
  {side:'below',x:x-w/2,y:bottom+gap},
  {side:'left',x:x-actor.half-w-gap,y:mid-h/2},
  {side:'right',x:x+actor.half+gap,y:mid-h/2}
 ];
 const body={x:x-actor.half,y:top,w:actor.half*2,h:bottom-top};
 let best,bestBlocked=Infinity;
 function consider(startX,startY,c,index,strict=false){
  const rect={x:clamp(startX,0,bounds.w-w),y:clamp(startY,0,bounds.h-h),w,h};
  if(strict&&!(c.side==='above'?rect.y+h<=top-gap:c.side==='below'?rect.y>=bottom+gap:c.side==='left'?rect.x+w<=x-actor.half-gap:rect.x>=x+actor.half+gap))return;
  const displacement=Math.abs(rect.x-c.x)+Math.abs(rect.y-c.y);
  const blocked=overlap(rect,body)*12+obstacles.reduce((sum,o)=>sum+overlap(rect,o)*(o.weight??10),0);
  const detached=!reachesActor({...rect,side:c.side},actor);
  const score=blocked+displacement*.8+index*16-(c.side===previous?10:0)+(detached?bounds.w+bounds.h:0);
  if(!best||blocked===0&&bestBlocked>0||(blocked===0)===(bestBlocked===0)&&score<best.score){best={...rect,side:c.side,score};bestBlocked=blocked;}
 }
 for(const [index,c] of candidates.entries()){
  // Moving sideways lets an upper bubble clear the health/equipment corner.
  const xs=index<2?[c.x,0,bounds.w-w]:[c.x];
  for(const startX of xs){
   consider(startX,c.y,c,index);
  }
 }
 if(bestBlocked>0||!reachesActor(best,actor)){
  // A nearby character can leave a free band between their head and the HUD.
  // Try obstacle edges on both axes only when the ordinary sides are blocked.
  for(const [index,c] of candidates.entries()){
   const xs=[c.x,0,bounds.w-w],ys=[c.y,0,bounds.h-h];
   for(const o of obstacles){
    xs.push(o.x-w-gap,o.x+o.w+gap);
    ys.push(o.y-h-gap,o.y+o.h+gap);
   }
   // A clear but detached bubble only needs to slide along one axis.
   // Search diagonally only if every clear edge is still occupied.
   if(index<2)for(const xx of xs)consider(xx,c.y,c,index,true);
   else for(const yy of ys)consider(c.x,yy,c,index,true);
   if(bestBlocked>0)for(const xx of xs)for(const yy of ys)consider(xx,yy,c,index,true);
  }
 }
 best.blocked=bestBlocked;
 best.tail=best.side==='above'||best.side==='below'?clamp(x-best.x,18,w-18):clamp(mid-best.y,18,h-18);
 return best;
}

// On a low landscape screen the text may fit between the two control
// groups without room for a 13 px tail. Reserve controls first and keep
// the text adjacent to the speaker, with the portrait as the identifier.
function clearCaption(actor,size,bounds,obstacles){
 const {w,h}=size;
 if(w>bounds.w||h>bounds.h)return null;
 const body={x:actor.x-actor.half,y:actor.top,w:actor.half*2,h:actor.bottom-actor.top,weight:24};
 const boxes=[body,...obstacles],padding=3;
 const xs=new Set([0,bounds.w-w,Math.round(actor.x-w/2)]),ys=new Set([0,bounds.h-h]);
 for(const o of boxes){
  xs.add(Math.floor(o.x-w-padding));xs.add(Math.ceil(o.x+o.w+padding));
  ys.add(Math.floor(o.y-h-padding));ys.add(Math.ceil(o.y+o.h+padding));
 }
 let best=null;
 for(const x of xs)for(const y of ys){
  if(x<0||y<0||x+w>bounds.w||y+h>bounds.h)continue;
  const rect={x,y,w,h,side:'edge',tail:0};
  let blocked=0;
  for(const o of boxes){
   const area=overlap(rect,o);
   if(area&&o.fixed){blocked=Infinity;break;}
   blocked+=area*(o.weight??10);
  }
  if(!Number.isFinite(blocked))continue;
  const score=blocked+Math.abs(x+w/2-actor.x)+Math.abs(y+h-actor.top);
  if(!best||blocked===0&&best.blocked>0||(blocked===0)===(best.blocked===0)&&score<best.score)best={...rect,blocked,score};
 }
 return best;
}

export function fitBubble(actor,size,bounds,obstacles,measure,previous){
 const original=bubblePosition(actor,size,bounds,obstacles,previous);
 if(original.blocked===0&&reachesActor(original,actor))return original;
 // Reflow into a real side/gap before accepting overlap on a short screen.
 // The caller measures the full text at each width; font size stays unchanged.
 const gap=13,widths=new Set(),fixed=obstacles.filter(o=>o.fixed);
 const add=w=>{w=Math.floor(w);if(w>=160&&w<size.w)widths.add(w);};
 add(actor.x-actor.half-gap);add(bounds.w-actor.x-actor.half-gap);
 for(const a of fixed)for(const b of fixed)if(a.x+a.w<b.x){
  const clear=b.x-a.x-a.w;
  add(clear-gap*2);add(clear-6);
 }
 let caption=clearCaption(actor,size,bounds,obstacles);
 for(let w=size.w-24;w>=160;w-=24)add(w);
 for(const width of [...widths].sort((a,b)=>b-a)){
  const smaller=measure(width);
  if(smaller.h>bounds.h)continue;
  // Preserve a wider readable caption if the tail would cost extra lines.
  if(caption?.blocked===0&&smaller.h>caption.h+18)return caption;
  const at=bubblePosition(actor,smaller,bounds,obstacles,previous);
  if(at.blocked===0&&reachesActor(at,actor))return {...at,maxWidth:width};
  if(caption?.blocked===0)continue;
  const fit=clearCaption(actor,smaller,bounds,obstacles);
  if(fit&&(!caption||fit.blocked<caption.blocked))caption={...fit,maxWidth:width};
 }
 if(original.blocked===0&&caption?.blocked!==0)return {...original,side:'edge',tail:0};
 return caption??(reachesActor(original,actor)?original:{...original,side:'edge',tail:0});
}

// During a duel, leave the band between Butter and the boss clear. The
// measured HUD and touch pads define the free strips at either screen edge.
export function whisperPosition(bounds,size,obstacles){
 const {w,h}=size,x=Math.round((bounds.w-w)/2);
 const across=obstacles.filter(o=>o.x<x+w+5&&o.x+o.w>x-5);
 const fixed=across.filter(o=>o.fixed);
 const bottom=Math.min(bounds.h,...fixed.filter(o=>o.y>=bounds.h/2).map(o=>o.y-7))-h;
 const top=Math.max(0,...fixed.filter(o=>o.y<bounds.h/2).map(o=>o.y+o.h+7));
 for(const y of [bottom,top]){
  if(y<0||y+h>bounds.h||x<0||across.some(o=>o.y<y+h+4&&o.y+o.h>y-4))continue;
  return {x,y,h,w,side:'edge',tail:0,blocked:0};
 }
 return null;
}

// Field transmissions read like captions. Pick a clear edge using measured
// controls, then keep it while the camera pans. Moving hazards can vacate it
// temporarily without consuming any of the message's reading time.
export function transmissionPosition(bounds,size,obstacles,previous=null,now=0){
 const {w,h}=size;
 if(w>bounds.w||h>bounds.h)return null;
 const safe=(x,y)=>x>=0&&x+w<=bounds.w&&y>=0&&y+h<=bounds.h&&
  obstacles.every(o=>o.x>=x+w+4||o.x+o.w<=x-4||o.y>=y+h+4||o.y+o.h<=y-4);
 if(previous?.w===w&&previous.h===h&&previous.x+w<=bounds.w&&previous.y+h<=bounds.h){
  if(safe(previous.x,previous.y)){
   if(previous.blocked===0)return previous;
   return {x:previous.x,y:previous.y,w,h,side:'edge',tail:0,blocked:0};
  }
  // A passing target can vacate the margin in a few frames. Don't send a
  // sentence to the opposite edge and back to dodge a single moving actor.
  const since=previous.since??now;
  if(now-since<.45)return {...previous,blocked:1,since};
 }
 const fixed=obstacles.filter(o=>o.fixed),xs=new Set([Math.round((bounds.w-w)/2)]);
 const upper=[],lower=[];
 for(const o of fixed){
  xs.add(Math.ceil(o.x+o.w+7));xs.add(Math.floor(o.x-w-7));
  if(o.y<bounds.h/2)upper.push(Math.ceil(o.y+o.h+7));
  else lower.push(Math.floor(o.y-h-7));
 }
 const ys=[0,...upper.sort((a,b)=>a-b),Math.floor(bounds.h-h),...lower.sort((a,b)=>b-a)];
 for(const y of ys)for(const x of xs)if(safe(x,y))return {x,y,w,h,side:'edge',tail:0,blocked:0};
 return null;
}

export function speechBubbles(element,field,blockers,art){
 const portrait=speakerPortrait(element.querySelector('[data-portrait]'),art,speakers);
 const singlePanel=matchMedia('(any-pointer:coarse) and (max-width:449px) and (max-height:380px), (any-pointer:coarse) and (min-width:490px) and (max-width:529px) and (max-height:318px)');
 const layer=element.parentElement,name=element.querySelector('[data-speaker]'),voice=element.querySelector('[data-voice]'),body=element.querySelector('[data-line]');
 let record,line,inline,transmission,caption,visibleControls,dirty=true,resetWidth=true,layout,side,transform='',tail='';
 const observer=new ResizeObserver(entries=>{dirty=true;if(entries.some(e=>e.target!==element))resetWidth=true;});
 for(const target of [element,layer,...blockers])observer.observe(target);
 function say(s,text,paused,presentation={}){
  const next=dialogueRecord(s,text,record,singlePanel.matches&&s.scene==='witch'?{...presentation,singlePanel:true}:presentation);
  transmission=telepathyRecord(s,next,transmission);
  // The current action card takes precedence over a queued transmission.
  const nextLine=next.line?.name==='겨우살이'||!next.line&&!text?
   transmission?.remaining>0?transmission.line:null:next.line;
  const joined=inlineHomecoming(s,nextLine);
  if(!record||record.state!==next.state||record.scene!==next.scene||line!==nextLine||inline!==joined){
   line=nextLine;inline=joined;side=caption=null;
   // Input can update dialogue between frame callbacks. Never expose a
   // fresh line at the default origin or the previous speaker's position.
   element.style.visibility='hidden';
   name.textContent=line?.name??'';body.textContent=line?.body??'';dirty=true;resetWidth=true;
   element.toggleAttribute('data-staff',next.gift?.id==='staff');
   element.toggleAttribute('data-visit',!!(line&&s.promises&&visitingSpeaker(s,line)));
   if(inline){
    const note=document.createElement('span');note.dataset.aside='';
    note.textContent=' ('+line.aside+')';body.append(note);
   }
  }
  record=next;
  const hide=!line||!!paused||!!record.waiting||record.scene!==s.scene;
  if(element.hidden!==hide)element.hidden=hide;
  if(portrait(s,element.hidden?null:line))dirty=resetWidth=true;
  if(!element.hidden){
   const mask=blockerKey(blockers);
   if(mask!==visibleControls){
    visibleControls=mask;dirty=resetWidth=true;element.style.visibility='hidden';
   }
  }
 }
 function place(s,view){
  if(element.hidden||!view)return;
  const actor=speechActor(s,line);
  if(!actor){element.style.visibility='hidden';return;}
  const duel=!!(s.relicBoss?.hp||s.uros?.hp);
  const atEdge=actor.remote||duel;
  if(element.classList.contains('battleVoice')!==atEdge){
   element.classList.toggle('battleVoice',atEdge);resetWidth=dirty=true;
  }
  const remote=actor.remote?'전음':'';
  if(voice.textContent!==remote){voice.textContent=remote;voice.hidden=!remote;dirty=true;resetWidth=true;}
  if(dirty){
   if(resetWidth){element.style.maxWidth='';resetWidth=false;}
   const area=layer.getBoundingClientRect(),canvas=field.getBoundingClientRect();
   // Preserve a reading position through motion, never through a rotation.
   if(layout&&(layout.w!==area.width||layout.h!==area.height))caption=null;
   layout={w:area.width,h:area.height,dx:canvas.x-area.x,dy:canvas.y-area.y,fieldW:canvas.width,fieldH:canvas.height,size:{w:element.offsetWidth,h:element.offsetHeight},obstacles:blockers.map(el=>{
    const r=el.getBoundingClientRect();return {x:r.x-area.x,y:r.y-area.y,w:r.width,h:r.height,fixed:true};
   }).filter(r=>r.w&&r.h),measurements:new Map()};dirty=false;
  }
  const project=(x,y)=>({x:x*view.tile+view.offsetX+layout.dx,y:y*view.tile+view.offsetY+layout.dy});
  const head=project(actor.x,actor.foot-actor.height),feet=project(actor.x,actor.foot);
  // A physical voice belongs to its visible speaker. A transmission can
  // stay in the same margin while Butter keeps walking.
  const away=!actor.remote&&(head.x+view.tile*.57<layout.dx||head.x-view.tile*.57>layout.dx+layout.fieldW||feet.y<layout.dy||head.y>layout.dy+layout.fieldH);
  if(away){element.style.visibility='hidden';return;}
  const hero=position(s),heroHead=project(hero.x+.5,hero.y-.52);
  const obstacles=[...layout.obstacles,{x:heroHead.x-view.tile*.57,y:heroHead.y,w:view.tile*1.14,h:view.tile*1.4,weight:4}];
  for(const box of [...endingLandmarks(s),...actionNoticeZones(s,view)]){
   if(box.ring)continue;
   const top=project(box.x,box.y);
   obstacles.push({x:top.x,y:top.y,w:box.w*view.tile,h:box.h*view.tile,weight:12});
  }
  // A hint must not cover the person it asks the player to find. Reserve the
  // other visible residents, while the speaker keeps its existing body bounds.
  const visit=s.events.findLast(e=>e.type==='visit'&&e.what==='kept'&&e.scene===s.scene);
  if(visit){
   const at=project(visit.at.x-.18,visit.at.y-.63);
   obstacles.push({...at,w:view.tile*1.36,h:view.tile*1.55,weight:18});
  }
  const speaking=speakers[line.name]??[];
  for(const prop of SCENES[s.scene].props){
   if(!residents.has(prop.kind)||speaking.includes(prop.kind)||!activeProp(s,prop))continue;
   const other=standingActor(prop),top=project(other.x,other.foot-other.height);
   obstacles.push({x:top.x-view.tile*.57,y:top.y,w:view.tile*1.14,h:other.height*view.tile,weight:12});
  }
  const width=element.style.maxWidth;
  if(actor.remote&&!duel){
   for(const d of SCENES[s.scene].exits){
    if(d.road)continue;
    const door=project(d.x-.3,d.y-.56);
    obstacles.push({...door,w:view.tile*1.6,h:view.tile*1.65});
   }
   caption=transmissionPosition(layout,layout.size,obstacles,caption,s.clock);
   if(!caption||caption.blocked){
    element.style.visibility='hidden';return;
   }
  }
  // On landscape phones the margin beside the room often fits the whole
  // whisper. Reserve the playable floor as well as the live danger marks.
  if(duel&&layout.w>layout.h*1.25&&layout.obstacles.some(o=>o.y>layout.h/2)){
   const box=layout.floor??=cameraBounds(SCENES[s.scene]);
   const a=project(box.left+1.5,box.top+1.5),b=project(box.right-1.5,box.bottom-1.5);
   const floor={x:a.x,y:a.y,w:b.x-a.x,h:b.y-a.y,fixed:true};
   caption=transmissionPosition(layout,layout.size,[...obstacles,floor],caption,s.clock);
  }else if(duel)caption=null;
  const edge=duel?(caption||whisperPosition(layout,layout.size,obstacles)):actor.remote&&caption;
  const at=edge||fitBubble({x:head.x,top:head.y,bottom:feet.y,half:view.tile*.57},layout.size,layout,obstacles,max=>{
   if(!layout.measurements.has(max)){
    element.style.maxWidth=max+'px';layout.measurements.set(max,{w:element.offsetWidth,h:element.offsetHeight});
   }
   return layout.measurements.get(max);
  },side);
  const nextWidth=at.maxWidth===undefined?width:at.maxWidth+'px';
  if(element.style.maxWidth!==nextWidth)element.style.maxWidth=nextWidth;
  if(at.maxWidth!==undefined)layout.size={w:at.w,h:at.h};
  const deferred=actor.remote&&at.blocked>0;
  const visibility=deferred?'hidden':'';
  if(element.style.visibility!==visibility)element.style.visibility=visibility;
  if(actor.remote&&transmission)transmission.shown=!deferred;
  if(deferred)return;
  if(side!==at.side){side=at.side;element.dataset.side=side;}
  const move=`translate(${Math.round(at.x)}px,${Math.round(at.y)}px)`,tip=Math.round(at.tail)+'px';
  if(move!==transform){element.style.transform=move;transform=move;}
  if(tip!==tail){element.style.setProperty('--tail',tip);tail=tip;}
  return {x:at.x-layout.dx,y:at.y-layout.dy,w:at.w,h:at.h,gap:16};
 }
 return {say,place,resize(){dirty=resetWidth=true;}};
}
