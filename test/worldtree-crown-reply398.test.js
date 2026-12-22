import test from 'node:test';
import assert from 'node:assert/strict';
import {game,use,tick,dodgeTell,progress,loadCampaign} from '../worldtree-journey.js';
import {SCENES} from '../worldtree-journey-world.js';
import {relicAttackPlan} from '../worldtree-relic-attack-plan.js';
import {dodgeState,dodge} from '../worldtree-dodge.js';
import {relicDuelAir} from '../worldtree-relic-duel-effects.js';
import {recordingCanvas} from '../tools/worldtree-vigor-fixtures.mjs';

const start={v:1,scene:'relic-crown-boss',intro:3,owned:['staff','bow','sword','rope','shroud','crown'],
 equipped:'crown',p:{x:12,y:9},face:'up'};
function volley(dt,hp=5,attack='gold',face='up'){
 const s=game({...start,face},{campaign:true}),b=s.relicBoss;
 Object.assign(b,{hp,phase:'wind',attack,attackAt:{...s.p},round:attack==='gold'?2:3,
  move:null,face:'down',until:dt,p:{x:12,y:8}});
 Object.assign(b.duel,{level:hp===2?3:2,returns:0});
 b.plan=relicAttackPlan(SCENES[s.scene],b);
 use(s);
 assert.ok(s.focus);
 return s;
}
test('a single deliberate dodge after returning gold lowers the crown for the aimed pink shot',()=>{
 for(const dt of [1/120,1/60,1/30,.05,.08,.1])for(const hp of [5,2]){
  const s=volley(dt,hp),hearts=s.hp,b=s.relicBoss;
  assert.equal(dodge(s),false);
  assert.equal(s.focus,true);
  tick(s,dt);
  if(b.shots.some(p=>p.gold&&!p.turned)){
   assert.equal(dodge(s),false);
   assert.equal(s.focus,true);
  }
  while(s.clock<1.4&&!dodgeTell(s,dodgeState(s),dt)?.now)tick(s,dt);
  assert.equal(b.duel.returns,1);
  assert.equal(s.focus,true);
  assert.equal(dodge(s),true);
  assert.equal(s.focus,false);
  assert.equal(dodge(s),false);
  while(s.clock<1.4)tick(s,dt);
  assert.ok(s.dodge.hit);
  assert.equal(s.hp,hearts);
  assert.equal(b.hp,hp);
  assert.equal(s.equipped,'crown');
 }
});

test('waiting, mistiming or facing away is not a free pink dodge or a second reflection',()=>{
 for(const kind of ['hold','early','wrong']){
  const s=volley(.025,5,'gold',kind==='wrong'?'down':'up'),hearts=s.hp,b=s.relicBoss;
  while(s.clock<1.45){
   if(kind==='early'&&b.duel.returns&&!s.dodge)assert.ok(dodge(s));
   tick(s,.025);
  }
  assert.equal(b.duel.returns,kind==='wrong'?0:1);
  assert.equal(s.hp,hearts-1);
  assert.ok(!s.dodge?.hit);
 }
});

test('the fan can be dodged but a raised crown remains steady outside a live pink attack',()=>{
 const s=volley(.025,5,'fan');
 assert.equal(dodgeState(s).enabled,true);
 while(s.clock<.8&&!dodgeTell(s,dodgeState(s),.025)?.now)tick(s,.025);
 assert.ok(dodge(s));
 while(s.clock<.8)tick(s,.025);
 assert.ok(s.dodge.hit);
 const a=volley(.025);
 while(!a.relicBoss.duel.returns&&a.clock<1)tick(a,.025);
 assert.ok(a.relicBoss.followShot);
 const back=loadCampaign(progress(a));
 assert.equal(back.relicBoss.duel.returns,1);
 assert.equal(back.dodge?.hit,undefined);
 assert.ok(!back.focus);
 use(back);
 assert.ok(back.focus);
 assert.equal(dodge(back),false);
 for(const scene of ['relic-crown-entry','heartwell']){
  const room=game({...start,scene},{campaign:true});
  use(room);
  assert.ok(room.focus);
  assert.equal(dodge(room),false);
  assert.ok(room.focus);
 }
});

test('only a pending pink follow gets a second warning once the central gold shot turns',()=>{
 for(const hp of [5,2])for(const last of [true,false])for(const dt of [1/60,.05,.1]){
  const s=volley(dt,hp),b=s.relicBoss;
  if(last)b.duel.returns=b.duel.level-1;
  let signals=0;
  while(s.clock<.96){
   tick(s,dt);
   const {context,calls}=recordingCanvas();
   relicDuelAir(context,s,null,true);
   // The rounded warning bud, clear of the shot and the caster's head.
   const shown=calls.some(([op,x,y])=>op==='translate'&&x>120&&y<(b.p.y+.88)*32-75);
   const incoming=b.shots.some(q=>q.gold&&!q.turned);
   assert.equal(shown,!!b.followShot&&!last&&!incoming);
   if(shown)signals++;
  }
  assert.equal(signals>0,!last);
  assert.equal(b.phase==='stun',last);
 }
});
