// Frame the practice lanes from their starting and landing cells. Use
// one scale throughout each rally. No moving target can pull the camera.
const bound=(v,low,high)=>Math.max(low,Math.min(v,high));
export function practiceView(view,l,p,space){
 const {pad,thumb}=space.controls;
 const desktop=!pad?.width||!thumb;
 if(!space.score||desktop&&(!l.interrupt||l.cross))return view;
 const {width:w,height:h}=space.viewport,wide=w>h*1.25;
 let {tile,left,top}=view;
 const drone=l.interrupt,compact=w<=510&&h<=480;
 if(l.chain){
  // Both enemies can be behind the player. Keep the whole pack on
  // screen and hold the ground still through the two short steps.
  const small=compact&&h<=380;
  const roof=space.score.bottom+6,mid=!small&&wide&&thumb.left-pad.right>122;
  const bottom=small?h-88:mid?h-8:Math.min(thumb.top,pad.top)-6;
  const lo=mid?pad.right:0,hi=mid?thumb.left:w;
  const rows=l.bat?4:5.34;
  tile=Math.min(tile,Math.max(17,Math.min((bottom-roof)/rows,(hi-lo)/4.65)));
  const center=small?Math.max(w/2,pad.right+tile*1.48):(lo+hi)/2;
  left=l.x+1.5-center/tile;
  top=l.y+(l.bat?.65:.44)-(bottom+roof)/2/tile;
 }else if(l.id==='light'){
  // On a split phone the notch between two thumbs can be narrower than
  // one tile. Fit the whole court below the two status strips instead.
  if(compact){
   const roof=space.score.bottom+50;
   tile=Math.max(1,Math.min((w-20)/16.5,(h-roof-6)/13.5));
   left=l.x+.5-w/(2*tile);
   top=2.1-roof/tile;
  }else top=Math.min(top,4-(space.score.bottom+6)/tile);
 }else if(l.cross){
  // Fit the two attackers and their wind-ups in the strip between
  // the score and the thumb controls, even in a narrow split view.
  const ceiling=space.score.bottom+4,floor=pad.top-4;
  tile=Math.min(tile,(w-12)/8.8,Math.max(tile*.72,(floor-ceiling)/2.2));
  const y=Math.max(ceiling+1.19*tile,Math.min(h*.5,floor-.93*tile));
  left=p.x-w/(2*tile);top=p.y-y/tile;
 }else if(drone||l.move==='silk'){
  // Allow for the raider's helmet on the pass or the drone's
  // antenna in the yard. Keep Butter's feet clear of the stick.
  // The keyboard strip moves to the bottom in a narrow window. Frame
  // both the rotor warning and Butter on the free side of that strip.
  const below=desktop&&space.score.top>h/2;
  const ceiling=below?6:space.score.bottom+8;
  const bottom=below?space.score.top-6:desktop||wide||h<566?h-7:pad.top-5;
  const high=drone?5.84:6.49;
  const size=Math.min(tile,Math.max(tile*.75,(bottom-ceiling)/(drone?5.32:6.67)));
  const centre=(p.x+.5-left)*tile;
  const x=!desktop&&!wide&&h<566?Math.max(centre,pad.right+size*.65):centre;
  left=p.x+.5-x/size;
  top=Math.max(p.y+1.16-bottom/size,Math.min(top,high-ceiling/size));
  tile=size;
 }else{
  // The bridge spans five cells. Show both ends before the hook, and
  // let Butter cross the bridge instead of dragging the view with her.
  const bridge=l.move==='drive';
  const ceiling=space.score.bottom+(compact?6:h>=566||w>h&&h>=290?33:8);
  const middle=(p.y+.12-top)*tile;
  if(bridge){
   const lane=wide&&thumb.left-pad.right>tile*5.5;
   const lo=lane?pad.right+4:4;
   const hi=lane?thumb.left-4:compact&&space.swap?space.swap.left-4:w-4;
   tile=Math.min(tile,Math.max(12,(hi-lo)/6.4));
   left=l.x+3-(hi+lo)/2/tile+p.x-bound(p.x,l.x,l.x+2);
   const bottom=lane?h-8:pad.top-4;
   const y=bound(middle,ceiling+tile,bottom-.64*tile);
   top=p.y+.12-y/tile;
  }else{
   // Southwall's later return can land four rows below the dash. The
   // first target alone fits a much tighter crop than the whole rally.
   const lane=wide&&thumb.left-pad.right>=74;
   const lo=lane?pad.right:0,hi=lane?thumb.left:w;
   const floor=lane?h-6:pad.top-10;
   tile=Math.min(tile,Math.max(16,Math.min((w-8)/7.5,(floor-ceiling)/5.91,(hi-lo)/3.08)));
   const end=bound(w*(compact?.5:.54),Math.max(4.75*tile,lo+1.52*tile),Math.min(w-2.75*tile,hi-1.52*tile));
   const start=Math.max(lo+.76*tile,end-4*tile);
   const x=start+(end-start)*bound((p.x-l.x)/4,0,1);
   const y=bound(middle,ceiling+1.11*tile,floor-4.72*tile);
   left=p.x+.5-x/tile;
   top=p.y+.12-y/tile;
  }
 }
 return {tile,left,top};
}
