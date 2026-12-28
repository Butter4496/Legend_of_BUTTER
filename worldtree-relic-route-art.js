import {brush} from './worldtree-field-miniatures.js?v=petal334';
import {watchingSeal} from './worldtree-expedition-art.js?v=grove367';
import {activationAge,lockClick} from './worldtree-device-art.js?v=ink368';

export function watchGallery(c,s,dev,open,quiet){
 const age=activationAge(s,dev.target),shut=open||s.worn;
 const rim='#3e4758',jewel=shut?'#b0f1d8':'#ffbb79';
 const t=!open?0:quiet?1:Math.max(0,Math.min(1,(age-.08)/.35));
 const slide=t*t*(3-2*t),y=dev.from.y*32+16;
 c.save();
 const b=brush(c);
 for(const p of dev.hazard){
  const x=p.x*32+16;
  if(p.x%2){
   c.save();c.translate(x,y);
   b.oval(0,0,13,10,shut?'#416b6b2e':'#ad53683b');
   watchingSeal(c,0,0,shut);
   c.restore();
  }else{
   c.save();c.translate(x,y);
   b.path('M-9 0Q0 -6 9 0Q0 6 -9 0Z',null,shut?'#588e80':'#99676a',.9);
   b.path('M0 -4L4 0L0 4L-4 0Z',jewel,rim,1);
   c.restore();
  }
 }
 // Twin latches at the crossing, well away from the traversable lane.
 for(const dy of [-19,15]){
  c.save();c.translate(12*32+16,y+dy);
  for(const sign of [-1,1]){
   c.save();c.scale(sign,1);
   b.box(.1+slide*11,-1.9,15-slide*11,4.2,1.2,'#d8a464',rim,.86);
   b.box(.1+slide*11,-1.6,14-slide*11,1.25,.5,'#ffe4a5');
   b.box(12.4,-4.2,4.8,8.4,1.5,'#928491',rim,1);
   b.oval(14.7,0,1.1,1.1,open?'#9dffce':'#ffe4ac');
   c.restore();
  }
  if(slide<.92){
   b.path('M0 -5L4 0L0 5L-4 0Z','#be725d',rim,.9);
   b.oval(0,0,1.6,1.6,'#ffe1a3');
  }
  c.restore();
 }
 if(open)lockClick(c,dev.target.x*32+16,y,age,quiet,true,12);
 c.restore();
}

// The tray, its fixed guides and the belaying ring share the same anchor
// as the collision tile. Leave the middle of the bridge clear for feet.
export function bellLift(c,s,dev,open,quiet){
 const age=activationAge(s,dev.target),t=!open?0:quiet?1:Math.min(1,age/.28);
 const up=1-(1-t)**3,drop=17*(1-up),rim='#593d50';
 const p=dev.hazard[0];
 c.save();c.translate(p.x*32+16,p.y*32+16);
 const b=brush(c);
 b.box(-16,-18,32,36,2,'#35283d',rim,1);
 b.box(-13,-17,26,34,1,'#231f34');
 for(const side of [-1,1]){
  b.box(side*14-2,-19,4,39,1.8,'#896578',rim,.84);
  b.box(side*14-1,-18,1.4,35,.7,'#e9b782');
 }
 c.save();c.beginPath();c.rect(-16,-17,32,35);c.clip();
 c.translate(0,drop);c.scale(.92+up*.08,.64+up*.36);
 b.box(-16,-15,32,32,3,'#69485b',rim,.9);
 for(let i=0;i<4;i++){
  const y=i*7-14;
  b.box(-15.5,y,31,6.6,1.6,i%2?'#bc805f':'#d2966c',rim,.9);
  b.box(-14.5,y+.4,29,1.2,.55,'#f6ca8e');
 }
 for(const y of [-13,12]){
  b.box(-16,y-2,32,4,1.5,'#a27b73',rim,.86);
  for(const x of [-12,12])b.oval(x,y,1.25,1.25,'#ffe09b',rim,.55);
 }
 if(!open){c.globalAlpha*=.46;b.box(-18,-16,36,32,1,'#38273e');}
 c.restore();
 // Counterweight slips down into its socket. Tie the small ring off
 // at the edge of the landing rather than leaving it in the walkway.
 c.translate(32,0);
 b.oval(0,5,12,5,'#5c344e4f');
 b.oval(0,2,10,4.8,open?'#89b9a0':'#835562',rim,1);
 c.save();c.translate(0,-7+9*up);c.scale(1-.34*up,1-.65*up);
 b.path('M-10 4Q-7 1 -7 -5Q-7 -14 0 -14Q7 -14 7 -5Q7 1 10 4Z','#c88551',rim,1.12);
 b.path('M-5 -4Q-5 -12 0 -12L-1 2H-6Z','#ffe0a1');
 b.box(-11,2,22,4,1.8,'#efb365',rim,1.04);
 b.oval(0,-14,5.4,6,'#75495a',rim,.96);
 b.oval(0,-14,4.7,5,null,'#ffdb8f',2.2);
 b.path('M-3 -17Q0 -20 3 -17',null,'#fff5c7',1.24);
 c.restore();
 if(open){
  b.path('M-12 -1Q-3 -4 3 1L10 5M-9 3L-5 -3',null,rim,2.8);
  b.path('M-12 -1Q-3 -4 3 1L10 5M-9 3L-5 -3',null,'#ffda95',1.32);
  lockClick(c,-32,1,age,quiet,true,12);
 }
 c.restore();
}
