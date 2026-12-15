import {sidePrize} from './worldtree-reward-art.js?v=ink368';
import {oval,wash,rose} from './worldtree-effect-ink.js?v=ink368';
import {fruitTrees,ripe} from './worldtree-orchard.js?v=lane336';
import {environmentProp} from './worldtree-environment-art.js?v=petal334';

export function apple(c,art,x,y,scale=1){
 if(environmentProp(c,art,'apple',x,y,scale))return;
 // Keep fruit readable even if the optional environment sheet failed.
 c.save();c.translate(x,y);c.scale(scale,scale);
 oval(c,-2.4,-8,6.3,7.4,'#ee6651','#703c47',1,-.24);
 oval(c,2.5,-8,6.3,7.4,'#ee6651','#703c47',1,.22);
 oval(c,0,-7,5,5,'#ee6651');oval(c,-4,-11,1.6,2.3,'#ffebb6',null,0,.65);
 c.beginPath();c.moveTo(0,-13);c.quadraticCurveTo(-.3,-16,-2.7,-18);wash(c,null,'#70444a',1.7);
 oval(c,3.4,-17,4.4,1.95,'#9dcb68','#47725b',.91,-.55);
 c.restore();
}
export function fruitStand(c,s,art,map,scenery,quiet){
 const list=fruitTrees(map);if(!list.length)return;
 const now=Date.now();
 for(const tree of list){
  const {u,v,fruitY,k,name}=tree;
  const impact=s.events.findLast(e=>e.type==='shakeTree'&&e.tree.id===tree.id);
  const t=impact?(s.clock-impact.t)/.34:1;
  const bend=quiet||t>=1?0:Math.sin(t*4*Math.PI)*(1-t)*.095;
  // Sway around the trunk foot, keeping the collision cell planted.
  c.save();c.translate(u,v);c.transform(1,0,bend,1,0,0);
  scenery(c,art,name,0,0,k);
  if(ripe(s,tree,now))apple(c,art,0,fruitY-v,.61);
  c.restore();
 }
}
export function harvestEffect(c,art,e,age,quiet,p=e.at){
 if(age<0||age>=e.life)return;
 const {tree,picked}=e,u=age/e.life;
 if(!quiet){
  c.save();c.globalAlpha*=1-u*u;
  for(const side of [-1,1]){
   const a=tree.u+side*(7+13*u),b=tree.fruitY-9+25*u*u;
   oval(c,a,b,4.5,1.85,side<0?'#91bb65':'#bdd96c','#496847',.73,side*(1.9*u-1));
  }
  c.restore();
 }
 if(picked)sidePrize(c,p,{x:tree.u,y:tree.fruitY-6},u,quiet,
  ()=>apple(c,art,0,8,.76),{face:e.face,colors:rose});
}
