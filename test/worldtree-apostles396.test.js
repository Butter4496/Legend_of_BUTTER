import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {apostles,disposition,formation,voices,duelCast} from '../worldtree-apostles.js';
import {castEntry,castRoster} from '../worldtree-cast-book.js';
import {SCENES} from '../worldtree-journey-world.js';
import {game,interact,progress,loadCampaign} from '../worldtree-journey.js';
import {RELIC_DUNGEONS} from '../worldtree-relic-dungeons.js';
import {relicBossAction,advanceRelicBoss} from '../worldtree-relic-bosses.js';
import {urosTime} from '../worldtree-uros.js';
import {bossWhispers} from '../worldtree-boss-whispers.js';
import {speechLine} from '../worldtree-speech.js';
import {slideCells,gabiaStone,CAVES} from '../worldtree-cave.js';
import {DIRECTIONS} from '../worldtree-world.js';
import {markNative,nativeCast} from '../worldtree-native-cast.js?v=cast382';
import {speakerCell} from '../worldtree-speaker-portrait.js';
import {conversationCel,NPC_ROWS} from '../worldtree-npc-art.js';

const source=JSON.parse(readFileSync(new URL('../data/trickcal-kr-apostles/characters.json',import.meta.url)));
const kit=['staff','bow','sword','rope','shroud','crown'];
const make=(scene,items=kit,extra={})=>game({v:1,scene,owned:items,intro:3,...extra},{campaign:true});
const arena=id=>make(id==='uros'?'heartwell':'relic-'+id+'-boss',kit,{
 p:{x:12,y:11},root:{altar:true,shown:true,cooled:true,crossed:true},
 witch:{ties:['rootspan']},court:{inside:true,glass:true,procession:true}
});
const quiet=()=>{};
function step(s,dt=.04){
 const t=s.clock;s.clock+=dt;
 if(s.relicBoss)advanceRelicBoss(s,SCENES[s.scene],s.p,quiet,quiet);
 else urosTime(s,SCENES[s.scene],s.p,t,dt,quiet,quiet);
}

