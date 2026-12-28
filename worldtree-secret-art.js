import {sightEdge,sightStitches,shelteredEye} from './worldtree-sight-art.js?v=clear402';
import {corona} from './worldtree-reward-art.js?v=ink368';
import {sealResponse,lockClick} from './worldtree-device-art.js?v=ink368';
import {veilFold} from './worldtree-gear-light.js?v=ink368';
import {glint,flick,settle,mint as jade,rose} from './worldtree-effect-ink.js?v=ink368';
import {brush} from './worldtree-field-miniatures.js?v=petal334';
import {lanternLit,lanternRadius} from './worldtree-lantern.js?v=weave339';
import {movingCover} from './worldtree-prop-art.js?v=props362';
import {ELIAS_CELLS} from './worldtree-elias-cells.js?v=soft332';
import {environmentProp} from './worldtree-environment-art.js?v=petal334';
import {craft,polygon,stroke,rect} from './worldtree-fieldcraft-art.js?v=bloom337';
import {vaultDepth} from './worldtree-room-backdrop.js?v=vault360';
import {quietCloth,quietThread,eyePupil,floorSocket,tiePlate,jumpStone,prismLine,prismTrack,prismSeat,alcoveBars,spanTile} from './worldtree-sanctuary-inlays.js?v=floor370';
import {sanctuaryFloor} from './worldtree-sanctuary-floor.js?v=floor370';
import {STAFF_BRIDGES,BOW_TRIAL,SWORD_SOCKETS,SHROUD_ALCOVES,SECRET_EYES,CROWN_TRIAL,CROWN_PRISM,secretId} from './worldtree-secret-fields.js?v=secrets313';
import {bowTrialStep} from './worldtree-bow-trial.js?v=secrets313';
import {weightSocket,trialWeightPosition,swordTrialStep} from './worldtree-sword-trial.js?v=secrets313';
import {butterBounds} from './worldtree-actor-density.js?v=focus187';
import {secretSolid,secretSolved,eyeFacing,secretLead,secretPrismX,EYE_SIGHT} from './worldtree-secrets.js?v=weave339';
import {glassCartActor,courtRayInAir} from './worldtree-court-art.js?v=bow343';
import {SCENES} from './worldtree-journey-world.js?v=gather341';
import {DIRECTIONS} from './worldtree-world.js?v=relic23';
import {firstCover} from './worldtree-patrol.js?v=volley252';
import {movingDecks,cleat} from './worldtree-witch.js?v=gather341';
const T=32,ink='#514653',gold='#ead39a',mint='#c0dbc2';
const at=p=>[(p.x+.5)*T,(p.y+.7)*T];
// The stone pupil starts a small preparing turn; the real light and sight
// keep their current cardinal direction until the existing clock changes.
export const EYE_TURN_LEAD=.4;
export function upcomingEyeFace(s,eye){
 if(s.upgrades.has('shroud'))return null;
 const next=eyeFacing({clock:s.clock+EYE_TURN_LEAD},eye);
 return next===eyeFacing(s,eye)?null:next;
}
const sightCache=new WeakMap();
const sightWall=(map,eye)=>p=>map.tiles[p.y]?.[p.x]!=='.'&&(p.x!==eye.x||p.y!==eye.y);
function sightPaths(map,eye,face){
 let cache=sightCache.get(map);
 if(!cache){
  const floor=new Path2D();for(let y=0;y<map.tiles.length;y++)for(let x=0;x<map.tiles[y].length;x++)if(map.tiles[y][x]==='.')floor.rect(x*T,y*T,T,T);
  cache={floor,eyes:new Map()};sightCache.set(map,cache);
 }
 const key=eye.x+','+eye.y+','+face;if(cache.eyes.has(key))return {floor:cache.floor,fan:cache.eyes.get(key)};
 const [dx,dy]=DIRECTIONS[face],{reach,spread,halfWidth}=EYE_SIGHT,w=halfWidth+spread*reach;
 const vertices=[[0,-halfWidth],[reach,-w],[reach,w],[0,halfWidth]],fan=new Path2D(),solid=sightWall(map,eye);
 // Trace the same sight envelope up to the first blocking wall. Cache only
 // this room's twelve static direction shapes; rotation reads its real clock.
 for(let i=0;i<vertices.length;i++){
  const a=vertices[i],b=vertices[(i+1)%vertices.length],steps=Math.max(1,Math.ceil(Math.hypot(a[0]-b[0],a[1]-b[1])/.18));
  for(let j=0;j<steps;j++){
   const u=j/steps,f=a[0]+(b[0]-a[0])*u,side=a[1]+(b[1]-a[1])*u,target={x:eye.x+dx*f-dy*side,y:eye.y+dy*f+dx*side};
   const end=firstCover(eye,target,solid)??target,x=(end.x+.5)*T,y=(end.y+.5)*T;
   if(i===0&&j===0)fan.moveTo(x,y);else fan.lineTo(x,y);
  }
 }
 fan.closePath();cache.eyes.set(key,fan);return {floor:cache.floor,fan};
}
function eyeLight(c,s,map){
 if(s.upgrades.has('shroud'))return;
 for(const eye of SECRET_EYES){
  const {floor,fan}=sightPaths(map,eye,eyeFacing(s,eye));c.save();c.clip(floor);
  const next=upcomingEyeFace(s,eye);
  if(next)sightStitches(c,sightPaths(map,eye,next).fan);
  const [dx,dy]=DIRECTIONS[eyeFacing(s,eye)],[x,y]=xy(eye),length=EYE_SIGHT.reach*T;
  const light=c.createLinearGradient(x,y,x+dx*length,y+dy*length);
  light.addColorStop(0,'#ffcf61a3');light.addColorStop(.54,'#fd895674');light.addColorStop(1,'#cd365f59');
  c.fillStyle=light;c.fill(fan);sightEdge(c,fan);
  c.restore();
 }
}
function diamond(c,x,y,r,color){polygon(c,[[x,y-r],[x+r,y],[x,y+r],[x-r,y]],color,ink);}
const xy=p=>[(p.x+.5)*T,(p.y+.5)*T];
const {launch,corner,bank}=BOW_TRIAL;
const bowSpans=[
 ...Array.from({length:launch.y-corner.y-1},(_,i)=>[launch.x,corner.y+i+1]),
 ...Array.from({length:bank.x-corner.x-1},(_,i)=>[corner.x+i+1,bank.y])
];
const staffSpans=STAFF_BRIDGES.flat().concat(Array.from({length:5},(_,i)=>[12,i+6]))
 .filter(([x,y],i,a)=>a.findIndex(([u,v])=>u===x&&v===y)===i);
