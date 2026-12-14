import {SWING_MASK} from './worldtree-swing-mask241.js?v=weapon241';
import {swingContours} from './worldtree-swing-contours.js?v=guard323';
import {drawActorFrame} from './worldtree-actor-ink.js?v=ground205';
import {facingColumn} from './worldtree-facing.js?v=turn11';

// Same existing whole attack cell for both weapons. Only the baked staff
// pixels are hidden for a sword; no new face, body, limb rig or pose sheet.
const sources=new WeakMap(),LIMIT=12;
const project=(p,l)=>[(p[0]-SWING_MASK.center)*l.unit/SWING_MASK.unit+l.center,(p[1]-SWING_MASK.foot)*l.unit/SWING_MASK.unit+l.foot];
// Match the blade to the steeper shaft beside the cheek on the front lift.
const frontLift={...SWING_MASK.cells['down:6'],tip:[62,79]};
function drawBody(c,sheet,cell,layout,garment){
 c.save();
 c.beginPath();c.rect(0,0,cell.width,cell.height);
 const k=layout.unit/SWING_MASK.unit;
 for(const [x,y,w,h]of cell.cut){const p=project([x,y],layout);c.rect(p[0],p[1],w*k,h*k);}
 c.clip('evenodd');
 c.drawImage(garment?.base??sheet,cell.sx,cell.sy,cell.width,cell.height,0,0,cell.width,cell.height);
 c.restore();
 // The staff contour overlaps a raised hood. Mask the native weapon first.
 if(garment)garment.paint(c,cell.face,cell.pose,true);
}
export function commonSwingCell(face,stage,layout){
 const pose=layout.staffFrames[stage],mark=face==='down'&&stage===0?frontLift:SWING_MASK.cells[face+':'+(6+stage)];
 return {face,pose,mark,cut:swingContours[face][stage],sx:pose*layout.cell,sy:(facingColumn[face]??0)*(layout.height??layout.cell),width:layout.cell,height:layout.height??layout.cell};
}
export function swingBodyLayer(sheet,layout,face,stage,garment){
 if(!globalThis.document?.createElement||!(sheet?.naturalWidth??sheet?.width)||sheet.complete===false)return null;
 let entries=sources.get(sheet);if(!entries){entries=new Map();sources.set(sheet,entries);}
 const key=[face,stage,layout.cell,layout.height,layout.unit,layout.center,layout.foot].join(':');
 const old=entries.get(key);if(old?.width&&old?.height){entries.delete(key);entries.set(key,old);return old;}
 try{
  const cell=commonSwingCell(face,stage,layout),canvas=document.createElement('canvas');canvas.width=cell.width;canvas.height=cell.height;
  const c=canvas.getContext('2d');if(!c)return null;c.imageSmoothingEnabled=false;
  drawBody(c,sheet,cell,layout,garment);
  while(entries.size>=LIMIT){const [id,old]=entries.entries().next().value;entries.delete(id);old.width=old.height=0;}
  entries.set(key,canvas);return canvas;
 }catch{return null;}
}
export function prepareSwingBody(art){
 if(!art.butterLayout?.staffFrames)return;
 for(const face of ['down','left','right','up'])for(let stage=0;stage<3;stage++)swingBodyLayer(art.butter,art.butterLayout,face,stage,art.garment);
}
function sword(c,art,mark,left,top,layout,size){
 const scale=size/layout.unit,grip=project(mark.grip,layout),dx=mark.tip[0]-mark.grip[0],dy=mark.tip[1]-mark.grip[1];
 c.save();c.translate(left+grip[0]*scale,top+grip[1]*scale);c.rotate(Math.atan2(dy,dx)-Math.atan2(-37,30));
 drawIfritBlade(c,art,size,18,40);c.restore();
}
// Both carry and attack sample the same blade at the same physical scale.
// Grip coordinates are relative to the 51 by 57 treasure crop.
export function drawIfritBlade(c,art,size,gripX,gripY){
 const k=(33/57)*(size/52),fine=art.studies?.naturalWidth===768,r=fine?2:1;
 c.imageSmoothingEnabled=true;c.imageSmoothingQuality='high';
 c.drawImage(fine?art.studies:art.treasures,133*r,3*r,51*r,57*r,-gripX*k,-gripY*k,51*k,57*k);
}
export function drawSwordSwing(c,art,x,feet,face,clock,options,stage){
 const layout=art.butterLayout,size=options.size??52;
 if(!layout?.staffFrames)return false;
 const cell=commonSwingCell(face,stage,layout),body=swingBodyLayer(art.butter,layout,face,stage,art.garment),scale=size/layout.unit;
 const left=Math.round(x-layout.center*scale),top=Math.round(feet-layout.foot*scale);
 c.save();if(options.hurt&&Math.floor(clock*12)%2)c.globalAlpha*=.6;
 const raised=stage===0&&face!=='up';
 // Angle the raised blade past the wider hood, keeping the same rear grip.
 const mark=art.garment&&face==='up'&&stage===0?{...cell.mark,tip:[19,105]}:cell.mark;
 if(!raised)sword(c,art,mark,left,top,layout,size);
 if(body)drawActorFrame(c,body,0,0,cell.width,cell.height,left,top,cell.width*scale,cell.height*scale,{clock,quiet:options.quiet,smooth:layout.smooth??false,seed:cell.pose+(facingColumn[face]??0)*7});
 else{
  // Allocation failure keeps exactly the same source body and weapon mask.
  // Clip the original cell directly; never load an alternate character.
  c.save();c.translate(left,top);c.scale(scale,scale);
  c.imageSmoothingEnabled=layout.smooth??false;
  drawBody(c,art.butter,cell,layout,art.garment);c.restore();
 }
 if(raised){
  // The raised blade passes in front of the hair, behind the upper hand.
  const palm=project([0,cell.mark.grip[1]-3],layout)[1];
  c.beginPath();c.rect(left,top,cell.width*scale,palm*scale);c.clip();
  sword(c,art,cell.mark,left,top,layout,size);
 }
 c.restore();return true;
}
