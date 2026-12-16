import {brush} from './worldtree-field-miniatures.js?v=petal334';
import {rect,stroke,polygon,sideDoor} from './worldtree-fieldcraft-art.js?v=bloom337';
import {SENTRY} from './worldtree-sentry.js?v=foundry68';
const T=32,ink='#392944',brass='#fab349';
export function sentryUnder(c,s){
 if(s.scene!=='serviceHall')return;
 const x=12.5*T,y=7.7*T,on=!s.cleared.has(SENTRY);
 c.save();const b=brush(c);
 const feed='M'+x+' '+y+'V268Q400 282 416 282H581Q600 282 609 266L633 229Q640 218 652 218H688';
 b.path(feed,null,'#eed39f',10);b.path(feed,null,'#775762',8);
 b.path(feed,null,on?'#ba6650':'#66eaaa',4);
 for(const [a,v] of [[400,262],[426,282],[575,282],[659,218]]){
  b.oval(a,v,5,5,'#925452',ink,1.3);b.oval(a,v-1,3,3,on?brass:'#8ef6c1');
 }
 c.translate(x,y);
 const edge='#634359';
 b.oval(0,5,26,6,'#4c354952');
 b.box(-24,-6,48,15,6,'#736984',edge,1.04);
 b.box(-24,-8,48,14,6,'#b8b5c1',edge,1.02);
 b.box(-19,-5,38,9,4.5,'#544969',edge,.87);
 b.path('M-20 -4Q-19 -7 -14 -7H14Q20 -7 21 -4',null,'#f8e8cb',1.22);
 for(let i=-2;i<=2;i++)b.path('M'+(i*6-1.2)+' -3l2.4 5',null,'#897f9d',1.22);
 for(const d of [-1,1]){
  b.oval(d*22,0,4.65,5.3,'#b27268',edge,.97);
  b.oval(d*22,-.6,3.44,3.95,on?'#e9a952':'#6fd6ac',edge,.8);
  b.oval(d*22-.55,-1.8,1.65,1.45,on?'#fff4b6':'#d9f9cc');
 }
 c.restore();
}
export function sentryDoor(c,s,door,locked){
 if(!door.sentry&&door.to!=='serviceHall'&&s.scene!=='serviceHall')return false;
 const x=(door.x+.5)*T,y=(door.y+.77)*T;
 if(door.face==='left'||door.face==='right'){
  sideDoor(c,x,y,door.face,false,{floor:'#b3a283',edge:ink,stone:'#929986',shade:'#465651',light:'#d0bf9a'});
  if(locked){
   const down=s.events.findLast(e=>e.type==='foeDown'&&e.id===SENTRY),rise=down?Math.min(1,(s.clock-down.t)/.5):0,sign=door.face==='left'?-1:1;
   c.save();c.translate(x,y);c.scale(sign,1);c.beginPath();c.rect(-2,-29,23,41);c.clip();
   for(const a of [2,8,14]){stroke(c,[[a,-14-(a>>2)-rise*40],[a,8-(a>>1)-rise*40]],'#929986',3);}
   c.restore();
  }
  return true;
 }
 const down=s.events.findLast(e=>e.type==='foeDown'&&e.id===SENTRY),lift=down?Math.min(1,(s.clock-down.t)/.5):locked?0:1;
 rect(c,x-19,y-38,38,40,'#565953');rect(c,x-15,y-35,30,38,'#3e4a46');
 for(const d of [-1,1]){rect(c,x+d*18-2,y-37,4,40,'#a9a386');rect(c,x+d*18-1,y-36,1,38,'#d1c29b');}
 rect(c,x-22,y-40,44,5,'#897463');rect(c,x-21,y-40,42,1,'#cfac81');
 if(lift<1){
  c.save();c.beginPath();c.rect(x-15,y-35,30,38);c.clip();
  for(let i=0;i<5;i++)rect(c,x-15,y-33+i*7-lift*39,30,5,i%2?'#818b7c':'#737e73');c.restore();
 }else{rect(c,x-15,y+1,30,3,'#c5b38f');stroke(c,[[x-10,y+4],[x,y+2],[x+10,y+4]],'#958c72');}
 rect(c,x+21,y-23,6,8,ink);rect(c,x+22,y-22,4,5,locked?'#ce927d':'#bdd0a4');
 return true;
}
export function sentryPlaque(c,s,o,x,y){
 if(o.kind!=='sentryNotice')return false;
 rect(c,x-2,y-6,4,8,'#847157');rect(c,x-14,y-29,28,24,ink);rect(c,x-12,y-27,24,20,'#c4b38c');
 polygon(c,[[x-8,y-21],[x-5,y-24],[x-2,y-21],[x+1,y-24],[x+4,y-21],[x+4,y-17],[x-2,y-11],[x-8,y-17]],'#b77870');
 rect(c,x+8,y-23,2,7,'#685d52');rect(c,x+8,y-14,2,2,'#685d52');
 return true;
}
