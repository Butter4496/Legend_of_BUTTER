// A polished river pebble in flight, on the ground and in the sling.
export function pebble(c,x,y,size=10){
 c.save();c.translate(x,y);c.scale(size/10,size/10);
 function spot(a,b,w,h,angle,color,stroke){
  c.beginPath();c.ellipse(a,b,w,h,angle,0,Math.PI*2);
  c.fillStyle=color;c.fill();
  if(stroke){c.lineWidth=1;c.strokeStyle=stroke;c.stroke();}
 }
 spot(0,0,4.65,3.95,-.23,'#726878','#554655');
 spot(-.34,-.78,4.01,2.95,-.25,'#acabb5');
 spot(-1.3,-1.52,2.68,1.61,-.43,'#e3daca');
 spot(-2,-2.2,1.15,.59,-.45,'#fff7d5');
 spot(2.38,1.3,1.05,.6,-.51,'#978aa3');
 c.restore();
}
export function pebblePile(c,x,feet){
 c.save();c.fillStyle='#60496747';c.beginPath();c.ellipse(x,feet+1,7.5,2.25,0,0,Math.PI*2);c.fill();c.restore();
 pebble(c,x+2.9,feet-3.4,8.7);pebble(c,x-2.95,feet-1.5,7.6);pebble(c,x+2.9,feet,5.4);
}