const spans={bow:bowSpans,staff:staffSpans};
// Remove only the temporary crossings from the drawing. Do not cut the
// real map or change the endpoints a player can stand on.
export function permanentFloor(map){
 const cells=spans[map.secret];if(!cells)return map;
 const tiles=map.tiles.map(row=>[...row]);
 for(const [x,y]of cells)tiles[y][x]='#';
 return {...map,tiles};
}
export function secretFloor(c,map,art){
 if(!map.secret)return false;
 const id=map.secret;
 vaultDepth(c,map,art,id,true);
 sanctuaryFloor(c,permanentFloor(map),id);
 if(id==='bow')for(const p of [BOW_TRIAL.launch,BOW_TRIAL.corner,BOW_TRIAL.bank]){
  jumpStone(c,...xy(p));
 }
 if(id==='crown'){
  const {source,inlay,sockets}=CROWN_TRIAL,{left,right,y,leaf}=CROWN_PRISM;
  for(const p of [source,sockets[0],sockets[2]])prismLine(c,xy(inlay),xy(p));
  prismLine(c,xy({x:leaf.x,y}),xy(leaf));
  prismTrack(c,(left+.5)*T,(right+.5)*T,(y+.5)*T,T);
  prismSeat(c,...xy(inlay));
 }
 if(id==='shroud')for(const p of SHROUD_ALCOVES)quietCloth(c,...xy(p),false);
 if(id==='rope')for(const d of movingDecks(map.id))for(const end of ['low','high']){
  tiePlate(c,...at(cleat(d,end)));
 }
 return true;
}
function coverStone(c,x,y,stone,edge){
 polygon(c,[[x-20,y+4],[x-22,y-19],[x-15,y-36],[x+5,y-40],[x+19,y-26],[x+21,y+3]],stone,ink);
 stroke(c,[[x-17,y-19],[x-11,y-33],[x+3,y-36],[x+14,y-26]],edge,2);
 stroke(c,[[x-17,y+1],[x+15,y+1]],'#6f7664',3);
}
function orchardHatch(c,x,y,opened){
 c.save();c.translate(x,y);c.lineJoin='round';
 polygon(c,[[-17,1],[-16,-10],[-3,-16],[16,-11],[17,2],[-3,8]],'#8a7357','#6d614e');
 polygon(c,[[-15,-10],[-3,-15],[14,-10],[14,0],[-3,6],[-15,0]],opened?'#454a40':'#b39a70','#77664e');
 if(opened){
  for(const y of [-3,1])stroke(c,[[-10,y],[0,y+3],[11,y-1]],'#b4a17a',1.5);
 }else{
  for(const d of [-7,0,7])stroke(c,[[d-7,-12+(d+7)*.18],[d-7,2+(d+7)*.18]],'#806d52',1);
  stroke(c,[[-12,-10],[-3,-13],[11,-10]],'#d4bd8b',1.3);
  for(const x of [-10,4])stroke(c,[[x,-10],[x+3,-9]],'#d1b582',2);
  c.beginPath();c.ellipse(7,-1,3,1.5,-.18,0,Math.PI*2);c.lineWidth=1.3;c.strokeStyle='#5f5e4c';c.stroke();
 }
 for(const dx of [-16,14])stroke(c,[[dx,4],[dx+2,0],[dx+4,1]],'#789363',1.3);
 c.restore();
}
function secretCover(c,s,art,id,x,y){
 if(environmentProp(c,art,id==='bow'?'cellarShut':id+'Cover',x,y)){
  return;
 }
 if(id==='bow'){
  // A low wooden cellar hatch sits on its actual collision cell.
  orchardHatch(c,x,y,false);return;
 }
 const quiet=art.actorQuiet,ash=s.scene==='belfry',pale=s.scene==='sunPorch',green=['southwall','hedgepath'].includes(s.scene);
 const stone=pale?'#afb39d':ash?'#9c8581':green?'#98a087':'#9b9c89',edge=pale?'#ddd6b4':ash?'#d2b399':'#c9c4a2';
 coverStone(c,x,y,stone,edge);
 if(id==='staff'){
  stroke(c,[[x+2,y-35],[x-2,y-25],[x+1,y-19],[x-3,y-10],[x-1,y]],'#676f69',3);
  stroke(c,[[x,y-28],[x-1,y-24],[x,y-19],[x-2,y-12]],'#e9c98b',1.5);
  rect(c,x-2,y-21,2,3,'#f6ddb0');
 }else if(id==='sword'){
  stroke(c,[[x+4,y-36],[x-2,y-23],[x+2,y-17],[x-5,y-7],[x-3,y+1]],'#5d625e',2.5);
  stroke(c,[[x-2,y-23],[x-9,y-25]],'#6b7067',1.5);
  for(const [dx,dy]of [[-12,4],[6,6],[13,1]])polygon(c,[[x+dx-3,y+dy],[x+dx,y+dy-4],[x+dx+4,y+dy+1]],edge,ink);
 }else if(id==='rope'){
  for(const dx of [-9,3])stroke(c,[[x+dx,y-31],[x+dx+1,y-2]],'#775e5c',2);
  const sway=quiet?0:Math.sin(s.clock*1.7)*1.3;
  stroke(c,[[x-3,y-36],[x-4,y-22],[x+sway,y-15]],'#d0ae82',3);
  c.beginPath();c.ellipse(x+sway,y-10,6,5,0,0,Math.PI*2);c.lineWidth=4;c.strokeStyle=ink;c.stroke();c.lineWidth=2;c.strokeStyle='#d0ae82';c.stroke();
  for(const dx of [-4,0,4])stroke(c,[[x+dx,y-19],[x+dx-2,y-16]],'#cfaf8a',1);
 }else if(id==='shroud'){
  const sway=quiet?0:Math.sin(s.clock*1.8)*1.1;
  polygon(c,[[x-11,y-31],[x+9,y-33],[x+11,y-16],[x+8+sway,y+1],[x+sway,y-2],[x-9+sway,y+2]],'#736277',ink);
  stroke(c,[[x-7,y-29],[x-4+sway,y-5],[x+1+sway,y-8]],'#a18b98',2);
  stroke(c,[[x+14,y-31],[x+12,y-18],[x+15,y-8]],'#647f60',3);
  for(const [dx,dy]of [[13,-27],[16,-18],[-14,-21],[-17,-13]])polygon(c,[[x+dx,y+dy],[x+dx-5,y+dy-2],[x+dx-3,y+dy+4]],'#849b6f',ink);
 }else{
  polygon(c,[[x-9,y-30],[x+10,y-30],[x+10,y-7],[x-9,y-7]],'#9bb5aa',ink);
  stroke(c,[[x-8,y-18],[x+9,y-18]],'#d1c8a8',2);stroke(c,[[x,y-29],[x,y-8]],'#d1c8a8',2);
  const glint=quiet||s.clock%4<.6;
  if(glint){stroke(c,[[x+3,y-26],[x+7,y-22]],'#eef0ce',2);rect(c,x+3,y-25,1,4,'#fff3d1');}
  stroke(c,[[x+3,y-5],[x+3,y+1],[x-7,y+1]],'#d2be8b',1.5);
 }
}
function secretMouth(c,s,art,o,x,y,treasure,opened){
 if(!opened){secretCover(c,s,art,o.secret,x,y);return;}
 const event=s.events.findLast(e=>e.type==='secretOpen'&&e.id===o.secret),age=event?s.clock-event.t:Infinity,u=Math.min(1,age/.38);
 const drawn=environmentProp(c,art,o.secret==='bow'?'cellarOpen':o.secret+'Passage',x,y);
 if(drawn||o.secret==='bow'){
  if(!drawn)orchardHatch(c,x,y,true);
  if(u<1){c.save();c.globalAlpha*=1-u;c.translate(0,u*3);secretCover(c,s,art,o.secret,x,y);c.restore();}
  return;
 }
 const ash=s.scene==='belfry',pale=s.scene==='sunPorch',stone=pale?'#afb39d':ash?'#9c8581':'#99a087';
 polygon(c,[[x-19,y+4],[x-21,y-20],[x-15,y-34],[x-6,y-40],[x+8,y-39],[x+18,y-29],[x+21,y-15],[x+18,y+4]],stone,ink);
 polygon(c,[[x-12,y+3],[x-13,y-21],[x-7,y-31],[x+6,y-32],[x+12,y-21],[x+13,y+3]],'#383943',ink);
 for(let i=0;i<3;i++){rect(c,x-10-i,y-5+i*4,20+i*2,3,'#6d7467');rect(c,x-9-i,y-5+i*4,18+i*2,1,'#c5bea0');}
 if(u<1){c.save();c.globalAlpha*=1-u;c.translate(0,u*4);secretCover(c,s,art,o.secret,x,y);c.restore();}
}
export function secretDoor(c,s,e,locked,art,treasure){
 if(e.secretReturn){
  const [x,y]=at(e),open=s.upgrades.has(e.secretReturn);
  if(environmentProp(c,art,open?'grateOpen':'grateShut',x,y))return true;
  polygon(c,[[x-15,y-12],[x+15,y-12],[x+17,y+7],[x-17,y+7]],'#8d8879',ink);
  polygon(c,[[x-11,y-8],[x+11,y-8],[x+12,y+4],[x-12,y+4]],open?'#36353f':'#6e7070');
  for(const n of [-6,0,6])stroke(c,open?[[x-10,y+n/2],[x+10,y+n/2]]:[[x+n,y-8],[x+n,y+3]],open?'#c1ad88':'#ad9f8a',2);
  if(open){stroke(c,[[x-12,y-9],[x-12,y+3]],'#d8c49a',2);stroke(c,[[x+12,y-9],[x+12,y+3]],'#d8c49a',2);}
  else rect(c,x-2,y-3,4,5,'#d4bb8c');return true;
 }
 if(e.secret){
  if(s.secrets.found.has(e.secret))secretMouth(c,s,art,e,(e.x+.5)*T,e.y*T+27,treasure,true);
  return true;
 }
 if(!secretId(s.scene))return false;
 const [x,y]=at(e),id=secretId(s.scene);
 if(environmentProp(c,art,id==='bow'?'cellarOpen':id+'Passage',x,y,.86))return true;
 polygon(c,[[x-20,y+5],[x-20,y-17],[x-13,y-27],[x+12,y-27],[x+20,y-17],[x+20,y+5]],'#a69988',ink);
 polygon(c,[[x-13,y+5],[x-13,y-14],[x-8,y-21],[x+8,y-21],[x+13,y-14],[x+13,y+5]],'#474650');
 for(let i=0;i<3;i++){rect(c,x-11-i,y-7+i*5,22+i*2,3,'#b6a58d');rect(c,x-10-i,y-7+i*5,20+i*2,1,'#decaa6');}
 return true;
}
// A return visit can reveal the existing material traces, but no new
// journal or entrance state is inferred from looking at a wall.
export function glintVisible(s,map,seal){
 if(!seal||!lanternLit(s)||!s.owned.includes(seal.secret)||s.secrets.found.has(seal.secret))return false;
 const dx=seal.x-s.p.x,dy=seal.y-s.p.y,[fx,fy]=DIRECTIONS[s.face];
 if(dx*fx+dy*fy<=0||Math.hypot(dx,dy)>lanternRadius(s))return false;
 return clearToSeal(s,map,seal);
}
function clearToSeal(s,map,seal){
 return !firstCover(s.p,seal,p=>map.tiles[p.y]?.[p.x]!=='.'||map.props.some(o=>
  !o.ground&&o.kind!=='grass'&&o.kind!=='secretSeal'&&p.x===o.x&&p.y===o.y));
}
function pollen(c,s,x,y,step,quiet){
 const phase=(s.clock+step*.32)%2.25,shine=quiet?.7:Math.max(0,1-Math.abs(phase-1.1)*2.4);
 c.save();c.globalAlpha*=.48+shine*.52;
 glint(c,x,y,2.5+shine*3,undefined,.08);c.restore();
}
// A breeze rolls from the outer grass to the hinge. This is visual only:
// no discovery flag, change to the map, or automatic gear selection.
export function sealResponseAt(s,map,seal,quiet=false){
 if(!seal||seal.kind!=='secretSeal'||map.id!==s.scene||!s.owned.includes(seal.secret)||s.secrets.found.has(seal.secret))return 0;
 const d=Math.hypot(seal.x-s.p.x,seal.y-s.p.y);
 if(d>=5||!clearToSeal(s,map,seal))return 0;
 return Math.min(1,5-d)*(quiet?.76:1);
}
export function ripple(clock,strength,quiet,trace=0){
 if(!strength||quiet)return strength;
 const t=(clock+trace*.16)%2.65;
 return t<1.14?strength*Math.sin(t*Math.PI/1.14)**2:0;
}
function groundTrace(c,o,x,y,pull=0){
 const x0=x+(o.trace===1?-6:5),id=o.secret;
 c.save();c.translate(x0,y);const b=brush(c);
 if(id==='bow'||id==='shroud'){
  if(id==='bow'&&pull){
   // Bend up the path, towards the boards. Keep the roots planted.
   c.scale(1,1+.55*pull);c.transform(1,0,.92*pull,1,0,0);
   b.path('M-6 0Q-11 -3 -9 -8Q-8 -4 -4 -4Q-3 -8 0 -9Q-2 -5 1 -1Z','#9abb66','#57784f',.64);
   b.path('M-6 -2Q-7 -4 -9 -7',null,'#f2efad',.8);
  }
  b.path('M-6 0Q-3 0 -3 -4Q-1 -2 -2 0Q0 -4 5 -5Q2 -3 2 -1L7 -2Q2 3 -6 0Z',id==='shroud'?'#719979':'#82a460','#55795f',.63);
  b.path('M-3 0L-3 -2M0 0L3 -3',null,'#c1d18e',.83);
 }else if(id==='rope'){
  b.path('M-5 -2Q-2 3 1 1T5 -1',null,'#956954',2.2);
  b.path('M-5 -2Q-2 2 1 .4T5 -1',null,'#f3c888',1.06);
 }else{
  const colors=id==='crown'?['#aacec5','#ebffdd']:id==='staff'?['#caa268','#f4d890']:['#b7a598','#e0ceac'];
  b.oval(0,.7,6,1.48,'#4b314b33');
  b.path('M-6 -1L-3 -3L0 -.5L-3 1Z M1 -2L4 -4L6 -2L3 0Z',colors[0],'#866069',.55);
  b.path('M-5 -1L-3 -2M2 -2L4 -3',null,colors[1],.75);
 }
 c.restore();
}
export function secretProp(c,s,art,o,x,y,treasure){
 if(!o.kind.startsWith('secret'))return false;
 const id=secretId(s.scene),on=id==='staff'?!!(s.secrets.lamps&(1<<o.index)):id==='crown'?!!(s.secrets.gems&(1<<o.index)):false;
 if(o.kind==='secretTrace'){groundTrace(c,o,x,y);return true;}
 if(o.kind==='secretSeal'){
  const strength=sealResponseAt(s,SCENES[s.scene],o,art.actorQuiet);
  const pull=ripple(s.clock,strength,art.actorQuiet),name=o.secret==='bow'?'cellarShut':o.secret+'Cover';
  if(pull&&art.eliasAtlas?.naturalWidth)movingCover(c,name,ELIAS_CELLS[name],x,y,pull);
  else secretMouth(c,s,art,o,x,y,treasure,false);
  if(glintVisible(s,SCENES[s.scene],o))pollen(c,s,x-3,y-10,0,art.actorQuiet);
  return true;
 }
 if(o.kind==='secretReward'){
  c.save();const pen=brush(c),solved=secretSolved(s);
  pen.oval(x,y+4,23,5,'#30213861');
  pen.oval(x,y-23,16,16,solved?'#653d5c':'#594c68','#462f4c',1.5);
  pen.oval(x,y-23,14,14,null,solved?gold:'#b5a2ac',1.2);
  for(let j=0;j<3;j++){
   const w=21-3*j;
   pen.box(x-w,y+1-j*5,w*2,6,2,'#857190',ink,1.2);
   pen.box(x-w+1,y+1-j*5,w*2-2,2,1,solved?'#ffd082':'#cdbfc0');
  }
  c.globalAlpha*=solved?1:.8;
  treasure(c,art,id,x,y-23,22,true);c.restore();
  if(s.upgrades.has(id)){rect(c,x+11,y-27,3,9,gold);rect(c,x+8,y-24,9,3,gold);}return true;
 }
 if(o.kind==='secretLamp'){
  if(environmentProp(c,art,on?'lampOn':'lampOff',x,y))return true;
  craft(c,art,'sconce',x,y,.55);
  diamond(c,x,y-18,4,on?'#ffe5a1':'#847b82');return true;
 }
 if(o.kind==='secretReset'){craft(c,art,'winchSpool',x,y,.58);return true;}
 if(o.kind==='secretBollard'){if(environmentProp(c,art,'cleatIdle',x,y))return true;craft(c,art,'ridgeCairn',x,y,.67);return true;}
 if(o.kind==='secretLightFont'){if(environmentProp(c,art,'font',x,y,.62))return true;craft(c,art,'sluiceWeight',x,y,.6);diamond(c,x,y-16,6,gold);return true;}
 if(o.kind==='secretSocket'){if(environmentProp(c,art,on?'prismLit':'prismIdle',x,y))return true;craft(c,art,'ridgeCairn',x,y,.62);diamond(c,x,y-16,7,on?mint:'#8c8192');return true;}
 return true;
}
export function secretUnder(c,s,map,quiet=false){
 const seal=map.props.find(o=>o.kind==='secretSeal'),glint=glintVisible(s,map,seal);
 const strength=sealResponseAt(s,map,seal,quiet);
 for(const o of map.props)if(o.kind==='secretTrace'){
  const x=(o.x+.5)*T,y=Math.round((o.y+.84)*T);
  const pull=ripple(s.clock,strength,quiet,o.trace);
  groundTrace(c,o,x,y,pull);
  if(o.secret==='bow'&&pull){
   c.save();c.translate(x+(o.trace===1?5:-6),y-4-10*pull);c.globalAlpha*=pull*.82;
   const b=brush(c);b.path('M0 0Q-4 -8 1 -12T3 -20',null,'#fff9ce',1.25);
   b.path('M5 -5Q8 -13 5 -15',null,'#defac8',.85);c.restore();
  }
  if(glint)pollen(c,s,x+(o.trace===1?-6:5),y-3,o.trace,quiet);
 }
 const id=secretId(s.scene);if(!id)return;
 if(id==='sword')for(const [i,p]of SWORD_SOCKETS.entries()){
  const filled=s.secrets.blocks.some(b=>b.x===p.x&&b.y===p.y),side=i===0?-1:1;
  const route=[p,{x:12+side*.65,y:6},{x:12+side*.65,y:5.1},{x:12+side*.3,y:5.1}].map(q=>at(q));
  c.save();const b=brush(c);
  stroke(c,route,'#844653',3.1);stroke(c,route,filled?'#86e6c1':'#dc9f69',1.55);
  floorSocket(c,...at(p),filled);
  const [gx,gy]=at({x:12,y:5});
  b.box(gx+side*10-3,gy-1,6,7,2,filled?'#b5ffcb':'#c18d68',ink,.85);
  c.restore();
 }
 if(id==='shroud')eyeLight(c,s,map);
 if(spans[id])for(const [x,y]of spans[id]){
  if(!secretSolid(s,{x,y}))spanTile(c,(x+.5)*T,(y+.5)*T,id==='bow',id==='bow'&&x===launch.x);
 }
 if(id==='shroud')for(const [i,p]of SHROUD_ALCOVES.entries())if(s.secrets.quiet&(1<<i))quietCloth(c,...xy(p),true);
 for(const [kind,p]of id==='sword'?[['gate',{x:12,y:5}]]:id==='shroud'?[['gate',{x:10,y:3}]]:id==='crown'?[['glass',{x:12,y:5}],['glass',{x:15,y:5}],['gate',{x:14,y:5}]]:[]){
  if(kind==='gate'&&secretSolved(s))continue;
  alcoveBars(c,...at(p),kind==='glass');
 }
}
export function secretActors(c,s,art,quiet=false){
 if(s.scene==='secretCrown'&&s.secrets.prism!==undefined)return [glassCartActor(c,art,{x:secretPrismX(s),row:CROWN_PRISM.y,clock:s.clock,move:s.secretPrismMove,locked:secretSolved(s)},quiet)];
 const id=secretId(s.scene);if(id==='sword')return s.secrets.blocks.map((p,i)=>{
  const m=s.secretMove,at=trialWeightPosition(s,i);
  return {y:at.y,paint:()=>{const [x,y]=[(at.x+.5)*T,(at.y+.84)*T];craft(c,art,'sluiceWeight',x,y,.66);
   if(weightSocket(p)>=0&&(m?.index!==i||s.clock>=m.t+.2))for(const d of [-1,1])stroke(c,[[x+d*11,y-1],[x+d*15,y-1],[x+d*15,y-7]],gold,2);
  }};
 });
 if(id==='shroud')return SECRET_EYES.map(eye=>({y:eye.y,paint:()=>{
  const [x,y]=at(eye),[dx,dy]=DIRECTIONS[eyeFacing(s,eye)];if(!environmentProp(c,art,'eyeIdle',x,y))craft(c,art,'ridgeCairn',x,y,.72);
  const next=upcomingEyeFace(s,eye),[nx,ny]=next?DIRECTIONS[next]:[dx,dy],prepare=next ? .55 : 0;
  eyePupil(c,x,y,dx*(1-prepare)+nx*prepare,dy*(1-prepare)+ny*prepare,s.upgrades.has(id));
 }}));
 return [];
}
export function secretOver(c,s,quiet,art,treasure,flight){
 courtRayInAir(c,s.secretRay,s.events,s.p,quiet);courtRayInAir(c,s.secretLeafRay,s.events,s.p,quiet);
 const id=secretId(s.scene);
 if(id==='shroud'&&s.worn&&!s.motion&&!s.upgrades.has(id)&&s.secretCharge>0){
  const [x,y]=at(s.p);
  if(s.secretCharge<.7)quietThread(c,x,y+2,s.secretCharge/.7);
  shelteredEye(c,x,y+13);
 }
 for(const e of s.events){
  const age=s.clock-e.t;
  if(flight&&e===flight.event){
   if(age<.23&&e.eye){
    const [x,y]=at(e.eye),pulse=quiet?0:Math.sin(age*Math.PI/.23);
    c.save();c.globalAlpha*=Math.min(1,(.23-age)*10);
    for(const side of [-1,1])flick(c,x+side*(8+pulse),y-20-pulse,side*3,-3-pulse*2,1.26,rose[2],rose[0],.88);
    c.restore();
   }
   if(age<.19){
    const [x,y]=at(e.from);
    if(e.worn&&!quiet)veilFold(c,x,y+6,age*2.2,false,false);
    else settle(c,x,y+6,age/.19,quiet,10,rose);
   }
   if(flight.after>=0&&flight.after<.2){
    const [x,y]=at(e.at);settle(c,x,y+6,flight.after/.2,quiet,13,jade);
   }
   continue;
  }
  if(age<0||!['secretOpen','secretQuiet','treasureUpgrade'].includes(e.type)||age>e.life)continue;
  const [x,y]=at(e.at);
  if(e.type==='secretOpen'){
   // Work on the cover itself, above the approach tile and Butter's hair.
   const latch=y-(e.id==='bow'?15:25);
   sealResponse(c,e.id,x,latch,age,quiet);
   if(e.id==='rope')lockClick(c,x,latch,age,quiet,true,14);
   if(e.id==='shroud')veilFold(c,x,latch,age,quiet,false);
   if(age<.5&&(e.id==='crown'||e.id==='staff'))glint(c,x,latch-8,(1-age/.5)*5,jade);
   continue;
  }
  c.save();c.globalAlpha*=Math.min(1,(e.life-age)*3);
  if(e.type==='treasureUpgrade'){
   const base=y-25-Math.min(1,age)*12;
   corona(c,x,base-14,15,age/e.life,quiet);
   treasure(c,art,e.id,x,base,29);
   glint(c,x+10,base-23,quiet?3:3+Math.sin(age*7),undefined,.16);
  }else for(const side of [-1,1])glint(c,x+side*(10+(quiet?0:age*15)),y-18-(quiet?0:age*13),3);
  c.restore();
 }
}
// Reserve the approved whole body plus the held prop's margin. This changes
// camera fitting only; artwork, hand positions and movement remain untouched.
function secretHero(p){const box=butterBounds(p);return {...box,left:box.left-.45,right:box.right+.45};}
// Nearby objects only. Separate rectangles can use space above/beside touch
// buttons; a single central bounding box needlessly made Butter too small.
export function secretComposition(s,p){
 if(!secretId(s.scene))return null;
 if(s.scene==='secretSword'){
  const step=swordTrialStep(s),landmarks=[secretHero(p)];
  for(const q of step.points)if(Math.hypot(q.x-p.x,q.y-p.y)<=6.2)landmarks.push({id:step.id+':'+q.x+','+q.y,left:q.x-.25,right:q.x+1.25,top:q.y-.8,bottom:q.y+1.15});
  return {id:'sword-trial',key:step.id,landmarks};
 }
 if(s.scene==='secretBow'&&!s.upgrades.has('bow')){
  const step=bowTrialStep(s),landmarks=[secretHero(p)];
  for(const q of step.points)landmarks.push({id:step.id+':'+q.x+','+q.y,left:q.x-.35,right:q.x+1.35,top:q.y-(q.x===BOW_TRIAL.gate.x&&q.y===BOW_TRIAL.gate.y?1:.3),bottom:q.y+1.1});
  return {id:'bow-trial',key:step.id,landmarks};
 }
 const lead=secretLead(s),targets=[{x:lead[3],y:lead[4]}],landmarks=[secretHero(p)];
 if(s.scene==='secretCrown'&&!secretSolved(s))targets.push(CROWN_TRIAL.inlay);
 for(const q of targets){
  if(Math.hypot(q.x-p.x,q.y-p.y)>5)continue;
  const returning=s.upgrades.has(secretId(s.scene));
  landmarks.push(returning?{id:'secret-return',left:q.x-.2,right:q.x+1.2,top:q.y-.2,bottom:q.y+1.2}:
   {id:'secret-goal',left:q.x-.35,right:q.x+1.35,top:q.y-1.15,bottom:q.y+1.3});
 }
 if(s.scene==='secretShroud'&&!s.upgrades.has('shroud'))for(const eye of SECRET_EYES){
  const x=Math.abs(p.x-eye.x),y=Math.abs(p.y-eye.y),forward=Math.max(x,y),side=Math.min(x,y);
  if(forward>EYE_SIGHT.reach||side>forward*EYE_SIGHT.spread+EYE_SIGHT.halfWidth||firstCover(eye,p,sightWall(SCENES[s.scene],eye)))continue;
  landmarks.push({id:'stone-eye',left:eye.x-.3,right:eye.x+1.3,top:eye.y-1,bottom:eye.y+1.1});
 }
 const box={left:Math.min(...landmarks.map(b=>b.left)),right:Math.max(...landmarks.map(b=>b.right)),top:Math.min(...landmarks.map(b=>b.top)),bottom:Math.max(...landmarks.map(b=>b.bottom))};
 return {id:'secret-room',box,landmarks,hero:p,weight:1};
}
