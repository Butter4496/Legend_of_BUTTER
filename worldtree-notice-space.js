import {handoffMotion} from './worldtree-handoff.js?v=lantern406';
import {position,activeProp,nearby} from './worldtree-journey.js?v=shed342';
import {SCENES,SLUICES} from './worldtree-journey-world.js?v=gather341';
import {freeWater} from './worldtree-river.js?v=gather341';
import {foePosition} from './worldtree-journey-combat.js?v=gather341';
import {urosPosition,SEED_RADIUS,WAVE_PAD} from './worldtree-uros.js?v=gather341';
import {relicCrownPulse} from './worldtree-relic-layout.js?v=stairs361';
import {relicDeviceCleared} from './worldtree-relic-dungeons.js?v=weave339';
import {relicDanger,warningBox} from './worldtree-danger-zones.js?v=ink368';
import {pressPosition,PRESS_IMPACT_RADIUS} from './worldtree-archive.js?v=dungeons293';
import {archiveBody} from './worldtree-archive-body.js?v=dungeons293';
import {pulsePoint} from './worldtree-patrol.js?v=volley252';
import {DIRECTIONS} from './worldtree-world.js?v=relic23';
import {reflectionLandmarks,reflectionNoticeZones} from './worldtree-reflection-view.js?v=weave339';
import {sumpNoticeZones} from './worldtree-sump-view.js?v=cycles308';
import {RETURN_RING,VENTS,ventStage} from './worldtree-roots.js?v=cycles308';
import {freightNoticeZones} from './worldtree-freight-status.js?v=gather341';
import {LOOM} from './worldtree-shroud.js?v=hop244';
import {pageNoticeZones} from './worldtree-page-view.js?v=shed342';
import {DECKS,ropeTarget,ringPoint,cleat} from './worldtree-witch.js?v=gather341';
import {swordNoticeZones} from './worldtree-sword-trial.js?v=secrets313';
import {bankNoticeZones} from './worldtree-bank-view.js?v=shed342';
import {signpostLayout} from './worldtree-signposts.js?v=sign288';
import {relicBossPosition} from './worldtree-relic-bosses.js?v=weave339';
import {opalNodes,netiNodes,ropeNodes} from './worldtree-boss-cycles.js?v=weave339';
import {bossScale} from './worldtree-boss-feedback.js?v=weave339';

// The drawing loop can run before ResizeObserver sees a freshly shown
// interaction button. Read only the logical state here, no forced layout.
export function blockerKey(elements){
 let key='';
 for(const el of elements){
  key+=el.hidden?'0':'1';
  if(!el.hidden&&(el.id==='inspect'||el.id==='bossStatus'||el.id==='spiritNote'))key+=el.textContent;
  if(el.dataset?.layout)key+=el.dataset.layout;
 }
 return key;
}

