import {petalPair} from './worldtree-gear-light.js?v=ink368';
import {glint as shine,mint} from './worldtree-effect-ink.js?v=ink368';
import {brush} from './worldtree-field-miniatures.js?v=petal334';
import {THROAT,ASH_STILL,ashSettled} from './worldtree-roots.js?v=cycles308';
import {FORD,SCENES,SPAN} from './worldtree-journey-world.js?v=gather341';
import {FREIGHT_SPAN} from './worldtree-journey-trails.js?v=gather341';
import {CAVES,slabPosition} from './worldtree-cave.js?v=dungeons293';
import {BOW_TRIAL} from './worldtree-secret-fields.js?v=secrets313';
import {THICKET,BUD,millOpen} from './worldtree-expedition.js?v=grove367';

const unit=n=>Math.min(1,Math.max(0,n)),ease=n=>n*n*(3-2*n);
const X=p=>32*p.x+16,Y=p=>32*p.y+17;
const line='#61425a',leafLine='#53465e';
function leaf(c,x,y,angle,green){
 c.save();c.translate(x,y);c.rotate(angle);
 const b=brush(c);
 b.path('M0 0Q-7 -7 0 -14Q7 -7 0 0',green?'#91b38a':'#927b94',leafLine,.95);
 b.path('M0 -1Q1 -6 0 -11',null,green?'#d7dd9c':'#c8a0ac',.85);
 c.restore();
}
export function flower(c,x,y,open,glow,size=1){
 c.save();c.translate(x,y);c.scale(size,size);
 const b=brush(c);
 b.oval(0,4,8,3,'#422c522e');
 leaf(c,-1,4,-1.15,open);leaf(c,1,4,1.26,open);
 if(glow){
  const g=c.createRadialGradient(0,-4,2,0,-4,24);
  g.addColorStop(0,'#ffdf86ad');g.addColorStop(1,'#ffd27500');
  b.oval(0,-4,24,24,g);
 }
 c.translate(0,-5);
 if(open){
  for(let k=0;k<5;k++){
   c.rotate(Math.PI*.4);
   b.path('M0 1C-12 -5 -4 -15 0 -10C5 -15 11 -5 0 1','#ffedba',line,.82);
   b.path('M0 -3Q-3 -8 -1 -9',null,'#fffbed',1.1);
  }
  b.oval(0,0,4,4,'#efaa53','#af6360',.9);b.oval(-1,-1,1.9,1.7,'#fffbd6');
 }else{
  b.path('M0 -10C-2 -7 -9 -5 -6 1C-4 8 5 7 6 1Q7 -5 0 -10','#f3b4b3',line,1.05);
  b.path('M-3 4Q-6 -2 0 -8Q6 -2 2 4Q0 6 -3 4','#fff3c9','#c3777f',.74);
  b.oval(-1,-3,1.3,2.7,'#fffdf4');
 }
 c.restore();
}
// Each length coils back into a flowering hedge. The open state leaves the
// edges in place so the formerly closed road remains recognizable on return.
function hedge(c,s,quiet){
 const e=s.events.findLast(e=>e.type==='fireflower'),age=e?s.clock-e.t:5;
 const x=X(THICKET),open=s.expedition.bloom;
 const opened=(delay,span)=>!open?0:quiet?1:ease(unit((age-delay)/span));
 // The contact unknots the central stem first. Two shoots carry the
 // colour to the ends. Nothing is left squashed flat on the road.
 for(let i=THICKET.top;i<=THICKET.bottom;i++){
  const y=32*i+16,dir=i<=THICKET.y?-1:1;
  const distance=Math.abs(i-THICKET.y),outer=i===THICKET.top||i===THICKET.bottom;
  const fold=opened(distance*.045,.38),end=dir<0?THICKET.top:THICKET.bottom;
  if(fold<1){
   c.save();c.translate(x+Math.sin(i*3.4)*3+dir*8*Math.sin(fold*Math.PI),y+fold*(32*(end-i)+dir*4));
   c.rotate(dir*fold*.88);
   c.scale(1-fold*.34,1-fold*.48);
   c.globalAlpha*=unit((1-fold)*3.2);
   const b=brush(c);
   b.oval(1,5,11,18,'#3e264934');
   for(const flip of [1,-1]){
    c.save();c.scale(flip,1);
    const twig='M-2 -17C-18 -2 13 -2 -2 17';
    b.path(twig,null,line,5.6);b.path(twig,null,flip===1?'#88627b':'#b18284',3.78);
    b.path('M-2 -17Q-7 -12 -5 -7',null,'#db9e97',.92);
    b.path('M3 9L12 5L5 14','#c5a0ac',line,.83);
    c.restore();
   }
   leaf(c,-5,-6,i%2?-1.1:-1.67,fold>.3);leaf(c,5,-7,i%2?1.46:.8,fold>.3);
   if(!outer)flower(c,i===THICKET.y?0:4,-2,open,i===THICKET.y,i===THICKET.y?1.15:.57);
   c.restore();
  }
  if(outer){
   const bud=opened(.12+distance*.04,.33);
   if(bud){
    c.save();c.translate(x-3,y+1);c.scale(bud,bud);
    const b=brush(c);
    b.oval(2,5,17,4,'#49345228');
    b.path('M-15 4Q-14 -4 -6 0Q-4 -10 2 -7Q8 -7 10 -3Q17 -6 19 4Q6 10 -15 4Z','#78a272','#645165',.95);
    b.path('M8 0Q11 -5 16 -3Q14 1 8 0M-11 1Q-13 -6 -17 -5Q-18 0 -11 1','#b8cf83','#636b54',.68);
    if(bud>.7){b.oval(11,3,2,1.68,'#ffda85');b.oval(15,1,1.25,1.13,'#ffefae');}
    c.restore();
   }
   flower(c,x-4,y,bud>.27,!quiet&&bud>0&&age<.85,.75+.095*bud);
  }
 }
}
function flare(c,s,e,quiet){
 if(!e)return;
 const wide=e.type==='flowerTest'&&e.at.x===e.from.x&&e.at.y===e.from.y;
 petalPair(c,X(e.at),Y(e.at)+(e.type==='flowerTest'?1:-7),s.clock-e.t,quiet,wide);
}
function millLock(c,s,quiet){
 const open=millOpen(s),wake=s.events.findLast(e=>e.type==='wheelWake');
 const age=wake?s.clock-wake.t:4;
 const lift=open?quiet?1:ease(unit((age-.15)/.68)):0;
 c.save();c.translate(47,192);
 const b=brush(c);
 // Two separate leaves retract into the river banks, clearing both rows.
 for(const side of [-1,1]){
  c.save();c.scale(1,side);
  b.box(-9,28,18,10,3,'#796079',line,1);
  b.box(-7,30,14,4,1,'#c0adc3');
  b.oval(0,31,2.4,2.1,open?'#a9efbc':'#ffc16f',line,.8);
  const h=30*(1-lift);
  if(h>.5){
   b.box(-6,30-h,12,h,1,'#55485f',line,1.2);
   b.box(-4,30-h,2,h,.7,'#b08883');
   for(let y=6;y<h;y+=8)b.box(-7,31-y,14,4,1.1,'#ac96a6','#4c354e',.76);
  }
  c.restore();
 }
 if(lift<1){
  c.save();c.translate(0,-lift*33);c.scale(1-lift*.5,1-lift*.5);
  b.oval(0,0,13,13,'#ce8955','#613f50',1.1);
  b.oval(0,0,10.5,10.5,'#fff3d3','#744556',1);
  for(let k=0;k<12;k++){c.rotate(Math.PI/6);b.box(-.55,7.5,1.1,2,.4,'#8b5860');}
  c.rotate(lift*3);b.path('M-5 -3L0 0L5 -7',null,'#684355',1.8);b.oval(0,0,1.6,1.6,'#eb8869');
  c.restore();
 }
 if(open&&!quiet&&age<2.4){
  const u=age%1;
  for(let k=0;k<5;k++)b.oval(-14+u*35,17-k*8+2*Math.sin(5*k+u*5),3*(1-u),1.5,'#d9f9fd');
 }
 c.restore();
}
// Matching feather inlays denote the two firm lips of a four-tile leap.
// No heading is implied. They stay visible even before Butter has the Bow.
export function wingInlay(c,x,y){
 c.save();c.translate(x,y);const b=brush(c);
 b.oval(0,1,10,5,'#492e5159');
 for(const side of [-1,1]){
  c.save();c.scale(side,1);
  b.path('M1 2Q2 -2 9 -5Q10 -2 7 -1L8 0Q5 4 1 3Z','#fff0c6','#8b5c4c',.72);
  b.path('M2 2L6 -1',null,'#cf9153',.8);c.restore();
 }
 b.oval(0,1,1.9,2.8,'#ffcd70','#8b5c4c',.75);c.restore();
}
// Cast glass catches the pulse only above a round brass setting. The
// shape is repeated on the practice dais and on both palace junctions.
export function facetInlay(c,x,y,lit,pulse=false){
 c.save();c.translate(x,y);
 const b=brush(c);
 b.oval(0,1,13,7,'#765871','#694b5b',1.1);
 b.oval(0,0,12,6,'#99817e',lit?'#ffeda8':'#efbf7d',1.4);
 for(const side of [-1,1]){
  c.save();c.scale(side,1);
  b.path('M5 1Q6 -3 10 -2Q10 2 5 1Z',lit?'#ddffdc':'#ffc574',line,.62);
  c.restore();
 }
 b.path('M0 -5L5 0L0 5L-5 0Z',lit?'#edffe4':'#6d5667',pulse?'#fff9cc':'#efcb89',1);
 if(pulse)b.oval(0,0,16,9,null,'#fff4b8',1.2);
 c.restore();
}
export function watchingSeal(c,x,y,shut){
 c.save();c.translate(x,y);
 const b=brush(c);
 b.oval(0,1,10,7.6,shut?'#428582':'#af594c',line,1.15);
 b.oval(0,0,9.2,6.5,shut?'#a2f0cf':'#ffbb68',line,.96);
 if(shut)b.path('M-6 -1Q0 5 6 -1M-3 1L-4 3M3 1L4 3',null,'#364957',1.55);
 else{
  b.path('M-7 0Q0 -8 7 0Q0 8 -7 0Z','#fff3cb',line,.9);
  b.oval(0,0,2.4,3.85,'#992f4b');b.oval(-.5,-1,1,1,'#fff');
 }
 c.restore();
}
function ashCurrent(c,s,quiet){
 const rest=ashSettled(s),wave=s.events.findLast(e=>e.type==='ashRest');
 const age=wave?s.clock-wave.t:2;
 const calm=rest?1:ease(unit(s.ashTime/ASH_STILL));
 const fade=rest?quiet?1:ease(unit(age/.5)):0;
 const left=X({x:THROAT.west}),right=X({x:THROAT.east}),y=Y({y:THROAT.row});
 const b=brush(c);
 c.save();c.translate((left+right)/2,y);
 const color=calm>.58?'#84d9e1':'#ff9563';
 const halo=c.createRadialGradient(0,-2,4,0,-2,46);
 halo.addColorStop(0,color+(rest?'54':'88'));halo.addColorStop(1,color+'00');
 b.oval(0,-1,46,35,halo);
 const flames=rest?2:quiet?3:6;
 for(let k=0;k<flames;k++){
  const dir=k%2?1:-1;
  const t=(k*.37+(quiet?0:s.clock)*(rest?.26:.7))%1;
  const u=1-Math.pow(t*2-1,2);
  const x=(rest?dir*18:(k%3-1)*23)+dir*Math.sin(t*6+k)*6;
  const lift=(1-calm)*(22+k%4*6);
  c.save();c.translate(x,12-t*(17+lift));c.globalAlpha=.15+.85*u;
  c.rotate(dir*.3+Math.sin(k+t*5)*.65);
  if(rest)b.oval(0,0,1+k%2,2.4,'#b8fbef','#577091',.65);
  else{
   b.path('M-1 3Q-6 -1 1 -9Q0 -5 3 -3Q6 1 1 4Z',color,'#744458',.92);
   b.oval(.4,0,1.55,2.6,calm>.58?'#effffd':'#fff2a2');
  }
  c.restore();
 }
 for(const sign of [-1,1]){
  c.save();c.scale(sign,1);c.translate(0,fade*7);
  b.path('M9 0Q19 -10 31 -5Q42 -2 47 -6Q38 1 29 -1Q17 -3 9 4Z',rest?'#88c4c0':'#c08880',line,1.12);
  b.path('M15 0Q24 -7 35 -4',null,rest?'#ccffe6':'#ebc088',.92);
  c.restore();
 }
 c.save();c.scale(1.27,1.27);
 watchingSeal(c,0,fade*7,rest||calm>.72);c.restore();
 c.restore();
 if(rest){
  for(const x of [left,right])wingInlay(c,x,y+1);
  if(age<.68){
   c.save();c.globalAlpha=1-age/.68;
   for(const d of [-1,1]){
    const x=(left+right)/2+d*fade*(right-left)/2;
    shine(c,x,y-4,quiet?4:6-fade*2,mint);
   }
   c.restore();
  }
 }
}
// The catch and the arch share a cord. Let the metal slide and the cord
// go slack together, including when the player stands in front of the post.
export function sluiceCatch(c,s,x,y,quiet){
 const gate=SCENES.watchmere.exits.find(e=>e.to==='hedgepath');
 const gx=X(gate)+16-x,gy=Y(gate)-15-y;
 const release=s.events.findLast(e=>e.type==='unbar');
 const t=s.veil.latch?(quiet||!release?1:ease(unit((s.clock-release.t)/.36))):0;
 c.save();c.translate(x,y);const b=brush(c);
 const grip=-5+15*t,color=s.veil.latch?'#8ce1be':'#ffc365';
 const cable='M'+gx+' '+gy+' Q'+(gx+21)+' '+(gy+5+31*t)+' '+grip+' -35';
 b.path(cable,null,'#644654',3.2);b.path(cable,null,'#edbe7f',1.5);
 b.oval(gx,gy,4,4,'#edb862',line);b.oval(gx,gy,1.8,1.8,'#88504a');
 b.oval(1,1,17,5,'#32403b54');
 b.box(-10,-34,20,35,4,'#975858',line,1.1);
 b.box(-7,-34,11,32,2,'#bd7862');
 b.path('M-4 -15Q-1 -10 -4 -6 M5 -16L5 -9',null,'#924c49',.8);
 for(const h of [-34,-7]){
  b.box(-13,h,26,6,2,'#d79b5b',line);
  b.path('M-10 '+(h+1.5)+'h20',null,'#ffdf95',1.2);
 }
 b.box(-13,-27,26,12,3,'#724b54',line);
 b.box(-16+10*t,-25,23,7,2,'#efb359',line);
 b.box(-14+10*t,-24,19,2,1,'#fff2ab');
 b.oval(grip,-33,6.2,7.8,color,line,1.1);
 b.oval(grip,-33,3.3,4.5,'#774959',line);
 b.oval(grip-2,-38,2.4,1.1,'#fff5c9',null,0,-.48);
 if(s.veil.reached&&!s.veil.latch){
  c.globalAlpha=quiet?1:.68+.31*Math.sin(s.clock*4);
  b.path('M-10 -44Q-9 -39 -5 -39Q-9 -38 -10 -34Q-11 -38 -15 -39Q-11 -40 -10 -44Z','#fffbc6');
 }
 c.restore();
}
export function expeditionFloor(c,s,quiet){
 if(!s.expedition)return;
 if(s.scene==='works')millLock(c,s,quiet);
 if(s.scene==='emberway')ashCurrent(c,s,quiet);
 const span=s.scene==='freightCut'?FREIGHT_SPAN:s.scene==='gallery'&&!s.latches.has('practice')?SPAN:null;
 if(span)for(const x of [span.left,span.right])wingInlay(c,32*x+16,span.lane*32+16);
 if(s.scene==='secretBow'&&!s.upgrades.has('bow')){
  for(const p of [BOW_TRIAL.launch,BOW_TRIAL.corner,BOW_TRIAL.bank])wingInlay(c,X(p),Y(p)-1);
 }
 if(CAVES[s.scene]){
  const p=slabPosition(s);
  wingInlay(c,X(p),Y(p)-1);
 }
 if(s.scene==='falls'){
  for(const y of FORD.rows)for(const x of [FORD.west,FORD.east])wingInlay(c,32*x+16,32*y+16);
 }
 if(s.scene==='entry'&&!s.latches.has('main'))wingInlay(c,12*32+16,10*32+15);
 if(s.scene==='witch'){
  hedge(c,s,quiet);
  const test=s.events.findLast(e=>e.type==='flowerTest');
  flower(c,X(BUD),Y(BUD)+6,!!test||s.expedition.bloom,!!test,.77);
  flare(c,s,test,quiet);flare(c,s,s.events.findLast(e=>e.type==='fireflower'),quiet);
 }
}
