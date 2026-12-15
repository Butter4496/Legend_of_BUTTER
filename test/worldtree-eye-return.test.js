import {test} from 'node:test';
import assert from 'node:assert/strict';
import {game,progress,position,tick,walk} from '../worldtree-journey.js';
import {eyeReturn,eyeReturnTiming} from '../worldtree-eye-return.js';
import {SECRET_EYES,SHROUD_ALCOVES} from '../worldtree-secret-fields.js';

const entrance={x:12,y:13};
function run(p,checkpoint=entrance,worn=false){
 return game({v:1,scene:'secretShroud',p,face:'right',checkpoint,worn,
  owned:['staff','bow','sword','rope','shroud'],equipped:'shroud',secrets:{found:['shroud'],quiet:worn?1:0}});
}
function caught(s){
 for(let i=0;i<700&&!eyeReturnTiming(s);i++)tick(s,.01);
 assert.ok(eyeReturnTiming(s));
 return eyeReturnTiming(s).event;
}
const distance=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y);

test('a sight reset saves instantly and the body reaches the refuge once, with a single apex',()=>{
 for(const [start,end,lens] of [[{x:10,y:10},entrance,0],[{x:14,y:7},SHROUD_ALCOVES[0],1],[{x:11,y:4},SHROUD_ALCOVES[1],2]]){
  const s=run(start,end),before=progress(s),event=caught(s),saved=progress(s);
  assert.deepEqual(event.eye,{x:SECRET_EYES[lens].x,y:SECRET_EYES[lens].y});
  assert.deepEqual(saved.p,end);assert.equal(saved.hp,before.hp);
  assert.deepEqual(saved.secrets,before.secrets);
  const reload=game(saved);
  assert.deepEqual(progress(reload),saved);
  assert.equal(eyeReturn(reload,position(reload)),null);
  const flight=eyeReturn(s,position(s));
  assert.deepEqual(flight.point,start);assert.equal(flight.lift,0);
  assert.deepEqual(eyeReturn(s,position(s)),flight);
  let rising=0,falling=0,previous=flight;
  for(let i=1;i<=72;i++){
   tick(s,.01);
   const normal=eyeReturn(s,position(s)),quiet=eyeReturn(s,position(s),true);
   assert.deepEqual(normal.point,quiet.point);
   assert.equal(quiet.tilt,0);
   assert.ok(quiet.lift<=normal.lift&&quiet.lift>=0);
   assert.ok(distance(normal.point,end)<=distance(previous.point,end)+1e-8);
   if(normal.lift>previous.lift){assert.equal(falling,0);rising++;}
   if(normal.lift<previous.lift)falling++;
   if(normal.after>=0){
    assert.deepEqual(normal.point,end);
    assert.equal(normal.lift,0);
   }
   previous=normal;
  }
  assert.ok(rising>=6&&falling>=6);
  assert.ok(!previous.active);
  assert.deepEqual(progress(s),saved);
  tick(s,.05);assert.equal(eyeReturn(s,position(s)),null);
 }
});

test('sight catches the moving hood at its fractional location and unwinds it before landing',()=>{
 const s=run(SHROUD_ALCOVES[0],SHROUD_ALCOVES[0],true);
 for(let i=0;i<13;i++)tick(s,.1);
 assert.equal(eyeReturnTiming(s),null);
 assert.equal(walk(s,'right'),true);
 const e=caught(s),flight=eyeReturn(s,position(s));
 assert.ok(e.from.x>10&&e.from.x<11);
 assert.deepEqual(flight.point,e.from);
 assert.equal(s.worn,false);assert.ok(flight.unfold);
 tick(s,.09);
 assert.ok(!eyeReturn(s,position(s)).unfold);
 assert.ok(eyeReturn(s,position(s)).lift>0);
 assert.equal(s.secrets.quiet,1);
});

test('holding a direction keeps the actual steps and lands on the safe tile before catching up',()=>{
 const s=run({x:10,y:10}),e=caught(s);
 let nearest=Infinity,prior=eyeReturn(s,position(s)).point;
 const {land:natural}=eyeReturnTiming(s);
 for(let i=0;i<76;i++){
  tick(s,.01,'up');
  const sample=eyeReturn(s,position(s)),shown=sample?.point??position(s);
  if(i===1)assert.ok(eyeReturnTiming(s).land<natural);
  assert.ok(distance(shown,prior)<.25);
  nearest=Math.min(nearest,distance(shown,e.at));
  prior=shown;
 }
 assert.ok(nearest<.1);
 assert.ok(s.p.y<e.at.y);
 assert.deepEqual(prior,position(s));
});

test('a catch on the current refuge recoils in place, and cannot follow the player out of this room',()=>{
 const s=run(SHROUD_ALCOVES[0],SHROUD_ALCOVES[0]);
 caught(s);tick(s,.12);
 const f=eyeReturn(s,s.p);
 assert.ok(f.lift>0&&f.lift<=6);
 assert.deepEqual(f.point,s.p);
 assert.equal(eyeReturn({...s,scene:'hub'},s.p),null);
});
