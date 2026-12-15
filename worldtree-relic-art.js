// The new treasure stays readable while the previous one answers its curse.
// Butter can keep walking through the whole exchange.
import {corona} from './worldtree-reward-art.js?v=ink368';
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
export function acquiredTreasure(c,art,event,hero,face,age,quiet,paint){
 if(age<0||age>=2||event.stowed)return;
 const {id}=event,hand=(hero.x+.5)*32,feet=(hero.y+.88)*32;
 // The giver often stands one tile north: lifting the treasure straight up
 // would cover their face. Keep the exchange on the open side of Butter.
 const view=c.getTransform(),left=-view.e/view.a,right=(c.canvas.width-view.e)/view.a;
 let side=event.side??1;
 if(hand+side*76<left||hand+side*76>right)side=-side;
 const x=Math.max(left+30,Math.min(right-30,hand+side*41));
 const top=feet-42,gripY=feet-(id==='crown'?33:5);
 const gripX=hand+(face==='right'||face==='up'?1:-1)*(id==='crown'?0:11);
 const {from}=event;
 if(from&&age<.38){
  const start=sourcePose(id,(from.x+.5)*32,from.y*32+27,from.face,event.t),u=clamp(age/.38);
  // Move sideways first, then rise, clearing Butter's face on both sides of the stand.
  const a=quiet?u:out(u),b=u*u*(3-2*u);
  paintPose(c,art,id,{x:start.x+(x-start.x)*a,
   y:start.y+(top-start.y)*b-(quiet?0:4*Math.sin(Math.PI*u)),
   size:start.size+(32-start.size)*b,angle:(start.angle||0)*(1-b),depth:(start.depth??1)+(1-(start.depth??1))*b},paint);
  return;
 }
 const lower=clamp((2-age)/.28),lift=from?1:out(age/.34),height=Math.min(lift,lower);
 const answer=id!=='staff'&&age>.70;
 const closing=id==='crown'&&age>1.30;
 const time=age-(closing?1.30:.70),u=quiet?1:out(time/.27);
 const mainX=x+side*(answer?u*11:0);
 const movingX=gripX+(mainX-gripX)*out(height);
 const movingY=gripY+(top-gripY)*height-(quiet?0:3.5*Math.sin(clamp((age-.38)/.34)*Math.PI));
 c.save();
 corona(c,movingX,movingY-14,16,(age-.32)/.68,quiet);
 if(answer){
  const mate=closing?'staff':relic(id).remedy,xx=x-side*13,yy=top+(1-u)*12+1;
  c.save();c.globalAlpha*=Math.min(clamp(time/.14),lower);
  litRelic(c,art,mate,xx,yy,19,paint);
  // A single warm spark links the remedy to its treasure.
  const seal=clamp((time-.14)/.35);
  if(time>.14&&time<.72){
   const a=xx+side*4,b=mainX-side*6,h=top-4,z=a+(b-a)*seal;
   c.globalAlpha*=clamp((.72-time)/.28);
   c.beginPath();c.moveTo(a,h);c.lineTo(z,h-3*seal);wash(c,null,'#a95741',1.7);wash(c,null,honey[2],.86);
   flick(c,z,h-3*seal+1,0,-4,1.9,honey[2],honey[0],.68);
  }
  c.restore();
 }
 litRelic(c,art,id,movingX,movingY,handSize[id]+(32-handSize[id])*height,paint);
 c.restore();
}
