import {DIRECTIONS} from './worldtree-world.js?v=relic23';
import {combatCel} from './worldtree-combat-fx.js?v=secrets194b';
import {bossHitKind,bossScale} from './worldtree-boss-feedback.js?v=weave339';

const pixel=(c,x,y,w,h,color)=>{c.fillStyle=color;c.fillRect(Math.round(x),Math.round(y),w,h);};
export function bossImpact(c,e,age,quiet=false,sheet=null){
 const kind=bossHitKind(e),blocked=e.type==='relicDeflect'||e.type==='urosShield';
 if(!kind&&!blocked||age<0||age>=(blocked?.18:.32))return;
 const scale=bossScale(e.id??(e.type==='urosHit'||e.type==='urosShield'?'uros':'staff'));
 const [dx,dy]=DIRECTIONS[e.face??'down'],x=(e.at.x+.5)*32-dx*7,y=(e.at.y+.85)*32-21*scale-dy*4;
 c.save();
 if(kind==='chip'){
  const u=age/.25,reach=quiet?9:5+u*13;
  c.globalAlpha*=Math.max(0,1-u*u);
  c.translate(x,y);c.rotate(Math.atan2(dy,dx));
  for(const side of [-1,1]){
   c.save();c.scale(1,side);c.beginPath();c.moveTo(-5,0);
   c.quadraticCurveTo(1,1,reach*.65,reach);c.lineTo(-3,4);c.closePath();
   c.fillStyle=e.flank?'#ffce68':'#b6e8ec';c.fill();
   c.strokeStyle='#613e54';c.lineWidth=1;c.stroke();c.restore();
  }
  pixel(c,-4,-2,6,4,'#fff5cf');c.restore();return;
 }
 if(blocked){
  const u=age/.18;c.globalAlpha*=1-u;
  for(const side of [-1,1]){
   const r=quiet?7:5+u*9;
   pixel(c,x+dy*side*r,y-dx*side*r,3,2,'#d8d5d1');
   pixel(c,x+dy*side*r+1,y-dx*side*r+2,2,2,'#85808a');
  }
  c.restore();return;
 }
 const strong=kind!=='hit',size=strong?62:49,u=age/.32;
 combatCel(c,sheet,'staffHit',age,x,y,size,{quiet});
 if(age<.085){
  const r=strong?15:11;
  c.beginPath();
  for(let i=0;i<12;i++){
   const a=i*Math.PI/6-Math.PI/2,d=i%2?r*.32:r,xx=x+Math.cos(a)*d,yy=y+Math.sin(a)*d;
   if(i)c.lineTo(xx,yy);else c.moveTo(xx,yy);
  }
  c.closePath();c.fillStyle='#fff9df';c.fill();c.lineWidth=2;c.strokeStyle='#bf8059';c.stroke();
  pixel(c,x-2,y-3,4,6,'#ffffff');
 }
 c.globalAlpha*=Math.max(0,1-u);
 const spread=quiet?13:9+u*(strong?33:24);
 for(const side of [-1,1]){
  pixel(c,x+dy*side*spread+dx*u*10-2,y-dx*side*spread+dy*u*10-2,5,3,'#f8d38f');
  pixel(c,x+dy*side*(spread+6)-1,y-dx*side*(spread+6)-1,3,2,'#fff1ca');
 }
 if(strong){
  const feet=(e.at.y+.88)*32,travel=quiet?13:6+u*26;
  for(const side of [-1,1]){
   pixel(c,(e.at.x+.5)*32+side*travel-4,feet-2,7,3,'#d7bc98');
   pixel(c,(e.at.x+.5)*32+side*(travel+6)-2,feet-5,4,2,'#f1dfb7');
  }
 }
 c.restore();
}
