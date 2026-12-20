import {test} from 'node:test';
import assert from 'node:assert/strict';
import {explorationScale} from '../worldtree-camera.js';
import {practiceView} from '../worldtree-practice-view.js';
import {cup,rallies,links,parries} from '../worldtree-link-practice.js';

function frame(width,height,l){
 const compact=width<=510&&height<=480;
 const pad={width:compact?132:144,top:height-(compact?146:160),right:compact?142:160};
 const thumb={left:width-173},score={bottom:compact||width>height?69:172};
 const space={viewport:{width,height},controls:{pad,thumb},score,swap:{left:width-60}};
 return (advance=0)=>{
  const tile=explorationScale(width,height),p={x:l.x+advance,y:l.y};
  const base={tile,left:p.x+.5-width*.5/tile,top:p.y+.12-height*.5/tile};
  const v=practiceView(base,l,p,space);
  const x=cell=>(cell+.5-v.left)*v.tile,y=cell=>(cell+.12-v.top)*v.tile;
  return {x,y,ceiling:score.bottom,pad,thumb,...v};
 };
}

const phones=[[320,320],[320,400],[320,568],[390,844],[430,932],[568,320],[667,375],[748,420],[844,390],[1024,768]];
test('the orchard keeps the opening and the far, low return in frame without changing scale on a dash',()=>{
 for(const [w,h] of phones)for(const l of [rallies[0],cup[0]]){
  const read=frame(w,h,l),start=read(),end=read(4);
  assert.ok(start.x(4)>.55*start.tile);
  assert.ok(end.y(7)-end.tile>start.ceiling);
  assert.ok(end.y(11)+.6*end.tile<h);
  assert.ok(end.x(10)+.55*end.tile<w);
  assert.ok(end.x(7)>.55*end.tile);
  if(w===748)assert.ok(end.y(11)+.6*end.tile<h-10);
  for(const dx of [1.2,2.5,3.7,4]){
   const live=read(dx);assert.equal(live.tile,start.tile);
   assert.ok(Math.abs(live.y(7)-start.y(7))<.01);
  }
 }
});

test('the second opponent is visible before the hook and the bridge stays put through the drive',()=>{
 for(const [w,h] of phones)for(const l of [rallies[1],cup[1]]){
  const read=frame(w,h,l),start=read();
  assert.ok(start.x(15)-.6*start.tile>=0);
  assert.ok(start.x(20)+.6*start.tile<=w);
  for(const dx of [.1,.44,.68,1,1.99,2]){
   const v=read(dx);
   assert.ok(Math.abs(v.x(20)-start.x(20))<.01);
   assert.ok(Math.abs(v.y(8)-start.y(8))<.01);
  }
 }
});

test('keep both sides of a cross-counter and the light lesson visible on split phones',()=>{
 for(const [w,h] of phones){
  const duel=frame(w,h,parries[2])();
  assert.ok(duel.x(10)-duel.tile*.44>0);
  assert.ok(duel.x(17)+duel.tile*.44<w);
  assert.ok(duel.y(7)>.9*duel.tile+duel.ceiling);
  if(w<=510&&h<=480){
   const light=frame(w,h,links.find(l=>l.id==='light'))();
   assert.ok(light.tile>12);
   assert.ok(light.y(3)>light.ceiling+48);
   assert.ok(light.y(14)+light.tile<h);
   assert.ok(light.x(5)>0&&light.x(19)<w);
  }
 }
});
