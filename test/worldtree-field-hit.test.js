import test from 'node:test';
import assert from 'node:assert/strict';
import {attack,game,progress,tick,walk} from '../worldtree-journey.js';
import {hurtFoe} from '../worldtree-journey-combat.js';
import {fieldHitAlpha,FOE_HURT_SECONDS} from '../worldtree-foe-hurt.js';
import {awarenessMark} from '../worldtree-foe-awareness-art.js';
import {hitRays,partingPose} from '../worldtree-impact-art.js';

function draw(body,time,quiet=false,neighbours=[],hero={x:12,y:4}){
 const fills=[],stack=[];
 const c={globalAlpha:1,save(){stack.push(this.globalAlpha);},restore(){this.globalAlpha=stack.pop();},
  translate(x,y){this.x=x;this.y=y;},scale(x,y){this.sx=x;this.sy=y;},
  beginPath(){},moveTo(){},lineTo(){},closePath(){},quadraticCurveTo(){},stroke(){},
  fill(){fills.push([this.x,this.y,this.sx,this.sy,this.globalAlpha]);}
 };
 hitRays(c,body,[body,...neighbours],hero,time,quiet);
 assert.equal(stack.length,0);assert.equal(c.globalAlpha,1);
 return fills;
}
const start=()=>game({v:1,scene:'southwall',p:{x:12,y:1},face:'down',owned:['staff'],equipped:'staff'},{campaign:true});
const advance=(s,n)=>{for(let i=0;i<n;i++)tick(s,1/60);};
const target=s=>s.foes.find(e=>e.id==='orchard-lookout');
const rendered=e=>({e,where:e.p,top:142});

test('the first raccoon carries a visible hit until recovery, then drops the same loot on the second swing',()=>{
 const s=start(),e=target(s);
 for(let i=0;i<3;i++){assert.ok(walk(s,'down'));advance(s,9);}
 assert.deepEqual(s.p,{x:12,y:4});
 assert.equal(e.hp,2);
 assert.ok(attack(s));advance(s,10);
 assert.equal(e.hp,1);assert.equal(e.hurtUntil,e.hitAt+FOE_HURT_SECONDS);
 const before=structuredClone(e),saved=progress(s),body=rendered(e);
 for(const quiet of [false,true]){
  const first=draw(body,e.hitAt,quiet);
  assert.equal(first.length,1);
  for(let i=0;i<42;i++){
   const t=e.hitAt+i/100,rays=draw(body,t,quiet);
   assert.equal(rays.length,1);assert.ok(fieldHitAlpha(e,t,quiet)>=(quiet?.86:.80));
   if(quiet)assert.deepEqual(rays,first);
  }
  assert.equal(draw(body,e.hurtUntil,quiet).length,0);
  assert.equal(fieldHitAlpha(e,e.hurtUntil,quiet),1);
 }
 assert.deepEqual(e,before);assert.deepEqual(progress(s),saved);
 advance(s,19);assert.ok(attack(s));advance(s,10);
 assert.equal(e.hp,0);assert.equal(draw(body,s.clock).length,0);
 advance(s,16);assert.ok(walk(s,'down'));advance(s,10);
 assert.deepEqual([s.hp,s.purse.gold,s.purse.stones],[5,1,8]);
});

test('a miss, a shield block and a protected repeat never start or extend a damage cue',()=>{
 const s=start(),foe=target(s);
 attack(s);advance(s,18);assert.equal(draw(rendered(foe),s.clock).length,0);
 const yard=game({v:1,scene:'works',p:{x:6,y:9},face:'down',owned:['staff'],equipped:'staff'});
 const guard=yard.foes.find(e=>e.kind==='guard'),hp=guard.hp;
 Object.assign(guard,{phase:'wind',face:'up'});
 hurtFoe(yard,guard,1,'down','staff');
 assert.equal(guard.hp,hp);assert.equal(yard.events.at(-1).type,'guardBlock');
 assert.equal(draw(rendered(guard),yard.clock).length,0);
 hurtFoe(yard,guard,1,'right','staff');
 const until=guard.hurtUntil;
 yard.clock+=.25;hurtFoe(yard,guard,1,'right','staff');
 assert.equal(guard.hp,hp-1);assert.equal(guard.hurtUntil,until);
 assert.equal(draw(rendered(guard),until).length,0);
});

test('a nearby second body leaves the hit on the free shoulder of the struck actor',()=>{
 const s=start(),e=target(s);hurtFoe(s,e,1,'down','staff');
 const body=rendered(e),next={e:{},where:{x:e.p.x+1,y:e.p.y},top:body.top};
 for(const quiet of [true,false]){
  const [[x]]=draw(body,.1,quiet),[[away]]=draw(body,.1,quiet,[next]);
  const centre=(body.where.x+.5)*32;
  assert.ok(x>centre&&away<centre);
 }
});

test('a fresh sighting yields to an actual impact, not to a swing that missed',()=>{
 const e={phase:'rest',hp:2,hitAt:-1,awareness:{noticedAt:1}},p={x:2,y:3};
 const sees=clock=>{
  let drawn=0;
  const c=new Proxy({},{get:()=>()=>{drawn++;}});
  awarenessMark(c,{clock},e,p,80);
  return drawn>0;
 };
 assert.equal(sees(1.03),true);
 e.hitAt=1.12;e.hp=1;
 for(const time of [1.12,1.28,1.5])assert.equal(sees(time),false);
 e.awareness.noticedAt=2;assert.equal(sees(2.1),true);
});
test('the landing of a defeated field foe is visual only, short and directional',()=>{
 const e=Object.freeze({hp:0,hitAt:1,hitFace:'left',kind:'raccoon'}),time=1.135;
 const left=partingPose(e,time,false),right=partingPose({...e,hitFace:'right'},time,false);
 assert.ok(left.x<0&&left.y<0);assert.equal(left.x,-right.x);assert.equal(left.roll,-right.roll);
 assert.equal(partingPose(e,time,true),null);
 for(const t of [.8,1.28,2])assert.equal(partingPose(e,t,false),null);
 for(const patch of [{hp:1},{shove:{}},{sunk:true},{kind:'drone'},{sentry:true},{guardian:true},{warden:true}])
  assert.equal(partingPose({...e,...patch},time,false),null);
});
