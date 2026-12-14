import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {inflateSync} from 'node:zlib';
import {ELIAS_SIZE,ELIAS_CELLS} from '../worldtree-elias-cells.js';
import {environmentSprite} from '../worldtree-environment-art.js';
import {frames} from '../tools/elias/pixel.mjs';
import '../tools/elias/groves.mjs';
import '../tools/elias/town.mjs';
import '../tools/elias/goods.mjs';
import '../tools/elias/halls.mjs';
import '../tools/elias/workshop.mjs';
import '../tools/elias/harvest.mjs';
import '../tools/elias/freight.mjs';

test('Elias atlas matches its authored pixel grid, including opacity, pivots and transparent packing gutters',async()=>{
 const png=await readFile(new URL('../assets/worldtree-environment/elias328.png',import.meta.url));
 const [width,height]=ELIAS_SIZE;
 assert.deepEqual([png.readUInt32BE(16),png.readUInt32BE(20)],ELIAS_SIZE);
 assert.deepEqual([...frames.keys()],Object.keys(ELIAS_CELLS));
 const bytes=inflateSync(png.subarray(41,41+png.readUInt32BE(33)));
 const expected=Buffer.alloc((4*width+1)*height);
 for(const [name,frame]of frames){
  const [x,y,w,h,a,b]=ELIAS_CELLS[name];
  assert.deepEqual([w,h,a,b],[frame.w,frame.h,frame.px,frame.py]);
  assert.ok(x>0&&y>0&&x+w<width&&y+h<height&&a>=0&&a<=w&&b>=0&&b<=h,name);
  const colors=new Set();
  for(let j=0;j<h;j++)for(let i=0;i<w;i++){
   const color=frame.data[j][i];if(!color)continue;
   colors.add(color);
   const at=(j+y)*(width*4+1)+1+4*(x+i);
   assert.equal(expected[at+3],0,name+' overlaps another cell');
   expected.writeUInt32BE(parseInt(color+'ff',16),at);
  }
  assert.ok(colors.size>=3,name+' is missing its shading');
 }
 assert.deepEqual(bytes,expected);
});
test('Elias thresholds stay anchored to exits and nearest sampling does not leak into actors',()=>{
 const atlas={naturalWidth:ELIAS_SIZE[0]},calls=[];
 const c={imageSmoothingEnabled:true,drawImage(...args){assert.equal(this.imageSmoothingEnabled,false);calls.push(args);}};
 for(const [name,w,h]of [['palaceFront',180.8,109.44],['chapelFront',152,136.8],['bakeryFront',97.6,109.44],['oldHumanHouse',126,144]]){
  assert.ok(environmentSprite(c,{eliasAtlas:atlas},'architecture',name,272,187,1,[w,h]));
  const [sheet,sx,sy,sw,sh,x,y,dw,dh]=calls.pop(),cell=ELIAS_CELLS[name];
  assert.equal(sheet,atlas);assert.deepEqual([sx,sy,sw,sh],cell.slice(0,4));
  assert.ok(Math.abs(x+dw*cell[4]/sw-272)<=1&&Math.abs(y+dh*cell[5]/sh-187)<=1);
  assert.equal(c.imageSmoothingEnabled,true);
 }
});
test('all six halls have individual trim and all toggled props have paired states',()=>{
 const motifs=new Set();
 for(const id of ['staff','bow','sword','rope','shroud','crown']){
  for(const profile of ['wall','jamb','sill','corner','trim'])assert.deepEqual(ELIAS_CELLS[id+'_'+profile].slice(2),[16,16,8,16]);
  assert.deepEqual(ELIAS_CELLS[id+'_niche'].slice(2),[24,25,12,25]);
  motifs.add(JSON.stringify(frames.get(id+'_trim').data));
 }
 assert.equal(motifs.size,6);
 for(const [a,b]of [['archOpen','archLocked'],['lampOn','lampOff'],['chestClosed','chestOpen'],['breadCart','breadServed'],
  ['cellarShut','cellarOpen'],['trugEmpty','trugFull'],['grateShut','grateOpen'],
  ...['staff','sword','rope','shroud','crown'].map(k=>[k+'Cover',k+'Passage']),
  ['letterFold','letterOpen'],['plate','bowLit'],...['seal','eye','prism','cleat','rock'].map(k=>[k+'Idle',k+'Lit']),
  ['trolley_up','trolley_down'],['trolley_left','trolley_right']]){
  assert.deepEqual(ELIAS_CELLS[a].slice(2),ELIAS_CELLS[b].slice(2));
  assert.notDeepEqual(frames.get(a).data,frames.get(b).data);
 }
});
