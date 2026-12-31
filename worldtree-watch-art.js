import {milkBread} from './worldtree-pantry-art.js?v=crag76';
import {craft} from './worldtree-fieldcraft-art.js?v=bloom337';

// Picnic cloth below the feet, with an empty centre around the actual
// weapon contacts. Its border is the extent of this stationary exercise.
export function picnic(c,p){
 c.save();c.translate((p.x+.5)*32,(p.y+.88)*32);
 c.transform(1,0,0,.56,0,0);
 const box=(x,y,w,h,r,fill,edge)=>{
  c.beginPath();c.roundRect(x,y,w,h,r);c.fillStyle=fill;c.fill();
  if(edge){c.strokeStyle=edge;c.lineWidth=1.2;c.stroke();}
 };
 box(-24,-18,48,41,6,'#6b443c4d');
 box(-24,-21,48,41,6,'#ffebb7','#995941');
 c.save();c.clip();c.fillStyle='#dc65644d';
 for(let n=-24;n<22;n+=9){c.fillRect(n,-23,4.5,45);c.fillRect(-24,n,48,4.5);}
 c.restore();
 c.beginPath();c.setLineDash([3,2]);c.roundRect(-21.5,-18.5,43,36,4);
 c.lineWidth=1;c.strokeStyle='#b26150';c.stroke();
 c.restore();
}
export function breadStamp(canvas,art,kind='breadCart'){
 const c=canvas.getContext('2d');
 c.setTransform(1,0,0,1,0,0);c.clearRect(0,0,canvas.width,canvas.height);
 c.scale(canvas.width/64,canvas.height/64);
 if(kind==='bun')milkBread(c,32,34,64);else craft(c,art,kind,32,57,1.26);
}
