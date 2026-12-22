import {DIRECTIONS} from './worldtree-world.js?v=relic23';

// Protection belongs to the struck actor. Same-weapon hits, pellets and bodies
// respect this beat; combat separately validates an ordinary melee link.
export const FOE_HURT_SECONDS=.42;
export const brakeProgress=age=>1-(1-Math.max(0,Math.min(1,age/.10)))**2;
export const SENTRY_HURT_SECONDS=.60;
export const foeInvulnerable=(e,time)=>e.hp>0&&time+1e-8<(e.hurtUntil??-Infinity);
// Only the actor and the point of light rise. The shadow, collision
// ray and loot remain on the original floor cell. Keep the last pose
// briefly when a knockout interrupts the jump.
export function jumpHeight(e,time){
 if(!e||e.kind!=='fork'&&e.kind!=='pumpkin')return 0;
 if(e.phase==='gone')return e.hitLift?e.hitLift*Math.max(0,1-((time-e.hurtAt)/.18)**2):0;
 if(e.phase!=='strike'||!(e.until>e.since))return 0;
 const u=Math.min(1,Math.max(0,(time-e.since)/(e.until-e.since)));
 if(e.kind==='fork')return u<.73?Math.sin(u/.73*Math.PI)*20:0;
 return Math.abs(Math.sin(u*2*Math.PI))*14;
}
// Above Butter, aim at the visible top of a jumper about to disappear
// behind the hair. Limit the offset to the actor's upper half.
export function jumpContact(e,time,at,from){
 const lift=jumpHeight(e,time);
 if(lift<1e-6||!at||!from)return lift;
 const width=Math.abs(at.x-from.x)*32;
 const overlap=32+(at.y-from.y)*32-lift-width;
 // Fade out as the target lands or passes to the foreground.
 const weight=Math.max(0,Math.min(1,lift/4,1+(from.y-at.y)*2));
 return lift+Math.min(17,Math.max(0,overlap))*weight;
}
export function contactLift(foes,id,time){
 return foes?.find(e=>e.id===id&&e.hurtAt===time)?.hitLift??0;
}
export function markFoeHurt(e,time,at,from){
 if(e.kind==='fork'||e.kind==='pumpkin')e.hitLift=jumpContact(e,time,at,from);
 e.hurtAt=time;e.hurtUntil=time+(e.sentry?SENTRY_HURT_SECONDS:FOE_HURT_SECONDS);
}
export function foeHitAlpha(e,time,quiet=false){
 if(!foeInvulnerable(e,time))return 1;
 const age=time-e.hurtAt;
 // Keep the first flinch legible. Reduced motion uses steady translucency
 // instead of blinking, for the same protection period and simulation clocks.
 return age<.06?1:quiet?.65:Math.floor((age-.06)/.06)%2?1:.45;
}
// Small field actors share tiles with Butter's weapon and with the loot
// they leave behind. Keep their silhouette distinct from the defeat fade.
export function fieldHitAlpha(e,time,quiet=false){
 if(!foeInvulnerable(e,time))return 1;
 const age=time-e.hurtAt;
 return quiet?.93:1-.17*Math.max(0,1-Math.abs(age-.1)/.1);
}
export function foeHitRecoil(e,time,quiet=false){
 // Flying drones keep their body aligned with the real barrel and aim line.
 const age=time-(e.hurtAt??-Infinity),amount=quiet||e.kind==='drone'||age<0?0:6*Math.max(0,1-age/.18);
 const [dx,dy]=DIRECTIONS[e.hitFace??'down'];
 return {x:dx*amount,y:dy*amount};
}
