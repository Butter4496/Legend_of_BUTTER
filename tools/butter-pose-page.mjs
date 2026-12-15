// Both offline packers share pose order and the same grip in every view.
import {hands,model01,extraCount,strokeBody,walkingPosture,walkingArms,stepFrames,passStart,passCount,overhand} from '../worldtree-butter-model.js';
const extra=process.argv.includes('--swing'),steps=process.argv.includes('--steps'),passing=process.argv.includes('--passing');
export const folder=extra?'arc351':'draw350';
export const layout={...model01,columns:passing?passCount:steps?stepFrames.length:extra?extraCount:model01.columns};
export const rearPass=overhand.map(([pose,x,y,angle])=>({pose,x,y,angle,d:12,body:strokeBody(pose)}));
export const poses=(face,design)=>Array.from({length:layout.columns},(_,n)=>{
 const sample=steps?stepFrames[n]:null,i=sample?.pose??(passing?passStart+n:extra?model01.columns+n:n);
 const side=face==='left'||face==='right',walk=walkingPosture(side,i,design,sample);
 return {pose:i,...hands(face,i,design,sample),body:strokeBody(i),walk,arms:walk&&walkingArms(side,face==='up',i,design,sample)};
});
