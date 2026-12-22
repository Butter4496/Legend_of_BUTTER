// The three elementals lend one hand at a time. The story flags already
// describe each encounter. Only the choice travels with a saved journey.
import {apostles} from './worldtree-apostles.js?v=cast396';
import {maxHealth} from './worldtree-health.js?v=dungeons293';

export const stoneLife=4;
export const spirits={
 naia:{name:apostles.naia.name,skill:'샘물 한 모금',effect:'연계로 쓰러뜨리면 체력 +1.',
  met:s=>s.water?.spring},
 gabia:{name:apostles.gabia.name,skill:'돌멩이 방패',effect:'연계 후 4초 안에 한 번 막아요.',
  met:s=>s.earth?.met},
 ifrit:{name:apostles.ifrit.name,skill:'꼬마 불씨',effect:'연계를 버틴 적에게 추가 피해 +1.',
  met:s=>s.owned.includes('sword')}
};
export function metSpirit(s,id){
 return !!(s.dungeons&&s.owned.includes('bow')&&typeof id==='string'&&Object.hasOwn(spirits,id)&&spirits[id].met(s));
}
export function packSpirit(s){
 return s.spirit&&metSpirit(s,s.spirit)?{spirit:s.spirit}:{};
}
export function chooseSpirit(s,id){
 if(s.watch||s.gauntlet||(s.spirit??null)===id||id!==null&&!metSpirit(s,id))return false;
 s.spirit=id;s.stoneWard=null;s.revision++;
 return true;
}
const ordinary=e=>e&&!e.warden&&!e.sentry&&!e.guardian;
const field=s=>s.spirit&&s.dungeons&&!s.gauntlet&&!s.watch&&!s.uros?.hp&&!s.relicBoss?.hp&&s.hp>0;
export const wardUp=s=>s.spirit==='gabia'&&s.stoneWard&&s.stoneWard.scene===s.scene&&s.clock<s.stoneWard.until;
function respond(s,action,at,from){
 s.events.push({type:'spirit',id:s.spirit,scene:s.scene,action,t:s.clock,at:{...at},from:{...from},life:1.06});
}
// Called after the regular defense checks, once per landed link. Tags live
// on the actual patrol member. Swapping the page never refreshes a target.
export function aidLink(s,e,at,power){
 if(!field(s)||!ordinary(e)||e.helped||!(power>0))return 0;
 const lethal=power>=e.hp;
 switch(s.spirit){
 case 'naia':
  if(!lethal||s.hp>=maxHealth(s))return 0;
  s.hp++;s.revision++;respond(s,'heal',at,s.p);break;
 case 'gabia':
  if(wardUp(s))return 0;
  s.stoneWard={scene:s.scene,start:s.clock,until:s.clock+stoneLife};
  respond(s,'guard',at,s.p);break;
 case 'ifrit':
  if(lethal)return 0;
  respond(s,'burn',at,s.p);break;
 default:return 0;
 }
 e.helped=true;
 return s.spirit==='ifrit'?1:0;
}
// A drone's paired barrels are one discharge. No blanket invulnerability:
// another enemy, boss, hazard or volley retains its own collision.
export function wardContact(s,e,hero,from,volley){
 if(volley?.stoneBlocked)return true;
 if(!wardUp(s)||!field(s)||!ordinary(e))return false;
 s.stoneWard=null;
 if(volley)volley.stoneBlocked=true;
 respond(s,'block',hero,from);
 return true;
}
