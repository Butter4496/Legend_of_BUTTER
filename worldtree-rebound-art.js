import {barriers} from './worldtree-rebound.js?v=gale327';
import {rect,polygon,stroke} from './worldtree-fieldcraft-art.js?v=petal334';
import {DIRECTIONS} from './worldtree-world.js?v=relic23';

const timber='#866b52',cut='#dfbb83',ink='#62594e',iron='#647584';
export function tiedBarrier(c,s,o,x,y,quiet){
 const ore=s.scene==='gallery',m=s.motion;
 const pressure=m?.impact===o&&!m.recoil?(s.clock-m.start)/m.duration:0;
 // Narrow upright bundle: open grass or mine floor is visible between the slats.
 c.save();c.translate(Math.round(x),Math.round(y));
 rect(c,-14,-3,31,4,ore?'#4c5056':'#8e956e');
 if(pressure&&!quiet){
  const [dx,dy]=DIRECTIONS[m.face];
  c.transform(1,0,-dx*pressure*.14,1-dy*pressure*.09,0,0);
 }
 for(let i=0;i<4;i++){
  const xx=-14+i*7,top=[-20,-23,-21,-18][i];
  polygon(c,[[xx,-2],[xx+1,top+2],[xx+4,top],[xx+6,top+1],[xx+5,-2]],ore?'#ae8b69':'#bea16e',ink);
  rect(c,xx+2,top+3,1,8,cut);
 }
 for(const [a,b] of [[[-15,-8],[-1,-11]],[[3,-13],[14,-16]]]){
  stroke(c,[a,b],ore?iron:timber,4);stroke(c,[[a[0],a[1]-1],[b[0],b[1]-1]],ore?'#b4b6ad':'#e4ca96');
 }
 stroke(c,[[1,-22],[-1,-17],[2,-15],[-1,-10],[1,-7]],'#685748',3);
 stroke(c,[[2,-21],[0,-17],[3,-15],[1,-12]],'#e6c997',1.5);
 for(const xx of [-16,14]){rect(c,xx,-8,4,9,ink);rect(c,xx,-9,4,2,ore?'#aaa8a0':cut);}
 c.restore();
}
export function crossingFloor(c,s){
 const bar=barriers[s.scene];if(!bar)return;
 const x=bar.x*32,y=bar.y*32,open=s.trails[bar.key];
 if(s.scene==='gallery'){
  // The east chute is cut into the rock. Its rails descend into the back wall.
  polygon(c,[[x+12,y+4],[x+60,y+1],[x+60,y+25],[x+12,y+30]],'#494b56','#666977');
  for(let n=0;n<5;n++)stroke(c,[[x+18+n*8,y+7],[x+20+n*8,y+24]],'#786d67',2);
  for(const h of [5,24]){stroke(c,[[x+10,y+h+2],[x+59,y+h-1]],iron,4);stroke(c,[[x+10,y+h],[x+59,y+h-3]],'#b8b39c',1);}
  const release=s.events.findLast(e=>e.type==='breakBarrier'),age=release?s.clock-release.t:1;
  const roll=open?Math.min(1,age/.55):0,wx=x+26+27*roll*roll,wy=y+18-roll*7;
  if(roll<1){
   stroke(c,[[wx+1,wy-6],[wx+5,wy-9],[x+58,y+6]],'#9d9275',1.5);
   polygon(c,[[wx-7,wy-1],[wx-6,wy-6],[wx-2,wy-9],[wx+3,wy-8],[wx+6,wy-4],[wx+6,wy],[wx+1,wy+2],[wx-4,wy+1]],'#81877f','#515854');
   stroke(c,[[wx-5,wy-5],[wx-2,wy-7],[wx+2,wy-6]],'#d3b783',2);
  }
  if(open){
   for(const side of [-1,1]){
    const t=Math.min(age/.28,1),xx=x+15+t*12,yy=y+15+side*t*12;
    c.save();c.translate(xx,yy);c.rotate(side*(.12+t*1.1));
    polygon(c,[[-3,-8],[2,-9],[3,-2],[1,0],[3,3],[-2,6]],'#ac8965',ink);stroke(c,[[-1,-7],[0,-3]],cut);c.restore();
   }
   stroke(c,[[x+36,y+12],[x+42,y+16],[x+36,y+20]],'#e7cb8b',2);
  }
 }
 if(open)for(const i of [-9,9]){rect(c,x+15+i,y+27,4,2,timber);rect(c,x+16+i,y+25,2,2,cut);}
}
export function wrappedCandy(c,x,y){
 c.save();c.translate(Math.round(x),Math.round(y));
 for(const sign of [-1,1])polygon(c,[[sign*3,0],[sign*9,-4],[sign*8,0],[sign*9,3]],'#ebbd9e','#9e725e');
 polygon(c,[[-5,-2],[-2,-5],[3,-4],[5,-1],[4,3],[0,5],[-4,3]],'#df997d','#9a685c');
 stroke(c,[[-3,1],[-1,-2],[2,-3]],'#ffe9af',2);c.restore();
}
export function catchMark(c,at,face){
 const [dx,dy]=DIRECTIONS[face],x=Math.round((at.x+.5)*32+dx*10),y=Math.round((at.y+.88)*32-23+dy*3);
 stroke(c,[[x-8,y-3],[x-5,y],[x-8,y+3]],'#795a53',3);stroke(c,[[x+8,y-3],[x+5,y],[x+8,y+3]],'#795a53',3);
 stroke(c,[[x-8,y-3],[x-5,y],[x-8,y+3]],'#fff1bc',2);stroke(c,[[x+8,y-3],[x+5,y],[x+8,y+3]],'#fff1bc',2);
 polygon(c,[[x,y-6],[x+2,y-2],[x+5,y],[x+2,y+2],[x,y+5],[x-2,y+2],[x-4,y],[x-2,y-2]],'#ffefb4','#ad7758');
}
export function tumblePose(c,e,at,t,quiet){
 if(e.phase!=='tumble'||quiet)return;
 const u=Math.min(1,Math.max(0,(t-e.since)/(e.until-e.since))),arc=Math.sin(Math.PI*u),[dx,dy]=DIRECTIONS[e.shove.face];
 const x=(at.x+.5)*32,y=(at.y+.85)*32;
 c.translate(x,y-arc*8);c.rotate(arc*(dx||-dy)*.47);c.translate(-x,-y);
}
export function splinters(c,e,age,quiet){
 if(age<0||age>.4)return;
 const x=(e.at.x+.5)*32,y=(e.at.y+.7)*32,u=age/.4,wood=e.type==='breakBarrier';
 if(e.gust){
  // Two short wind crests follow the launch direction, leaving the body clear.
  const [dx,dy]=DIRECTIONS[e.face],v=Math.min(1,age/.24);
  c.save();c.translate(x,y-6);c.rotate(Math.atan2(dy,dx));
  c.globalAlpha*=1-v*v;
  for(const side of [-1,1]){
   c.save();c.scale(1,side);
   const lead=quiet?4:Math.round(25*v),spread=quiet?12:Math.round(9+v*10);
   const arc=[[lead-13,spread-5],[lead-7,spread],[lead+2,spread+1],[lead+10,spread-2]];
   stroke(c,arc,'#358a93',4);stroke(c,arc,'#d6fff0',2);
   if(!quiet)rect(c,lead-10,spread+3,6,2,'#fff0b3');
   c.restore();
  }
  c.restore();return;
 }
 if(quiet){if(age<.18)stroke(c,[[x-7,y+2],[x-3,y-4],[x,y],[x+5,y-7]],cut,2);return;}
 const [along,down]=DIRECTIONS[e.face]??[0,0];
 for(let i=0;i<6;i++){
  const dx=(i%3-1)*12+(i<3?-5:5)+(wood?along*13:0),dy=(i<3?-7:3)+(wood?down*9:0),px=x+dx*u,py=y+dy*u-10*Math.sin(u*Math.PI);
  if(wood)stroke(c,[[px,py],[px+3-i%2,py-2]],i%2?cut:timber,2);
  else rect(c,px,py,Math.max(1,4-Math.floor(u*3)),2,i%2?'#fff0be':'#c79672');
 }
}

