import test from 'node:test';
import assert from 'node:assert/strict';
import {dodgeSlip} from '../worldtree-dodge-art.js';
import {slingImpact,openingGlint} from '../worldtree-sling-art.js';
import {attackAlerts} from '../worldtree-attack-alert.js';
import {bossContact} from '../worldtree-boss-feedback.js';
import {bossImpact} from '../worldtree-boss-impact-art.js';
import {honey} from '../worldtree-effect-ink.js';

function draw(paint){
 const fills=[],words=[],moves=[];
 let depth=0;
 const c=new Proxy({
  globalAlpha:1,save(){depth++;},restore(){depth--;},
  fill(){fills.push(this.fillStyle);},fillText(t){words.push(t);},
  translate(x,y){moves.push([x,y]);}
 },{get:(o,k)=>k in o?o[k]:()=>{}});
 paint(c);
 assert.equal(depth,0);
 return {fills,words,moves};
}

test('a gold opening is distinct from a rush and a pellet interrupt during hurt protection',()=>{
 const at={x:6,y:5},hero={x:6,y:4};
 for(const quiet of [false,true]){
  const e={kind:'raccoon',hp:2,phase:'wind',since:0,until:.76};
  const view={tile:32,offsetX:0,offsetY:0,frame:{viewport:{width:420,height:320},controls:{}}};
  const rush=draw(c=>attackAlerts(c,[{e,where:at,top:120}],hero,.6,null,quiet,view));
  assert.equal(rush.fills.filter(color=>color==='#f4483f').length,2);
  const open=draw(c=>openingGlint(c,{x:200,y:180},{x:200,y:140},.5,quiet));
  const counter=draw(c=>slingImpact(c,{surface:'foe',face:'down',counter:true,at},.02,quiet));
  assert.ok(open.fills.includes(honey[2]));
  assert.ok(!rush.fills.includes(honey[2])&&rush.fills.length>0);
  assert.ok(!counter.fills.includes(honey[2])&&counter.fills.includes('#fff1cb'));
  assert.ok(rush.moves[0][0]>(at.x+.5)*32,'rush mark clears the hero in vertical melee');
 }
});

test('a slip is readable at a free shoulder, expires on the event clock and never paints across the HUD',()=>{
 const at={x:4,y:4},hit={at,from:{x:4,y:3},life:.38};
 const viewport={width:320,height:220};
 const hud={left:160,right:315,top:0,bottom:160};
 const render=(age,controls,quiet)=>draw(c=>dodgeSlip(c,hit,age,at,quiet,{
  tile:32,offsetX:0,offsetY:0,frame:{viewport,controls}
 }));
 for(const quiet of [true,false]){
  assert.deepEqual(render(-.01,{},quiet).words,[]);
  assert.deepEqual(render(.38,{},quiet).words,[]);
  const visible=render(.07,{hud},quiet);
  assert.deepEqual(visible.words,['회피']);
  assert.ok(visible.moves[0][0]<at.x*32,'the right shoulder is occluded');
  assert.deepEqual(render(.07,{hud:{...hud,left:0,bottom:220}},quiet).words,[]);
 }
 assert.deepEqual(render(0,{},true).moves,render(.21,{},true).moves);
});

test('the latest boss contact wins, and a full guard never carries a damage burst',()=>{
 const chip={type:'guardHit',at:{x:2,y:2},id:'sword'};
 for(const type of ['relicDeflect','urosShield']){
  const block={type,at:chip.at};
  assert.equal([chip,block,{type:'staffSwing'}].findLast(bossContact),block);
  assert.equal([block,chip,{type:'foeHit'}].findLast(bossContact),chip);
  for(const quiet of [true,false])for(const face of ['up','down','left','right']){
   const colors=e=>draw(c=>bossImpact(c,{...e,face},.03,quiet,true,17)).fills;
   assert.ok(colors(chip).includes('#fff1cb'));
   assert.ok(colors(block).length>0);
   assert.ok(!colors(block).includes('#fff1cb'));
  }
 }
});
