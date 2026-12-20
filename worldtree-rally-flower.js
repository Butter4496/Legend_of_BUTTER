import {DIRECTIONS} from './worldtree-world.js?v=relic23';
import {unit,oval,wash,glint,honey} from './worldtree-effect-ink.js?v=ink368';

// The pin on the acorn, the tips of the dash and the notebook share one
// tiny ornament. Keep the mint/reddish danger colours on targets intact.
export const tints=[null,
 ['#406258','#76b798','#d0f4be','#ffce69'],
 ['#84415a','#ee8a91','#ffe0c3','#ffd562'],
 ['#885036','#f1a239','#fff49f','#fff7d6']
];
export function blossom(c,look,x,y,r,angle=0){
 const [ink,deep,pale,heart]=tints[look];
 c.save();c.translate(x,y);c.rotate(angle);c.scale(r/8,r/8);
 if(look===1){
  for(const sign of [-1,1]){
   c.save();c.scale(sign,1);c.rotate(sign===1?-.29:.34);
   c.beginPath();c.moveTo(0,3);c.bezierCurveTo(-.8,-2,2,-4.8,8.6,-4.6);
   c.bezierCurveTo(6.8,1.6,5.5,3.6,0,3);wash(c,deep,ink,1.3);
   c.beginPath();c.moveTo(.3,2.3);c.quadraticCurveTo(2.8,-1.1,5.3,-2);wash(c,null,pale,1.2);
   c.restore();
  }
 }else{
  c.beginPath();c.moveTo(-2.22,-2.92);
  for(let j=0;j<5;j++){
   if(look===3){
    c.quadraticCurveTo(-1.5,-4.2,-.75,-7.55);
    c.quadraticCurveTo(0,-9.35,.79,-7.48);
    c.quadraticCurveTo(1.67,-4.19,2.22,-2.92);
   }else{
    c.bezierCurveTo(-4.99,-6.7,-1.88,-9.45,0,-7.38);
    c.bezierCurveTo(2.28,-9.32,4.8,-6.22,2.22,-2.92);
   }
   c.rotate(2*Math.PI/5);
  }
  c.closePath();wash(c,pale,ink,1.18);
  for(let i=0;i<5;i++){
   oval(c,0,-3.4,1.2,look===3?2.35:1.72,deep);
   c.rotate(2*Math.PI/5);
  }
 }
 const cy=look===1?3:0;
 oval(c,0,cy,2.58,2.58,heart,ink,1);
 oval(c,-.72,cy-.82,.83,.78,'#fffcef');
 c.restore();
}

// Replace the existing rush streaks. No additional emitter or simulation.
// The small flower follows the wake, never the face or the landing tile.
export function petalRush(c,x,y,face,phase,quiet,look){
 const [dx,dy]=DIRECTIONS[face],u=unit(phase);
 const [edge,mid,tip]=tints[look];
 const k=quiet?.6:Math.sin(u*Math.PI),len=quiet?24:23+k*23;
 c.save();c.translate(x,y-10);c.rotate(Math.atan2(dy,dx));
 c.globalAlpha*=quiet?.68:.93;
 for(const sign of [-1,1]){
  const end=sign>0?-len:-len*.82;
  c.save();c.scale(1,sign);
  c.beginPath();c.moveTo(-4,3);
  c.bezierCurveTo(-17,13,end*.77,6,end,10);
  c.quadraticCurveTo(end*.55,16,-8,9);c.closePath();
  wash(c,mid,edge,.82);
  c.beginPath();c.moveTo(-7,5);c.quadraticCurveTo(-16,10,end*.9,10);
  c.quadraticCurveTo(-16,12,-7,7);wash(c,tip);
  c.restore();
 }
 if(!quiet){
  blossom(c,look,-len+1,10+k,4.25+2.15*k,-.63+u*2);
  if(look===3)glint(c,-len*.8,-10,4.8*k,honey,.35);
 }
 c.restore();
}