// The flying body meets the surface with its feet first. Keep the waterline
// fixed in world space while the same sprite slips behind it.
export function sinkPose(c,at,age){
 const x=(at.x+.5)*32,y=(at.y+.76)*32,u=Math.min(1,age/.27);
 c.beginPath();c.rect(x-48,y-80,96,80);c.clip();
 c.translate(0,34*u*u);
}
export function splash(c,e,age,quiet){
 if(age<0||age>=e.life)return;
 const x=Math.round((e.at.x+.5)*32),y=Math.round((e.at.y+.76)*32);
 const [dx,dy]=DIRECTIONS[e.face];
 c.save();c.translate(x,y);
 const foam='#fffde3',light='#a9f4e4',blue='#55bdd1',deep='#326e8a';
 // Two broken wave fronts spread out after the submerged body disappears.
 for(const delay of [0,.17]){
  const u=(age-delay)/(e.life-delay);if(u<0)continue;
  const r=6+(quiet?9:delay?15:22)*(1-(1-u)**2);
  c.save();c.globalAlpha*=1-u*u;
  for(const side of [-1,1]){
   const wave=[[-r,0],[-r*.76,side*r*.19],[-r*.4,side*r*.26],[r*.4,side*r*.26],[r*.76,side*r*.19],[r,0]];
   stroke(c,wave,deep,3);stroke(c,wave,side===1?foam:light,1.7);
  }
  c.restore();
 }
 const u=Math.min(1,age/.36),rise=Math.sin(Math.PI*Math.sqrt(u));
 if(u<1){
  for(const d of [-1,1]){
   const reach=quiet?9:10+9*u,h=quiet?6:rise*(16+d*dx*4);
   c.save();c.scale(d,1);
   const crest=[[0,2],[6,-h*.35],[reach-3,-h],[reach+1,-h-2],[reach-1,-h*.48],[reach+5,-h*.63],[reach+2,0],[9,4]];
   polygon(c,crest,blue,deep);
   stroke(c,crest.slice(1,6),foam,2.5);
   stroke(c,[[3,2],[9,1],[reach-1,-h*.25]],light,3);
   c.restore();
  }
 }
 if(!quiet)for(let i=0;i<8;i++){
  const v=age/(.35+.052*(i%4));if(v>=1)continue;
  const px=(i%2?-1:1)*(5+(i%3+1)*8*v)+6*dx*v,py=dy*6*v-(17+(i*7)%18)*4*v*(1-v);
  rect(c,px-1,py,3,4,deep);rect(c,px-1,py-1,3,3,light);rect(c,px-1,py-1,2,2,foam);
 }
 c.restore();
}