test('every G form has the exact five source attributes, including Ashur, without guessing a class for Mistletoe',()=>{
 const index=new Map(source.map(x=>[x.id,x]));
 assert.equal(index.size,source.length);
 assert.equal(apostles.eshur.id,'ashur');
 assert.equal(apostles.erpin.id,'erpin');assert.equal(apostles.shady.id,'shady');
 assert.equal(Object.keys(apostles).length,14);
 assert.equal(apostles.mistletoe,undefined);assert.equal(duelCast.staff,undefined);
 for(const [key,a] of Object.entries(apostles)){
  const {attributes,name,id}=index.get(a.id);
  assert.deepEqual(a,{id,name,...attributes});
  assert.doesNotMatch(formation(key)+disposition(key),/undefined/);
  if(key!=='butter'&&key!=='uros')assert.equal(voices[name][0],key);
 }
 assert.equal(formation('butter'),'후열 · 물리 딜러');
 assert.equal(disposition('neti'),'광기 · 용족');
 assert.equal(disposition('uros'),'공명 · 수인');
});
test('the character page reads the current visit and old saves without acquiring items or revealing later bosses',()=>{
 const young=make('witch',[]);
 const before=progress(young);
 assert.deepEqual(castRoster(young).ids,['butter','mistletoe']);
 assert.deepEqual(progress(young),before);
 const s=make('bakery',['staff'],{p:{x:10,y:7},face:'up',seen:['witch','hub']});
 assert.equal(castRoster(s).focus,'eshur');
 assert.ok(!castRoster(s).ids.includes('neti'));
 assert.ok(!castRoster(s).ids.includes('shady'));
 const saved=progress(s);
 assert.deepEqual(castRoster(loadCampaign(saved)),castRoster(s));
 const all=make('witch',kit,{seen:['witch','hub','bakery','gabiaHall','lake','hearth','stackroom',
  'witchCourt','loomhouse','relic-bow-boss','relic-shroud-boss','heartwell']});
 const known=castRoster(all).ids;
 assert.deepEqual(new Set(known),new Set([...Object.keys(apostles),'mistletoe']));
 assert.deepEqual(castRoster(all,true).ids,['butter','mistletoe']);
 const workshop=make('loomhouse',kit.slice(0,-1),{veil:{stitches:3,hemmed:true},seen:['witch','bakery','hub','relic-sword-boss']});
 assert.deepEqual(castRoster(workshop,true).ids,['butter','maison','sari','veroo']);
 for(const id of known)assert.ok(castEntry(all,id)?.length>10,id);
 assert.notEqual(castEntry(all,'butter'),castEntry(all,'butter',false));
});
test('only the closest speaker is selected and all three seamstresses keep different work and voices',()=>{
 for(const [kind,action] of [['maison',/북/],['sari',/싹둑/],['veroo',/발판/]]){
  const o=SCENES.loomhouse.props.find(e=>e.kind===kind);
  const face={maison:'right',sari:'up',veroo:'left'}[kind];
  const [x,y]=DIRECTIONS[face];
  const s=make('loomhouse',kit.slice(0,4),{p:{x:o.x-x,y:o.y-y},face,witch:{ties:['reeds'],ring:true}});
  const before=progress(s);assert.equal(castRoster(s).focus,kind);
  interact(s);
  const line=speechLine(s.message);assert.equal(line?.name,apostles[kind].name);
  assert.match(line.body,action);assert.deepEqual(progress(s),before);
 }
});
test('the pause in a worried reply and its portrait use the same original body cel',()=>{
 const [,naturalWidth,naturalHeight]=nativeCast.npcs;
 const art={npcs:markNative({naturalWidth,naturalHeight},'npcs')};
 for(const id of ['maison','sari','veroo','posher','eshur','ifrit','naia','gabia','belita']){
  art.conversation={id,at:0};
  if(apostles[id].personality==='depressed'){
   assert.equal(conversationCel(art,id,.08),1);
   assert.equal(conversationCel(art,id,.22),0);
  }
  for(const clock of [.04,.17,.35,.65,.9,1.14,1.4,1.8]){
   const cell=speakerCell(id,{clock,scene:'hub'},art);
   assert.equal(cell.row-NPC_ROWS[id],conversationCel(art,id,clock));
   assert.equal(cell.col,0);assert.equal(cell.unit,128);
  }
 }
});
test('Gabia responds to the actual facing, including dead ends and return slides, without modifying sand or flags',()=>{
 for(const [scene,plan] of Object.entries(CAVES)){
  const s=make(scene,kit.slice(0,2),{p:plan.start,face:'right',water:{spring:true}});
  assert.equal(gabiaStone(s),null);
  s.earth.met=true;
  for(const face of Object.keys(DIRECTIONS)){
   s.face=face;
   const before=progress(s);
   assert.deepEqual(gabiaStone(s),slideCells(scene,s.p,face).at(-1)??null);
   assert.deepEqual(progress(s),before);
  }
  s.face='right';const at=gabiaStone(s);assert.ok(at);
  assert.deepEqual(gabiaStone(loadCampaign(progress(s))),at);
  s.glide={};assert.equal(gabiaStone(s),null);s.glide=null;
  s.motion={};assert.equal(gabiaStone(s),null);
 }
});
test('the correct duelist opens once, preserving the winter call in the root chamber',()=>{
 for(const [id,key] of Object.entries(duelCast)){
  const s=arena(id),before=progress(s);
  assert.equal(castRoster(s).focus,key);
  const packet=bossWhispers(id=>{
   const d=RELIC_DUNGEONS[id];return d&&d.boss+'　“'+d.greeting+'”';
  });
  assert.equal(packet(s,true),null);
  const line=packet(s);
  assert.equal(speechLine(line.text).name,id==='uros'?'겨우살이':apostles[key].name);
  assert.equal(line.duration,id==='uros'?6:3.65);
  assert.deepEqual(progress(s),before);s.clock=6.2;
  assert.equal(packet(s),null);
 }
});
test('hitting an intact guard changes the next safe step, never a committed shot',()=>{
 for(const id of ['bow','rope','crown']){
  const s=arena(id),b=s.relicBoss;
  s.p={x:12,y:8};b.p={x:12,y:7};b.walkAt=0;b.nextCast=1.22;
  assert.ok(relicBossAction(s,SCENES[s.scene],'staff','up',quiet));
  assert.ok(b.duel.chipUntil>0);
  step(s);assert.ok(b.move);assert.equal(b.answered,b.duel.chipUntil);
  const next=b.move.to;
  if(id==='bow')assert.ok(next.x<b.p.x);
  else assert.ok(Math.hypot(next.x-s.p.x,next.y-s.p.y)>1);
  for(let i=0;i<48&&b.phase!=='wind';i++)step(s);
  assert.equal(b.phase,'wind');const plan=structuredClone(b.plan),end=b.until;
  s.p={x:9,y:8};step(s);assert.deepEqual(b.plan,plan);
  assert.equal(b.until,end);
 }
});
test('arriving cloaked gives Shady only one footprint until Butter becomes visible',()=>{
 const s=arena('shroud');s.worn=true;
 step(s);const first={...s.p};s.p={x:14,y:12};
 for(let i=0;i<50&&s.relicBoss.phase!=='wind';i++)step(s);
 assert.deepEqual(s.relicBoss.attackAt,first);
 assert.deepEqual(s.relicBoss.plan.target,first);
 s.worn=false;step(s);assert.deepEqual(s.relicBoss.lastSeen,s.p);
});
test('Uros uses the farther safe branch only when crowded and free to relocate',()=>{
 const s=arena('uros'),b=s.uros;
 b.p={x:12,y:6};b.perch=0;b.phase='loose';b.until=.01;
 s.p={x:11,y:8};step(s);assert.equal(b.phase,'float');assert.equal(b.perch,2);
 const far=arena('uros');far.uros.phase='loose';far.uros.until=.01;
 step(far);assert.equal(far.uros.perch,1);
});
