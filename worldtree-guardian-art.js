import {brush} from './worldtree-field-miniatures.js?v=petal334';
import {signal} from './worldtree-foe-awareness-art.js?v=field206';

// Trim attaches to each body, in world pixels. A shut ward fastens a red
// stone. Its two halves separate and expose a pale core on the first open
// frame. Only the short follow-through depends on reduced-motion settings.
const edge='#694557',gold='#f5bc73',gleam='#fff1b6';
function clasp(b,x,y,shut,r=2){
 b.oval(x,y,r+.85,r+.85,gold,edge,.85);
 b.oval(x,y,r,r,shut?'#bd4660':'#58bfa2',shut?'#963858':'#327677',.65);
 b.oval(x-.53,y-.7,r*.53,r*.45,shut?'#ffd4b6':'#edffcb');
}
const follow=(u,quiet)=>quiet||!(u>0&&u<.32)?0:Math.sin(u/.32*Math.PI);
export function stonePlates(c,x,feet,shut,u,quiet){
 c.save();c.translate(x,feet);
 const b=brush(c),spread=shut?15.5:22+follow(u,quiet)*2;
 for(const sign of [-1,1]){
  c.save();c.scale(sign,1);c.translate(spread,shut?-10:-4);c.rotate(shut?.13:.82);
  b.path('M-3 6Q-1 0 -5 -6L1 -10Q7 -8 7 -2Q8 3 6 7L1 9Z','#6e8087','#59455c',.9);
  b.path('M-3 5Q-1 0 -5 -6L1 -10Q4 -5 4 -2L2 5Z',shut?'#9ab3a9':'#b8d6ae');
  b.path('M-4 -5L1 -9L4 -4L0 -6Z','#e9deac');
  b.path('M-2 3Q4 2 7 4L6 6Q2 4 -2 5Z',gold,edge,.68);
  clasp(b,1,-1,shut,1.6);
  c.restore();
 }
 c.restore();
}
export function mistRibbon(c,x,feet,shut,u,quiet,fooled){
 c.save();c.translate(x,feet);
 const b=brush(c),tail=follow(u,quiet)*2;
 for(const sign of [-1,1]){
  c.save();c.scale(sign,1);
  if(shut){
   // A fitted sash dips under the mouth. Keep the flower and eyes free.
   b.path('M0 -4Q10 -4 14 -11Q17 -17 11 -22Q20 -20 18 -12Q16 -2 0 -1Z','#b1d4ce',edge,.85);
   b.path('M0 -3.4Q15 -3 16 -15',null,'#f4ecba',.76);
  }else{
   c.translate(17,-3);c.rotate(-.3-tail*.12);
   b.path('M-6 0Q4 -1 4 -8Q9 -5 9 -12Q12 -4 5 -1L6 2Q1 0 -4 3Z','#a5d6c2',edge,.8);
   b.path('M-2 1Q4 -2 5 -6',null,'#fff1bd',.85);
  }
  c.restore();
 }
 if(shut){
  c.translate(15,-10);c.rotate(-.38);
  b.path('M0 0C-7 -6 -8 1 -5 1Q-3 1 0 0C7 3 8 -5 5 -4Q2 -4 0 0L5 5L2 4L2 7Z',gold,edge,.86);
  b.path('M-5 -1Q-5 -2 -2 -1M3 -2L5 -3',null,gleam,.8);
  clasp(b,0,0,true,1.5);
 }
 c.restore();
 if(fooled)signal(c,x,feet-43,true);
}
export function sentryPlates(c,x,y,shut,u,quiet){
 c.save();c.translate(x,y);
 const b=brush(c),reach=shut?12:23+follow(u,quiet)*3;
 for(const sign of [-1,1]){
  c.save();c.scale(sign,1);c.translate(reach,1);c.rotate(shut?-.13:.47);
  b.path('M-3 -9Q3 -7 5 -4L5 7Q2 11 -4 10Q0 0 -3 -9Z','#77768c',edge,.85);
  b.path('M-2 -8Q2 -6 3 -4L2 4L-1 7Q0 0 -2 -8Z','#bec8c9');
  b.path('M-2 -8Q3 -7 4 -4L1 -4L-2 -6Z',gleam);
  b.path('M-1 -1L5 0L5 2L-1 1Z',shut?gold:'#99ebba',edge,.64);
  b.oval(2,6,1.2,1.2,gold,edge,.64);
  c.restore();
 }
 clasp(b,0,6.4,shut,shut?1.55:2.6);
 c.restore();
}
