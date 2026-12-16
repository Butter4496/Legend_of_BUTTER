import {DIRECTIONS} from './worldtree-world.js?v=relic23';
import {chips} from './worldtree-device-art.js?v=ink368';
import {out,mint,steel,oval as pebble,flick,wash,settle,parry} from './worldtree-effect-ink.js?v=ink368';
import {brush} from './worldtree-field-miniatures.js?v=petal334';
import {peaks} from './worldtree-strata.js?v=petal334';
import {environmentScenery} from './worldtree-environment-art.js?v=petal334';
import {materialFill,terrainEdge} from './worldtree-environment-tiles.js?v=petal334';
import {drawWorldObject} from './worldtree-object-ink.js?v=round333';
import {COMPANION_SIZE,MONSTER_SCALE} from './worldtree-monster-style.js?v=actors183';
import {banks,bankRim,rect,polygon,stroke,sample,sideDoor} from './worldtree-fieldcraft-art.js?v=bloom337';
import {SCREE,charmAnchor} from './worldtree-highpass.js?v=dungeons293';
import {groundPixel} from './worldtree-patrol.js?v=volley252';
import {facingColumn} from './worldtree-facing.js?v=turn11';
import {foePosition} from './worldtree-journey-combat.js?v=gather341';
import {drawMonsterFrame,FOE_COLUMNS} from './worldtree-monster-frame.js?v=bounce356';
import {CRAG_ROLLER,cragPosition} from './worldtree-crag.js?v=crag76';
import {fieldHitAlpha,foeHitRecoil} from './worldtree-foe-hurt.js?v=combat201';

const parts=['stone','west','east','juniper','crag','vein','cairn','mouth'];
const cap=n=>Math.min(1,Math.max(0,n)),TAU=Math.PI*2;
const xy=(x,y)=>[(x+.5)*32,(y+.78)*32];
const land=(m,x,y)=>m.tiles[y]?.[x]==='.';
export function passPiece(c,art,id,x,y,k=1){
 const counterpart={stone:'limestone',juniper:'fir',crag:'crag',vein:'crystal'}[id];
 if(counterpart&&environmentScenery(c,art,counterpart,x,y,k))return;
 if(environmentScenery(c,art,id==='mouth'?'caveMouth':id,x,y,k))return;
 const i=parts.indexOf(id),sz=Math.round(96*k);
 drawWorldObject(c,art.cloudpass,(i%4)*96,(i>>2)*96,96,96,Math.round(x-sz/2),Math.round(y-80*k),sz,sz);
}
function oval(c,x,y,rx,ry,color,line=0){
 c.beginPath();c.ellipse(x,y,rx,ry,0,0,TAU);
 if(line){c.strokeStyle=color;c.lineWidth=line;c.stroke();}else{c.fillStyle=color;c.fill();}
}
function shoulder(c,x,y,w,drop){
 c.save();c.translate(x,y);c.scale(w/100,drop/32);
 const b=brush(c);
 b.path('M-99 0Q-85 12 -62 14L-49 23L-29 20L-16 31Q9 36 24 24L42 21L46 14L70 15L98 1Z','#567796');
 b.path('M-93 0L-68 11L-54 10L-48 19L-38 8L-20 13L-8 29L11 25L19 6L35 15L56 5L63 12L90 2Z','#7594ab');
 b.path('M-100 0Q-66 -14 -34 -10Q14 -21 48 -10Q84 -9 99 0Q70 6 36 3Q18 9 -27 4Q-68 7 -100 0Z','#95bead');
 b.path('M-91 0Q-79 4 -58 3M-31 2Q-1 6 15 4M40 1L56 2',null,'#c7dcb9',1.8);
 c.restore();
}
const backRocks=[['crag',2.3,4.7,1],['vein',10.5,5.4,1],
 ['crag',14.4,4.0,.9],['crag',22.7,9.3,1.25],['vein',19.3,11.2,.8],
 ['crag',13.8,12.0,.85],['crag',2.1,11.9,.88]];
