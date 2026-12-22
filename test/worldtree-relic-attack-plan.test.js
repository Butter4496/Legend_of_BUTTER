import test from 'node:test';
import assert from 'node:assert/strict';
import {game,progress,tick,walk} from '../worldtree-journey.js';
import {SCENES,TREASURES} from '../worldtree-journey-world.js';
import {relicAttackPlan,relicWarningBounds,RELIC_BOSS_HP,SHOT_RADIUS} from '../worldtree-relic-attack-plan.js';
import {roomComposition,fitComposition,unobstructedFrame} from '../worldtree-framing.js';
import {duelClear} from '../worldtree-duel-view.js';

const ids=TREASURES.map(item=>item.id);
const local=id=>game({v:1,scene:'relic-'+id+'-boss',owned:ids,intro:3,p:{x:12,y:11}},{campaign:true});
function until(s,condition,seconds=5){
 const end=s.clock+seconds;
 while(!condition()&&s.clock<end)tick(s,.01);
 assert.ok(condition(),'expected phase by '+end);
}
function wait(s,seconds){const end=s.clock+seconds;while(s.clock<end)tick(s,Math.min(.01,end-s.clock));}
const close=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,a+' != '+b);

test('the golden lane is distinct at melee range, with both pink flanks and the aimed follow-up still live',()=>{
 const s=local('crown'),map=SCENES[s.scene],p={x:12,y:8};
 for(const hp of [2,5])for(const d of [.72,.76,.94,1,1.4,1.6,2,2.5,4])for(let n=0;n<24;n++){
  const a=n*Math.PI/12,attackAt={x:p.x+Math.cos(a)*d,y:p.y+Math.sin(a)*d};
  const {shots,followDelay}=relicAttackPlan(map,{id:'crown',attack:'gold',attackAt,p,hp});
  assert.equal(shots.length,hp===2?3:2);
  assert.equal(followDelay,hp===2?.48:.62);
  const [gold,...flanks]=shots;
  assert.ok(gold.gold);close(gold.vx,4.5*Math.cos(a));close(gold.vy,4.5*Math.sin(a));
  for(const [i,q] of flanks.entries()){
   close(Math.hypot(q.vx,q.vy),3.9);assert.equal(q.gold,false);
   const side=((attackAt.x-p.x)*q.vy-(attackAt.y-p.y)*q.vx)/3.9;
   assert.ok(side*(i?-1:1)>SHOT_RADIUS);
   if(d>=2.5)close(Math.abs(side),d*Math.sin(.30));
  }
 }
});

