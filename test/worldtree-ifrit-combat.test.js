import test from 'node:test';
import assert from 'node:assert/strict';
import {game,tick,walk,progress,blocked} from '../worldtree-journey.js';
import {SCENES,TREASURES} from '../worldtree-journey-world.js';
import {relicBossAction,relicBossPosition} from '../worldtree-relic-bosses.js';
import {relicAttackPlan,relicHazardRadius} from '../worldtree-relic-attack-plan.js';
import {ifritCombatPose,ifritElevation} from '../worldtree-ifrit-art.js';
import {sceneSheets} from '../worldtree-art-library.js';
import {roomComposition,fitComposition,unobstructedFrame} from '../worldtree-framing.js';
import {duelClear} from '../worldtree-duel-view.js';
const ids=TREASURES.map(x=>x.id);
const local=()=>game({v:1,scene:'relic-sword-boss',owned:ids,intro:3,p:{x:12,y:11}},{campaign:true});
function until(s,f,seconds=6){for(let i=0;i<Math.ceil(seconds/.01)&&!f();i++)tick(s,.01);assert.ok(f());}
function wait(s,seconds){for(let t=0;t<seconds-1e-8;t+=.01)tick(s,Math.min(.01,seconds-t));}

test('Ifrit prepares his complete armed atlas only for his uncleared fight and all directions use the same pose clock',()=>{
 const s=local();assert.ok(sceneSheets(s).includes('ifritCombat'));
 assert.ok(!sceneSheets(s,'hub').includes('ifritCombat'));
 const b=s.relicBoss;
 for(const face of ['up','down','left','right']){
  b.face=face;b.phase='wind';b.since=0;b.until=1;
  s.clock=.1;assert.equal(ifritCombatPose(s,b),0);
  s.clock=.6;assert.equal(ifritCombatPose(s,b),1);
  b.phase='land';b.since=.6;
  s.clock=.68;assert.equal(ifritCombatPose(s,b),2);
  s.clock=.86;assert.equal(ifritCombatPose(s,b),3);
 }
 s.dungeons.cleared.add('sword');assert.ok(!sceneSheets(s).includes('ifritCombat'));
});
test('Campfire commits a landing, jumps above ground attacks, and lands there after Butter actually steps aside',()=>{
 const s=local(),b=s.relicBoss;b.round=2;b.nextCast=s.clock;
 until(s,()=>b.phase==='wind');assert.equal(b.attack,'campfire');
 const landing={...b.plan.leap.to};
 assert.ok(walk(s,'left'));wait(s,.21);assert.ok(walk(s,'left'));wait(s,.21);
 until(s,()=>b.phase==='leap');
 assert.deepEqual(b.move.to,landing);assert.equal(b.hazards.length,0);
 wait(s,.3);assert.ok(ifritElevation(s,b)>45);
 const at=relicBossPosition(s),hp=b.hp;
 assert.equal(blocked(s,{x:Math.round(at.x),y:Math.round(at.y)}),false);
 relicBossAction(s,SCENES[s.scene],'sword','up',()=>{},{x:at.x,y:at.y+1});assert.equal(b.hp,hp);
 const saved=progress(s);assert.deepEqual(progress(game(saved)),saved);
 until(s,()=>b.phase==='land');assert.deepEqual(b.p,landing);
 assert.ok(b.hazards.some(h=>h.kind==='campfire'));wait(s,.3);assert.equal(s.hp,5);
});
test('the fire-zone spell keeps its original target, really burns when camped, and expires',()=>{
 const s=local(),b=s.relicBoss;b.nextCast=s.clock;
 until(s,()=>b.phase==='wind');assert.equal(b.attack,'scorch');
 assert.deepEqual(b.plan.target,s.p);
 wait(s,2.85);
 assert.ok(s.hp<=3,'remaining on the persistent fire can hurt twice through normal immunity');
 assert.ok(!b.hazards.some(h=>h.kind==='scorch'),'the cast does not leave a permanent floor hazard');
});
test('Campfire chooses a real floor landing and its growing visible shock shares the damage radius',()=>{
 const s=local(),b=s.relicBoss;
 b.attack='campfire';b.attackAt={x:12,y:13};
 const plan=relicAttackPlan({...SCENES[s.scene],props:[{x:12,y:12}]},b);
 assert.notDeepEqual(plan.leap.to,{x:12,y:12});assert.ok(plan.leap.to.y<=12);
 const h={kind:'campfire',radius:1.5,start:2};
 assert.ok(relicHazardRadius(h,2)<relicHazardRadius(h,2.08));assert.equal(relicHazardRadius(h,2.2),1.5);
});
test('the committed jump and raised weapon fit above portrait controls before takeoff without changing the actor',()=>{
 const s=local(),b=s.relicBoss;b.round=2;b.nextCast=0;
 until(s,()=>b.phase==='wind');const before=progress(s),composition=roomComposition(s,s.p);
 assert.equal(composition.landmarks.filter(x=>x.id==='ifrit-air').length,2);
 const space=unobstructedFrame(390,690,{
  hud:{left:10,right:210,bottom:108,width:200},start:{left:304,right:380,bottom:58,width:76},
  pad:{left:10,right:146,top:538,bottom:680,width:136},thumb:{left:226,right:380,top:538,bottom:680,width:154}
 });
 const frame=fitComposition({tile:46,left:7,top:3},space,composition);
 assert.ok(duelClear(frame,space,composition,8,4));assert.deepEqual(progress(s),before);
});
