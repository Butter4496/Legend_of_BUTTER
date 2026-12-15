import {DIRECTIONS} from './worldtree-world.js?v=relic23';
import {bossHitKind,bossScale} from './worldtree-boss-feedback.js?v=weave339';
import {strike,parry,settle,ember,honey,mint} from './worldtree-effect-ink.js?v=ink368';

export function bossImpact(c,e,age,quiet=false){
 const kind=bossHitKind(e),blocked=e.type==='relicDeflect'||e.type==='urosShield';
 if(!kind&&!blocked||age<0||age>=(blocked?.18:kind==='chip'?.21:.32))return;
 const scale=bossScale(e.id??(e.type==='urosHit'||e.type==='urosShield'?'uros':'staff'));
 const [dx,dy]=DIRECTIONS[e.face??'down'],cx=(e.at.x+.5)*32,feet=(e.at.y+.88)*32;
 const x=cx-dx*12,y=feet-14*scale-dy*7;
 if(blocked){parry(c,x,y,dx,dy,age/.18,quiet);return;}
 if(kind==='chip'){
  strike(c,x,y,dx,dy,age/.21,quiet,e.flank?honey:mint);
  return;
 }
 const strong=kind==='segment'||kind==='down'||e.power>1;
 if(age<.26)strike(c,x,y,dx,dy,age/.26,quiet,strong?ember:honey,strong);
 if(strong)settle(c,cx,feet,age/.32,quiet,21,ember);
}
