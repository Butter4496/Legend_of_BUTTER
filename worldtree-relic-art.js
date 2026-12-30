// The new treasure stays readable while the previous one answers its curse.
// Butter can keep walking through the whole exchange.
import {handoffMotion} from './worldtree-handoff.js?v=lantern406';
import {unit as clamp,out,flick,honey,wash} from './worldtree-effect-ink.js?v=ink368';
import {relic} from './worldtree-journey-world.js?v=gather341';

let lightSource,lightAtlas;
function litRelic(c,art,id,x,y,size,paint){
 if(lightSource!==art.treasures){
  lightSource=art.treasures;
  const mask=document.createElement('canvas');mask.width=lightSource.width;mask.height=lightSource.height;
  const ink=mask.getContext('2d');ink.drawImage(lightSource,0,0);ink.globalCompositeOperation='source-in';
  ink.fillStyle='#ffedb8';ink.fillRect(0,0,mask.width,mask.height);lightAtlas={treasures:mask};
 }
 for(const [dx,dy] of [[-1,0],[1,0],[0,-1],[0,1]])paint(c,lightAtlas,id,x+dx,y+dy,size);
 paint(c,art,id,x,y,size);
}
const handSize={staff:34,bow:23,sword:29,rope:20,shroud:17,crown:17};
function sourcePose(id,x,y,face,clock){
 const left=face==='left',back=face==='up';
 switch(id){
 case 'bow':return {x:x+1,y:y-23,size:27,depth:.52};
 case 'staff':return {x:x+(left?-10:10),y:y-(back?2:1),size:back?34:33};
 case 'sword':return {x:x+(left?-10:back?-12:12),y:y-8,size:28,angle:left?-.36:back?-.22:.12};
 case 'rope':return {x:x+(left?-9:9),y:y-(back?9:clock%4.7>2.4&&clock%4.7<3.25?10:8),size:20};
 case 'shroud':return {x:x-11,y:y-2,size:19};
 case 'crown':return {x:x+(left?-8:8),y:y-16,size:19};
 }
}
function paintPose(c,art,id,pose,paint){
 c.save();c.translate(pose.x,pose.y);
 if(pose.angle)c.rotate(pose.angle);
 if(pose.depth)c.scale(1,pose.depth);
 paint(c,art,id,0,0,pose.size);c.restore();
}
export function restingBow(c,art,x,y,paint){paintPose(c,art,'bow',sourcePose('bow',x,y),paint);}

// Two unfurling branches hold the gift for a beat. Leave the centre open
// and the speaker's face clear. The opening is static under reduced motion.
function sprigs(c,x,y,age,lower,quiet){
 const open=quiet?1:out((age-.17)/.37);
 if(!open||lower<=0)return;
 c.save();c.translate(x,y);c.globalAlpha*=clamp((age-.17)*8)*lower;
 const ring=(r,fill,edge,width)=>{
  c.beginPath();
  for(let i=0;i<40;i++){const a=i*Math.PI/20;c.lineTo(Math.cos(a)*r,Math.sin(a)*r);}
  c.closePath();wash(c,fill,edge,width);
 };
 ring(17.8*open,'#71344b37','#87454f85',1.6);
 ring(17.4*open,'#fff0b05e','#fff9d1',1.1);
 for(const side of [-1,1]){
  c.save();c.scale(side,1);c.rotate((1-open)*.47);
  const length=quiet?1:out((age-.25)/.32);
  c.beginPath();c.moveTo(3,17);c.lineTo(9,15);c.lineTo(14,11);c.lineTo(16,7);
  wash(c,null,'#874451',2);wash(c,null,'#ffdc86',1);
  for(const [xx,yy,angle] of [[10,15,.14],[14,12,-.47],[16,8,-1]]){
   c.save();c.translate(xx,yy);c.rotate(angle);c.scale(length,length);
   c.beginPath();c.moveTo(-1,0);c.lineTo(.8,-1.8);c.lineTo(3,-2.1);c.lineTo(6,-1.1);
   c.lineTo(4,1);c.lineTo(2,1.4);c.closePath();
   wash(c,'#ffe193','#8c5047',.8);c.restore();
  }
  c.restore();
 }
 const pulse=quiet?1:Math.sin(clamp((age-.22)/.98)*Math.PI);
 c.beginPath();c.moveTo(0,-23-2*pulse);c.lineTo(3.6,-18);c.lineTo(0,-13);c.lineTo(-3.6,-18);c.closePath();
 wash(c,'#ffce65','#97564a',.9);
 flick(c,0,-21,0,6,1.25,'#fffbe0');
 c.restore();
}

