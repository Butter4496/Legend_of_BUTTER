import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {execFileSync} from 'node:child_process';
import {fileURLToPath} from 'node:url';
import {actionCell,actionSteps,actionCount,actionColumns,counterStart,slipCount} from '../worldtree-action-cels.js';
import {actionStroke,sidestep} from '../worldtree-action-motion.js';
import {model01} from '../worldtree-butter-model.js';
import {combatCell} from '../worldtree-butter-combat-poses.js';
import {STAFF} from '../worldtree-strikes.js';
import {DODGE,dodge,dodgeContact} from '../worldtree-dodge.js';
import {game,tick,attack,progress} from '../worldtree-journey.js';

const faces=['down','left','right','up'],weapons=['staff','sword'];
const end=weapon=>weapon==='sword'?STAFF.duration:STAFF.recovery;
const cut=(face,weapon,beat=0,counter=false)=>({face,weapon,sequence:{beat,counter},start:0});
const near=(a,b,tolerance=1e-6)=>assert.ok(Math.abs(a-b)<tolerance,a+' vs '+b);
const {wind}=STAFF;
const slots=JSON.parse(readFileSync(new URL('./fixtures/worldtree-g369-swing.json',import.meta.url)));
function advance(s,duration){
 for(let t=0;t<duration-1e-8;t+=.01)tick(s,Math.min(.01,duration-t));
}

test('only the first manual attack after a real dodge uses the counter, with unchanged timing and save',()=>{
 for(const face of faces)for(const weapon of weapons)for(const delay of [.005,.13,.27,.55]){
  const s=game(slots[weapon]);s.face=face;
  const saved=progress(s);
  assert.ok(dodge(s));
  advance(s,.04);
  if(delay!==.005)assert.ok(dodgeContact(s,s.p,'raccoon'));
  advance(s,delay===.005?DODGE.landing:delay);
  const start=s.clock;
  assert.ok(!s.melee);
  assert.ok(attack(s,weapon));
  const counter=delay===.13||delay===.27;
  assert.equal(s.melee.sequence.counter,counter);
  assert.equal(!!s.dodge.spent,counter);
  near(s.attackReady,start+STAFF.recovery);
  advance(s,wind-.001);assert.equal(s.melee.hit,false);
  advance(s,.001);assert.equal(s.melee.hit,true);
  const pose=actionStroke(s.melee,s.clock,weapon,s.dodge);
  if(counter)assert.equal(pose.cel,counterStart+5);
  else assert.equal(pose.pose,7);
  assert.deepEqual(progress(s),saved);
  const restored=game(progress(s));
  assert.ok(!restored.dodge&&!restored.melee&&!restored.lastMelee);
  advance(s,STAFF.recovery-wind+.01);
  assert.ok(attack(s,weapon));
  assert.equal(s.melee.sequence.counter,false);
 }
});

test('the return cut requires a timely repeat with the same facing and weapon',()=>{
 for(const weapon of weapons){
  const s=game(slots[weapon]);s.face='down';
  for(const beat of [0,1,2,0]){
   assert.ok(attack(s,weapon));assert.equal(s.melee.sequence.beat,beat);
   advance(s,.44);
  }
  s.face='left';assert.ok(attack(s,weapon));assert.equal(s.melee.sequence.beat,0);
  advance(s,.62);
  assert.ok(attack(s,weapon));assert.equal(s.melee.sequence.beat,0);
 }
});

test('G dodges plant before a separate low counter, including late presses and boss tool swaps',()=>{
 for(const face of faces)for(const weapon of weapons)for(const tool of weapons){
  const step=new Set();
  for(let ms=0;ms<240;ms++)step.add(sidestep(face,tool,ms/1000).cel);
  assert.deepEqual([...step],Array.from({length:slipCount},(_,n)=>n));
  for(const dt of [.01,.078,.15,.22,.42]){
   const d={face,start:-dt,hit:-dt+.005},s=cut(face,weapon,0,true);
   const at=t=>actionStroke(s,t,tool,d);
   const first=at(0);
   if(dt<DODGE.landing){
    const evade=sidestep(face,tool,dt,d);
    assert.equal(first.cel,evade.cel);
    near(first.angle,evade.angle);near(first.gripX,evade.gripX);
   }
   assert.notEqual(at(wind-.001).cel,counterStart+5);
   const hit=at(wind);
   assert.equal(hit.cel,counterStart+5);
   assert.ok(hit.thrust&&!hit.trail&&hit.opacity>.99);
   assert.ok(Math.hypot(hit.tip.x-hit.thrust.x,hit.tip.y-hit.thrust.y)>17);
   assert.equal(at(.22).thrust,undefined);
   near(at(end(weapon)).angle,sidestep(face,tool,0).angle);
   for(const hz of [30,60,90,120]){
    let prev=first,reached=false;
    for(let i=1;i/hz<=end(weapon);i++){
     const m=at(i/hz);
     if(!reached&&m.cel===counterStart+5){assert.equal(i,Math.ceil(wind*hz));reached=true;}
     assert.ok(Math.abs(m.angle-prev.angle)<46/hz,face+' '+weapon+' '+hz+' '+i);
     prev=m;
    }
    assert.ok(reached);
   }
  }
 }
});

