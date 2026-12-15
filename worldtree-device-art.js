import {unit,out,mint,steel,honey,plum,glint,flick,wash,settle} from './worldtree-effect-ink.js?v=ink368';
import {STONE_SECONDS} from './worldtree-weight-motion.js?v=sluice82';

// A matched pair of pawls closes on the edge of the part. Brass means
// movement, jade means latched. The centre stays clear for feet or an emblem.
export function lockClick(c,x,y,age,quiet,latched=true,width=13){
 if(age<0||age>=.43)return;
 const u=age/.43,k=quiet?1:out(u/.34),r=width+6*(1-k),tone=latched?mint:honey;
 c.save();c.globalAlpha*=unit((1-u)*2.14);c.translate(x,y);
 for(const side of [-1,1]){
  c.save();c.scale(side,1);c.translate(r,0);
  c.beginPath();c.moveTo(1,-4.5);c.quadraticCurveTo(-3,0,1,4.5);
  c.lineTo(5,3);c.quadraticCurveTo(2,0,5,-3);c.closePath();
  wash(c,tone[1],tone[0],.88);
  c.beginPath();c.moveTo(1.4,-2.7);c.quadraticCurveTo(-.4,0,1.4,2.7);wash(c,null,tone[2],1.15);
  c.restore();
 }
 if(latched)glint(c,width+4,-6,quiet?3.1:2.2+2.7*Math.sin(Math.PI*unit(u*1.4)),honey,.14);
 c.restore();
}
// A short wedge of displaced material. The fragments settle locally.
export function chips(c,x,y,age,quiet,colors=steel){
 if(age<0||age>=.36)return;
 const u=age/.36,v=quiet?.5:out(u),h=quiet?4:Math.sin(Math.PI*u)*10;
 c.save();c.globalAlpha*=unit((1-u)*2.3);
 for(const side of [-1,1]){
  const px=x+side*(4+13*v),py=y+(quiet?0:u*4)-h*(side===1?.72:1);
  c.save();c.translate(px,py);c.rotate(side*v*.72);
  c.beginPath();c.moveTo(-3,.6);c.lineTo(-1,-2.8);c.lineTo(2,-2);
  c.quadraticCurveTo(3.2,-.5,3.5,2);c.lineTo(.5,2.3);c.closePath();
  wash(c,colors[1],colors[0],.85);
  flick(c,-1.2,-1,2,-.65,.54,colors[2]);c.restore();
 }
 c.restore();
}
// Trace the moving edge, then close the jaws only after the weight has
// reached its socket. The world and dungeon rails have different clocks.
export function slideContact(c,x,y,event,age,quiet,latched,seconds=STONE_SECONDS){
 if(age<0||age>=seconds+.43)return;
 if(age>=seconds){lockClick(c,x,y+4,age-seconds,quiet,latched,15);return;}
 const u=age/seconds,dx=Math.sign(event.at.x-event.from.x),dy=Math.sign(event.at.y-event.from.y);
 c.save();c.translate(x,y+5);c.rotate(Math.atan2(dy,dx));
 for(const side of [-1,1]){
  const reach=quiet?6:4+9*Math.sin(Math.PI*u);
  flick(c,-11,side*8,-reach,side*2,1.37,honey[2],honey[0],.72);
 }
 c.restore();
}
export function groundResponse(c,e,age,quiet){
 if(age<0||age>=.43||!e.at)return;
 const x=(e.at.x+.5)*32,y=(e.at.y+.5)*32;
 switch(e.type){
  case 'land':
   if(age<.29)settle(c,x,y+11,age/.29,quiet,15,mint);
   break;
  case 'clear':chips(c,x,y,age,quiet);break;
  case 'reveal':if(age<.4)settle(c,x,y+5,age/.4,quiet,16,plum);break;
  case 'plate':lockClick(c,x,y+7,age,quiet,false,15);break;
  case 'latch':case 'sluiceSeal':case 'dock':case 'shelfMoor':
   lockClick(c,x,y+5,age,quiet,true,16);break;
  case 'switch':lockClick(c,x,y-7,age-.16,quiet,false,11);break;
  case 'trace':lockClick(c,x,y,age,quiet,false,10);break;
 }
}
