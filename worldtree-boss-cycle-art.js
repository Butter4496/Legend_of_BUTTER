import {bossLevel,bossFloor,bossOpen,OPEN_SECONDS,REFORM_SECONDS} from './worldtree-boss-cycles.js?v=cycles308';
import {bossScale} from './worldtree-boss-feedback.js?v=impact309';

const clamp=n=>Math.max(0,Math.min(1,n));
function shard(c,x,y,size,fill){
 c.beginPath();c.moveTo(x,y-size);c.lineTo(x+size*.65,y);c.lineTo(x,y+size);c.lineTo(x-size*.65,y);c.closePath();
 c.fillStyle=fill;c.fill();c.strokeStyle='#51404e';c.lineWidth=1;c.stroke();
}
// Three small physical seals and a fallen guard tell the same state as the HUD.
// The window timer is essential feedback; reduced motion only removes bobbing.
export function bossCycleTell(c,s,b,x,feet,quiet=false){
 if(!b?.hp)return;
 const open=bossOpen(b,s.clock),level=bossLevel(b),reform=b.phase==='reform';
 c.save();
 for(let i=0;i<3;i++)shard(c,x+(i-1)*8,feet+8,2.7,i<level-1?'#6f6563':i===level-1?(open?'#fff0aa':'#d4aca5'):'#8a7d8d');
 if(open){
  const life=clamp((b.duel.openUntil-s.clock)/OPEN_SECONDS),bob=quiet?0:Math.sin((s.clock-b.since)*9)*1.2;
  for(const side of [-1,1]){
   const xx=x+side*14*bossScale(b.id),yy=feet-(b.id==='uros'?65:40)*bossScale(b.id)+bob;
   c.strokeStyle='#fff0bd';c.lineWidth=1.8;c.beginPath();c.moveTo(xx-4,yy);c.lineTo(xx+4,yy);c.moveTo(xx,yy-4);c.lineTo(xx,yy+4);c.stroke();
  }
  c.fillStyle='#4b3d49';c.fillRect(x-13,feet+14,26,3);
  c.fillStyle='#f3da92';c.fillRect(x-12,feet+15,24*life,1);
 }else{
  const sealed=b.hp===bossFloor(b)+1&&b.duel.quarters===3;
  const u=reform?clamp((s.clock-b.since)/REFORM_SECONDS):1;
  for(const side of [-1,1]){
   const xx=x+side*(18+(1-u)*10),yy=feet-17+(1-u)*7;
   c.strokeStyle=sealed?'#ffe492':reform?'#fff0bf':'#aa98ab';c.lineWidth=2;
   c.beginPath();c.moveTo(xx+side*3,yy-6);c.lineTo(xx,yy);c.lineTo(xx+side*3,yy+6);c.stroke();
  }
 }
 c.restore();
}
