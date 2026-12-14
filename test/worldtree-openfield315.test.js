import test from 'node:test';
import assert from 'node:assert/strict';
import {SCENES} from '../worldtree-journey-world.js';
import {game,progress,blocked,walk,tick,interact} from '../worldtree-journey.js';
import {pencilTo} from '../worldtree-atlas.js';
import {pickGold} from '../worldtree-journey-forage.js';
import {terrainContours} from '../worldtree-openfield-art.js';
import {warnTiles} from '../worldtree-river-art.js';
import {patrolEffects} from '../worldtree-patrol-art.js';

const owned=['staff','bow','sword','rope','shroud','crown'];
const field=SCENES.southwall;
const down=['fruit-fork','wall-track','orchard-run','orchard-lookout','fruit-pit','apple-bear'];
const run=extra=>game({v:1,intro:3,scene:'southwall',p:{x:12,y:1},face:'down',owned:['staff'],cleared:down,patrolDown:down,...extra});
function settle(s){for(let n=0;n<50;n++)tick(s,.01);}

// The field has one geographic obstacle, not a cliff around every corridor.
test('the river is continuous from city culvert to the southern forest, with exactly two authored crossings',()=>{
 const {terrain}=field.openField,water=(x,y)=>['W','B'].includes(terrain[y]?.[x]);
 const all=terrain.flatMap((r,y)=>r.flatMap((t,x)=>water(x,y)?[{x,y}]:[]));
 const queue=[all[0]],seen=new Set([all[0].x+','+all[0].y]);
 for(const p of queue)for(const [dx,dy]of [[0,1],[1,0],[0,-1],[-1,0]]){
  const x=p.x+dx,y=p.y+dy,k=x+','+y;
  if(water(x,y)&&!seen.has(k)){seen.add(k);queue.push({x,y});}
 }
 assert.equal(seen.size,all.length);assert.ok(all.some(p=>p.y===0));assert.ok(all.some(p=>p.y===16));
 assert.deepEqual([...new Set(all.filter(p=>terrain[p.y][p.x]==='B').map(p=>p.y))],[8,10]);
 assert.equal(terrainContours(terrain,t=>t==='W'||t==='B').length,1);
 for(const p of all)if(terrain[p.y][p.x]==='W')assert.equal(field.tiles[p.y][p.x],'#');
});
test('the ordinary route needs no treasure, plank repair, sign reading or orchard interaction',()=>{
 const s=run(),east=field.exits.find(e=>e.to==='freightCut');
 const route=pencilTo(s,s.scene,east);assert.ok(route?.length);
 assert.ok(route.some(p=>p.y===8&&p.x===11),'cross the visible always-open stone bridge');
 assert.ok(!route.some(p=>p.y===10&&[10,11,12].includes(p.x)));
 assert.equal(s.trails.orchardSpan,false);assert.equal(s.trails.wicket,false);
 assert.ok(blocked(s,{x:11,y:10}));assert.equal(blocked(s,{x:6,y:13}),true,'the special locked wicket remains locked');
 for(const x of [10,11,12,13])assert.equal(blocked(s,{x,y:8}),false);
});
test('ordinary transfers happen at paired map edges, while the old interior marker stays ordinary ground',()=>{
 for(const [id,to,p,face,arrival]of [
  ['southwall','freightCut',{x:23,y:12},'right',{x:1,y:12}],
  ['freightCut','southwall',{x:1,y:12},'left',{x:23,y:12}],
  ['hub','southwall',{x:12,y:15},'down',{x:12,y:1}],
  ['southwall','hub',{x:12,y:1},'up',{x:12,y:15}]
 ]){
  const s=run({scene:id,p,face});assert.ok(walk(s,face));settle(s);assert.equal(s.scene,to);assert.deepEqual(s.p,arrival);assert.equal(s.face,face);
 }
 const s=run({p:{x:20,y:12},face:'right'});assert.ok(walk(s,'right'));settle(s);assert.equal(s.scene,'southwall');assert.deepEqual(s.p,{x:21,y:12});
});
test('the orchard detour has a reachable one-time reward, with no mandatory tool gate',()=>{
 const s=run(),cache=field.props.find(p=>p.id==='orchard-hamper');assert.ok(pencilTo(s,s.scene,cache,true)?.length);
 const before=progress(s),at=run({...before,p:{x:19,y:7},face:'up'});interact(at);
 assert.equal(at.purse.gold,before.purse.gold+3);assert.ok(at.purse.caches.has(cache.id));
 const saved=progress(at),resumed=game(saved);assert.deepEqual(progress(resumed),saved);interact(resumed);assert.equal(resumed.purse.gold,saved.purse.gold);
 assert.deepEqual(resumed.owned,before.owned);assert.equal(resumed.trails.orchardSpan,false);
});
test('every patrol endpoint and interactive prop has legal ground and every relocated collectible keeps its old ID',()=>{
 const s=run({owned});
 for(const f of s.foes)for(const p of f.ends)assert.equal(field.tiles[p.y][p.x],'.',f.id);
 for(const o of field.props)assert.equal(field.tiles[o.y]?.[o.x],'.',o.kind);
 const grass=field.props.filter(o=>o.kind==='grass');assert.equal(new Set(grass.map(p=>p.id)).size,grass.length);
 for(let y=5;y<=7;y++)for(let x=8;x<=10;x++){
  const p=grass.find(o=>o.id==='southwall/'+x+','+y);assert.deepEqual([p.x,p.y],[x-4,y-1]);
 }
 const saved={...progress(s),p:{x:4,y:4},purse:{...progress(s).purse,cut:['southwall/8,5'],gathered:[],gold:0}};
 const old=game(saved);pickGold(old,field,()=>{});assert.equal(old.purse.gold,2);
 const resume=game(progress(old));pickGold(resume,field,()=>{});assert.equal(resume.purse.gold,2);
});
test('old saves on the newly visible river resume on dry ground without losing health, inventory or rewards',()=>{
 const base=progress(run({owned,equipped:'rope',hp:4,purse:{gold:2,stones:8}}));
 const s=game({...base,p:{x:13,y:5}}),after=progress(s);assert.equal(s.scene,'southwall');assert.ok(!blocked(s,s.p));assert.notDeepEqual(s.p,{x:13,y:5});
 for(const k of ['owned','equipped','upgrades','secrets','cleared','hp','purse','trails'])assert.deepEqual(after[k],base[k],k);
 assert.deepEqual(progress(game(after)),after);
});
function painter(){
 const points=[],calls=[];
 const c=new Proxy({},{get(o,k){if(k in o)return o[k];return (...a)=>{calls.push(k);if(['moveTo','lineTo','ellipse'].includes(k))points.push(a.slice(0,2));};}});
 return {c,points,calls};
}
test('ordinary windups use the current body or barrels, never the committed future destination',()=>{
 for(const quiet of [false,true])for(const kind of ['raccoon','stone','bear','fork','pumpkin','raider','drone']){
  const e={id:kind,kind,hp:3,p:{x:3,y:4},face:'right',phase:'wind',since:0,until:1,tip:null};
  Object.defineProperty(e,'targets',{get(){throw Error('a windup must not paint future hit cells');}});
  const {c,points,calls}=painter(),s={clock:.85};warnTiles(c,s,e,quiet);
  for(const [x,y]of points)assert.ok(Math.hypot(x-112,y-144)<50,kind+' uses the actual creature');
  assert.ok(!calls.includes('setLineDash'));assert.equal(e.p.x,3);assert.equal(e.phase,'wind');
  if(kind==='drone')assert.ok(points.length,'the real barrels charge in reduced motion too');
 }
});
test('only actually fired drone rounds draw flight effects; the same impact remains visible',()=>{
 const shot={fired:false,from:{x:2,y:2},base:{x:2,y:2},to:{x:5,y:2},face:'right',barrel:0,start:0,duration:1};
 const s={clock:.5,pulses:[shot],events:[]},before=structuredClone(s),p=painter();patrolEffects(p.c,s,false);assert.equal(p.points.length,0);assert.deepEqual(s,before);
 shot.fired=true;patrolEffects(p.c,s,false);assert.ok(p.points.length);assert.equal(shot.fired,true);
 const impact=painter();patrolEffects(impact.c,{clock:.1,pulses:[],events:[{type:'pulseLand',t:0,at:{x:5,y:2}}]},false);assert.ok(impact.points.length);
});