export function passFloor(c,map,art){
 peaks(c);
 // These stone shoulders are below the playable shelf. Their faces recede into the gorge.
 for(const [x,y,w,h] of [[52,122,93,27],[348,137,106,24],[642,107,122,31],[118,408,108,36],[573,420,138,34],[777,357,100,29]]){
  shoulder(c,x,y,w,h);
  for(let i=0;i<3;i++){
   const a=x-w*.47+i*w*.39,b=y-3-i%2*3;
   polygon(c,[[a-5,b],[a-1,b-4],[a-3,b-4],[a+1,b-12-i],[a+4,b-5],[a+2,b-5],[a+7,b]],
    i%2?'#89a79a':'#91ae9f');
  }
 }
 // Junipers grow on the broad ledges below the trail, clear of the
 // climbable shelf and its lone interactive pine.
 c.save();c.globalAlpha*=.61;
 for(const [x,y,k] of [[36,118,.76],[76,116,.51],[627,415,.88],[668,414,.59]]){
  oval(c,x+4,y,19*k,5*k,'#859f96');passPiece(c,art,'juniper',x,y,k);
 }
 for(const [part,x,y,k] of backRocks){
  const [a,b]=xy(x,y);shoulder(c,a,b-1,40*k,17*k);passPiece(c,art,part,a,b,k);
 }
 c.restore();
 const shore=banks(c,map,(x,y)=>land(map,x,y),{dark:'#4c3e62',rock:'#8f6371',lip:'#e49862'},17,map.exits.filter(e=>e.road));
 c.save();c.clip(shore.clip);rect(c,0,0,800,544,'#c4c7ac');
 const material=materialFill(c,art,'cavern');
 if(!material)for(let j=0;j<24;j++)for(let i=0;i<27;i++){
  const n=sample(i,j),x=i*33+(n%9),y=j*25+((n>>>5)%8);
  if(n%4===0)stroke(c,[[x-4,y+2],[x,y],[x+5,y],[x+8,y-2]],'#adb69e');
  else if(n%5===0)rect(c,x,y,3,1,'#e1dbc0');
 }
 const route=pts=>pts.map(q=>xy(...q));
 c.save();c.lineCap='round';c.lineJoin='round';
 const roads=[[[[5,-1],[5,6],[7,8],[10,9],[12,8],[15,8],[18,8],[21,6],[22,5]],33],[[[5,9],[6,11],[9,11],[12,9]],23]];
 if(!terrainEdge(c,art,'haul',(q,tone,d)=>{for(const [pts,w]of roads)stroke(q,route(pts),tone,w+d);}))for(const [points,size]of roads){
  const line=route(points);stroke(c,line,'#abb59e',size+6);stroke(c,line,'#d3c4a5',size);
 }
 c.restore();
 for(const [x,y,n] of [[238,303,1],[268,328,-1],[356,279,1],[414,277,-1],[534,279,1],[578,266,-1]]){
  for(let i=0;i<3;i++)stroke(c,[[x+i*5,y+i*n],[x+i*5+2,y+i*n-2]],'#ac9d86',1.5);
 }
 c.restore();bankRim(c,shore,'#e1ddbd');
 // The shallow drag mark leads from the slab toward the cracked eastern rock.
 for(const offset of [-.18,.18]){
  const a=xy(CRAG_ROLLER.x-.6,CRAG_ROLLER.y+offset),b=xy(14.1,CRAG_ROLLER.y+offset);
  stroke(c,[a,b],'#b3ac91',2);stroke(c,[[a[0],a[1]+2],[b[0],b[1]+2]],'#e2d1aa',1);
 }
 for(const x of [8.7,11.2,13.6]){
  const [a,b]=xy(x,8);stroke(c,[[a-3,b-2],[a+1,b],[a-3,b+2]],'#a9a48f',1.2);
 }
 for(const {side,pts,k} of shore.edges){
  if(side!==2||k%3!==0)continue;const [x,y]=pts[2];
  stroke(c,[[x-4,y+4],[x-1,y+7],[x-2,y+12]],'#82968f',1.6);
  if(k%4===0)stroke(c,[[x+2,y+3],[x+4,y+6],[x+7,y+5]],'#abc1a0',1.5);
 }
}
export function passDoor(c,s,art,e,locked){
 if(e.to!=='highpass'&&s.scene!=='highpass')return false;
 const [x,y]=xy(e.x,e.y);
 if(s.scene==='basaltRun'||s.scene==='highpass'&&e.to==='basaltRun'){
  const pal=s.scene==='basaltRun'
   ?{floor:'#b19780',stone:'#92786c',edge:'#685858',light:'#c4a184',shade:'#433b46'}
   :{floor:'#c4c7ac',stone:'#8e9388',edge:'#687675',light:'#dfd7b5',shade:'#4d5b5a'};
  // The recess faces the actual horizontal exit. Its sill shares the floor
  // cell used by movement; the existing cracked rock depicts the locked path.
  const floorY=(e.y+.5)*32;
  c.save();c.translate(x,floorY);c.scale(e.face==='left'?-1:1,1);
  polygon(c,[[-2,9],[-4,-8],[0,-24],[7,-34],[16,-38],[22,-32],[24,-16],[24,4],[20,15],[8,18],[3,15]],pal.stone,pal.edge);
  polygon(c,[[16,-36],[21,-30],[23,-16],[23,3],[19,15],[18,-3]],pal.edge);
  stroke(c,[[-2,-8],[2,-23],[8,-32],[15,-35]],pal.light,2);
  stroke(c,[[18,-30],[19,-25],[22,-22]],pal.light);
  c.restore();sideDoor(c,x,floorY,e.face,false,pal);
  if(locked){
   polygon(c,[[x-19,y+4],[x-16,y-6],[x-8,y-11],[x+1,y-9],[x+7,y-15],[x+16,y-10],[x+20,y+3],[x+14,y+6],[x-12,y+7]],pal.stone,pal.edge);
   stroke(c,[[x-16,y-5],[x-9,y-9],[x-3,y-8]],pal.light,2);
   stroke(c,[[x+2,y-7],[x+6,y-3],[x+4,y+4]],pal.shade,2);
   stroke(c,[[x+8,y-13],[x+12,y-10],[x+15,y-10]],'#e0b47d',2);
  }
 }else{
  passPiece(c,art,'cairn',x-16,y,.60);
  for(let i=0;i<3;i++){rect(c,x-7-i,y-2+i*4,15+i*2,3,'#9b9e8e');rect(c,x-6-i,y-2+i*4,12+i*2,1,'#dfd7b5');}
 }
 return true;
}
const localProps={passStone:['stone',.79],passPine:['juniper',.87],passCrag:['crag',.69],passVein:['vein',.77],passSpur:['cairn',.63]};
export function passProp(c,art,o,x,y){
 if(o.kind==='passRoller'){slab(c,art,x,y,0);return true;}
 const pair=localProps[o.kind];if(!pair)return false;passPiece(c,art,pair[0],x,y,pair[1]);return true;
}
function slab(c,art,x,y,turn){
 oval(c,x,y-1,11,4,'#687b6b55');
 c.save();c.translate(x,y-14);c.rotate(turn);
 passPiece(c,art,'crag',0,14,.46);
 stroke(c,[[-11,6],[-7,5],[-4,8],[-3,12]],'#6c7770',2.8);
 stroke(c,[[-11,4],[-6,3],[-2,7]],'#e0d7b5',1.3);c.restore();
}
export function cragActor(c,s,art,quiet){
 const at=cragPosition(s);if(!at)return null;
 const e=s.events.findLast(e=>e.type==='cragRoll'),age=s.clock-e.t,u=cap((age-e.prep)/e.travel),[x,y]=xy(at.x,at.y);
 return {y:at.y+.01,paint:()=>{
  const lift=age<e.prep?Math.sin(age/e.prep*Math.PI)*5:0;
  slab(c,art,x,y-lift,quiet?0:u*4*Math.PI);
  if(!quiet&&age>e.prep)for(let i=0;i<3;i++){
   const dx=7+i*4+((u*20+i/3)%1)*4;rect(c,x-dx,y-1-i%2*3,3,2,'#d6c7a5');
  }
 }};
}
export function passUnder(c,s,art,quiet){
 if(s.scene!=='highpass'||!s.trails.breach)return;
 const [x,y]=xy(SCREE.x,SCREE.y),e=s.events.findLast(v=>v.type==='splitScree'),age=e?s.clock-e.t:2,u=cap(age/.47);
 const bounce=quiet?0:Math.sin(u*Math.PI)*4;
 passPiece(c,art,'west',x-5-u*8,y-7-u*13-bounce,.63);
 passPiece(c,art,'east',x+5+u*8,y+3+u*12-bounce,.58);
 chips(c,x,y-4,age,quiet);
}
function axe(c,x,y,dir,phase,progress,compact=false){
 const rear=dir==='up',left=dir==='left'||dir==='down';
 const side=left?-1:1;
 const angle=phase==='wind'?-.73*progress:phase==='strike'?-1.0+cap(progress/.48)*1.8:phase==='resting'?.24*(1-progress):.05;
 c.save();c.translate(x+side*(compact?11:rear?8:9),y-(compact?12:rear?19:17));c.scale(side,1);c.rotate(angle);
 // The pale blade on the hooked axe projects beyond the original purple sleeve.
 stroke(c,[[-2,2],[4,0],[12,-5],[19,-7]],'#6c575a',3.5);
 stroke(c,[[1,1],[12,-4],[18,-6]],'#b78d76',1.5);
 polygon(c,[[12,-6],[16,-8],[18,-10],[21,-8],[23,-4],[22,0],[19,3],[16,4],[15,0],[12,-2]],'#bfc4b7','#6e656b');
 stroke(c,[[16,1],[18,3],[21,0],[22,-3]],'#e8e1c6',1.6);
 if(!rear)oval(c,1,1,2,2,'#e9c2ad');
 c.restore();
}
// The bead follows the crook's painted curl in each 128px cell. The caller
// mirrors, turns and lifts this layer together with the complete body.
const curls=[
 [44,50],[44,48],[84,50], [45,48],[44,48],[83,49],
 [45,49],[44,48],[83,49], [44,42],[44,41],[84,42],
 [37,66],[29,67],[91,66], [44,47],[43,44],[83,47]
];
function chargedCrook(c,key,left,top,scale){
 const [x,y]=curls[key],dx=left+x*scale,dy=top+y*scale;
 oval(c,dx,dy,2.8,2.8,'#5b506d');oval(c,dx,dy,2.05,2.05,'#79cabc');
 oval(c,dx-.5,dy-.6,1,1,'#ffffc8');
}
export function packBody(c,s,art,e,quiet){
 const age=s.clock-e.hitAt;if(!e.hp&&age>.32)return;
 const p=groundPixel(foePosition(e,s.clock)),u=cap((s.clock-e.since)/(e.until-e.since)),caster=e.kind==='wizard';
 const phases={step:2+Math.min(2,Math.floor(3*u)),wind:u<.4?5:6,weave:u<.3?5:6,strike:u<.35?7:8,resting:u<.44?9:1,stun:10,tumble:10,righting:3,gone:11};
 const frame=!e.hp?11:age<.13?10:phases[e.phase]??(s.clock%3.8>3.55?1:0),size=COMPANION_SIZE[e.kind];
 const lift=quiet?0:e.phase==='step'?Math.sin(Math.PI*u)*1.6:e.phase==='strike'&&!caster?Math.sin(Math.PI*u)*2:0;
 const recoil=foeHitRecoil(e,s.clock,quiet);
 c.save();c.translate(recoil.x,recoil.y);c.globalAlpha*=e.hp?fieldHitAlpha(e,s.clock,quiet):1-cap(age/.32);
 oval(c,p.x,p.y-1,(caster?7:9)*MONSTER_SCALE,3,'#59645e55');
 const x=Math.round(p.x-size/2),y=Math.round(p.y-size*67/80-lift);
 // The new warrior grips her own axe in every pose.
 const painted=art.companions.naturalWidth===FOE_COLUMNS*128,separate=!caster&&!painted;
 const charged=caster&&!e.spent&&e.hp&&e.phase!=='weave';
 const heldAxe=()=>{c.save();c.translate(p.x,p.y-lift);c.scale(MONSTER_SCALE,MONSTER_SCALE);axe(c,0,0,e.face,e.phase,u,art.companions.naturalWidth===896);c.restore();};
 drawMonsterFrame(c,art.companions,12,frame,e.spec.row*4+facingColumn[e.face],x,y,size,size,{clock:s.clock,quiet,phase:e.hp?e.phase:'gone',u,face:e.face,kind:e.kind,accessory:charged?chargedCrook.bind(null,c):null,
  under:separate&&e.face==='up'?heldAxe:null,over:separate&&e.face!=='up'?heldAxe:null});
 if(charged&&!painted){
  const aim=charmAnchor(e).x-e.p.x<0?-1:1,extended=frame===7||frame===8;
  const dx=p.x+aim*(extended?19:12),dy=p.y-lift-(extended?18:frame===6?34:29);
  oval(c,dx,dy,2.9,2.9,'#5b506d');oval(c,dx,dy,2.1,2.1,'#79cabc');
  oval(c,dx-.5,dy-.6,1,1,'#ffffc8');
 }
 c.restore();return y+recoil.y;
}
export function packTell(c,s,e,quiet){
 if(e.kind!=='raider')return false;
 if(!e.hp||!['wind','strike'].includes(e.phase))return true;
 const u=cap((s.clock-e.since)/(e.until-e.since)),at=groundPixel(foePosition(e,s.clock));
 const dx=e.face==='left'?-1:e.face==='right'?1:0,dy=dx?0:e.face==='up'?-1:1,normal=[-dy,dx];
 if(e.phase==='strike'&&!quiet){
  for(let i=0;i<3;i++){
   const f=(u*2.6+i/3)%1,q=3+f*12,x=at.x-dx*q+normal[0]*(i-1)*3,y=at.y-dy*q+normal[1]*(i-1)*2;
   stroke(c,[[x-dx*3,y-dy*3],[x,y-2]],'#d9cba8',1.6);
  }
 }
 return true;
}

