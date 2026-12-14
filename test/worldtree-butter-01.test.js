import test from 'node:test';
import assert from 'node:assert/strict';
import {execFileSync} from 'node:child_process';
import {fileURLToPath} from 'node:url';
import {createArtLibrary} from '../worldtree-art-library.js';
import {model01,hands,frames} from '../worldtree-butter-model.js';
import {drawEquipped} from '../worldtree-butter-equipment.js';
import {BUTTER_WORLD_SIZE} from '../worldtree-actor-density.js';

const faces=['down','left','right','up'];
const {cell,height,foot,columns}=model01;
const atlas=fileURLToPath(new URL('../assets/worldtree-plush/draw350/butter.png',import.meta.url));
test('01 uses a single complete sheet with room for the hair, shoes, tail and both wrists',()=>{
 assert.deepEqual(createArtLibrary().butterLayout,model01);
 assert.deepEqual(Object.values(frames),[6,9,13,17,20]);
 const bytes=execFileSync('convert',[atlas,'-depth','8','rgba:-'],{maxBuffer:24*1024*1024});
 assert.equal(bytes.length,columns*cell*height*4*4);
 for(const [row,face] of faces.entries())for(let pose=0;pose<columns;pose++){
  const at=(x,y)=>bytes[4*((row*height+y)*cell*columns+pose*cell+x)+3];
  let bottom=0,area=0;
  const iris=[];
  for(let y=0;y<height;y++)for(let x=0;x<cell;x++){
   if(at(x,y)<120)continue;
   assert.ok(x>6&&x<cell-7&&y>18&&y<height-6);
   if(y>bottom)bottom=y;
   area++;
   if(row===3||y<110||y>145)continue;
   const pixel=4*((row*height+y)*cell*columns+pose*cell+x);
   const red=bytes[pixel],green=bytes[pixel+1],blue=bytes[pixel+2];
   // The mauve lower iris is the only cool accent on the face.
   if(blue>green+12&&blue>red-14&&at(x,y)===255)iris.push(x);
   assert.ok(blue<=red+24||green<=190,'bright cyan on '+face+' '+pose);
  }
  assert.ok(area>5300&&Math.abs(bottom-foot)<=2,face+' '+pose);
  if(row===3||[1,7,14,21].includes(pose))assert.equal(iris.length,0,face+' '+pose);
  else{
   const span=Math.max(...iris)-Math.min(...iris);
   assert.ok(iris.length>=20&&iris.length<=42&&span>=23&&span<=33,face+' '+pose);
  }
  const {x,y,angle,d}=hands(face,pose);
  if(d&&face!=='up'){
   assert.ok(at(x,y)>220);
   assert.ok(at(Math.round(x-d*Math.sin(angle)),Math.round(y+d*Math.cos(angle)))>220);
  }
 }
});

test('carry and two-handed attacks share the same grounded body on every facing and weapon',()=>{
 const art={butter:{naturalWidth:cell*columns},butterLayout:model01,treasures:{}};
 const options={size:BUTTER_WORLD_SIZE,quiet:true};
 for(const [row,face] of faces.entries())for(let i=0;i<9;i++){
  const bodies=[];
  for(const weapon of ['sword','staff']){
   const draws=[];
   const noop=()=>{};
   const ctx={save:noop,restore:noop,rotate:noop,translate:noop,scale:noop,clip:noop,ellipse:noop,moveTo:noop,beginPath:noop,rect:noop,drawImage(...args){draws.push(args);}};
   drawEquipped(ctx,art,160,210,face,i===1?3.7:1.1,{...options,moving:i>1&&i<6,walkPhase:i-2},weapon,i>=6?i:undefined);
   assert.equal(draws.length,weapon==='sword'&&i<6?1:2);
   const body=draws.find(args=>args[0]===art.butter);
   assert.deepEqual(body.slice(1,5),[i*cell,row*height,cell,height]);
   assert.ok(Math.abs(body[6]+body[8]*foot/height-210)<=.51);
   bodies.push(body);
  }
  assert.deepEqual(...bodies);
 }
});
