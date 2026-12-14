import test from 'node:test';
import assert from 'node:assert/strict';
import {game,progress} from '../worldtree-journey.js';
import {SCENES} from '../worldtree-journey-world.js';
import {openBossDuel} from '../worldtree-boss-cycles.js';
import {relicBossAction,relicBossPosition} from '../worldtree-relic-bosses.js';
import {strikeUros,urosPosition} from '../worldtree-uros.js';
import {bossScale,bossHitKind,bossAudioCue,bossFlinch,bossCameraKick,scaleBossBox,bossPose} from '../worldtree-boss-feedback.js';
import {bossImpact} from '../worldtree-boss-impact-art.js';
import {contactPause} from '../worldtree-finisher.js';
const ids=['staff','bow','sword','rope','shroud','crown','uros'];
const owned=ids.slice(0,6),notify=()=>{};
// Explicit local contact/render fixtures. Full normal-input boss trials and
// native earned-save checks are recorded separately; fixtures are not play wins.
function fixture(id){
 return game({v:1,scene:id==='uros'?'heartwell':'relic-'+id+'-boss',owned,p:{x:12,y:11},intro:3,
  root:{altar:true,shown:true,cooled:true,crossed:true},witch:{ties:['rootspan']},court:{inside:true,glass:true,procession:true}},{campaign:true});
}
function contact(s){
 if(s.uros)return strikeUros(s,99,urosPosition(s),notify);
 const p=relicBossPosition(s);return relicBossAction(s,SCENES[s.scene],'staff','up',notify,{x:p.x,y:p.y+1});
}
for(const id of ids)test(id+' guard chip, exposed damage and protected contact have distinct feedback',()=>{
 const s=fixture(id),b=s.relicBoss??s.uros,hp=b.hp;
 contact(s);assert.equal(b.hp,hp);
 const chip=s.events.find(e=>bossHitKind(e)==='chip');
 if(id==='uros')assert.equal(chip,undefined,'the entrance animation is protected');
 else{
  assert.equal(chip.power,.25);assert.equal(contactPause([chip],new WeakSet()),.032);
  assert.equal(b.duel.quarters,1);assert.equal(bossAudioCue(chip),'chip');
 }
 openBossDuel(s,b);contact(s);assert.equal(b.hp,hp-1);
 const event=s.events.findLast(e=>bossHitKind(e));assert.ok(event);assert.equal(event.id,id);
 assert.equal(bossHitKind(event),'hit');assert.equal(bossAudioCue(event),'hit');
 const seen=new WeakSet();assert.equal(contactPause([event],seen),.075);assert.equal(contactPause([event],seen),0);
 const hpAfter=b.hp,saved=progress(s),hurt=b.hurtUntil;
 contact(s);assert.equal(b.hp,hpAfter);assert.equal(b.hurtUntil,hurt);assert.deepEqual(progress(s),saved);
 assert.equal(s.events.filter(e=>bossHitKind(e)).length,chip?2:1);
 assert.equal(contactPause(s.events.filter(e=>!bossHitKind(e)),new WeakSet()),0);
});
test('guard rebuild and defeat use stronger single pauses; a missed swing, parry or setup has none',()=>{
 const hit={type:'relicHit',segment:true},down={type:'urosHit',down:true,segment:true};
 assert.equal(bossHitKind(hit),'segment');assert.equal(bossHitKind(down),'down');
 assert.equal(contactPause([hit],new WeakSet()),.105);
 assert.equal(contactPause([hit,down],new WeakSet()),.135,'simultaneous contacts take their maximum, never add pauses');
 assert.equal(contactPause([{type:'relicDeflect'},{type:'urosShield'},{type:'recoverContact'},{type:'bossOpen'},{type:'relicReflect'},{type:'staffSwing'}],new WeakSet()),0);
 assert.equal(bossAudioCue({type:'bossOpen'}),'open');
});
test('larger whole poses use the same planted foot and fit a correspondingly larger camera envelope',()=>{
 for(const id of ids){
  const s=fixture(id),b=s.relicBoss??s.uros,saved=progress(s),source=structuredClone(b),transforms=[];
  const c={translate:(...x)=>transforms.push(['translate',...x]),scale:(...x)=>transforms.push(['scale',...x])};
  bossPose(c,s,b,400,300,true);
  assert.deepEqual(transforms,[['translate',400,300],['scale',bossScale(id),bossScale(id)],['translate',-400,-300]]);
  const at={x:12,y:7},box={left:11,right:14,top:5,bottom:8},large=scaleBossBox(box,at,id);
  assert.ok(large.left<box.left&&large.right>box.right&&large.top<box.top&&large.bottom>box.bottom);
  assert.deepEqual(progress(s),saved);assert.deepEqual(b,source);
 }
});
test('damage reactions follow the actual attack direction, freeze on pause, settle, and reduce camera/body motion',()=>{
 const s=fixture('bow'),b=s.relicBoss;openBossDuel(s,b);contact(s);const before=structuredClone(s);
 assert.equal(bossFlinch(s,b).y,-5);assert.equal(bossFlinch(s,b).flash,1.85);
 assert.ok(Math.abs(bossCameraKick(s).y)<=2.4);assert.deepEqual(bossCameraKick(s,true),{x:0,y:0});
 assert.deepEqual(bossFlinch(s,b,true),{x:0,y:0,flash:1.2});
 for(let n=0;n<5;n++){assert.equal(bossFlinch(s,b).y,-5);bossCameraKick(s);}
 assert.deepEqual(s,before,'read-only presentation cannot move the actual body or extend protection');
 s.clock+=.25;assert.deepEqual(bossFlinch(s,b),{x:0,y:0,flash:1});assert.deepEqual(bossCameraKick(s),{x:0,y:0});
});
test('essential impact and block effects remain distinct under reduced motion, never paint a persistent overlay or mutate contacts',()=>{
 for(const quiet of [false,true])for(const type of ['relicHit','urosHit','relicDeflect','urosShield']){
  const e={type,id:type.startsWith('uros')?'uros':'bow',at:{x:12,y:7},face:'up'},before=structuredClone(e);let painted=0,depth=0;
  const c=new Proxy({globalAlpha:1,save(){depth++;},restore(){depth--;},fillRect(){painted++;},fill(){painted++;},stroke(){painted++;},drawImage(){painted++;}},
   {get:(o,k)=>k in o?o[k]:()=>{}});
  bossImpact(c,e,.03,quiet,{});assert.ok(painted>0);assert.equal(depth,0);assert.deepEqual(e,before);
  painted=0;bossImpact(c,e,.4,quiet,{});assert.equal(painted,0);
 }
});
