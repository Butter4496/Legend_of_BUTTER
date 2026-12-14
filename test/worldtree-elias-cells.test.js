import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {inflateSync} from 'node:zlib';
import {finishCell,density} from '../tools/elias/finish.mjs';
import {ELIAS_DENSITY,ELIAS_SIZE,ELIAS_CELLS} from '../worldtree-elias-cells.js';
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
 const png=await readFile(new URL('../assets/worldtree-environment/elias333.png',import.meta.url));
 const [width,height]=ELIAS_SIZE;
 assert.equal(ELIAS_DENSITY,density);assert.equal(density,2);
 assert.ok(width*height*4<=6*1024*1024);
 assert.deepEqual([png.readUInt32BE(16),png.readUInt32BE(20)],ELIAS_SIZE);
 assert.deepEqual([...frames.keys()],Object.keys(ELIAS_CELLS));
 const bytes=inflateSync(png.subarray(41,41+png.readUInt32BE(33)));
 const expected=Buffer.alloc((4*width+1)*height);
 for(const [name,frame]of frames){
  const [x,y,w,h,a,b]=ELIAS_CELLS[name];
  assert.deepEqual([w,h,a,b],[frame.w,frame.h,frame.px,frame.py]);
  assert.ok(x>0&&y>0&&(x+w)*density<width&&(y+h)*density<height&&a>=0&&a<=w&&b>=0&&b<=h,name);
  const colors=new Set(),finished=finishCell(name,frame);
  assert.equal(finished.length,w*h*density*density);
  for(let j=0;j<h*density;j++)for(let i=0;i<w*density;i++){
   const rgba=finished[j*w*density+i];if(!rgba)continue;
   colors.add(rgba>>>8);
   const at=(j+y*density)*(width*4+1)+1+4*(x*density+i);
   assert.equal(expected[at+3],0,name+' overlaps another cell');
   expected.writeUInt32BE(rgba,at);
  }
  // Corner fixes never erase an authored dot or cover a blank one.
  for(let j=0;j<h;j++)for(let i=0;i<w;i++){
   const a=j*4*w+i*2,opaque=[a,a+1,a+2*w,a+2*w+1].some(k=>(finished[k]&255)===255);
   assert.equal(opaque,!!frame.data[j][i],name+' dot coverage');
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
  assert.equal(sheet,atlas);assert.deepEqual([sx,sy,sw,sh],cell.slice(0,4).map(n=>n*density));
  assert.ok(Math.abs(x+dw*cell[4]*density/sw-272)<=1&&Math.abs(y+dh*cell[5]*density/sh-187)<=1);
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

test('corner sampling preserves isolated details and never rounds the shared seams of wall tiles',()=>{
 const dot='7ab782',blank=[null,null,null];
 const single=finishCell('oak',{w:3,h:3,data:[blank,[null,dot,null],blank]});
 assert.equal(single.filter(n=>n!==0).length,4);
 const corner={w:3,h:3,data:[[dot,dot,null],[dot,dot,null],blank]};
 const oak=finishCell('oak',corner),stone=finishCell('bow_wall',corner);
 assert.equal(oak[0]&255,72);assert.equal(oak[7]&255,255);
 assert.equal(stone[0]&255,255);assert.equal(stone[4],0);
});
test('only generated rims taper, especially beside an already dark silhouette',()=>{
 const outline='362947',rim=Uint8Array.of(0,1,0,1,0,1,0,1,0);
 for(const [color,alpha] of [['48334e',36],['efd581',82]]){
  const data=[[null,outline,null],[outline,color,outline],[null,outline,null]];
  const frame={w:3,h:3,data},plain=finishCell('oak',frame),soft=finishCell('oak',{...frame,rim});
  assert.equal(soft[0],0);
  for(const index of [2,12,17,32]){
   assert.equal(plain[index]&255,255);
   assert.equal(soft[index]&255,alpha);
  }
  for(const index of [8,13,16,26])assert.equal(soft[index]&255,255);
  for(const index of [14,15,20,21])assert.equal(soft[index],plain[index]);
 }
});