export function wallBurst(c,e,age,quiet){
 if(age<0||age>=.29)return;
 const u=age/.29,[dx,dy]=DIRECTIONS[e.face];
 // Centre the strike on the near surface of the wall, not Butter's body.
 c.save();c.translate((e.at.x+.5)*32+dx*15,(e.at.y+.55)*32+dy*13);
 c.rotate(Math.atan2(dy,dx));c.globalAlpha*=Math.min(1,(1-u)*1.7);
 if(u<.52){
  const r=quiet?8:9+7*Math.sin(Math.PI*u/.52);
  polygon(c,[[0,-r],[3,-4],[9,-6],[5,0],[9,6],[3,4],[0,r],[-3,5],[-r,7],[-6,0],[-r,-7],[-3,-5]],'#ffcf65','#9c513c');
  polygon(c,[[0,-9],[2,-2],[6,0],[2,2],[0,9],[-2,2],[-9,0],[-2,-2]],'#fffce2');
 }
 if(!quiet)for(const side of [-1,1])for(let i=0;i<3;i++){
  const x=-u*(8+i*8),y=side*(6+u*(20-i*5));
  stroke(c,[[x,y],[x+3,y-side*4]],'#b35c36',4);
  stroke(c,[[x,y],[x+3,y-side*4]],'#ffe59a',2);
 }
 c.restore();
}
