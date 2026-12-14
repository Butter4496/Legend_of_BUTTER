// Both offline packers share pose order and the same grip in every view.
import {hands,model01,extraCount,strokeBody,walkingPosture,walkingArms} from '../worldtree-butter-model.js';
const extra=process.argv.includes('--swing');
export const folder=extra?'arc351':'draw350';
export const layout={...model01,columns:extra?extraCount:model01.columns};
export const poses=(face,design)=>Array.from({length:layout.columns},(_,n)=>{
 const i=extra?model01.columns+n:n;
 const side=face==='left'||face==='right',walk=walkingPosture(side,i,design);
 return {...hands(face,i,design),body:strokeBody(i),walk,arms:walk&&walkingArms(side,face==='up',i,design)};
});
