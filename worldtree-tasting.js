// A bite goes from the cut edge to the person who was actually at the table.
// The same plate sits in her hands in the album long after the party changes.
import {brush} from './worldtree-field-miniatures.js?v=petal334';
import {pebble} from './worldtree-souvenirs.js?v=promise407';
import {unit,out} from './worldtree-effect-ink.js?v=ink368';
import {liftBite,tasteAt} from './worldtree-visit-beats.js?v=promise407';

export function smallPlate(c,id,portion=1,heat=1,rise=0){
 const b=brush(c);
 if(id==='naia'){
  b.oval(0,1.3,7.5,4.9+rise,'#7dcbd8','#466378',.91);
  b.oval(-1,.3,5.6,3.3,'#aff1e5');
  b.oval(-4,1,1.5,1,'#fff9e5',null,0,.48);
  b.oval(5,3,.8,.76,'#e3ffff');
 }else if(id==='gabia'){
  pebble(c,.3,1.7,8,3.45,'#ac7562');
  b.path('M-7 0 Q-4 -3 5 -2 Q11 0 5 1 Q-3 2 -7 0Z','#fad291','#88584b',.72);
  b.path('M-4 -.7 L0 -1.3',null,'#fff4d3',.97);
 }else{
  b.path('M0 6 C-5 6 -9 3 -7 -5 Q-4 0 -2 -1 L3 -5 Q4 -1 7 -7 Q10 5 0 6Z','#f79745','#8d4640',.98);
  b.oval(0,1,5.3,2.9,'#ffdf72');b.oval(-.3,2,2.6,1.3,'#fff7b1');
  if(rise>.18)b.oval(9,-4-3*rise,rise,rise*1.72,'#ffd579','#a2573a',.68,-.45);
 }
 if(portion<=0)return;
 c.save();c.scale(portion,portion);
 b.box(-5.1,-6.1,10.2,6.7,1.3,'#e49958','#793f3b',.94);
 b.box(-4.6,-3,9.2,1.58,.7,'#bf4854');
 b.path('M-5 -4 C-8 -9 -3 -8 -1 -10 Q1 -7 4 -8 Q8 -7 5 -4 Q3 -5 1 -3 Q-1 -6 -2 -3Z','#fff9dc','#984e49',.91);
 if(id==='ifrit'&&heat>0){
  c.save();c.globalAlpha*=heat;
  b.path('M-5 -6 Q-3 -7 -1 -9 Q0 -7 4 -7',null,'#ce8043',1.43);
  c.restore();
 }
 b.oval(1.9,-8.1,2.2,1.54,'#ff7571','#903a49',.74,.47);
 b.oval(1.1,-8.8,.63,.45,'#fff4df');c.restore();
}
export function offerBite(c,v,a,t,quiet){
 if(t>=tasteAt+.58||a.solid<.6||a.speed>.25)return;
 const serve=quiet?1:unit((t-liftBite)/(tasteAt-liftBite));
 if(!serve)return;
 // Move away from Butter's hair before crossing to her side of the counter.
 const side=a.x<v.at.x?-1:1;
 // Keep the tray below the cheeks. Only ease the last few pixels
 // towards the mouth as the sprite closes its eyes.
 const nudge=quiet?0:Math.sin(Math.PI*unit((t-tasteAt+.12)/.28));
 const dx=(a.x-v.at.x)*32-(17.2-3.7*nudge)*side,dy=(a.y-v.at.y)*32-10.8-2.6*nudge;
 const crossed=serve*serve*(3-2*serve),arch=Math.sin(serve*Math.PI);
 const x=v.at.x*32+16+6*side+(dx-6*side)*out(serve);
 const y=v.at.y*32+27-22+(dy+22)*crossed-arch*(a.id==='gabia'?2:6);
 const show=quiet?1:out(serve*5)*(1-out((t-tasteAt-.2)/.38));
 const bite=quiet?1:1-out((t-tasteAt+.05)/.21);
 c.save();c.translate(x,y);c.scale(.87*show,.87*show);c.rotate(-side*arch*.14);
 c.globalAlpha*=a.solid*unit((tasteAt+.58-t)/.18);
 smallPlate(c,a.id,bite,out((serve-.21)/.41),arch);
 c.restore();
}
