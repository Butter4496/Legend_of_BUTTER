import test from 'node:test';
import assert from 'node:assert/strict';
import {game,progress,localTask} from '../worldtree-journey.js';
import {SCENES} from '../worldtree-journey-world.js';
import {bossWhisperId,bossWhisper,bossWhispers} from '../worldtree-boss-whispers.js';
import {dialogueRecord,speechLine,telepathyRecord} from '../worldtree-speech.js';
import {relicBossView} from '../worldtree-relic-dungeons.js';
import {urosBossView} from '../worldtree-uros.js';
import {relicAttackPlan} from '../worldtree-relic-attack-plan.js';
import {relicAttackWarning,relicHazardGround,relicProjectile} from '../worldtree-relic-telegraph-art.js';
const ids=['staff','bow','sword','rope','shroud','crown','uros'];
// Explicit presentation/model fixtures, separate from actual browser input trials.
const encounter=id=>game({v:1,scene:id==='uros'?'heartwell':'relic-'+id+'-boss',owned:ids.slice(0,6),intro:3,p:{x:12,y:11},
 root:{altar:true,shown:true,cooled:true,crossed:true},witch:{ties:['rootspan']},court:{inside:true,glass:true,procession:true}},{campaign:true});
for(const id of ids)test(id+' gives Winter observations through the journal, without a scripted solution HUD or saved hint state',()=>{
 const s=encounter(id),before=progress(s),b=s.relicBoss??s.uros;
 assert.equal(bossWhisperId(s),id);
 for(const detail of [false,true]){
  const body=bossWhisper(s,detail),line=speechLine('겨우살이　“'+body+'”');
  assert.equal(line.name,'겨우살이');assert.ok(body.length>15);
  assert.ok(!/[ZXVE]|\d|번째|단계|초|공격 기회/.test(body));
 }
 const task=localTask(s);assert.equal(task.observe,bossWhisper(s));assert.equal(task.detail,bossWhisper(s,true));
 const view=s.relicBoss?relicBossView(s):urosBossView(s);
 assert.deepEqual(Object.keys(view).sort(),['hp','maxHp','name']);
 b.phase='wind';assert.deepEqual(s.relicBoss?relicBossView(s):urosBossView(s),view);
 b.phase='stun';assert.deepEqual(s.relicBoss?relicBossView(s):urosBossView(s),view);
 assert.deepEqual(progress(s),before);
});
test('entrance telepathy waits for unpause, is stable through attacks and does not repeat on a phase change or retry',()=>{
 const s=encounter('sword'),read=bossWhispers(),before=progress(s);
 assert.equal(read(s,true),null);const opening=read(s);assert.equal(opening.duration,6);
 assert.deepEqual(progress(s),before);
 s.clock=1;s.notice++;s.relicBoss.phase='wind';assert.equal(read(s),opening);
 s.clock=3;s.relicBoss.hp=4;s.relicBoss.phase='reform';assert.equal(read(s),opening);
 s.clock=6.1;assert.equal(read(s),null);
 s.relicBoss={...s.relicBoss,hp:8,phase:'hunt'};assert.equal(read(s),null,'retrying the same arena does not chatter');
});
test('the entrance reading has its own token and duration, without replacing a story message or touching progress',()=>{
 const s=encounter('staff');s.message='오팔　“어서 오렴.”';s.messageUntil=2;s.notice=4;
 const before=progress(s),packet=bossWhispers()(s);let d=dialogueRecord(s,packet.text,null,packet);
 assert.equal(d.duration,6);assert.equal(d.notice,packet.notice);assert.equal(d.line.name,'겨우살이');
 const record=d;s.clock=1;s.notice=5;d=dialogueRecord(s,packet.text,d,packet);assert.equal(d,record);
 let voice=telepathyRecord(s,d);assert.equal(voice.remaining,6);voice.shown=true;
 s.clock=2;voice=telepathyRecord(s,d,voice);assert.equal(voice.remaining,5);
 assert.equal(s.message,'오팔　“어서 오렴.”');assert.equal(s.messageUntil,2);
 assert.deepEqual(progress(s),before);
});
test('manual follow-up hints can notice changed equipment, but never announce phase counts or attack deadlines',()=>{
 const s=encounter('bow'),initial=bossWhisper(s);s.relicBoss.broken=3;s.relicBoss.hp=3;
 assert.notEqual(bossWhisper(s),initial);
 assert.match(bossWhisper(s,true),/막|부딪/);
 const u=encounter('uros');u.uros.hp=4;assert.match(bossWhisper(u),/가시/);assert.match(bossWhisper(u,true),/밧줄/);
});
function canvas(){
 const calls=[],context=new Proxy({globalAlpha:1},{get(o,k){if(k in o)return o[k];return (...a)=>calls.push([k,...a]);},set(o,k,v){o[k]=v;return true;}});
 return {c:context,calls};
}
test('windups remain on the caster instead of painting the committed route, landing, radius or safe wedge',()=>{
 for(const id of ids.slice(0,6))for(const quiet of [false,true]){
  const s=encounter(id),b=s.relicBoss;b.p={x:9,y:6};b.attackAt={x:15,y:11};b.attack=id==='sword'?'cleave':id==='shroud'?'pounce':'rain';b.phase='wind';b.since=0;b.until=1;
  b.plan=relicAttackPlan(SCENES[s.scene],b);s.clock=.5;const snapshot=structuredClone(b),{c,calls}=canvas();
  relicAttackWarning(c,s,SCENES[s.scene],b,quiet);
  const marks=calls.filter(a=>a[0]==='ellipse');assert.equal(marks.length,2,'small settling dust stays at the caster');
  assert.ok(marks.every(a=>Math.abs(a[1]-(b.p.x+.5)*32)<10&&Math.abs(a[2]-(b.p.y+.5)*32)<10));
  assert.deepEqual(b,snapshot);
 }
});
test('future fire areas have no outline; actual flames and travelling projectiles remain visible in normal and reduced motion',()=>{
 for(const quiet of [false,true])for(const kind of ['scorch','campfire','landing']){
  const s=encounter('sword'),b=s.relicBoss,h={at:{x:12,y:10},radius:1.5,created:0,start:1,end:2,kind};
  let draw=canvas();relicHazardGround(draw.c,s,b,h);assert.equal(draw.calls.filter(a=>['fill','stroke','fillRect','drawImage'].includes(a[0])).length,0);
  s.clock=1.1;draw=canvas();relicHazardGround(draw.c,s,b,h);assert.ok(draw.calls.some(a=>a[0]==='fill'));
  draw=canvas();relicProjectile(draw.c,{x:11,y:8,vx:0,vy:4.5,gold:true,turned:false},'crown');assert.ok(draw.calls.some(a=>a[0]==='fill'));
 }
});