test('lift, reverse and jab have different silhouettes and never repeat a hit on a block',()=>{
 for(const face of faces)for(const weapon of weapons){
  const normal=cut(face,weapon),back=cut(face,weapon,1),counter=cut(face,weapon,0,true);
  const at=(s,t)=>actionStroke(s,t,weapon);
  assert.equal(at(back,wind).cel,11);
  assert.notEqual(at(back,wind).cel,at(counter,wind).cel);
  const sweep=s=>at(s,wind+.02).angle-at(s,wind-.02).angle;
  assert.ok(sweep(normal)*sweep(back)<0);
  for(const s of [normal,back,counter]){
   const blocked=t=>actionStroke(s,t,weapon,null,wind);
   assert.deepEqual(blocked(wind-.001),at(s,wind-.001));
   near(blocked(wind).angle,at(s,wind).angle);
   near(blocked(wind+.018).angle,blocked(wind).angle);
   assert.ok(blocked(wind+.12).blocked);
   assert.ok(!blocked(wind+.11).opacity);
   near(blocked(end(weapon)).angle,at(s,end(weapon)).angle);
  }
  const event={type:'relicDeflect',t:wind};
  const state={clock:wind,melee:{...counter,hit:true},events:[event],relicBoss:{hp:3}};
  assert.equal(combatCell(state,true).contactAt,wind);
  if(weapon==='sword')assert.equal(combatCell(state),null);
  event.t=-.12;assert.equal(combatCell(state,true),null);
 }
});

test('interrupting a low cut folds the shaft between both palms even on a simultaneous counter',()=>{
 for(const face of faces)for(const weapon of weapons)for(const beat of [0,1,2]){
  for(const age of [.04,.1,.125,.20,.245,.318]){
   const cutAt={...cut(face,weapon,beat),start:-age};
   const s={face,melee:cutAt,owned:['staff'],clock:0,attackReady:.43-age};
   const prev=actionStroke(cutAt,0,weapon);
   assert.ok(dodge(s));assert.equal(s.melee,null);
   const slip=t=>sidestep(face,weapon,t,s.dodge);
   near(prev.angle,slip(0).angle);near(prev.gripX,slip(0).gripX);
   assert.equal(slip(0).trail,undefined);
   assert.deepEqual(slip(.165),sidestep(face,weapon,.165));
   for(const delay of [0,.02,.095,.3]){
    const counter={...cut(face,weapon,0,true),start:delay};
    let last=prev;
    for(let i=0;i<=30;i++){
     const t=i/120,m=t<delay?slip(t):actionStroke(counter,t,weapon,s.dodge);
     assert.ok(Math.abs(last.angle-m.angle)<46/120,[face,weapon,beat,age,delay,i].join(' '));
     if(face!=='up'&&m.cel!=null){
      const h=actionCell(face,m.cel);
      for(const d of [0,h.d]){
       const x=h.x-d*Math.sin(h.angle),y=h.y+d*Math.cos(h.angle);
       const miss=(x-m.gripX)*Math.cos(m.angle)+(y-m.gripY)*Math.sin(m.angle);
       assert.ok(Math.abs(miss)<4.85,[face,weapon,beat,age,delay,i,miss].join(' '));
      }
     }
     last=m;
    }
   }
  }
 }
});

test('each whole G action cel and every moving phase fits the bank and retains a planted sole',()=>{
 const {cell,height,foot}=model01;
 const alpha=name=>execFileSync('convert',[fileURLToPath(new URL('../assets/worldtree-plush/action386/'+name,import.meta.url)),
  '-alpha','extract','-depth','8','gray:-'],{maxBuffer:8<<20});
 const whole=alpha('G.webp'),steps=alpha('G-steps.webp');
 const {width:w,height:h,phases}=actionSteps;
 assert.equal(whole.length,cell*height*actionColumns*8);
 assert.equal(steps.length,w*h*actionCount*4*phases);
 const used=new Set();
 for(const [row,face] of faces.entries())for(let i=0;i<actionCount;i++){
  const a=actionCell(face,i);
  const offset=(a.row*height*actionColumns+a.col)*cell;
  assert.ok(!used.has(offset));used.add(offset);
  const at=(x,y)=>whole[offset+Math.round(y)*cell*actionColumns+Math.round(x)];
  if(face!=='up')for(const d of [0,a.d])assert.ok(at(a.x-d*Math.sin(a.angle),a.y+d*Math.cos(a.angle))>220);
  let bottom=0;
  for(let y=0;y<height;y++)for(let x=0;x<cell;x++)if(at(x,y)>127){
   bottom=y;assert.ok(x>3&&x<cell-4,'clipped '+face+' '+i);
  }
  near(bottom,foot,3);
  for(let n=0;n<phases;n++){
   let low=0;
   for(let y=0;y<h;y++)for(let x=0;x<w;x++){
    if(steps[(((row*phases+n)*h+y)*actionCount+i)*w+x]>127)low=y+actionSteps.y;
   }
   near(low,foot,3);
  }
 }
});

test('cancelling into a dodge keeps the shield bounce and the tool actually held at wind-up',()=>{
 for(const face of faces)for(const weapon of weapons){
  const melee={...cut(face,weapon,0,weapon==='sword'),hit:true};
  const s={face,melee,owned:weapons,equipped:'sword',clock:.222,attackReady:STAFF.recovery,
   events:[{type:'guardHit',t:wind},{type:'relicRelease',t:.208}]};
  const before=actionStroke(melee,s.clock,s.equipped,null,wind);
  assert.ok(dodge(s));assert.equal(s.dodge.cut.guardAt,wind);
  const first=sidestep(face,weapon,0,s.dodge);
  near(before.angle,first.angle);near(before.gripX,first.gripX);near(before.gripY,first.gripY);
 }
});

test('the butt end stays below the face on the low return across the sash',()=>{
 const s=cut('down','staff',1);
 for(let ms=0;ms<430;ms++){
  const m=actionStroke(s,ms/1000,s.weapon);
  const last=m.gripY+(57-m.grip)*1.94*Math.cos(m.angle);
  assert.ok(last>135,ms+'ms '+last);
 }
});