// Plus marks are reserved for a heal or its cast. A broken charm visibly
// separates into two halves, including when Butter intercepted at full HP.
const leafLight=['#385f58','#79cb9c','#fff7c9'];
function healingCross(c,x,y,r,width,outline=false){
 c.beginPath();c.moveTo(x-r,y);c.lineTo(x+r,y);c.moveTo(x,y-r);c.lineTo(x,y+r);
 if(outline)wash(c,null,leafLight[0],width+1.7);
 wash(c,null,leafLight[2],width);
}
function healingBead(c,x,y,r){
 c.save();pebble(c,x,y,r,r,leafLight[1],leafLight[0],1);
 healingCross(c,x,y,r*.52,1.6);c.restore();
}
function healContact(c,p,u,quiet){
 const k=quiet?.6:out(u),x=p.x+13,y=p.y-18-k*10;
 settle(c,p.x,p.y,u,quiet,11,leafLight);
 healingCross(c,x,y,3.45,2.55,true);
 if(!quiet)flick(c,x-3,y+6,-3,4,1.2,leafLight[1],leafLight[0],.65);
}
export function packEffects(c,s,quiet){
 const foot=p=>groundPixel(p),above=(p,h)=>[p.x,p.y-h];
 for(const e of s.events){
  if(e.type!=='cragCrash')continue;
  const age=s.clock-e.t;
  const [x,y]=xy(e.at.x,e.at.y);
  chips(c,x,y-3,age,quiet);
  if(age>=0&&age<.31)settle(c,x,y+1,age/.31,quiet,17,steel);
 }
 for(const e of s.foes){
  if(!e.hp||e.phase!=='weave')continue;
  const other=s.foes.find(a=>a.id===e.healing&&a.hp>0);if(!other)continue;
  const a=foot(charmAnchor(e)),b=foot(foePosition(other,s.clock)),u=cap((s.clock-e.since)/(e.until-e.since));
  // One bead pulls away from the staff, arriving at the unchanged
  // simulation launch point before it can become a moving projectile.
  const pull=quiet?0:1-out(cap(u/.65)),side=a.x>foot(e.p).x?1:-1;
  const x=a.x+side*4.3*pull,y=a.y-22-7.5*pull;
  const pts=[[x,y],[(a.x+b.x)/2,(a.y+b.y)/2-18],above(b,13)];
  c.save();c.setLineDash([3,4]);stroke(c,pts,'#779e91',1.6);c.setLineDash([]);c.restore();
  healingBead(c,x,y,3+u*2);
 }
 for(const bead of s.beads??[]){
  const p=foot(bead.p),a=foot(bead.from),h=quiet?14:14+Math.sin((s.clock-bead.start)*8)*1.3;
  const age=s.clock-bead.start,launch=Math.max(0,1-age/.20)*8;
  const dx=a.x-p.x,dy=a.y-p.y,d=Math.hypot(dx,dy),y=p.y-h-launch;
  oval(c,p.x,p.y,5.4,2.1,'#71877c66');
  if(!quiet&&d>.01){
   // from is the previous simulation sample, not the point of origin.
   const k=Math.min(9,Math.max(0,age)*90)/d;
   c.save();flick(c,p.x,y,dx*k,dy*k,2.1,leafLight[2],leafLight[0],.72);c.restore();
  }
  healingBead(c,p.x,y,4.7);
 }
 for(const e of s.events){
  if(!['bindBead','stealBead','cutBead','axeWall'].includes(e.type))continue;
  const age=s.clock-e.t;if(age<0||age>=.51)continue;
  const p=foot(e.at),u=age/.51;
  if(e.type==='axeWall'){
   const [dx,dy]=DIRECTIONS[e.face];
   if(age<.26)parry(c,p.x,p.y-5,dx,dy,age/.26,quiet);
   chips(c,p.x,p.y-5,age,quiet);continue;
  }
  c.save();c.globalAlpha*=cap((1-u)*2.2);
  if(e.type==='bindBead'||e.type==='stealBead'&&e.healed)healContact(c,p,u,quiet);
  else for(const side of [-1,1]){
   const k=quiet?.45:out(u);
   const x=p.x+side*(2+6*k),y=p.y-15+(quiet?0:u*6);
   c.beginPath();c.arc(x,y,3.2,side>0?-1.27:1.87,side>0?1.27:4.41);c.closePath();
   wash(c,mint[1],mint[0],.79);
  }
  c.restore();
 }
}
