import {DIRECTIONS} from './worldtree-world.js?v=relic23';
// Royal windows and the optional gem room share one swept contact rule.
// Callers own their sockets, blockers, effects and persistent rewards.
export const LIGHT_SPEED=4.9;
export function advanceLightRay(ray,hero,face,focused,dt,speed=LIGHT_SPEED,setting=false){
 if(!ray.caught||!focused)ray.life+=dt;
 const [dx,dy]=DIRECTIONS[ray.face],distance=speed*dt;
 const along=(hero.x-ray.x)*dx+(hero.y-ray.y)*dy,across=Math.abs((hero.x-ray.x)*dy-(hero.y-ray.y)*dx);
 if(!ray.turned&&focused&&across<=.46&&along>=-.23&&along<=distance+.25){
  // Only a real, swept contact can sit in the jewel. Keep its incoming
  // heading until the player aims so lowering it lets the light pass.
  ray.x=hero.x;ray.y=hero.y;
  if(setting){ray.caught=true;return {caught:true};}
  delete ray.caught;ray.face=face;ray.turned=true;return {reflected:true};
 }
 if(ray.caught)delete ray.caught;
 const previousX=ray.x;ray.x+=dx*distance;ray.y+=dy*distance;
 return {reflected:false,previousX,cell:{x:Math.round(ray.x),y:Math.round(ray.y)}};
}
