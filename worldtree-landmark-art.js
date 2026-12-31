import {apostles,residentId} from './worldtree-apostles.js?v=cast396';
import {onSlab} from './worldtree-cave.js?v=dungeons293';
import {returnLineTaut} from './worldtree-mine.js?v=gather341';
import {THROAT} from './worldtree-roots.js?v=cycles308';
import {rect,stroke,polygon} from './worldtree-fieldcraft-art.js?v=bloom337';
import {SCENES,WINCH,SPAN,SLUICES,FORD} from './worldtree-journey-world.js?v=gather341';
import {BELL_TREAD,REED_BELL,movingDecks,cleat,ringPoint} from './worldtree-witch.js?v=gather341';
import {wardenPending} from './worldtree-mist-warden.js?v=hop244';
import {wirePoint,WIRE_TRAVEL} from './worldtree-device-art.js?v=ink368';
import {glint,oval,honey,wash,out,unit} from './worldtree-effect-ink.js?v=ink368';

const xy=(x,y)=>[(x+.5)*32,(y+.5)*32];
const warm='#f4d39b',dark='#585b55';

// Echo the Inspect key's dark green on the active neighbour, post or
// chest. These open corners live below the object and player silhouettes.
// Never search along a ray or mark a destination or an empty floor tile.
export function inspectCorners(c,s,o,pressed=false){
 if(!o||s.motion||s.dashLeft||s.finisher||s.glide||s.melee||s.aimFace)return;
 const distance=Math.hypot(s.p.x-o.x,s.p.y-o.y);
 if(!(distance>.5&&distance<=1))return;
 const [x,y]=xy(o.x,o.y),post=o.kind==='roadSign',person=o.kind==='mistletoe'||!!apostles[residentId(o.kind)];
 // Keep a post's accents on the boards, above the hair of a reader
 // standing on the tile below. A chest's hinge is much lower.
 const lift=post?19+7*(o.arms.length-1):person?22:10;
 const radius=post?18:person?20:16;
 c.save();c.translate(x,y+12-lift);
 for(const side of [-1,1]){
  c.save();c.scale(side,1);c.translate(radius-(pressed?1.6:0),0);
  c.beginPath();c.moveTo(-1.5,-7);
  c.quadraticCurveTo(2,-6,2,-2);c.lineTo(2,2);
  c.quadraticCurveTo(2,6,-1.5,7);
  wash(c,null,'#294f47',3.35);
  wash(c,null,pressed?'#ffcf64':'#fff6cc',1.55);
  c.restore();
 }
 c.restore();
}
function ferrule(c,x,y){
 oval(c,x,y,3.3,2.9,'#be9970','#665044',.96);
 oval(c,x-.6,y-.65,1.35,1.1,'#fbe3a4');
}
function pullAge(s){
 const tug=!s.rig.open&&s.events.findLast(e=>e.type==='rigTug');
 return tug?s.clock-tug.t:Infinity;
}
function controlLine(c,s,quiet){
 const plate=SCENES.entry.gate.plate;
 const start=xy(plate.x,plate.y),spool=xy(WINCH.drum.x,WINCH.drum.y);
 const points=[[start[0]+7,start[1]+7],[start[0]+17,start[1]+17],[start[0]+17,spool[1]+21],[spool[0]-14,spool[1]+21],[spool[0]-8,spool[1]+14],[spool[0]-8,spool[1]+3]];
 const spent=s.rig.open;
 const age=pullAge(s),live=wirePoint(points,age);
 c.save();c.lineCap=c.lineJoin='round';
 stroke(c,points.map(([x,y])=>[x,y+1.5]),'#6e4b4952',4);
 stroke(c,points,'#765949',3.15);
 stroke(c,points,live?honey[1]:spent&&!returnLineTaut(s)?'#a39c87':'#deb980',1.48);
 for(const [x,y] of points.slice(1,-1))ferrule(c,x,y);
 // A pressure plate or a pull at the shut gate tugs the same real cable.
 // It reaches the reel even on the short walk from the plate to the cover.
 if(live&&!quiet&&age<WIRE_TRAVEL){
  glint(c,live[0],live[1],4.7+1.2*Math.sin(age*6),honey);
 }
 c.restore();
 if(spent){
  // A flush receiver beside the pressure plate catches the chute's iron weight.
  const x=start[0]+24,y=start[1]+18;
  polygon(c,[[x-7,y-1],[x-3,y-5],[x+6,y-5],[x+9,y-1],[x+5,y+3],[x-4,y+3]],'#666959','#929485');
  if(s.trails.oreChute){
   polygon(c,[[x-5,y],[x-4,y-4],[x+1,y-7],[x+5,y-4],[x+6,y],[x+3,y+2],[x-2,y+2]],'#888d82',dark);
   stroke(c,[[x-3,y-3],[x+1,y-5],[x+4,y-2]],warm,2);
  }
  return;
 }
 if(!s.rig.exposed)return;
 // Worn-in sling rest. Avoid a second, looping set of moving lights after
 // the pin is exposed, particularly while the real shot travels up the lane.
 const [x,y]=xy(WINCH.pin.x,WINCH.grate.y+1);
 c.save();c.lineCap='round';
 c.beginPath();c.moveTo(x-6,y+4);c.quadraticCurveTo(x,y+14,x+6,y+4);
 c.moveTo(x,y+9);c.lineTo(x+.5,y+15);wash(c,null,'#80584c',2.8);
 wash(c,null,warm,1);
 oval(c,x+5,y-2,2.4,1.9,'#b8987a','#7f6257',.8);
 oval(c,x+4.6,y-2.6,.95,.61,'#fee5ba');c.restore();
}
export function drumStamp(c,s,x,y,quiet=false){
 const trace=s.rig.exposed&&!quiet&&s.events.findLast(e=>e.type==='trace');
 const offset=s.rig.exposed?9*(trace?out((s.clock-trace.t)/.18):1):0;
 c.save();c.translate(x+offset,y);
 c.beginPath();c.roundRect(-10,-1,18,10.5,2.8);wash(c,'#b78861','#664739',1.12);
 c.beginPath();c.roundRect(-8,0,14,1.6,.7);wash(c,'#eec98e');
 c.beginPath();c.roundRect(-4,2.8,6,3,1.3);wash(c,'#64483d');
 // The prop covers the last link of the cable. Catch its light on the
 // brass catch above the cover, without marking this as an unlocked gate.
 const age=pullAge(s)-WIRE_TRAVEL;
 if(age>=0&&age<.24){
  c.globalAlpha*=unit((.24-age)/.11);
  glint(c,-1,4,quiet?3.6:3.6+2*Math.sin(age/.24*Math.PI),honey);
 }
 c.restore();
}
function footprints(c,points,spacing,ink){
 let offset=0,foot=0;
 for(let i=1;i<points.length;i++){
  const [x,y]=points[i-1],[xx,yy]=points[i],len=Math.hypot(xx-x,yy-y),dx=(xx-x)/len,dy=(yy-y)/len;
  for(;offset<len;offset+=spacing){
   const side=foot++%2?2.8:-2.8;
   c.save();c.translate(Math.round(x+dx*offset-dy*side),Math.round(y+dy*offset+dx*side));c.rotate(Math.atan2(dy,dx));
   // A toe and a smaller heel, angled outwards on alternate steps.
   c.rotate(side>0?.16:-.16);
   oval(c,1.9,0,2.65,1.98,ink);oval(c,-2.65,0,1.09,1.51,ink);c.restore();
  }
  offset-=len;
 }
}
const refugees=[[12,11.8],[12.15,9.2],[13.5,8.2],[16.95,7.7],[17.25,5.4],[17.94,5.2]].map(([x,y])=>xy(x,y));
const woodsmoke=[[2.4,10.25],[4.6,10.3],[5.9,8.9],[6.1,6],[6.05,4.4]].map(([x,y])=>xy(x,y));
function cartRuts(c,used){
 // A loaded cart once cut south across the main fork. The grooves fade into
 // the dirt at each end, stopping at the raised mosaic.
 c.save();c.lineCap='round';
 c.beginPath();c.rect(0,0,800,544);c.moveTo(462,272);
 c.ellipse(400,272,62,33,0,0,Math.PI*2);c.clip('evenodd');
 // Follow the paved bend. Wheel wear cannot draw a straight shortcut
 // through the grass, or a hard stop across an otherwise clean tile.
 c.globalAlpha*=used?.2:.38;
 for(const side of [-4,5]){
  c.save();c.translate(side*.65,-side);
  c.setLineDash(side<0?[6,4,19,2,32,6,17,3,2,3]:[3,5,10,3,30,2,7,3,53,6]);
  c.beginPath();c.moveTo(245,288);
  c.bezierCurveTo(284,305,307,307,358,302);
  c.bezierCurveTo(421,295,399,361,401,439);
  c.strokeStyle='#aa7d58';c.lineWidth=1.63;c.stroke();
  c.strokeStyle='#fdf1cc';c.lineWidth=.7;c.stroke();c.restore();
 }
 c.restore();
}
function wedge(c,x,y){
 const [a,b]=xy(x,y);polygon(c,[[a-8,b+6],[a+1,b+1],[a+7,b+1],[a+3,b+5],[a-7,b+9]],'#70695f','#847a66');
 stroke(c,[[a-7,b+9],[a+2,b+5],[a+6,b+2]],'#d8c199',2);
}
function ripples(c,x,y){
 const [a,b]=xy(x,y);
 stroke(c,[[a-12,b],[a-7,b-2],[a+3,b-2],[a+10,b]],'#aac3b5',2);
 stroke(c,[[a-8,b+4],[a,b+5],[a+12,b+3]],'#739b95');
}
function catchWear(c,s){
 for(const deck of movingDecks(s.scene)){
  if(s.witch.ties.has(deck.id))continue;
  for(const end of ['low','high']){
   const q=cleat(deck,end),r=ringPoint(s,deck,end),[x,y]=xy(q.x,q.y),[xx,yy]=xy(r.x,r.y);
   // The loop skims the same arc repeatedly. A small loose length on shore
   // visually pairs the cleat and moving ring, without laying a fake walkway.
   const d=end==='low'?1:-1,side=deck.axis==='x'?1:0;
   for(let j=0;j<3;j++)rect(c,x+(side?d*(8+j*3):j-1),y+(side?j:d*(8+j*3)),2,1,'#e1bd86');
   if(s.tether?.id===deck.id)continue;
   stroke(c,[[xx-3,yy+3],[xx,yy+6],[xx+3,yy+4]],'#d0ad84',1.6);
  }
 }
}
export function localBearings(c,s,quiet){
 if(s.scene==='reedgate'){
  const [a,b]=xy(REED_BELL.x,REED_BELL.y),[x,y]=xy(BELL_TREAD.x,BELL_TREAD.y);
  const ring=s.events.find(e=>e.type==='chime'),sway=ring&&!quiet?Math.sin((s.clock-ring.t)*18)*2:0;
  stroke(c,[[a,b-12],[a+11,b-8+sway],[x-8,y+4],[x+9,y+4]],dark,2);
  stroke(c,[[a,b-13],[a+11,b-9+sway],[x-8,y+3],[x+9,y+3]],s.witch.ring?'#aaad91':'#dcc28b',1);
  for(const d of [-7,0,7]){rect(c,x+d,y+1,2,6,'#aa7972');rect(c,x+d,y+2,1,3,'#f0d7a6');}
 }
 if(s.scene==='hub')cartRuts(c,s.returned);
 if(s.scene==='entry')controlLine(c,s,quiet);
 if(s.scene==='refuge')footprints(c,refugees,16,'#623f53ab');
 if(s.scene==='ashmarket'&&!s.owned.includes('rope'))footprints(c,woodsmoke,19,'#695062a8');
 if(s.scene==='lake'&&!s.water.spring){ripples(c,7,4.12);ripples(c,18.85,9.62);}
 if(s.scene==='witch'&&!s.water.rubble)wedge(c,11,3.62);
 if(SLUICES[s.scene]){const rail=SLUICES[s.scene],at=rail.groove[s.water[s.scene]];if(s.water[s.scene]<rail.groove.length-1)wedge(c,at.x-.26,at.y+.3);}
 if(s.scene==='rootCellar'&&!s.root.cooled)wedge(c,12,8.5);
 if(s.scene==='throneHall'&&s.owned.includes('shroud')&&!s.owned.includes('crown')){
  const [x,y]=xy(12.5,5.7);polygon(c,[[x-5,y-2],[x+4,y-3],[x+6,y],[x+3,y+7],[x,y+5],[x-4,y+8],[x-3,y+2]],'#dad7c7','#9b9589');
  stroke(c,[[x-3,y],[x+4,y-1]],'#a28b94',2);
 }
 catchWear(c,s);
}

