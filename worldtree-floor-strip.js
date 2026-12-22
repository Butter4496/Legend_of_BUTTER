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

// The same scratch canvas can follow the player. Spend spare pixels on
// up to one extra tile along each axis so small steps need no new paint.
export function walkingView(scale,width,height,bytes){
 const tile=Math.ceil(scale*32),free=Math.max(0,bytes/4-width*height);
 const pad=width&&height?Math.min(tile,Math.floor(free/(width+height+tile))):0;
 return {scale,width,height,pad,w:floorWidth(width+pad,height+pad,bytes),h:height+pad};
}

// Keep the floor in a circular buffer. Old pixels never change position.
// A newly exposed edge overwrites the opposite edge. Each wrapped piece
// uses the same world origin, including the decoration outside the room.
function extend(view,b,dx,dy,paint){
 const {w,h,tx,ty}=view;
 view.x=(view.x+dx+w)%w;view.y=(view.y+dy+h)%h;
 for(let y=-view.y;y<h;y+=h)for(let x=-view.x;x<w;x+=w){
  const left=Math.max(x,0),top=Math.max(y,0),right=Math.min(x+w,w),bottom=Math.min(y+h,h);
  const x1=dx>0?Math.max(left,w-dx):left,x2=dx>0?right:Math.min(right,-dx);
  const y1=dy>0?Math.max(top,h-dy):top,y2=dy>0?bottom:Math.min(bottom,-dy);
  if(x1>=x2&&y1>=y2)continue;
  b.save();b.setTransform(1,0,0,1,0,0);b.beginPath();
  if(x1<x2)b.rect(x1-x,top-y,x2-x1,bottom-top);
  if(y1<y2)b.rect(left-x,y1-y,right-left,y2-y1);
  b.clip();paint(tx-x,ty-y);b.restore();
 }
}

// All offsets and crop sizes are whole backing pixels. The gutter goes
// ahead of the camera when it runs out, and stays put during reversals.
export function walkFloor(view,c,b,tx,ty,paint,reset){
 const {w,h,width,height,pad}=view;
 tx=Math.round(tx);ty=Math.round(ty);
 const origin=(p,last)=>reset?p+Math.floor(pad/2):p>last?p+pad:p<last-pad?p:last;
 const u=origin(tx,view.tx),v=origin(ty,view.ty);
 const dx=view.tx-u,dy=view.ty-v;
 view.tx=u;view.ty=v;
 if(reset||Math.abs(dx)>=w||Math.abs(dy)>=h){
  view.x=view.y=0;paint(u,v);
 }else if(dx||dy)extend(view,b,dx,dy,paint);

 // Present at most four unscaled pieces. A large desktop can retain a
 // partial view, so leave its freshly painted right margin untouched.
 const sx=(view.x+u-tx)%w,sy=(view.y+v-ty)%h,visible=Math.min(w,width);
 c.imageSmoothingEnabled=false;
 for(let y=-sy;y<height;y+=h)for(let x=-sx;x<visible;x+=w){
  const left=Math.max(0,x),top=Math.max(0,y);
  const pw=Math.min(visible,x+w)-left,ph=Math.min(height,y+h)-top;
  c.drawImage(b.canvas,left-x,top-y,pw,ph,left,top,pw,ph);
 }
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