test('all six bosses commit their warning before release, retain its aim when Butter moves, and execute that same plan',()=>{
 for(const id of ids){
  const s=local(id),b=s.relicBoss;
  until(s,()=>b.phase==='wind');
  const plan=structuredClone(b.plan),target={...b.attackAt};
  assert.ok(b.until-b.since>=.7-1e-8,id);
  assert.ok(walk(s,'right'));wait(s,.21);
  assert.notDeepEqual(s.p,target,id);
  assert.deepEqual(b.plan,plan,id);
  until(s,()=>b.phase!=='wind');
  if(plan.dash)assert.deepEqual(b.move.to,plan.dash.to,id);
  else{
   assert.equal(b.shots.length,plan.shots.length,id);
   b.shots.forEach((shot,i)=>assert.deepEqual(shot,plan.shots[i],id));
   assert.equal(b.hazards.length,plan.hazards.length,id);
   b.hazards.forEach((hazard,i)=>{
    const predicted=plan.hazards[i];assert.deepEqual(hazard.at,predicted.at,id);
    close(hazard.start-hazard.created,predicted.wait);close(hazard.end-hazard.start,predicted.duration);
    assert.equal(hazard.radius,predicted.radius,id);assert.equal(hazard.kind,predicted.kind,id);
   });
  }
 }
});
test('a low-health threshold during wind-up cannot silently add projectiles to the announced volley',()=>{
 const s=local('bow'),b=s.relicBoss;
 until(s,()=>b.phase==='wind');
 const predicted=structuredClone(b.plan.shots);assert.equal(predicted.length,2);
 // Offline pressure fixture. The live encounter is not modified by a browser.
 b.hp=2;
 assert.equal(relicAttackPlan(SCENES[s.scene],b).shots.length,4);
 until(s,()=>b.phase!=='wind');
 assert.deepEqual(b.shots,predicted);
});
test('the warning uses the collision-stopped rush landing, not an unreachable player marker beyond a prop',()=>{
 const map=SCENES['relic-sword-boss'];
 const b={id:'sword',hp:8,p:{x:12,y:7},attackAt:{x:12,y:13},face:'down',attack:'rush',broken:0};
 const before=structuredClone(b),plan=relicAttackPlan({...map,props:[{x:12,y:9}]},b);
 assert.deepEqual(b,before);
 assert.ok(plan.dash.to.y<8.6);
 const [box]=relicWarningBounds(plan);
 close(box.bottom,plan.dash.to.y+.5+.7);
 assert.ok(box.bottom<b.attackAt.y);
});
test('cleave and campfire forecasts provide bounds including the actual player contact margin',()=>{
 const map=SCENES['relic-sword-boss'];
 for(const attack of ['cleave','campfire']){
  const b={id:'sword',hp:4,p:{x:12,y:8},attackAt:{x:12,y:10},face:'down',attack,broken:0};
  const plan=relicAttackPlan(map,b),boxes=relicWarningBounds(plan);
  assert.equal(plan.hazards.length,attack==='cleave'?6:1);
  plan.hazards.forEach((h,i)=>{
   const bounds=boxes[i],radius=h.radius+.18;
   close(bounds.left,h.at.x+.5-radius);close(bounds.bottom,h.at.y+.5+radius);
  });
  if(attack==='campfire')assert.deepEqual(plan.hazards[0].at,plan.leap.to);
 }
});
test('low-health attacks retain a readable preparation time and telegraph caches do not enter campaign saves',()=>{
 for(const id of ids){
  const s=local(id),b=s.relicBoss;b.hp=Math.floor(RELIC_BOSS_HP[id]/2);
  until(s,()=>b.phase==='wind');
  assert.ok(b.until-b.since>=.7-1e-8,id);
  const whole=progress(s);
  assert.equal(JSON.stringify(whole).includes('"plan"'),false);
  assert.deepEqual(progress(game(whole)),whole,id);
 }
});
test('portrait framing keeps actors visible without reserving or revealing future attack footprints',()=>{
 for(const id of ['sword','shroud']){
  const s=local(id),b=s.relicBoss;b.p={x:12,y:8};
  b.phase='wind';b.attack=id==='sword'?'cleave':'pounce';b.attackAt={x:12,y:11};b.face='down';
  b.plan=relicAttackPlan(SCENES[s.scene],b);
  if(id==='shroud')b.hazards.push({at:{x:12,y:10},radius:1.5,start:1,end:1.25});
  const composition=roomComposition(s,s.p);
  assert.ok(!composition.landmarks.some(m=>m.id==='relic-attack-warning'));
  assert.ok(!composition.landmarks.some(m=>m.id==='relic-warning'),'a future hazard has no visible landmark');
  const space=unobstructedFrame(360,640,{
   hud:{left:10,right:200,bottom:108,width:190},start:{left:279,right:350,bottom:58,width:71},
   pad:{left:10,right:146,top:488,bottom:630,width:136},thumb:{left:206,right:350,top:488,bottom:630,width:144}
  });
  const frame=fitComposition({tile:46,left:7,top:3},space,composition);
  assert.ok(duelClear(frame,space,composition,8,4),id);
  if(id==='shroud'){
   s.clock=1.1;
   assert.ok(roomComposition(s,s.p).landmarks.some(m=>m.id==='relic-warning'),'the actual active hazard stays in view');
  }
 }
});
