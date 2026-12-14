import {fruitTrees,ripe} from './worldtree-orchard.js?v=apple322';
import {environmentProp} from './worldtree-environment-art.js?v=petal334';

export function apple(c,art,x,y,scale=1){
 if(environmentProp(c,art,'apple',x,y,scale))return;
 // Keep fruit readable even if the optional environment sheet failed.
 c.save();c.translate(x,y);c.scale(scale,scale);
 for(const [u,v,w,h,col]of [[-9,-16,18,12,'#502444'],[-6,-18,12,18,'#502444'],[-7,-15,14,11,'#ed3944'],[-5,-13,4,4,'#ffdf95'],[0,-21,6,4,'#558735']]){
  c.fillStyle=col;c.fillRect(u,v,w,h);
 }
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
export function harvestEffect(c,art,e,age,quiet){
 const {tree,at}=e,u=Math.min(1,age/e.life);
 const x=(at.x+.5)*32,y=(at.y+.85)*32;
 if(!quiet)for(let i=0;i<5;i++){
  const px=Math.round(tree.u+(i-2)*(6+u*9)+Math.sin(9*u+i)*4),py=Math.round(tree.fruitY-8+32*u*u-i*3);
  c.save();c.globalAlpha=1-u*u;c.fillStyle='#286249';c.fillRect(px-2,py,6,4);
  c.fillStyle=i%2?'#bbed50':'#fff275';c.fillRect(px,py,4,2);c.restore();
 }
 if(!e.picked)return;
 // Drop to the near side of the trunk, bounce once, then collect.
 const fall=Math.min(1,u/.52),rise=Math.max(0,(u-.52)/.48);
 const px=tree.u+(x-tree.u)*fall,py=tree.fruitY+(y-tree.fruitY)*fall*fall-12*Math.sin(rise*Math.PI)-rise*rise*31;
 c.save();c.globalAlpha=Math.min(1,(1-u)*5);
 if(!quiet){
  c.fillStyle='#39264666';c.fillRect(Math.round(px)-6,Math.round(y)-1,12,3);
 }
 apple(c,art,quiet?x:Math.round(px),quiet?y-30:Math.round(py),.8);
 c.restore();
}
