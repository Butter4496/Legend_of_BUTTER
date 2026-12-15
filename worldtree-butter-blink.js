import {walkingPosture,stepFrames} from './worldtree-butter-model.js?v=bounce356';
// A blink follows game time, even across step changes. Never consume game RNG.
const closures=[1.54,3.66,6.97,9.61,13.28];
export function butterBlinks(clock){
 const t=clock%15.9;
 return closures.some(start=>t>=start&&t<start+.15);
}

// The idle blink already has the correct eyelids, skin and lashes. Register
// just that strip to the head in a full walking cel, including hooded sheets.
// Keep the short base page. The long step sheet gets just the requested
// cel, so a blink during combat never paints three directions x 18 poses.
const pages=new WeakMap();
export function blinkingSteps(sheet,{cell,height,design},idle=sheet,index,facing){
 if(!globalThis.document?.createElement||cell!==168||height!==256)return null;
 const extra=sheet!==idle;
 if(extra&&(!stepFrames[index]||!(facing>=0&&facing<3)))return null;
 const key=extra?facing*stepFrames.length+index:0;
 let cache=pages.get(sheet);
 if(!cache||cache.idle!==idle){
  cache={idle,tiles:[]};
  pages.set(sheet,cache);
 }
 const page=cache.tiles[key];
 const columns=extra?1:4,rows=extra?1:3;
 if(page?.width===columns*cell&&page.height===rows*height)return page;
 const out=document.createElement('canvas');
 out.width=columns*cell;out.height=rows*height;
 const c=out.getContext('2d');
 if(!c)return null;
 for(let r=0;r<rows;r++){
  const row=extra?facing:r;
  const side=row!==0,flip=row===2;
  // Bounds in the left or front cel, before the whole-pose mirror.
  const [x,y,w,h]=design==='G'?(side?[71,115,14,16]:[67,114,35,16]):
   design==='K'?(side?[66,118,29,17]:[65,118,38,17]):
   side?[44,123,36,14]:[64,123,40,14];
  for(let col=0;col<columns;col++){
   const i=extra?index:col;
   const sample=extra?stepFrames[i]:null;
   const step=[1,0,-1,0][i],pivot=design?150:130;
   const {x:lean,y:lift,tilt}=walkingPosture(side,sample?.pose??i+2,design,sample)??{
    x:side?0:step*1.5,y:step?0:-2,tilt:step*(side?.02:.006)
   };
   const sx=flip?cell-x-w:x;
   c.save();
   c.translate(col*cell,r*height);
   c.drawImage(sheet,(extra?i:i+2)*cell,row*height,cell,height,0,0,cell,height);
   c.translate(84+(flip?-lean:lean),pivot+lift);
   c.rotate(flip?-tilt:tilt);
   c.drawImage(idle,cell+sx,row*height+y,w,h,sx-84,y-pivot,w,h);
   c.restore();
  }
 }
 cache.tiles[key]=out;
 return out;
}
