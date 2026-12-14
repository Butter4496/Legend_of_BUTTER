// Native187 cell coordinates. The staff exits the silhouette above the
// hands on lift, below them on impact/recovery. Keep the continuous edge
// of the sprite, including pale fingers, hair highlights and boot soles.
const edges={
 down:[
  [[18,106],[56,119],[62,121],[66,120],[70,116],[74,107],[77,106],[87,100]],
  [[38,192],[67,192],[71,188],[77,188],[82,186],[87,190],[93,192],[98,192]],
  [[33,193],[65,186],[71,187],[76,183],[82,182],[85,185],[90,188],[93,194],[96,196]]
 ],
 left:[
  [[24,126],[37,127],[40,121],[46,115],[53,110],[58,103],[69,99],[98,88]],
  [[18,189],[46,180],[54,180],[59,182],[63,180],[68,186],[74,188],[76,193]],
  [[18,190],[49,178],[58,179],[63,178],[68,182],[73,186],[74,190],[78,197],[82,199]]
 ],
 right:[
  [[43,89],[83,89],[88,95],[93,97],[98,103],[104,111],[115,116],[123,116],[138,112]],
  [[94,198],[101,192],[102,187],[109,186],[113,181],[118,184],[124,181],[132,187],[162,187]],
  [[82,198],[94,197],[98,188],[101,184],[105,180],[109,179],[114,183],[120,182],[128,182],[136,188],[165,188]]
 ],
 up:[
  [[17,98],[54,98],[63,107],[68,108],[76,106],[82,102],[85,100]],
  [[82,194],[86,193],[92,193],[98,197],[105,197],[110,194],[111,186],[115,184],[120,184],[142,183]],
  [[85,203],[87,194],[89,191],[93,195],[98,198],[104,198],[110,195],[112,185],[115,181],[122,181],[134,181],[150,181]]
 ]
};

// Integer columns give the cached and direct renderers the same pixel edge.
// Coalesce neighbouring columns so a horizontal contour costs one rectangle.
function contour(edge,lift){
 const runs=[];
 for(let i=1;i<edge.length;i++){
  const [x0,y0]=edge[i-1],[x1,y1]=edge[i];
  for(let x=x0;x<x1;x++){
   const y=Math.round(y0+(x+.5-x0)*(y1-y0)/(x1-x0)),last=runs.at(-1);
   if(last&&last[1]===y)last[2]++;
   else runs.push([x,y,1]);
  }
 }
 return runs.map(([x,y,w])=>[x,lift?0:y,w,lift?y:256-y]);
}
export const swingContours=Object.fromEntries(Object.entries(edges).map(([face,poses])=>
 [face,poses.map((edge,i)=>contour(edge,i===0))]));
