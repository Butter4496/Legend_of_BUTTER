const directions=[[1,0],[0,1],[-1,0],[0,-1]];

// Clockwise outside, counterclockwise around holes. At a diagonal touch,
// turn right first so two separate corners never make a false bridge.
export function gridLoops(rows,accept=t=>t==='.'){
 const edges=new Map(),stride=Math.max(0,...rows.map(row=>row.length))+1;
 for(let y=0;y<rows.length;y++)for(let x=0;x<rows[y].length;x++){
  if(!accept(rows[y][x]))continue;
  for(const [d,[dx,dy]] of directions.entries()){
   if(rows[y-dx]?.[x+dy]!==undefined&&accept(rows[y-dx][x+dy]))continue;
   const v=(y+Number(d>=2))*stride+x+Number(d===1||d===2);
   edges.set(v*4+d,v+dx+dy*stride);
  }
 }
 const rings=[];
 for(const key of edges.keys()){
  const start=key>>2,points=[];
  let v=start,d=key&3;
  do{
   points.push([v%stride,Math.floor(v/stride)]);
   const i=v*4+d;
   v=edges.get(i);edges.delete(i);
   if(v===start)break;
   d=[(d+1)%4,d,(d+3)%4].find(turn=>edges.has(v*4+turn));
   if(d===undefined)throw Error('Open terrain contour');
  }while(v!==start);
  rings.push(points);
 }
 return rings;
}
