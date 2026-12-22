import {DIRECTIONS} from './worldtree-world.js?v=relic23';
import {bossFloor,bossOpen,remainingBossHealth} from './worldtree-boss-cycles.js?v=weave339';

// The two joins in the health strip belong to the actual health stops.
// A five-heart bar therefore divides at 1 and 3, an eight-heart bar at 2 and 5.
export function sealState(b,clock){
 if(!b?.hp||!b.duel)return '';
 if(b.phase==='reform')return 'reform';
 if(bossOpen(b,clock))return 'open';
 return remainingBossHealth(b)-bossFloor(b)<=.25?'sealed':'guard';
}
const sealWords={guard:'방어 중',sealed:'봉인',open:'빈틈',reform:'방어를 회복하는 중'};
export function showSeals(bar,b,clock,hp,total){
 const state=sealState(b,clock);
 if(bar.dataset.seal===state&&bar.getAttribute('aria-valuenow')===String(hp)&&bar.getAttribute('aria-valuemax')===String(total))return;
 if(bar.getAttribute('aria-valuemax')!==String(total)){
  bar.style.setProperty('--first-seal',Math.floor(total/3)*100/total+'%');
  bar.style.setProperty('--second-seal',Math.floor(total*2/3)*100/total+'%');
 }
 bar.dataset.seal=state;
 bar.setAttribute('aria-valuetext',total+'칸 중 '+hp+'칸'+(state?' · '+sealWords[state]:''));
}

// Whole original cells grow about their planted foot, in every pose. These
// presentation values never change collision, reach, damage or encounter clocks.
export const bossScale=id=>id==='uros'?1.3:1.5;
export const bossHitKind=e=>e.type==='guardHit'?'chip':e.type==='relicHit'||e.type==='urosHit'?e.down?'down':e.segment?'segment':'hit':null;
// A quick follow-up can arrive while the previous paint is still alive.
// The guard and its health strip must agree on the most recent outcome.
export const bossContact=e=>e.type==='relicDeflect'||e.type==='urosShield'||e.type==='recoverContact'&&e.boss||!!bossHitKind(e);
const riposte=e=>e.type==='guardHit'&&e.counter;
export const bossAudioCue=e=>riposte(e)?'reply':bossHitKind(e)??(e.type==='bossOpen'?'open':null);
export const bossHitPause=e=>riposte(e)?.052:({chip:.032,hit:.075,segment:.105,down:.135})[bossHitKind(e)]??0;
export function latestBossHit(s,id){
 return s.events.findLast(e=>bossHitKind(e)&&(e.id??(e.type==='urosHit'?'uros':null))===id&&s.clock>=e.t&&s.clock-e.t<.24);
}
export function bossFlinch(s,b,quiet=false){
 const e=latestBossHit(s,b.id??'uros'),age=e?s.clock-e.t:Infinity;
 const amount=quiet?0:(e?.type==='guardHit'?e.counter?4:2:e?.down?7:5)*Math.max(0,1-age/.19)**2;
 const [dx,dy]=DIRECTIONS[e?.face??'down'];
 return {x:amount?dx*amount:0,y:amount?dy*amount:0,flash:age<(quiet?.16:.065)?quiet?1.2:1.85:1};
}
export function bossPose(c,s,b,x,feet,quiet=false){
 const reaction=bossFlinch(s,b,quiet),scale=bossScale(b.id??'uros');
 c.translate(x+reaction.x,feet+reaction.y);c.scale(scale,scale);c.translate(-x,-feet);
 // Keep the actual skin, clothing and attack silhouette visible. A quarter
 // hit has its own mint mark, and doesn't light up the entire actor.
 if(!quiet&&reaction.flash>1&&latestBossHit(s,b.id??'uros')?.type!=='guardHit')c.filter='brightness(1.1)';
}
export function scaleBossBox(box,at,id){
 const scale=bossScale(id),x=at.x+.5,y=at.y+.88;
 return {...box,left:x+(box.left-x)*scale,right:x+(box.right-x)*scale,
  top:y+(box.top-y)*scale,bottom:y+(box.bottom-y)*scale};
}
// A brief directional camera kick, in CSS pixels. Reduced motion retains the
// contact effect and hit pause but has no camera movement or body translation.
export function bossCameraKick(s,quiet=false){
 const id=s.relicBoss?.id??(s.uros?'uros':null),e=id&&latestBossHit(s,id),age=e?s.clock-e.t:Infinity;
 if(quiet||age>=.17||!e.segment&&!e.down)return {x:0,y:0};
 const [dx,dy]=DIRECTIONS[e.face??'down'],u=age/.17;
 const amount=(e.down?1.25:.88)*(1-u)**2;
 return {x:-dx*amount,y:-dy*amount};
}
