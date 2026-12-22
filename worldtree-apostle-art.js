// Small things an actor actually handles. All positions are grounded world
// pixels. Preserve the original whole sprite, hands, face and silhouette.
import {craft} from './worldtree-fieldcraft-art.js?v=bloom337';
import {unit,out,oval,wash} from './worldtree-effect-ink.js?v=ink368';
import {apostles,residentId} from './worldtree-apostles.js?v=cast396';

const tau=Math.PI*2;
function pebble(c,x,y,w,h,dark){
 c.beginPath();c.moveTo(x-w,y);
 c.bezierCurveTo(x-w*1.04,y-h,x+w*.52,y-h*1.43,x+w,y-h*.18);
 c.quadraticCurveTo(x+w*.94,y+h*.66,x-w*.57,y+h*.35);
 c.quadraticCurveTo(x-w,y+h*.2,x-w,y);wash(c,dark?'#b68669':'#ffe6ac','#785250',.85);
 c.beginPath();c.moveTo(x-w*.64,y-h*.36);c.quadraticCurveTo(x-w*.29,y-h*.8,x+w*.33,y-h*.59);
 wash(c,null,dark?'#facc90':'#fff9d2',.87);
}
// One cairn at the stop of the chosen slide, even when it goes back toward
// the entrance. It never asks for the destination or for a puzzle solution.
export function cairn(c,x,y,clock,quiet=false,scale=1){
 const rise=quiet?0:(1+Math.sin(clock*3.7))*.63;
 c.save();c.translate(x,y);c.scale(scale,scale);
 oval(c,0,4,9,3.1,'#54354144');
 pebble(c,0,3.5,7.9,4.3,true);pebble(c,-.5,-.8,5.7,4.6);
 pebble(c,.4,-5.6-rise,3.4,3.5,true);
 c.restore();
}
function ripple(c,x,y,u){
 const r=4+out(u)*11;
 c.save();c.globalAlpha*=unit((1-u)*3);
 oval(c,x,y,r,.32*r,null,'#437780',1.62);
 oval(c,x,y-.45,r,.32*r,null,'#dcfff0',1.06);c.restore();
}
function droplet(c,x,y,red){
 c.save();c.translate(x,y);
 c.beginPath();c.moveTo(0,-6);c.bezierCurveTo(-1,-4,-4,-1.7,-4,.6);
 c.bezierCurveTo(-4,5.3,4,5.3,4,.6);c.quadraticCurveTo(4,-1.4,0,-6);
 wash(c,red?'#e98082':'#7adace',red?'#914953':'#456781',.96);
 oval(c,-1.2,-.85,.9,1.57,'#fffce3',null,0,.45);c.restore();
}
function steam(c,x,y,u){
 for(const sign of [-1,1]){
  const a=x+sign*2.8,b=y-u*7+sign;
  c.beginPath();c.moveTo(a,b);
  c.bezierCurveTo(a+sign*5,b-4,a-sign*4,b-5,a+sign*1.7,b-10);
  wash(c,null,'#995157aa',2);wash(c,null,'#fff5d2',1.17);
 }
}
function thread(c,x,y,sign,u,cut){
 c.save();c.translate(x,y);c.scale(sign,1);
 const pull=out(u),end=3+pull*9;
 c.beginPath();c.moveTo(-6,1);c.quadraticCurveTo(-1,8-pull*8,end,-2);
 wash(c,null,'#6e4158',1.95);wash(c,null,cut?'#ffebbd':'#ffe0e2',.99);
 if(cut){
  const a=1+Math.abs(1-unit(u*2)*2)*2.9;
  for(const side of [-1,1]){
   c.beginPath();c.moveTo(-1,-2+side*a);c.lineTo(9,-2-side*a);
   wash(c,null,'#644357',2.45);wash(c,null,'#fff4da',1.1);
   oval(c,-2,-2+side*a*1.16,1.84,1.48,'#d98e75','#744256',.91);
  }
 }else{
  c.beginPath();c.moveTo(end-2,-1);c.lineTo(end+6,-5);
  wash(c,null,'#76415c',2.12);wash(c,null,'#fffbe3',1);
 }
 c.restore();
}
function flame(c,x,y,u){
 const h=7+Math.sin(u*Math.PI)*6;
 c.beginPath();c.moveTo(x-4,y);c.quadraticCurveTo(x-6,y-3,x-2,y-h*.6);
 c.quadraticCurveTo(x-1,y-h*.39,x+1,y-h);
 c.bezierCurveTo(x+1,y-h*.5,x+11,y+4,x-4,y);
 wash(c,'#fa8755','#97453e',.93);oval(c,x,y-1.8,2.1,3,'#ffe997');
}
function bell(c,x,y,u){
 c.save();c.translate(x,y);c.rotate(Math.sin(u*tau)*.51);
 oval(c,0,3,1.72,1.8,'#ffcc7c','#863f55',.87);
 c.beginPath();c.moveTo(-5,2);c.bezierCurveTo(-1.8,-1,-5,-6,0,-6);
 c.bezierCurveTo(5,-6,1.8,-1,5,2);c.quadraticCurveTo(0,4,-5,2);
 wash(c,'#ecae71','#804660',.92);
 c.beginPath();c.moveTo(-2,-1);c.lineTo(-1,-3);wash(c,null,'#fff3c1',1.2);c.restore();
}
function berry(c,x,y){
 oval(c,x,y,4.35,4.7,'#f18a82','#8d4a53',.98);
 for(const i of [-1,1])oval(c,x+i*1.94,y-4,3,1.5,'#93b677','#52776a',.81,i*.48);
 oval(c,x-1.53,y-1,1,1.4,'#ffe4bd');
}
export function conversationDetail(c,s,art,props,p,quiet){
 const voice=art.conversation,id=voice?.id,a=apostles[id];
 if(!a||s.relicBoss?.hp||s.watch||s.uros?.hp)return;
 const age=s.clock-voice.at;
 const wait=a.personality==='depressed'?.28:.08;
 const u=(age-wait)/(a.personality==='mad'?.72:1.04);
 if(u<0||u>=1)return;
 const who=props.find(o=>residentId(o.kind)===id);
 if(!who||Math.hypot(who.x-p.x,who.y-p.y)>1.85)return;
 const side=p.x<who.x?-1:p.x>who.x?1:who.x>12?-1:1;
 const x=(who.x+.5)*32+side*13,y=(who.y+.88)*32-11;
 const px=(p.x+.5)*32,py=(p.y+.88)*32;
 c.save();c.globalAlpha*=unit(u*7)*unit((1-u)*5);
 const t=quiet?.56:u;
 if(a.role==='supporter'){
  if(id==='gabia')cairn(c,(who.x+.5)*32+side*17,y+10,s.clock,quiet,.78);
  else if(id==='naia'){
   const v=unit(t/.61);
   const curve=(Math.abs(who.x-p.x)<.5?side*15:0)*Math.sin(v*Math.PI);
   if(!quiet&&v<1)droplet(c,x+(px-x)*v+curve,y+(py-y)*v-5*Math.sin(v*Math.PI),false);
   if(quiet||t>.48)ripple(c,px,py-1,quiet?.63:(t-.48)/.52);
  }else if(id==='posher')droplet(c,x,y-1+3*t,true);
 }else if(a.race==='phantom'){
  if(id==='veroo'){
   // A foot holds the treadle down. The hem goes slack as she lets go.
   c.beginPath();c.moveTo(x-side*7,y+7);c.quadraticCurveTo(x,y+16-5*t,x+side*5,y+5);
   wash(c,null,'#744e62',2.45);wash(c,null,'#fae8cb',1.23);
  }else thread(c,x,y,side,t,id==='sari');
 }else if(id==='eshur'){
  craft(c,art,'bun',x,y+4,.6);steam(c,x,y-3,t);
 }
 else if(id==='ifrit')flame(c,x,y,t);
 else if(id==='belita')bell(c,x,y,t);
 else if(id==='erpin')berry(c,x,y-Math.sin(Math.PI*t)*4);
 c.restore();
}
