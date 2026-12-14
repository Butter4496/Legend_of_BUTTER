import {rails,boxAt,seated,west,east,relay,mill,pouch} from './worldtree-cargo.js?v=cargo326';
import {rect,stroke} from './worldtree-fieldcraft-art.js?v=cargo326';
import {apple} from './worldtree-orchard-art.js?v=apple322';
import {same} from './worldtree-world.js?v=relic23';

const ink='#472844',rim='#8d5051',brass='#ed924f',gold='#ffcf63',cream='#fff1a1',
 steel='#596080',shine='#9ebed0',dark='#343049',mint='#70edaa',teal='#29858a';
const x=p=>Math.round((p.x+.5)*32),y=p=>Math.round((p.y+.58)*32);
function bolt(c,u,v,live){
 for(const [a,b,w] of [[0,-5,4],[-1,-3,4],[-3,-1,7],[0,1,3],[-1,3,3],[-2,5,2]])
  rect(c,u+a,v+b,w,2,live?cream:gold);
}
function socket(c,p,on,kind){
 c.save();c.translate(x(p),y(p));
 const edge=on?mint:gold;
 for(const [w,h,color] of [[26,16,ink],[22,20,ink],[22,14,steel],[18,17,steel],[18,12,on?teal:dark]]){
  rect(c,-w/2,-h/2,w,h,color);
 }
 for(const sign of [-1,1]){
  rect(c,sign*10-1,-6,2,12,edge);rect(c,sign*6-2,-8,4,2,shine);
 }
 if(kind==='bolt')bolt(c,0,-1,on);
 else if(on){
  for(let i=0;i<4;i++)rect(c,-5+i,-1+i,2,2,cream);
  for(let i=0;i<7;i++)rect(c,-2+i,2-i,2,2,cream);
 }else{
  rect(c,-5,-5,10,10,edge);rect(c,-3,-3,6,6,ink);
 }
 c.restore();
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
 // On the shunting square, countersunk rollers mark free horizontal and
 // vertical travel. Narrow tracks elsewhere only allow one axis per run.
 if(r===east){
  for(const p of r.path){
   rect(c,x(p)-13,y(p)-11,26,23,'#ac7859');rect(c,x(p)-12,y(p)-10,24,20,'#d69762');
   for(const i of [-7,0,7]){
    rect(c,x(p)+i-1,y(p)-7,3,14,'#99705c');rect(c,x(p)+i-1,y(p)-6,2,11,'#f5c780');
   }
  }
  return;
 }
 for(const a of r.path)for(const b of r.path)if(a.x+1===b.x&&a.y===b.y||a.x===b.x&&a.y+1===b.y)rail(c,a,b);
}
function wire(c,points,on){
 stroke(c,points,ink,5);stroke(c,points,on?mint:'#b26b4c',2);
}
function box(c,u,v,fruit){
 c.save();c.translate(Math.round(u),Math.round(v));
 rect(c,-15,4,30,6,'#73374977');
 for(const a of [-10,5]){
  rect(c,a,3,6,7,ink);rect(c,a+1,5,4,3,shine);rect(c,a+2,5,2,2,steel);
 }
 rect(c,-15,-18,30,24,ink);rect(c,-12,-22,24,5,ink);
 rect(c,-12,-19,24,4,gold);rect(c,-13,-16,26,18,rim);
 for(const a of [-10,-3,4]){
  rect(c,a,-15,6,16,brass);rect(c,a,-14,2,13,'#cf6542');
 }
 for(const a of [-16,0]){
  rect(c,-13,a,26,4,steel);rect(c,-13,a,26,1,shine);
  for(const i of [-11,9])rect(c,i,a+1,2,2,cream);
 }
 for(const a of [-13,10]){
  rect(c,a,-16,3,19,steel);rect(c,a,-16,1,18,shine);
 }
 if(!fruit){
  for(let i=0;i<9;i++){
   const w=2*Math.min(i+1,9-i);
   rect(c,-w/2-1,i-11,w+2,2,ink);rect(c,-w/2,i-11,w,1,i<5?cream:gold);
  }
  rect(c,-2,-8,4,4,rim);
 }else{
  rect(c,-6,-10,12,6,rim);rect(c,-4,-12,8,10,rim);rect(c,-5,-10,10,5,'#e43849');
  rect(c,-3,-8,6,5,'#e43849');rect(c,-3,-10,3,2,cream);rect(c,0,-13,5,3,mint);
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
function fence(c,p){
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
function fragments(c,at,age,quiet){
 const u=age/.43;if(u<0||u>1)return;
 c.save();c.globalAlpha*=1-u*u;
 for(let i=0;i<(quiet?4:12);i++){
  const a=x(at)+(i%2?-1:1)*(4+(9+i%4*5)*u),b=y(at)-7-(i%3*7+10)*4*u*(1-u)+13*u;
  rect(c,a,b,5,4,i%2?rim:ink);rect(c,a,b,4,2,i%3?brass:cream);
 }
 c.restore();
}
function discharge(c,p,u,quiet){
 if(u<0||u>=1)return;
 c.save();c.globalAlpha*=1-u;
 for(const d of [-1,1]){
  const points=Array.from({length:13},(_,i)=>[x(p)+d*i*10,y(p)-16+((i+(quiet?0:Math.floor(u*6)))%3-1)*6]);
  stroke(c,points,teal,5);stroke(c,points,cream,2);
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
  const tracksAlpha=!done||s.scene==='serviceHall'?1:move?Math.max(0,1-(now-move.t-move.duration)/.44):0;
  if(tracksAlpha){c.save();c.globalAlpha*=tracksAlpha;tracks(c,r);c.restore();}
  if(r===east){
   const lit=state.live&&(!move?.live||u>=1);
   wire(c,[[x(relay),y(relay)],[x(relay)-16,y(relay)],[x(relay)-16,y(r.end)],[x(r.end),y(r.end)]],lit);
   socket(c,relay,lit,'bolt');
  }
  if(at&&u>=1&&r!==east){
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
   if(!done)stack.push({y:r.end.y,paint:()=>fence(c,r.end)});
   else for(const i of [-14,11])rect(c,x(r.end)+i,y(r.end)-6,3,11,rim);
  }else{
   if(s.scene==='serviceHall')wire(c,[[x(r.end),y(r.end)],[400,y(r.end)],[400,239]],done);
   socket(c,r.end,done);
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
   stack.push({y:b/32-.58,paint:()=>box(c,a,b-(quiet?0:Math.sin(Math.PI*u)*2),r===mill)});
  }else if(at)stack.push({y:at.y,paint:()=>box(c,x(at),y(at),r===mill)});
  if(move?.done)stack.push({y:r.end.y+.1,paint:()=>fragments(c,r.end,now-move.t-move.duration,quiet)});
 }
 for(const e of s.events){
  const age=now-e.t;
  if(e.type==='cargoReset')fragments(c,e.from,age,quiet);
  if(e.type==='cargoShort')discharge(c,e.at,age/e.life,quiet);
  if(e.type==='cargoFruit')apple(c,art,x(e.at),y(e.at)-10-20*Math.sin(Math.PI*age/e.life),.8);
  if(e.type==='cargoPouch'&&pouch(state)&&age>.2){
   const a=x(e.at),b=y(e.at)-22-(quiet?0:6*Math.sin(Math.PI*age/e.life));
   rect(c,a-8,b-7,16,13,ink);rect(c,a-6,b-10,12,18,ink);rect(c,a-6,b-6,12,11,brass);
   rect(c,a-4,b-9,8,3,gold);rect(c,a-6,b-6,12,2,rim);rect(c,a-4,b-3,5,5,shine);rect(c,a+1,b,4,4,steel);
  }
 }
}
