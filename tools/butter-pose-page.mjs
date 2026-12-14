// Both offline packers share pose order and the same grip in every view.
import {hands,model01,extraCount,strokeBody} from '../worldtree-butter-model.js';
const extra=process.argv.includes('--swing');
export const folder=extra?'arc351':'draw350';
export const layout={...model01,columns:extra?extraCount:model01.columns};
export const poses=(face,design)=>Array.from({length:layout.columns},(_,n)=>{
 const i=extra?model01.columns+n:n;
 return {...hands(face,i,design),body:strokeBody(i)};
});