// A tiny rubbing on the mechanism appears at arm's reach. Its silhouette is
// the very same one in the player's equipment slot. Facing and timing are
// still the player's decisions.
export function nearbyToolMark(s){
 const p=s.p,near=(x,y,r=1.7)=>Math.abs(p.x-x)+Math.abs(p.y-y)<=r;
 const mark=(id,x,y)=>id==='sling'||s.owned.includes(id)?{id,x,y}:null;
 switch(s.scene){
  case 'entry':
   if(s.rig.exposed&&!s.rig.open&&near(WINCH.grate.x,WINCH.grate.y,2.1))return mark('sling',WINCH.pin.x,WINCH.pin.y);
   if(returnLineTaut(s)&&!s.latches.has('main')&&near(12,10))return mark('bow',12,10);
   break;
  case 'gabiaHall':case 'basaltRun':
   if(onSlab(s)&&!s.glide&&(s.equipped!=='bow'||s.earth[s.scene].trail.size===1))return mark('bow',p.x,p.y);
   break;
  case 'falls':
   if(FORD.rows.includes(p.y)&&[FORD.west,FORD.east].includes(p.x))return mark('bow',p.x,p.y);
   break;
  case 'emberway':
   if(!s.root.crossed&&p.y===THROAT.row&&[THROAT.west,THROAT.east].includes(p.x))return mark('bow',p.x,p.y);
   break;
  case 'watchmere':
   if(!wardenPending(s)&&!s.worn&&!s.veil.latch&&near(9,8,2))return mark('shroud',9,8);
   break;
  case 'witch':
   if(!s.water.rubble&&near(11,3,2)&&s.owned.length)return mark('sword',11,3)??{id:'sword',x:11,y:3,later:true};
   break;
  case 'stackroom':
   if(s.witch.shelf!=='right'&&near(10,8))return mark('sword',10,8);
   break;
  case 'rainStacks':
   if(!s.archive.water&&near(18,5,2))return mark('sword',18,5);
   if(!s.ferryTrip&&s.p.x>=10&&s.p.x<=12&&p.y===(s.archive.high?6:10))return mark('sling',12,p.y-.48);
   break;
  case 'refuge':
   if(s.archive.clasps===3&&!s.archive.stair&&near(9,4,2))return mark('rope',9,4);
   break;
  case 'firstLeaf':{
   const e=s.compositor;
   if(e?.phase==='open'&&near(e.at.x,e.at.y,2.5))return mark('sword',e.at.x,e.at.y);
   if(s.archive.clasps===3&&!s.archive.stair&&near(6,7,2))return mark('rope',6,7);
   break;
  }
  case 'throneHall':
   // Clear the queen's wings and leave the approach side free for Butter.
   if(!s.owned.includes('crown')&&!s.worn&&near(12,5,2))return mark('shroud',p.x>12?10.25:12.75,5);
   break;
  case 'rootCellar':
   if(s.root.shown&&!s.root.cooled&&near(12,8))return mark('sword',12,8);
   break;
 }
 return null;
}
export function toolRubbing(c,art,mark,relic,sling){
 if(!mark)return;
 const [x,y]=xy(mark.x,mark.y),sx=x+16,sy=y-21;
 if(mark.later){
  polygon(c,[[sx-11,sy-8],[sx+8,sy-8],[sx+11,sy-5],[sx+11,sy+7],[sx+8,sy+10],[sx-10,sy+10],[sx-13,sy+7],[sx-13,sy-5]],'#b8b1a2','#756e66');
  // An unlit engraving and a closed padlock contrast with a ready tool's cream field.
  stroke(c,[[sx-6,sy+5],[sx+4,sy-5],[sx+7,sy-6],[sx+6,sy-3],[sx-3,sy+6]],'#756f71',2);
  stroke(c,[[sx-7,sy+1],[sx-2,sy+6]],'#dbccb0',2);stroke(c,[[sx+5,sy+5],[sx+5,sy+2],[sx+8,sy+1],[sx+10,sy+3],[sx+10,sy+5]],'#5b5c5b',2);
  rect(c,sx+3,sy+5,9,6,'#6c645b');rect(c,sx+4,sy+5,7,4,'#dab97b');rect(c,sx+7,sy+6,1,2,'#665b53');return;
 }
 polygon(c,[[sx-9,sy-10],[sx+6,sy-10],[sx+10,sy-7],[sx+10,sy+6],[sx+6,sy+10],[sx-3,sy+10],[sx-9,sy+14],[sx-8,sy+8],[sx-11,sy+5],[sx-11,sy-6]],'#f1e6c8','#928975');
 if(mark.id==='sling')sling(c,art,sx,sy+7,16);
 else relic(c,art,mark.id,sx,sy+8,17);
}

export function lampFootsteps(c,steps,age,quiet){
 if(steps.length<2||age>=2.25)return;
 const from=i=>xy(steps[i].x,steps[i].y+.17);
 for(let i=1;i<steps.length;i++){
  const t=age-(quiet?0:i*.11);if(t<0)continue;
  const a=from(i-1),b=from(i),lo=a.map((v,j)=>v+(b[j]-v)*.36),hi=a.map((v,j)=>v+(b[j]-v)*.94);
  c.save();c.globalAlpha=Math.min(1,t*7,(2.25-age)*2);
  footprints(c,[lo,hi],10,'#94765c');
  footprints(c,[[lo[0],lo[1]-1],[hi[0],hi[1]-1]],10,'#f6dea0');c.restore();
 }
}