const overlaps=(a,b)=>a.x<b.x+b.w&&a.x+a.w>b.x&&a.y<b.y+b.h&&a.y+a.h>b.y;
const padded=o=>{
 const gap=o.gap??8;
 if(o.ring){const outer=o.radius+o.thickness/2+gap;return {...o,outer,inner:Math.max(0,o.radius-o.thickness/2-gap),x:o.cx-outer,y:o.cy-outer,w:outer*2,h:outer*2};}
 return {x:o.x-gap,y:o.y-gap,w:o.w+2*gap,h:o.h+2*gap};
};
function touches(r,o){
 if(!o.ring)return overlaps(r,o);
 const near=Math.hypot(Math.max(r.x-o.cx,0,o.cx-r.x-r.w),Math.max(r.y-o.cy,0,o.cy-r.y-r.h));
 const far=Math.hypot(Math.max(Math.abs(r.x-o.cx),Math.abs(r.x+r.w-o.cx)),Math.max(Math.abs(r.y-o.cy),Math.abs(r.y+r.h-o.cy)));
 return near<=o.outer&&far>=o.inner;
}
const fits=(r,b)=>r.x>=b.x&&r.y>=b.y&&r.x+r.w<=b.x+b.w+.01&&r.y+r.h<=b.y+b.h+.01;
// Keep a readable card in a genuinely empty rectangle. Once placed, hold its
// position until an actor/tell reaches it; stable UI edges precede moving edges.
export function noticePosition(size,bounds,obstacles,preferred,previous=null){
 const {w,h}=size;if(w>bounds.w||h>bounds.h||!w||!h)return null;
 const occupied=obstacles.filter(o=>o.ring||o.w>0&&o.h>0).map(padded).filter(o=>overlaps(o,bounds));
 const clear=r=>fits(r,bounds)&&!occupied.some(o=>touches(r,o));
 if(previous&&previous.w===w&&previous.h===h&&clear(previous))return previous;
 const clamp=(v,lo,hi)=>Math.max(lo,Math.min(hi,v));
 const x0=bounds.x,x1=bounds.x+bounds.w-w,y0=bounds.y,y1=bounds.y+bounds.h-h;
 const px=clamp(preferred.x,x0,x1),py=clamp(preferred.y,y0,y1);
 const unique=(values,lo,hi)=>[...new Set(values.map(v=>clamp(Math.round(v),lo,hi)))];
 const edges=list=>({xs:list.flatMap(o=>[o.x-w,o.x+o.w]),ys:list.flatMap(o=>[o.y-h,o.y+o.h])});
 const fixed=edges(obstacles.filter(o=>o.fixed).map(padded)),moving=edges(occupied);
 function choose(extra){
  const xs=unique([px,x0,x1,(x0+x1)/2,...fixed.xs,...extra.xs],x0,x1);
  const ys=unique([py,y0,y1,(y0+y1)/2,...fixed.ys,...extra.ys],y0,y1);
  let best=null;
  for(const x of xs)for(const y of ys){
   const r={x,y,w,h};if(!clear(r))continue;
   const score=(x-px)**2+1.2*(y-py)**2;
   if(!best||score<best.score)best={...r,score};
  }
  return best&&{x:best.x,y:best.y,w,h};
 }
 return choose({xs:[],ys:[]})??choose(moving);
}

// Keep a readable wrap while it still fits. Try the familiar width first,
// then a bounded set of wider/narrower wraps; never reduce the type size.
// The anchor is the preferred horizontal center and lower edge.
export function fitNotice({measure,maxWidth,preferredWidth,bounds,obstacles,anchor,previous=null}){
 const maximum=Math.floor(Math.min(maxWidth,bounds.w));if(!Number.isFinite(maximum)||maximum<=0)return null;
 const minimum=Math.min(160,maximum),ideal=Math.max(Math.min(80,maximum),Math.min(maximum,Math.floor(preferredWidth??maximum)));
 const attempt=limit=>{
  const size=measure(limit),preferred={x:anchor.x-size.w/2,y:anchor.y-size.h};
  const at=noticePosition(size,bounds,obstacles,preferred,previous?.limit===limit?previous:null);
  return at?{...at,limit}:null;
 };
 if(previous?.limit>0&&previous.limit<=maximum){const kept=attempt(previous.limit);if(kept)return kept;}
 const limits=new Set([ideal]);for(let limit=maximum;limit>minimum;limit-=32)limits.add(limit);limits.add(minimum);
 for(const limit of limits){if(limit===previous?.limit)continue;const at=attempt(limit);if(at)return at;}
 return null;
}

