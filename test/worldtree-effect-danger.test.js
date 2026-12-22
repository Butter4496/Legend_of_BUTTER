import test from 'node:test';
import assert from 'node:assert/strict';
import {game,progress,tick,position} from '../worldtree-journey.js';
import {SCENES,TREASURES} from '../worldtree-journey-world.js';
import {relicAttackPlan,relicHazardRadius,GROUND_PAD,RUSH_RADIUS} from '../worldtree-relic-attack-plan.js';
import {bellWeight} from '../worldtree-relic-duel-effects.js';
import {relicDanger,exposedArcs,warningBox} from '../worldtree-danger-zones.js';
import {dangerGround,chargeBud} from '../worldtree-danger-art.js';
import {bossCameraKick} from '../worldtree-boss-feedback.js';
import {relicReleaseAir,relicImpactAir} from '../worldtree-relic-telegraph-art.js';

test('Belita’s brass weight tracks both sweeps through the last live tile after the hooks break',()=>{
 const scene=SCENES['relic-rope-boss'];
 for(const hp of [5,3,1])for(const round of [1,3]){
  const b={id:'rope',p:{x:12,y:7},face:'down',attackAt:{x:10,y:10},
   hp,round,attack:'pendulum',phase:'wind',since:-1,until:0,hazards:[],broken:0};
  b.plan=relicAttackPlan(scene,b);
  const hazards=b.plan.hazards.map(h=>({...h,start:h.wait,end:h.wait+h.duration}));
  assert.equal(bellWeight(b,-.1).x,round===1?7:17);
  b.phase='hunt';b.broken=3;
  const end=Math.max(...hazards.map(h=>h.end));
  for(const fps of [10,24,60,120]){
   let last;
   for(let i=0;i/fps<=end;i++){
    const time=i/fps;
    // In the last phase the next cast starts before the return is safe.
    if(time>1.05){b.phase='wind';b.attack='chain';b.plan=null;}
    b.hazards=hazards.filter(h=>time<=h.end);
    if(i%2)b.hazards.reverse();
    const mark=bellWeight(b,time);
    assert.ok(mark?.alpha>0&&mark.alpha<=1);
    if(last)assert.ok(Math.abs(mark.x-last.x)<=1/(.075*fps)+1e-8);
    const live=b.hazards.filter(h=>h.start<=time);
    if(live.length)assert.ok(live.some(h=>Math.abs(h.at.x-mark.x)<h.radius+GROUND_PAD));
    last=mark;
   }
  }
  b.hazards=[];assert.equal(bellWeight(b,end+.1),null);
 }
});

const room=id=>game({v:1,scene:'relic-'+id+'-boss',owned:TREASURES.map(t=>t.id),
 intro:3,p:{x:12,y:11}},{campaign:true});
const within=(a,b)=>assert.ok(Math.abs(a-b)<1e-8);
function paint(action){
 let depth=0;
 const calls=[],c=new Proxy({globalAlpha:1,save(){depth++;},restore(){depth--;}},
  {get(o,k){if(k in o)return o[k];return (...a)=>{
   assert.ok(a.every(n=>typeof n!=='number'||Number.isFinite(n)),String(k));
   calls.push([k,...a]);
  };}});
 action(c);assert.equal(depth,0);
 return calls;
}

test('a cleave uses one stroked perimeter and one timed arc, not six stacked flashes',()=>{
 for(const face of ['up','left','down','right']){
  const s=room('sword'),b=s.relicBoss;
  Object.assign(b,{phase:'wind',attack:'cleave',face,p:{x:12,y:8},attackAt:{x:10,y:8},since:0,until:.72});
  b.plan=relicAttackPlan(SCENES[s.scene],b);
  const saved=structuredClone(b),zones=relicDanger(b,.3);
  assert.equal(zones.length,6);
  for(const [i,z] of zones.entries()){
   const arcs=exposedArcs(zones,i);
   assert.deepEqual(z.at,b.plan.hazards[i].at);
   within(z.radius,b.plan.hazards[i].radius+GROUND_PAD);
   // Sample the true union, including angle wraparound and narrow seams.
   for(let n=0;n<240;n++){
    const a=(n+.5)*Math.PI/120,x=z.at.x+Math.cos(a)*z.radius,y=z.at.y+Math.sin(a)*z.radius;
    const free=zones.every((q,j)=>j===i||Math.hypot(x-q.at.x,y-q.at.y)>=q.radius);
    assert.equal(arcs.some(([lo,hi])=>a>=lo&&a<=hi),free);
   }
  }
  const release={id:b.id,attack:b.attack,plan:b.plan,at:b.p,t:.72};
  s.clock=.72;
  for(const quiet of [false,true]){
   const ground=paint(c=>dangerGround(c,zones,quiet));assert.ok(ground.some(([op])=>op==='clip'));
   assert.equal(paint(c=>relicReleaseAir(c,s,release,quiet)).length,0);
   const events=zones.map(z=>({type:'relicImpact',at:z.at,attack:'cleave',t:.74,life:.3}));
   s.clock=.74;s.events=events;
   const hit=paint(c=>{
    relicReleaseAir(c,s,release,quiet);
    for(const e of s.events)relicImpactAir(c,s,e,quiet);
   });
   assert.equal(hit.filter(([op])=>op==='fill').length,2,'rim and core of a single sweep');
   s.clock=.93;assert.equal(paint(c=>relicReleaseAir(c,s,release,quiet)).length,0);
   s.events=[];s.clock=.72;
  }
  assert.deepEqual(b,saved);
 }
});

