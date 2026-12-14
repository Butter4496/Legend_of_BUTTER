import test from 'node:test';
import assert from 'node:assert/strict';
import {MINIATURE_BACKING_BYTES,miniature} from '../worldtree-field-miniatures.js';
import {ENV_TILE_BACKING_BYTES,materialPattern} from '../worldtree-environment-tiles.js';
import {ENV_GROVE_BACKING_BYTES} from '../worldtree-environment-art.js';
import {DEPTH_BACKING_BYTES} from '../worldtree-room-backdrop.js';

function surface(t){
 const calls=[];
 class Path {constructor(data){this.data=data;}}
 const q={beginPath(){},ellipse(){},roundRect(){},fill(){},stroke(){},fillRect(){},
  translate(){},scale(){},rotate(){},save(){},restore(){}};
 const old=[globalThis.Path2D,globalThis.document];
 globalThis.Path2D=Path;
 globalThis.document={createElement(){return {getContext:()=>q};}};
 t.after(()=>{[globalThis.Path2D,globalThis.document]=old;});
 return {calls,c:{save(){},restore(){},drawImage(...args){calls.push(args);},
  createPattern(sheet){return {sheet,setTransform(m){this.matrix=m;}};}}};
}
test('small plants and pickups reuse their cells across positions and scales without moving the foot',t=>{
 const {c,calls}=surface(t);
 for(const name of ['dropHeart','coinFace','coinSide','daisy','ashBloom','lilies','bulrush','grass0','grass1','grass2','stubble']){
  assert.ok(miniature(c,name,30,40,1));
  assert.ok(miniature(c,name,71,92,.5));
  const [sheet,x,y,w,h]=calls.at(-1);
  assert.equal(sheet,calls.at(-2)[0]);
  assert.equal(x+w/2,71);assert.equal(y+h*32/36,92);
 }
 assert.equal(miniature(c,'unknown',10,10),false);
});
test('terrain keeps its four-tile period and the combined scenery cache fits the original allowance',t=>{
 const {c}=surface(t),art={eliasAtlas:{naturalWidth:1024}};
 const names='haul fired grass wetGrass cinder dirt loam paving water stone wood mire cavern ash foundry marble archive roots relicStaff relicBow relicSword relicRope relicShroud relicCrown'.split(' ');
 let bytes=0;
 for(const name of names){
  const pattern=materialPattern(c,art,name);
  assert.ok(pattern,name);
  assert.equal(pattern,materialPattern(c,art,name));
  const {sheet,matrix}=pattern;
  assert.equal(sheet.width*matrix.a,128);assert.equal(sheet.height*matrix.d,128);
  bytes+=sheet.width*sheet.height*4;
 }
 assert.equal(bytes,ENV_TILE_BACKING_BYTES);
 assert.ok(bytes+ENV_GROVE_BACKING_BYTES+DEPTH_BACKING_BYTES+MINIATURE_BACKING_BYTES<=1536*1024);
});
