import {pebblePile} from './worldtree-pebble-art.js?v=petal334';
import {grassLeaves,sidePrize} from './worldtree-reward-art.js?v=ink368';
import {chips,lockClick,wirePoint} from './worldtree-device-art.js?v=ink368';
import {glint,flick,oval,wash,mint as jade,honey,rose} from './worldtree-effect-ink.js?v=ink368';
import {droneImpactPoint} from './worldtree-patrol-geometry.js?v=volley252';
import {environmentProp} from './worldtree-environment-art.js?v=petal334';
import {spring,rollers,briar,rails,boxAt,seated,west,east,relay,mill,pouch} from './worldtree-cargo.js?v=lane336';
import {rect,stroke} from './worldtree-fieldcraft-art.js?v=bloom337';
import {apple} from './worldtree-orchard-art.js?v=lane336';

const ink='#472844',rim='#8d5051',brass='#ed924f',gold='#ffcf63',cream='#fff1a1',
 steel='#596080',shine='#9ebed0',mint='#70edaa';
const x=p=>Math.round((p.x+.5)*32),y=p=>Math.round((p.y+.58)*32);
function socket(c,art,p,on,kind='dock'){
 const state=on?(kind==='relay'?'power':'done'):kind;
 if(environmentProp(c,art,'rail_'+state,x(p),y(p)))return;
 rect(c,x(p)-12,y(p)-10,24,20,ink);
 rect(c,x(p)-8,y(p)-6,16,12,on?mint:gold);
}
function rail(c,a,b){
 c.save();c.translate(x(a),y(a));
 if(a.x===b.x)c.rotate(Math.PI/2);
 for(const u of [7,21]){
  rect(c,u,-9,5,19,'#a6654d');rect(c,u,-9,3,17,'#d89156');
 }
 for(const side of [-6,6]){
  rect(c,0,side-1,32,3,'#805450');rect(c,0,side-1,32,1,'#f5ca84');
  for(const u of [8,22])rect(c,u,side-1,2,2,'#6a4c52');
 }
 c.restore();
}
function tracks(c,r){
 // Draw only actual connections. Adjacent switchback lanes cannot cross.
 const spur=r.path,stop=r===east?spur.indexOf(rollers[0]):r.last;
 for(let i=1;i<=stop;i++){
  const a=spur[i-1],b=spur[i];
  rail(c,a.x<b.x||a.y<b.y?a:b,a.x<b.x||a.y<b.y?b:a);
  if(i<stop){
   const d=spur[i+1];
   if(a.x!==d.x&&a.y!==d.y){
    rect(c,x(b)-8,y(b)-8,16,16,ink);rect(c,x(b)-6,y(b)-6,12,12,steel);
    rect(c,x(b)-4,y(b)-4,8,2,shine);rect(c,x(b)-2,y(b)-2,4,4,gold);
   }
  }
 }
 if(r!==east)return;
 for(const p of rollers){
  rect(c,x(p)-14,y(p)-12,28,24,'#79414c');rect(c,x(p)-12,y(p)-10,24,20,'#ad6852');
  for(const i of [-8,0,8]){
   rect(c,x(p)+i-2,y(p)-8,6,16,'#774856');rect(c,x(p)+i-2,y(p)-8,4,14,'#d78b59');
   rect(c,x(p)+i-2,y(p)-8,2,12,'#ffce7a');
  }
 }
}
function wire(c,points,on){
 stroke(c,points,ink,5);stroke(c,points,on?mint:'#b26b4c',2);
}
function box(c,art,u,v,r){
 rect(c,u-15,v+4,30,6,'#54244566');
 c.save();c.translate(Math.round(u),Math.round(v));
 if(spring(r)&&r.id==='left')c.scale(-1,1);
 if(!environmentProp(c,art,r===mill?'orchardBox':spring(r)?'pressBox':'oreBox',0,0)){
  rect(c,-15,-18,30,24,ink);rect(c,-13,-16,26,20,brass);
  for(const j of [-13,0])rect(c,-13,j,26,3,steel);
 }
 c.restore();
}
// Keep the docket inside its tile so it never hides the last shove.
export function docket(c,s,x,feet){
 c.save();c.translate(x,feet);
 rect(c,-6,-10,12,12,ink);rect(c,-4,-6,8,6,rim);
 rect(c,-15,-24,30,21,ink);rect(c,-13,-22,26,17,brass);
 rect(c,-12,-21,24,14,rim);
 for(const [i,r] of [west,east].entries()){
  const a=i*12-11,done=seated(s.cargo,r);
  rect(c,a,-20,10,8,cream);
  if(i===0){rect(c,a+2,-18,6,2,rim);rect(c,a+2,-15,6,1,rim);}
  else{rect(c,a+4,-19,4,2,rim);rect(c,a+3,-17,4,2,rim);rect(c,a+2,-15,3,2,rim);}
  rect(c,a,-12,10,6,ink);rect(c,a+1,-11,8,3,done?mint:gold);
 }
 if(s.rig.freight){rect(c,6,-17,4,4,'#e24642');rect(c,7,-16,2,2,cream);}
 c.restore();
}
function fence(c,art,p){
 if(environmentProp(c,art,'barredPlanks',x(p),y(p)))return;
 c.save();c.translate(x(p),y(p));
 for(const a of [-15,9]){
  rect(c,a,-21,7,31,ink);rect(c,a+2,-19,3,27,steel);rect(c,a+1,-19,5,4,gold);
 }
 for(const b of [-15,-5]){
  rect(c,-16,b,33,10,ink);rect(c,-14,b+2,29,6,rim);rect(c,-14,b+2,29,2,brass);
  for(const a of [-12,11])rect(c,a,b+3,2,3,cream);
 }
 for(const [a,b] of [[0,-14],[-2,-11],[-4,-8],[0,-6],[2,-4],[0,-1],[-2,2]]){
  rect(c,a-1,b,5,4,ink);rect(c,a,b,2,3,cream);
 }
 c.restore();
}
function bag(c){
 c.beginPath();c.moveTo(-4,-5);c.lineTo(-6,-10);
 c.quadraticCurveTo(0,-12,6,-10);c.lineTo(4,-5);
 c.bezierCurveTo(13,2,9,9,0,9);c.bezierCurveTo(-9,9,-13,2,-4,-5);
 wash(c,'#cf8150','#774451',1.18);
 oval(c,0,2.6,7,4.9,'#efb060');
 oval(c,0,-5,5.5,1.55,honey[2],honey[0],.92);
 pebblePile(c,0,5);
}
// The save records delivery atomically. Show the reward when the drawn
// carrier actually seats. Later respawns have no pending carrier.
export function cargoPrize(c,s,art,p,e,age,quiet){
 const fruit=e.type==='cargoFruit';
 if(!fruit&&!pouch(s.cargo))return;
 const trip=s.events.find(v=>v.type==='cargoMove'&&v.done&&v.t===e.t&&v.at.x===e.at.x&&v.at.y===e.at.y);
 if(!fruit&&!trip)return;
 const delay=trip?.duration??0;
 const u=(age-delay)/(Math.min(e.life,trip?.life??e.life)-delay);
 sidePrize(c,p,{x:x(e.at),y:y(e.at)-7},u,quiet,
  ()=>fruit?apple(c,art,0,8,.76):bag(c),{big:!fruit,colors:fruit?rose:honey});
}
function discharge(c,e,age,quiet){
 if(age<0||age>=.52)return;
 const {x:cx,y:cy}=droneImpactPoint(e.at,e.t,quiet);
 // The armour bursts outwards on the hit. Nothing crosses the whole room.
 const u=age/.52;
 c.save();c.globalAlpha*=Math.min(1,(1-u)*2.3);
 for(const d of [-1,1]){
  const a=cx+d*(quiet?19:15+u*9);
  flick(c,a,cy-5,d*5,-7,2,jade[2],jade[0],.95);
  flick(c,a,cy+1,d*6,3,1.4,jade[1],jade[0],.8);
 }
 c.restore();
}
export function cargoLayer(c,s,art,stack,quiet){
 const routes=rails(s.scene);if(!routes.length)return;
 const state=s.cargo,now=s.clock;
 for(const r of routes){
  const move=s.events.findLast(e=>e.type==='cargoMove'&&e.id===r.id);
  const u=move?Math.min(1,(now-move.t)/move.duration):1;
  // The logical move is atomic for saves. Keep the old target visible
  // until the wheels reach it, then fade the wheel marks into the ground.
  const done=seated(state,r)&&u>=1,at=boxAt(state,r);
  const arrival=move?now-move.t-move.duration:-1;
  const tracksAlpha=!done||s.scene==='serviceHall'?1:move?Math.max(0,1-(now-move.t-move.duration)/.44):0;
  if(tracksAlpha){c.save();c.globalAlpha*=tracksAlpha;tracks(c,r);c.restore();}
  if(r===east){
   const lit=state.live&&(!move?.live||u>=1);
   wire(c,[[x(relay),y(relay)],[x(relay)-16,y(relay)],[x(relay)-16,y(r.end)],[x(r.end),y(r.end)]],lit);
   socket(c,art,relay,lit,'relay');
   if(move?.live&&lit)lockClick(c,x(relay),y(relay),arrival,quiet,true,12);
  }
  if(r===mill&&!state.cut){
   if(!environmentProp(c,art,'brambleRail',x(briar),y(briar)))rect(c,x(briar)-12,y(briar)-4,24,8,'#5d8841');
  }
  if(at&&u>=1&&!rollers.includes(at)){
   const next=r.path[(state[r.id]??0)+1];
   // The inset chevron rotates at the elbow, even if the player never reads the board.
   c.save();c.translate(x(at),y(at));c.rotate(Math.atan2(next.y-at.y,next.x-at.x));
   for(const outline of [true,false])for(let i=-4;i<=4;i++){
    const a=23-Math.abs(i);
    if(outline)rect(c,a-1,i-1,5,3,rim);
    else rect(c,a,i,3,1,cream);
   }
   c.restore();
  }
  if(r===west){
   if(!done)stack.push({y:r.end.y,paint:()=>fence(c,art,r.end)});
   else for(const i of [-14,11])rect(c,x(r.end)+i,y(r.end)-6,3,11,rim);
  }else{
   if(spring(r)){
    const u=r.id==='left'?392:408;
    const path=[[x(r.end),y(r.end)],[x(r.end),y(r.end)-22],[u,y(r.end)-22],[u,239]];
    wire(c,path,done);
    const point=done&&move?.done&&wirePoint(path,arrival);
    if(point&&!quiet)glint(c,...point,4.4,jade,.19);
   }
   socket(c,art,r.end,done,spring(r)?'spring':'dock');
   if(r===mill){
    if(done){
     const a=x(r.end),b=y(r.end);
     rect(c,a-9,b-4,18,11,ink);rect(c,a-8,b-3,16,8,rim);
     for(let i=-7;i<=5;i+=4)rect(c,a+i,b-3,3,8,brass);
     rect(c,a-9,b-4,18,2,gold);
    }
    if(!done||Date.now()>=(state.ready??0))apple(c,art,x(r.end),y(r.end)+(done?0:6),.65);
   }
  }
  if(u<1){
   const t=move.dash?u*(2-u):u,a=x(move.from)+(x(move.at)-x(move.from))*t,b=y(move.from)+(y(move.at)-y(move.from))*t;
   stack.push({y:b/32-.58,paint:()=>box(c,art,a,b-(quiet?0:Math.sin(Math.PI*u)*2),r)});
  }else if(at)stack.push({y:at.y,paint:()=>box(c,art,x(at),y(at),r)});
  if(move?.done&&arrival>=0&&arrival<.43)stack.push({y:r.end.y+.1,paint:()=>{
   if(r===west)chips(c,x(r.end),y(r.end)-7,arrival,quiet,honey);
   else lockClick(c,x(r.end),y(r.end),arrival,quiet,true,14);
  }});
 }
 for(const e of s.events){
  const age=now-e.t;
  if(age<0||age>=e.life)continue;
  if(e.type==='cargoCut')grassLeaves(c,x(e.at),y(e.at),0,-1,age/e.life,quiet,true);
  if(e.type==='cargoReset')chips(c,x(e.from),y(e.from)-7,age,quiet,honey);
  if(e.type==='cargoShort')discharge(c,e,age,quiet);
 }
}