test('the real attack changes from warning to active on the first collision pass at 30, 60 and 120 Hz',()=>{
 for(const rate of [30,60,120]){
  const s=room('sword'),b=s.relicBoss;
  let sawPlan=false,sawRelease=false,sawImpact=false;
  for(let i=0;i<rate*4;i++){
   tick(s,1/rate);
   const saved=progress(s),before=structuredClone(b),zones=relicDanger(b,s.clock);
   if(b.phase==='wind'&&b.until-s.clock<.48){
    assert.ok(zones.length);assert.ok(zones.every(z=>!z.active));sawPlan=true;
   }
   if(b.hazards.length&&!b.hazards[0].flashed){
    assert.ok(zones.length);assert.ok(zones.every(z=>!z.active));sawRelease=true;
   }
   if(b.hazards[0]?.flashed){
    assert.ok(s.events.some(e=>e.type==='relicImpact'&&e.t===s.clock));
    assert.ok(zones.some(z=>z.active));
    const spot=position(s);
    if(s.events.some(e=>e.type==='hurt'&&e.t===s.clock))
     assert.ok(zones.some(z=>Math.hypot(z.at.x-spot.x,z.at.y-spot.y)<z.radius));
    sawImpact=true;
   }
   if(zones.length)for(const quiet of [false,true])
    assert.ok(paint(c=>dangerGround(c,zones,quiet)).length);
   assert.deepEqual(before,b);assert.deepEqual(progress(s),saved);
   if(sawImpact)break;
  }
  assert.ok(sawPlan&&sawRelease&&sawImpact);
 }
});

test('dash travel, expanding landings, repeat timers and spent zones have exact ground extents',()=>{
 const b={hp:3,hazards:[],phase:'rush',p:{x:10,y:8},plan:{dash:{from:{x:10,y:8},to:{x:14,y:8},radius:RUSH_RADIUS}}};
 const moving={x:11.5,y:8},[z]=relicDanger(b,1,moving);
 assert.deepEqual(z.at,moving);assert.deepEqual(z.to,b.plan.dash.to);assert.equal(z.radius,RUSH_RADIUS);
 const box=warningBox(z);within(box.x,12-RUSH_RADIUS);within(box.w,2.5+2*RUSH_RADIUS);
 assert.ok(paint(c=>dangerGround(c,[z],true)).length);
 b.phase='land';
 const landing={at:b.p,kind:'campfire',flashed:true,start:1,end:1.32,radius:1.5};
 b.hazards=[landing];
 for(const clock of [1,1.07,1.16,1.31])within(relicDanger(b,clock)[0].radius,relicHazardRadius(landing,clock)+GROUND_PAD);
 assert.deepEqual(relicDanger(b,1.33),[]);
 b.hazards=[{...landing,kind:'scorch',end:2.8,hit:true,nextHit:2.35}];
 assert.deepEqual(relicDanger(b,1.1),[]);
 assert.equal(relicDanger(b,2)[0].active,false);
 assert.equal(relicDanger(b,2.35)[0].active,true);
 b.hazards[0].nextHit=3.7;assert.deepEqual(relicDanger(b,2.37),[]);
 b.hp=0;assert.deepEqual(relicDanger(b,1),[]);
});

test('boss warning survives reduced motion but repeated chip damage never shakes the view',()=>{
 const s=room('sword'),b=s.relicBoss;
 for(const quiet of [false,true])assert.ok(paint(c=>chargeBud(c,b.p,.4,quiet)).length);
 for(const type of ['guardHit','relicHit']){
  s.events=[{type,id:b.id,at:b.p,face:'up',t:s.clock}];
  assert.deepEqual(bossCameraKick(s),{x:0,y:0});
 }
 s.events[0].segment=true;
 assert.ok(bossCameraKick(s).y>0&&bossCameraKick(s).y<1);
 assert.deepEqual(bossCameraKick(s,true),{x:0,y:0});
});