const residents=new Set(['mistletoe','erpin','royalErpin','eshur','gabia','naia','ifrit','posher','wardPosher','belita','maison','sari','veroo']);
// The restored sprout, its existing circular light and the opened chapel stair
// are the ending's visible result. Match the original root sprite and doorway;
// reserve them for both speech and result cards without changing the scene.
export function endingLandmarks(s){
 if(s.scene!=='heartwell'||!s.root?.defeated)return [];
 const bud=SCENES.heartwell.props.find(o=>o.kind==='heartBud'),x=(bud.x+.5)*32,y=bud.y*32+27;
 const zones=[{x:(x-38)/32,y:(y-83)/32,w:78/32,h:89/32,gap:6}];
 if(s.root.ending){
  const door=SCENES.heartwell.exits.find(e=>e.root==='ending'),a=(door.x+.5)*32,b=(door.y+.5)*32;
  zones.push({x:(a-21)/32,y:(b-37)/32,w:42/32,h:52/32,gap:6});
 }
 return zones;
}
// Reserve the whole existing exchange: the giver's handoff, the floating new
// treasure, its answering remedy and their small glints. This follows the
// interpolated hero while walking and ends with the rendered two-second pose.
export function treasureExchangeZone(s,p=position(s)){
 // Refinements rise from their existing plinth. Include the unchanged29px
 // image and its two glints,so moving a card away from the opened gate cannot
 // cover that reward during the first camera-settling frames. This is only
 // its display footprint;the painter,event lifetime and reward stay unchanged.
 const upgrade=s.events.findLast(e=>e.type==='treasureUpgrade'),age=upgrade&&s.clock-upgrade.t;
 if(upgrade?.at&&age>=0&&age<upgrade.life){
  const x=(upgrade.at.x+.5)*32,y=(upgrade.at.y+.7)*32,base=y-25-Math.min(1,age)*12;
  const half=15+age*15,top=Math.min(base-29.5,y-23-age*13),bottom=Math.max(base+.5,y-13);
  return {x:(x-half)/32,y:top/32,w:half*2/32,h:(bottom-top)/32,gap:6};
 }
 const gift=s.events.findLast(e=>e.type==='acquire');
 const exchange=gift&&handoffMotion(gift,s.clock-gift.t);
 if(!exchange)return null;
 let x=p.x-1.75,y=p.y-1.75,right=p.x+2.75,bottom=p.y+1.2;
 if(gift.gather){
  const {x:gx,y:gy}=gift.gather;
  x=Math.min(x,gx-1.75);right=Math.max(right,gx+2.75);
  y=Math.min(y,gy-1.75);bottom=Math.max(bottom,gy+1.2);
 }
 if(exchange.display<.38&&gift.from){
  // The giver can also stand below Butter, or she can keep walking away
  // during the handoff. Include that source hand until the transfer finishes.
  x=Math.min(x,gift.from.x-.5);y=Math.min(y,gift.from.y-1.5);
  right=Math.max(right,gift.from.x+1.5);bottom=Math.max(bottom,gift.from.y+1);
 }
 return {x,y,w:right-x,h:bottom-y,gap:10};
}
// Match the next golden crossing on its real warp boundary. The hint about
// that crossing must leave the eye itself visible, including on short screens.
export function loomNoticeZones(s){
 if(s.scene!=='loomhouse'||s.veil.hemmed)return [];
 const eye=LOOM.eyes[s.veil.stitches];
 if(eye)return [{x:eye.x+1-8/32,y:eye.y+.5-12/32,w:16/32,h:24/32,gap:6}];
 return [{x:LOOM.finish.x+.5-17/32,y:LOOM.finish.y+.5-10/32,w:34/32,h:21/32,gap:6}];
}
// Reserve the moving catch ring and its bank cleat while Butter is aiming or
// pulling. These are the same live points painted by the existing span artist.
export function ropeNoticeZones(s){
 if(!s.owned.includes('rope'))return [];
 const target=s.tether?{deck:DECKS[s.tether.id],end:s.tether.end}:ropeTarget(s);
 if(!target||s.witch.ties.has(target.deck.id))return [];
 const ring=ringPoint(s,target.deck,target.end),post=cleat(target.deck,target.end);
 return [{x:ring.x+.5-10/32,y:ring.y+.5-9/32,w:20/32,h:18/32,gap:8},
  {x:post.x,y:post.y,w:1,h:1,gap:8}];
}
// The result of seating a counterweight is the gate and the way out behind it.
// Use the actual open-water rule and current exit, including layout overrides,
// so the success card leaves that newly usable route visible.
function waterExitZones(s){
 const rail=SLUICES[s.scene];if(!rail||!freeWater(s,s.scene))return [];
 const door=SCENES[s.scene].exits.find(e=>e.viaSluice===s.scene);if(!door)return [];
 return [{x:Math.min(rail.gate.x,door.x)-.3,y:Math.min(rail.gate.y,door.y)-.6,
  w:Math.abs(door.x-rail.gate.x)+1.6,h:Math.abs(door.y-rail.gate.y)+1.7,gap:6}];
}
// A permanently caught time gate and its first return step are the visible
// result of the crossing. Read the existing latch and scene coordinates;
// do not create another timer/opening rule or reserve a faraway passage.
function latchedGateZones(s,p){
 // An earned secret shortcut replaces this older return route. Keep the new
 // stair clear instead of leaving no space for the reward receipt.
 if(SCENES[s.scene].exits.some(e=>e.secretReturn&&s.upgrades.has(e.secretReturn)))return [];
 const gate=SCENES[s.scene].gate;
 if(!gate||!s.latches.has(gate.id)||Math.hypot(p.x-gate.p.x,p.y-gate.p.y)>4.5)return [];
 return [{x:gate.p.x-.35,y:gate.p.y-.75,w:1.7,h:2.55,gap:6}];
}
function secretReturnZones(s,p){
 const door=SCENES[s.scene].exits.find(e=>e.secretReturn&&s.upgrades.has(e.secretReturn));
 return door&&Math.hypot(p.x-door.x,p.y-door.y)<=6?[{x:door.x-.15,y:door.y-.95,w:1.3,h:2.15,gap:6}]:[];
}
// World rectangles follow the same interpolated feet as the field. They only
// reserve space for the UI; they never move, reveal or change a game actor.
export function noticeZones(s,view){
 const p=position(s),zones=[{x:p.x-.45,y:p.y-.75,w:1.9,h:2.0,gap:10}];
 const body=(at,w=1.9,h=2.05)=>zones.push({x:at.x+.5-w/2,y:at.y+1-h,w,h});
 if(s.melee){const [dx,dy]=DIRECTIONS[s.melee.face];body({x:p.x+dx*.8,y:p.y+dy*.8},2,2.1);}
 const exchange=treasureExchangeZone(s,p);if(exchange)zones.push(exchange);
 zones.push(...endingLandmarks(s));
 for(const o of SCENES[s.scene].props)if(residents.has(o.kind)&&activeProp(s,o))body(o);
 zones.push(...actionNoticeZones(s,view));
 return zones;
}
// Dialogue and result cards share the live action footprints. A transmission
// must not hide the catch window, an approaching foe or its committed tell.
export function actionNoticeZones(s,view){
 const p=position(s),zones=[...loomNoticeZones(s),...pageNoticeZones(s),...ropeNoticeZones(s),...swordNoticeZones(s),...bankNoticeZones(s,p),...waterExitZones(s),...latchedGateZones(s,p),...secretReturnZones(s,p)];
 const body=(at,w=1.9,h=2.05)=>zones.push({x:at.x+.5-w/2,y:at.y+1-h,w,h});
 const ground=at=>{if(at)zones.push({x:at.x-.2,y:at.y+.35,w:1.4,h:1.05});};
 // Keep the existing grass target, blunt bend and cut response clear. The
 // context query is the one used by E; this does not add a second target rule.
 const target=nearby(s);if(target?.kind==='grass')ground(target);
 for(const event of s.events)if((event.type==='grassBrush'&&s.clock-event.t<event.life)||
  (event.type==='snip'&&s.clock-event.t<.38))ground(event.at);
 // A nearby road symbol is still useful while its board or a voice explains
 // the turn. Both result cards and dialogue must leave the physical post clear.
 for(const post of SCENES[s.scene].props)if(post.kind==='roadSign'&&Math.hypot(post.x-p.x,post.y-p.y)<=4.5)body(post,1.9,2.05+signpostLayout(post).extra/32);
 for(const e of s.foes){
  if(!e.hp)continue;body(foePosition(e,s.clock),1.9,e.hp===1?2.6:2.05);
  if(['wind','strike'].includes(e.phase))for(const at of e.targets)ground(at);
 }
 for(const shot of s.pulses)if(shot.fired)body(pulsePoint(shot,s.clock),1.6,2.1);
 for(const bead of s.beads)body(bead.p,1.4,1.7);
 // Use the bounds stamped by this frame, including the side transfer
 // when Butter overlaps a warning. Never keep a cancelled tell alive.
 if(view?.tells)zones.push(...view.tells);
 const reflect=reflectionNoticeZones(s,p);
 zones.push(...reflect);
 // The crown drops on success. Keep the newly filled pane clear for the
 // whole result, after the flash and the moving beam have both ended.
 if(!reflect.length&&(s.scene==='sunPorch'&&s.court?.glass||s.scene==='palaceGarden'&&(s.court?.east||s.court?.north))){
  for(const b of reflectionLandmarks(s,p)){
   if(b.id==='socket'||b.id==='seed'&&s.court.east||b.id==='leaf'&&s.court.north)
    zones.push({x:b.left,y:b.top,w:b.right-b.left,h:b.bottom-b.top,gap:5});
  }
 }
 const room=SCENES[s.scene].relicDungeon;
 // A crossing starts on the approach, while the room title is still up.
 // Keep both banks visible, including the second leg of a bent railway.
 for(const lane of room?.lanes??[room?.device??room?.passage]){
  if(lane?.tool!=='bow')continue;
  const {from:a,target:b}=lane;
  zones.push({x:Math.min(a.x,b.x)-.25,y:Math.min(a.y,b.y)-.3,
   w:Math.abs(a.x-b.x)+1.5,h:Math.abs(a.y-b.y)+1.6,gap:4});
 }
 const mirror=room?.part==='practice'?room.device:s.expedition&&room?.passage;
 if(mirror?.tool==='crown'&&Math.hypot(p.x-mirror.from.x,p.y-mirror.from.y)<2){
  // The raised-crown notice can otherwise settle on the light source.
  // Protect the actual incoming shaft, then leave the lit crystal clear.
  if(!relicDeviceCleared(s,room)){
   const {origin}=relicCrownPulse(s.clock,mirror),{from}=mirror;
   zones.push({x:Math.min(from.x,origin.x),y:Math.min(from.y,origin.y),
    w:Math.abs(from.x-origin.x)+1,h:Math.abs(from.y-origin.y)+1,gap:4});
  }
  body(mirror.target,1.1,1.2);
  if(mirror.west)body(mirror.west,1.1,1.2);
 }
 zones.push(...sumpNoticeZones(s,p));
 zones.push(...freightNoticeZones(s));
 if(s.scene==='emberway'&&s.root.crossed){
  const door=SCENES.emberway.exits.find(e=>e.root==='retreat');
  zones.push({x:door.x-.35,y:door.y-1.05,w:2.1,h:1.95,gap:6},
   {x:door.x+.3,y:door.y-.35,w:RETURN_RING.x-door.x+.5,h:RETURN_RING.y-door.y+1,gap:6});
 }
 if(s.scene==='emberway'&&!s.root.defeated)for(const vent of VENTS){
  const stage=ventStage(vent,s.clock);if(stage!=='warn'&&stage!=='fire')continue;
  for(const [x,y]of vent.tiles)zones.push({x:x-.1,y:y-.2,w:1.2,h:1.3,gap:4});
 }
 if(s.compositor?.book){body(pressPosition(s),2.8,3.1);ground(s.compositor.aim);}
 else if(s.compositor){
  // Use the painted plate's height, not its floor shadow. Its locked landing
  // circle includes the next walking step and must remain readable in full.
  const plate=archiveBody(s,0),e=s.compositor;
  zones.push({x:plate.center.x+.5-plate.rx,y:plate.center.y-plate.ry,w:plate.rx*2,h:plate.ry*2,gap:8});
  if(e.aim&&['track','poise'].includes(e.phase)){
   const radius=e.phase==='poise'?PRESS_IMPACT_RADIUS:.95,ry=e.phase==='poise'?radius:.7;
   zones.push({x:e.aim.x+.5-radius,y:e.aim.y+.85-ry,w:radius*2,h:ry*2,gap:6});
  }
 }
 const relic=s.relicBoss;
 if(relic?.hp){
  const at=relicBossPosition(s);
  body(at,2.1*bossScale(relic.id),2.15*bossScale(relic.id));
  for(const zone of relicDanger(relic,s.clock,at))zones.push(warningBox(zone));
  const fixtures=relic.id==='staff'?opalNodes(relic):relic.id==='bow'?netiNodes(relic):relic.id==='rope'?ropeNodes(relic):[];
  for(const [i,at] of fixtures.entries())if(!(relic.broken&(1<<i)))body(at,1,1.5);
  for(const shot of relic.shots)body(shot,1,1.4);
 }
 const b=s.uros;
 if(b){
  body(urosPosition(s),3.4*bossScale('uros'),3.9*bossScale('uros'));
  for(const mark of b.marks){
   if(!mark.fell&&mark.fire-s.clock<=.81)zones.push(warningBox({at:mark,radius:SEED_RADIUS}));
   if(mark.fire-s.clock<.35&&(!mark.fell||s.clock-mark.fire<.3))ground(mark);
  }
  for(const shot of b.shots)body(shot,1.6,2.1);
  if(b.pin?.at)body(b.pin.at,2.5,2.5);
  if(b.phase==='rootWave'&&b.wave)zones.push({ring:true,cx:b.wave.origin.x+.5,cy:b.wave.origin.y+.88,radius:b.wave.radius,thickness:WAVE_PAD*2});
 }
 return zones;
}
