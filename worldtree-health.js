import {SENTRY} from './worldtree-sentry.js?v=foundry68';
export const BASE_HP=5;
export function maxHealth(s){
 const wins=s.dungeons?.cleared.size??0;
 const field=s.dungeons?['sluice-stone','mist-warden'].filter(id=>s.cleared?.has(id)).length:0;
 return BASE_HP+(s.cleared?.has(SENTRY)?1:0)+wins+field+(s.dungeons&&s.root?.defeated?1:0);
}
