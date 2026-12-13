export function nearestPoint(a,b,p){
 const dx=b.x-a.x,dy=b.y-a.y,len=dx*dx+dy*dy;
 const u=len?Math.max(0,Math.min(1,((p.x-a.x)*dx+(p.y-a.y)*dy)/len)):0;
 return {x:a.x+dx*u,y:a.y+dy*u};
}
