import {actionSteps} from './worldtree-action-cels.js?v=foot386';
import {model01,swingSteps} from './worldtree-butter-model.js?v=bounce356';
import {facingColumn} from './worldtree-facing.js?v=turn11';

// Decode the one visible whole cel. Every moving drawing is baked against
// its own planted pose. No limbs, offsets or transforms are inferred here.
// Only the unchanged rectangle outside the delta is shared with that pose.
const cache=new WeakMap();
export function advancingCel(art,page,face,pose,frame,layout,phase){
 const action=page==='action',steps=action?art.actionSteps:art.swingSteps;
 if(!steps)return null;
 const {poses,phases,x,y,width:w,height:h}=action?actionSteps:swingSteps;
 const col=poses.indexOf(pose),row=facingColumn[face],{cell,height}=model01;
 if(col<0||!globalThis.document?.createElement)return null;
 const n=Math.floor(phase*phases/4+.5)%phases;
 const strip=row*phases+n,key=(action?4*swingSteps.phases*swingSteps.poses.length:0)+strip*poses.length+col;
 let entry=cache.get(art);
 if(!entry?.c.canvas.width||!entry.c.canvas.height){
  const surface=document.createElement('canvas');surface.width=cell;surface.height=height;
  const c=surface.getContext('2d');if(!c)return null;
  entry={c};cache.set(art,entry);
 }
 const source=(art.garment?.source??art)[page],{c}=entry;
 if(entry.key!==key||entry.source!==source||entry.steps!==steps){
  c.clearRect(0,0,cell,height);
  const paint=()=>{
   c.drawImage(source,frame.pose*cell,(layout.sourceRow??row)*height,cell,height,0,0,cell,height);
   c.clearRect(x,y,w,h);
   c.drawImage(steps,col*w,strip*h,w,h,x,y,w,h);
  };
  if(art.garment)art.garment.dressStep(c,face,pose,paint);else paint();
  entry.key=key;entry.source=source;entry.steps=steps;
 }
 // One reusable surface needs a per-cel outline cache key.
 frame.swingStep=key;
 return c.canvas;
}
