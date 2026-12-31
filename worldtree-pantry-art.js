// The same tied parcel sits on the sales stand, rises on purchase and
// appears in the journal. Its olive cloth distinguishes it from a treasure.
import {brush} from './worldtree-field-miniatures.js?v=petal334';
export function warmWrap(c,x,y,size=32){
 const k=size/32;c.save();c.translate(x,y);c.scale(k,k);
 const b=brush(c),ink='#624451';
 b.path('M-11-6Q-8-9-3-8H6Q12-8 13 0Q17 8 9 11Q0 13-10 11Q-16 10-14 2Z','#759272',ink,1.25);
 b.path('M-11-6Q-7-9 0-7L10-6L12 1Q11 6 5 6H-8Q-13 5-12 2Z','#b0c783');
 b.path('M-12 0Q-1 9 12 0M-10-5Q-8-1-6 0M10-4L7-1',null,'#fff0b7',1.5);
 b.path('M-9-5Q-5 1 4 5M7-5Q4 0-5 5',null,'#668766',1.25);
 b.path('M0-7Q-5-15-10-11Q-12-7-6-4L-4-3L-8 1Q-5 2-1-2L2-3L7 1L6-4Q13-7 10-11Q5-15 0-7Z','#ec8664',ink,1.1);
 b.path('M-8-10Q-6-11-4-9M7-10L4-8',null,'#ffd499',1.5);
 b.oval(0,-5,3.2,3.1,'#ffcd70',ink);b.oval(-.6,-6,1.35,1,'#fffee0');
 b.oval(8,6,1.5,1.25,'#fff0b7');c.restore();
}

// One milk roll for the bread cart, shop, note and reward.
export function milkBread(c,x,y,size){
 c.save();c.translate(x,y);c.scale(size/64,size/64);c.rotate(-.21);
 const oval=(x,y,a,b,fill,edge,width=2.35,angle=0)=>{
  c.beginPath();c.ellipse(x,y,a,b,angle,0,Math.PI*2);c.fillStyle=fill;c.fill();
  if(edge){c.strokeStyle=edge;c.lineWidth=width;c.stroke();}
 };
 oval(0,14,24,6,'#82443940');
 oval(0,0,25,19,'#e78a4c','#7d453c');
 oval(0,-3,22.7,15.6,'#ffc671');
 c.save();c.clip();
 for(let x=-13;x<=12;x+=12){
  oval(x,-10,3.4,11,'#da7847',null,1,.51);
  oval(x+1,-12,2.7,10,'#fff1b0',null,1,.51);
 }
 c.restore();
 oval(-14,-5,3.1,1.6,'#fff4bc',null,1,-.6);
 for(const [x,y] of [[12,2],[15,5],[10,6]])oval(x,y,1.1,1.8,'#fff1b5',null,1,.6);
 c.restore();
}
