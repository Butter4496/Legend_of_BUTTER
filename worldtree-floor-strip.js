import {frameLight} from './worldtree-camera.js?v=lane336';

// Spend the bytes left by the current room, not a fixed fraction of the
// total. An oversized display can reuse part of a native-size view too.
export function floorWidth(width,height,bytes){
 return height>0?Math.max(0,Math.min(width,Math.floor(bytes/(4*height)))):0;
}

// Prepare only the stationary floor when standing at a mirror. Cover the
// possible camera travel to each pane, without drawing or aiming a ray.
// Coordinates and crop offsets are in integer backing pixels.
export function lightStrip(previous,view,space,panes,budget,active){
 const {width,height,tx,ty,scale,dpr}=view;
 if(previous&&previous.width===width&&previous.height===height&&previous.scale===scale&&previous.dpr===dpr){
  const dx=Math.round(previous.tx-tx),dy=Math.round(previous.ty-ty);
  if(dx>=-previous.leftGap&&dy>=0&&dx+width<=previous.w+previous.rightGap&&dy+height<=previous.h)return previous;
 }
 // No reallocations during the reflection, even on a low-memory display.
 if(active)return null;
 const tile=32*scale,columns=(space.right-space.left)*dpr/tile,rows=(space.bottom-space.top)*dpr/tile;
 const x=(space.left*dpr-tx)/tile,y=(space.top*dpr-ty)/tile;
 let left=0,right=0,top=0,bottom=0;
 for(const pane of panes){
  const {dx,dy}=frameLight([pane],x,y,columns,rows);
  left=Math.max(left,-dx);right=Math.max(right,dx);
  top=Math.max(top,-dy);bottom=Math.max(bottom,dy);
 }
 const pixels=n=>n>0?Math.ceil(n*tile)+2:0;
 const west=pixels(left),east=pixels(right),north=pixels(top);
 const h=height+north+pixels(bottom),full=width+west+east;
 if(width===full&&height===h)return null;
 // A wide pair of opposed sockets at high DPR can exceed the room budget.
 // Keep the common middle. Repaint only the thin edge that scrolls past it.
 const w=floorWidth(full,h,budget);
 if(w<width||w<full&&w-width<tile)return null;
 const leftGap=w===full?0:Math.round((full-w)*west/(west+east));
 return {...view,w,h,tx:tx+west-leftGap,ty:ty+north,leftGap,rightGap:full-w-leftGap};
}

// The short, single-axis impact camera movement exposes only a sliver
// of the edge. Extend that column or row instead of re-rasterizing a room.
export function moveArena(c,view,x,y){
 const {width:w,height:h}=view;
 c.imageSmoothingEnabled=false;
 c.drawImage(view,x,y);
 if(x)c.drawImage(view,x>0?0:w-1,0,1,h,x>0?0:w+x,0,Math.abs(x),h);
 if(y)c.drawImage(view,0,y>0?0:h-1,w,1,0,y>0?0:h+y,w,Math.abs(y));
}
