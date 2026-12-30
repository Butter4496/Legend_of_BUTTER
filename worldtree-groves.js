import {fruitTrees} from './worldtree-orchard.js?v=lane336';
import {drawVerges} from './worldtree-verges.js?v=gather341';
import {GROVES,rootedOnLand} from './worldtree-tree-layout.js?v=lane336';
export {GROVES,rootedOnLand};

function shade(c,x,y,w,h,ink){
 c.fillStyle=ink;
 if(!c.ellipse)return;
 c.beginPath();c.ellipse(x,y,w,h,.014,0,Math.PI*2);c.fill();
}

// Only painted on room build. Overlapping soft shadows and pairs of
// pointed leaves carry the colour of the canopy down to the forest floor.
function litter(c,x,y,burnt){
 if(!c.ellipse)return;
 const n=(x*37+y*13)%31;
 shade(c,x-9,y-4,34+n%10,12,burnt?'#9260783d':'#39744536');
 shade(c,x+23,y+1,26,10,burnt?'#a0677838':'#39744137');
 for(let i=0;i<4;i++){
  const a=x+(i%2?1:-1)*(16+(n+i*9)%23),b=y+((n+i*3)%18)-7;
  shade(c,a,b,5,1.5,burnt?'#39203679':'#193b365d');
  c.fillStyle=burnt?'#bd6b74':i%3?'#87b967':'#bbc965';
  c.beginPath();c.ellipse(a-2,b-2,3.8,1.52,.59,0,Math.PI*2);
  c.ellipse(a+3,b-3,1.55,3.4,.77,0,Math.PI*2);c.fill();
 }
}

export function drawGrove(c,map,art,draw){
 const burnt=map.id==='witch';
 const stand=GROVES[map.id].filter(p=>rootedOnLand(map,p)).sort((a,b)=>a[2]-b[2]);
 for(const [kind,x,y] of stand){
  if(!['fir','firLean','ashfir','ashLean','oak','oakLean','alder','snag'].includes(kind))continue;
  if(rootedOnLand(map,[kind,x,y,2.25]))litter(c,x,y,burnt);
 }
 drawVerges(c,map,art,stand);
 for(const [kind,x,y,k=1] of stand){
  const small=['limestone','basalt','basaltLow','heath','hedge','hedgeBloom'].includes(kind);
  const r=Math.round((small?17:29)*k);
  shade(c,x+Math.round(.22*r),y-1,r,small?6:10,burnt?'#29173565':'#18454452');
  shade(c,x,y,Math.round(r*.6),4,burnt?'#1f102b83':'#193c3b77');
 }
 // The cached floor keeps only the shadows of fruit-bearing trees. Their
 // bare canopy and fruit are drawn together, even during regrowth in-room.
 const live=c.canvas?.worldWidth?fruitTrees(map):[];
 for(const [kind,x,y,k=1] of stand){
  const tree=live.find(t=>t.u===x&&t.v===y);
  if(tree)(c.canvas.treeOverhangs??=[]).push({name:tree.name,x,feet:y,scale:tree.k});
  else draw(c,art,kind,x,y,k);
 }
}
