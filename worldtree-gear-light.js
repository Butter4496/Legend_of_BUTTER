import {unit,out,flick,wash,glint,oval,honey,steel,mint,plum,rose} from './worldtree-effect-ink.js?v=ink368';

// Use an actual illumination event. An owned, unequipped staff doesn't
// connect arbitrary treasure chests or a different wing's receiver.
export function staffCue(s,room){
 let toggle;
 for(let i=s.events.length-1;i>=0;i--){
  const e=s.events[i],age=s.clock-e.t;
  if(age<0||age>=.36)continue;
  if(e.type==='lantern'&&!toggle)toggle={age,on:e.on};
  let dy;
  if(e.type==='flowerTest')dy=2;
  else if(e.type==='fireflower')dy=-6;
  else if(e.type==='rootSource')dy=-16;
  else if(e.type==='relicSpark'&&!e.at.kind&&[room?.device,room?.relay,room?.passage].some(
   d=>d?.tool==='staff'&&d.target.x===e.at.x&&d.target.y===e.at.y))dy=-4;
  else continue;
  return {age,on:true,target:[(e.at.x+.5)*32,(e.at.y+.5)*32+dy]};
 }
 return toggle;
}
// The same local transform as the two-handed item, independent of DPR,
// facing, four walk cells and the optional high-resolution study sheet.
export function staffPoint(frame,layout,hand,angle){
 const length=(hand.d?33:27)*1.94;
 return [frame.left+(hand.x+Math.sin(angle)*length)*frame.width/layout.cell,
         frame.top+(hand.y-Math.cos(angle)*length)*frame.height/layout.height];
}
export function staffLight(c,origin,cue,heroX,feet,quiet){
 const {age,target,on}=cue;
 if(age<0||age>=.36)return;
 const u=age/.36,[x,y]=origin,r=quiet?4:2.8+2.9*Math.sin(Math.PI*u);
 c.save();c.globalAlpha*=unit((1-u)*2.2);
 // Keep the handoff behind the portrait even at a same-tile practice bud.
 c.beginPath();c.rect(heroX-200,feet-200,400,400);
 c.moveTo(heroX+15,feet-26);c.ellipse(heroX,feet-26,15,12,0,0,Math.PI*2);c.clip('evenodd');
 if(target&&age<.24){
  const [tx,ty]=target,dx=tx-x,dy=ty-y,v=quiet?.5:out(age/.24);
  const cx=x+dx*.5+Math.sign(x-heroX)*4,cy=y+dy*.5-7;
  const ax=x+(cx-x)*v,ay=y+(cy-y)*v,bx=cx+(tx-cx)*v,by=cy+(ty-cy)*v;
  const px=ax+(bx-ax)*v,py=ay+(by-ay)*v;
  c.save();c.globalAlpha*=unit((.24-age)*10);
  c.beginPath();c.moveTo(px,py);c.quadraticCurveTo(bx,by,tx,ty);
  wash(c,null,'#995149',2.98);wash(c,null,honey[2],1.5);
  glint(c,px,py,r,honey,.21);
  c.restore();
 }
 if(on){
  glint(c,x,y,r,honey,.15);
  if(!target)for(const sign of [-1,1])flick(c,x+sign*6,y-4,sign*3,-4,1.26,honey[2],honey[0],.76);
 }else{
  // The last ember folds into the staff when the light goes out.
  const k=quiet?.6:1-out(u);
  for(const sign of [-1,1])flick(c,x+sign*(3+6*k),y-5*k,-sign*3,2,1.36,steel[1],steel[0],.75);
 }
 c.restore();
}
export function petalPair(c,x,y,age,quiet,wide=false){
 if(age<0||age>=.59)return;
 const u=age/.59,s=quiet?.5:out(u*.95),t=quiet?0:Math.sin(Math.PI*u);
 c.save();c.globalAlpha*=unit((1-u)*2.6);
 for(const side of [-1,1]){
  c.save();c.translate(x+side*((wide?15:8)+s*11),y-2-t*(side===1?8:12));
  c.rotate(side*(.18+s*1.13));
  c.beginPath();c.moveTo(0,3.5);
  c.bezierCurveTo(-5,1,-4,-6,0,-4);
  c.bezierCurveTo(3,-6,5,0,0,3.5);c.closePath();
  wash(c,'#ffdf8e','#994e51',.84);
  flick(c,0,.9,-1,-4,.82,'#fff9cb');c.restore();
 }
 if(!wide)glint(c,x+3,y-5,quiet?3.5:5-2*u,honey,.22);
 c.restore();
}
export function veilFold(c,x,y,age,quiet,on){
 if(age<0||age>=.41)return;
 const u=age/.41,k=quiet?.64:out(u/.8),fold=on?k:1-k;
 c.save();c.translate(x,y);c.globalAlpha*=unit((1-u)*2.5);
 for(const side of [-1,1]){
  c.save();c.scale(side,1);
  const a=23-16*fold,h=on?6*fold:8*k;
  c.beginPath();c.moveTo(a,3);c.quadraticCurveTo(17,4,22,-9-h);
  c.quadraticCurveTo(25,4,a,6.7);c.closePath();wash(c,'#9c6899',plum[0],.9);
  c.beginPath();c.moveTo(a+1,4.8);c.quadraticCurveTo(18,4,21,-3-h*.6);wash(c,null,plum[2],1);
  c.restore();
 }
 if(on)glint(c,0,3,quiet?3:2+k*2,mint);
 c.restore();
}
export function exposedEye(c,x,y,age,quiet){
 if(age<0||age>=.52)return;
 const u=age/.52,h=quiet?4:3+3*Math.sin(Math.PI*unit(u*1.8));
 c.save();c.globalAlpha*=unit((1-u)*2.5);
 c.beginPath();c.moveTo(x-11,y);c.quadraticCurveTo(x,y-2*h,x+11,y);
 c.quadraticCurveTo(x,y+2*h,x-11,y);c.closePath();wash(c,rose[2],rose[0],1.16);
 oval(c,x,y,2.25,h*.74,rose[1],rose[0],.86);
 for(const sign of [-1,1])flick(c,x+sign*8,y-5,sign*3,-4,1.3,rose[1],rose[0],.8);
 c.restore();
}
