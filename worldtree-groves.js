import {fruitTrees} from './worldtree-orchard.js?v=apple322';
import {drawVerges} from './worldtree-verges.js?v=pixel328';
import {GROVES,rootedOnLand} from './worldtree-tree-layout.js?v=apple322';
export {GROVES,rootedOnLand};

function shade(c,x,y,w,h,ink){
 c.fillStyle=ink;
 for(let dy=-h;dy<h;dy+=2){
  const span=2*Math.round(w*.5*Math.sqrt(1-((dy+1)/h)**2));
  c.fillRect(x-span,y+dy,span*2,2);
 }
}

// Keep the floor around a group continuous, with little patches of
// needles, leaf litter and grass on its edges. Only painted on room build.
function litter(c,x,y,burnt){
 const n=(x*37+y*13)%31;
 shade(c,x-9,y-4,34+n%10,12,burnt?'#9260783d':'#39744536');
 shade(c,x+23,y+1,26,10,burnt?'#a0677838':'#39744137');
 for(let i=0;i<6;i++){
  const a=x+(i%2?1:-1)*(19+(n+i*11)%23),b=y+((n+i*7)%19)-8;
  c.fillStyle=burnt?'#3c304d':'#366843';c.fillRect(a-2,b,8,2);
  c.fillStyle=burnt?'#a06176':i%3?'#89b952':'#b4cf56';
  c.fillRect(a,b-2,4,2);
  if(i%3===1){c.fillRect(a-2,b-4,2,2);c.fillRect(a+4,b-6,2,4);}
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
