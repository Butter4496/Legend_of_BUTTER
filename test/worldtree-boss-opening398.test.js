import test from 'node:test';
import assert from 'node:assert/strict';
import {bossOpening} from '../worldtree-boss-cycle-art.js';
import {restoreBossDuel,OPEN_SECONDS,BOSS_HP} from '../worldtree-boss-cycles.js';
import {groundPixel} from '../worldtree-patrol.js';

const actor=(id='sword')=>({id,hp:BOSS_HP[id],phase:'stun',p:{x:12,y:9},duel:{level:1,openUntil:OPEN_SECONDS}});
function draw(b,time,hero=null,tile=32,quiet=false){
 const stack=[],strokes=[],points=[];
 const c={globalAlpha:.9,
  save(){stack.push(this.globalAlpha);},
  restore(){this.globalAlpha=stack.pop();},
  translate(x,y){if(x>100)points.push({x,y,alpha:this.globalAlpha});},
  fill(){strokes.push(this.fillStyle);},
  scale(){},beginPath(){},moveTo(){},quadraticCurveTo(){},stroke(){},rotate(){},closePath(){}
 };
 bossOpening(c,b,time,hero,quiet,tile);
 assert.equal(c.globalAlpha,.9);assert.equal(stack.length,0);
 return {strokes,points};
}
test('an opening is a live duel window, not the stagger pose or a particle lifetime',()=>{
 for(const id of Object.keys(BOSS_HP)){
  const b=actor(id);
  assert.ok(draw(b,0).strokes.length);
  assert.ok(draw(b,OPEN_SECONDS-.02).strokes.length);
  assert.deepEqual(draw(b,OPEN_SECONDS).strokes,[]);
  assert.deepEqual(draw({...b,hp:0},0).strokes,[]);
  assert.deepEqual(draw({...b,duel:undefined},0).strokes,[]);
  assert.deepEqual(draw({...b,duel:{level:2,openUntil:10}},1).strokes,[]);
 }
});
test('the light returns at the actual end of protection, including on a restored fight',()=>{
 const b=actor('uros');
 restoreBossDuel(b,{v:1,level:1,openLeft:2,hurtLeft:.24,hurtAge:.18},7);
 const bright=draw(b,7.24).strokes;
 const muted=draw(b,7.239).strokes;
 assert.ok(muted.length>0&&muted.length<bright.length);
 assert.deepEqual(draw(b,8).strokes,bright);
 assert.equal(draw(b,9).strokes.length,0);
});
test('the open seal yields to Butter behind the head instead of crossing her face',()=>{
 for(const id of Object.keys(BOSS_HP))for(const tile of [16,24,44]){
  const b=actor(id),foot=groundPixel(b.p);
  const [centre]=draw(b,.3,null,tile,true).points;
  assert.equal(centre.x,foot.x);
  assert.ok(centre.y<foot.y-60);
  assert.deepEqual(draw(b,.09,null,tile,true).points,[centre]);
  for(let dx=-58;dx<=58;dx+=2){
   const hero={x:centre.x+dx,y:centre.y+30};
   const {points}=draw(b,.3,hero,tile,true);
   assert.ok(points.some(p=>p.alpha>=.44));
   for(const p of points)assert.ok(Math.abs(p.x-hero.x)>=23);
  }
 }
});
