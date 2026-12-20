// Only cache outlines that are painted as-is. Masks that are extended or
// clipped during animation need a private, mutable path. Keep the current
// paint, width and transform on the drawing context, never in the cache.
const outlines=new Map();
const limit=256;
export function paintPath(c,d,fill,stroke,width){
 let p=outlines.get(d);
 if(!p){
  p=new Path2D(d);
  // A few moving ornaments generate a new curve every frame. Bound both
  // their lifetimes and the amount of SVG text retained across the world.
  if(typeof d==='string'&&d.length<=512){
   if(outlines.size===limit)outlines.delete(outlines.keys().next().value);
   outlines.set(d,p);
  }
 }
 if(fill){c.fillStyle=fill;c.fill(p);}
 if(stroke){c.lineWidth=width;c.strokeStyle=stroke;c.stroke(p);}
}