export function acquiredTreasure(c,art,event,hero,face,age,quiet,paint){
 const beat=handoffMotion(event,age);if(!beat)return;
 const {display,t,u}=beat,{id,from}=event;
 const origin=event.gather??hero,hand=(origin.x+.5)*32,feet=(origin.y+.88)*32;
 // The giver often stands one tile north: lifting the treasure straight up
 // would cover their face. Keep the exchange on the open side of Butter.
 const view=c.getTransform(),left=-view.e/view.a,right=(c.canvas.width-view.e)/view.a;
 let side=event.side??1;
 if(hand+side*66<left||hand+side*66>right)side=-side;
 const x=Math.max(left+30,Math.min(right-30,hand+side*36)),top=feet-38;
 const gripY=(hero.y+.88)*32-(id==='crown'?33:8);
 const gripX=(hero.x+.5)*32+(face==='right'||face==='up'?1:-1)*(id==='crown'?0:10);
 const lower=1-t,arc=quiet?0:Math.sin(u*Math.PI);
 if(display<.38){
  const start=from?sourcePose(id,(from.x+.5)*32,from.y*32+27,from.face,event.t):
   {x:hand+side*10,y:feet-5,size:handSize[id]};
  const v=display/.38,a=quiet?v:out(v),b=v*v*(3-2*v);
  const px=start.x+(x-start.x)*a;
  const py=start.y+(top-start.y)*b-(quiet?0:4*Math.sin(Math.PI*v));
  sprigs(c,x,top-14,display,lower,quiet);
  paintPose(c,art,id,{
   x:px+(gripX-px)*t,y:py+(gripY-py)*t-arc*4,
   size:(start.size+(32-start.size)*b)*lower+handSize[id]*t,
   angle:(start.angle||0)*(1-b)*lower,
   depth:(start.depth??1)+(1-(start.depth??1))*b
  },paint);
  return;
 }
 const answer=id!=='staff'&&display>.70;
 const closing=id==='crown'&&display>1.30;
 const time=display-(closing?1.30:.70),reveal=quiet?1:out(time/.27);
 const mainX=x+side*(answer?reveal*11:0);
 const movingY=top+(gripY-top)*t-arc*4-(quiet?0:2.3*Math.sin(clamp((display-.38)/.34)*Math.PI));
 const movingX=mainX+(gripX-mainX)*t;
 c.save();
 sprigs(c,x,top-14,display,lower*(answer?1-reveal:1),quiet);
 if(answer){
  const mate=closing?'staff':relic(id).remedy,xx=x-side*13,yy=top+(1-reveal)*12+1;
  c.save();c.globalAlpha*=Math.min(clamp(time/.14),lower);
  litRelic(c,art,mate,xx,yy,19,paint);
  const seal=clamp((time-.14)/.35);
  if(time>.14&&time<.72){
   const a=xx+side*4,b=mainX-side*6,h=top-4,z=a+(b-a)*seal;
   c.globalAlpha*=clamp((.72-time)/.28);
   c.beginPath();c.moveTo(a,h);c.lineTo(z,h-3*seal);wash(c,null,'#a95741',1.7);wash(c,null,honey[2],.86);
   flick(c,z,h-3*seal+1,0,-4,1.9,honey[2],honey[0],.68);
  }
  c.restore();
 }
 const size=handSize[id]+(32-handSize[id])*lower;
 // Follow the object, not the camera. The staff and blade lean as the
 // hand catches them, with no second equipped copy drawn behind the arc.
 c.translate(movingX,movingY);
 if(!quiet&&id!=='crown')c.rotate((id==='staff'?.52:id==='sword'?.78:.18)*t*(gripX<=(hero.x+.5)*32?-1:1));
 litRelic(c,art,id,0,0,size,paint);
 c.restore();
}
