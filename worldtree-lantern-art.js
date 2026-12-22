import {gabiaStone} from './worldtree-cave.js?v=dungeons293';
import {glint,honey,flick,wash,oval} from './worldtree-effect-ink.js?v=ink368';
import {DARK_ROOMS,lanternRadius,lanternLit,lampLit,lightPolygon} from './worldtree-lantern.js?v=weave339';
const T=32,W=800,H=544;
function pool(c,map,at,r,strength,occlude=true){
 c.save();
 if(occlude){
  const outline=lightPolygon(map,at,r);c.beginPath();
  outline.forEach((p,i)=>i?c.lineTo(p.x*T,p.y*T):c.moveTo(p.x*T,p.y*T));c.closePath();c.clip();
 }
 const x=at.x*T,y=at.y*T,radius=r*T,g=c.createRadialGradient(x,y,radius*.12,x,y,radius);
 g.addColorStop(0,'rgba(0,0,0,'+strength+')');g.addColorStop(.48,'rgba(0,0,0,'+(strength*.95)+')');
 g.addColorStop(.75,'rgba(0,0,0,'+(strength*.56)+')');g.addColorStop(1,'rgba(0,0,0,0)');
 c.globalCompositeOperation='destination-out';c.fillStyle=g;c.fillRect(x-radius,y-radius,radius*2,radius*2);c.restore();
}
// The staff command and all fourteen standing lamps share the same glass,
// brass lip and wick. The centre of the glass is also the existing spark.
export function brassLantern(c,x,y,on,scale=1,flutter=0){
 const ink='#684752';
 c.save();c.translate(x,y);c.scale(scale,scale);
 oval(c,0,-6.9,1.95,2.15,null,ink,.95);
 // Tinted facets on the far side, warm reflection on the near side.
 c.beginPath();c.moveTo(-4.55,-4);c.quadraticCurveTo(-5.1,1,-3.75,5.4);
 c.lineTo(3.75,5.4);c.quadraticCurveTo(5.1,1,4.55,-4);c.closePath();
 wash(c,on?'#eca361':'#756378',ink,1);
 oval(c,-.2,.1,3.65,4.9,on?'#ffe69b':'#958b9a');
 if(on){
  c.beginPath();c.moveTo(.55+flutter,-3.9);
  c.bezierCurveTo(1.2,-.7,4,2.9,.1,4.1);
  c.bezierCurveTo(-3.9,3.5,-2.4,-.3,.55+flutter,-3.9);wash(c,'#fffde0');
 }else{
  oval(c,0,3.9,1.8,1.15,'#534356');
 }
 c.beginPath();c.moveTo(-2.8,-1.6);c.quadraticCurveTo(-3.25,-.6,-2.98,.35);
 wash(c,null,on?'#fffdee':'#e6d6be',.8);
 // Domed hood and flared foot echo the arched doorways in these rooms.
 c.beginPath();c.moveTo(-5.7,-3.9);c.quadraticCurveTo(-.3,-10,5.7,-3.9);
 c.quadraticCurveTo(6.5,-2.2,3.8,-2.55);c.quadraticCurveTo(0,-3,-3.8,-2.55);
 c.quadraticCurveTo(-6.5,-2.2,-5.7,-3.9);wash(c,'#c07f62',ink,.95);
 c.beginPath();c.moveTo(-4,4.3);c.quadraticCurveTo(0,5.2,4,4.3);
 c.bezierCurveTo(4.25,6.2,7.3,6.05,5.35,7.75);
 c.quadraticCurveTo(0,8.65,-5.35,7.75);c.bezierCurveTo(-7.3,6.05,-4.25,6.2,-4,4.3);
 wash(c,'#b7735b',ink,.95);
 c.beginPath();c.moveTo(-3,-4.4);c.quadraticCurveTo(-1.3,-6,.25,-5.75);
 c.moveTo(-3.65,5.95);c.quadraticCurveTo(-1.25,6.55,1.55,6.25);wash(c,null,'#ffdc93',1);
 c.restore();
}
export function lanternFixtures(c,s,quiet){
 const room=DARK_ROOMS[s.scene];if(!room)return [];
 // The entrance pool lights the existing stair; it has no standing sconce.
 return room.lamps.filter(lamp=>lamp.fixture!==false).map(lamp=>({y:Math.floor(lamp.y)+.01,paint:()=>{
  const x=Math.round(lamp.x*T),y=Math.round(lamp.y*T)-18;
  const on=lampLit(s,lamp);
  oval(c,x,y+12,7.8,1.95,'#422e4647');
  brassLantern(c,x,y+3.1,on,1.06,quiet?0:.4*Math.sin(x+s.clock*5));
  if(on){
   const spark=s.events.findLast(e=>e.type==='lampLit'&&e.id===lamp.id),age=spark?s.clock-spark.t:Infinity;
   if(age>=0&&age<.47){
    const u=age/.47;
    c.save();c.globalAlpha*=Math.min(1,(1-u)*2);
    glint(c,x,y-1,quiet?4:5.7-3.2*u,honey,.16);
    if(!quiet)for(const side of [-1,1])flick(c,x+side*4,y-u*6,side*2,-4,1.1,honey[2],honey[0],.8);
    c.restore();
   }
  }
 }}));
}
export function lanternLighting(){
 const base=document.createElement('canvas'),mask=document.createElement('canvas');
 base.width=mask.width=W;base.height=mask.height=H;
 const fixed=base.getContext('2d'),shade=mask.getContext('2d');
 let scene=null,stamp=null,terrain=null,state=null,brightness=0,lastClock=0,maskAt=null,maskLight=-1;
 return function draw(c,s,map,p,quiet){
  const room=DARK_ROOMS[s.scene];if(!room)return;
  const stone=gabiaStone(s);
  const lamps=(stone?stone.x+','+stone.y+'/':'')+room.lamps.map(lamp=>lampLit(s,lamp)?1:0).join('')+':'+lanternRadius(s);
  if(scene!==s.scene||stamp!==lamps||terrain!==map){
   scene=s.scene;stamp=lamps;terrain=map;maskAt=null;fixed.clearRect(0,0,W,H);fixed.fillStyle='rgba(13,20,31,.97)';fixed.fillRect(0,0,W,H);
   // A palm-sized pool allows the pale pebbles to read beyond the
   // lantern edge. Turning or dismounting invalidates this cached mask.
   if(stone)pool(fixed,map,{x:stone.x+.5,y:stone.y+.45},.84,.93,false);
   for(const lamp of room.lamps)if(lampLit(s,lamp))pool(fixed,map,lamp,lamp.r,.94,room.occlude!==false);
  }
  const on=lanternLit(s)?1:0;
  if(state!==s){state=s;brightness=on;lastClock=s.clock;}
  const elapsed=Math.max(0,Math.min(.1,s.clock-lastClock));lastClock=s.clock;
  brightness=quiet?on:brightness+Math.max(-elapsed*5,Math.min(elapsed*5,on-brightness));
  const at={x:p.x+.5,y:p.y+.45};
  // The light has no time animation once its fade settles. Reuse the complete
  // mask while standing; moving, fading or lighting a fixture rebuilds it at
  // the exact original position and brightness, without rounding the light.
  if(!maskAt||maskAt.x!==at.x||maskAt.y!==at.y||maskLight!==brightness){
   shade.clearRect(0,0,W,H);shade.drawImage(base,0,0);
   // Even with the lamp off, Butter and the immediate footing remain legible.
   pool(shade,map,at,1.28,.6+brightness*.36,false);
   if(brightness>0)pool(shade,map,at,lanternRadius(s),.99*brightness,room.occlude!==false);
   maskAt=at;maskLight=brightness;
  }
  c.drawImage(mask,0,0);
 };
}
