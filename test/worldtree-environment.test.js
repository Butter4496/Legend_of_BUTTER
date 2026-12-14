import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {createHash} from 'node:crypto';
import {FOREST_ATLAS,TERRAIN_ATLAS,ARCHITECTURE_ATLAS,PROPS_ATLAS,REGIONAL_ATLAS,HERITAGE_ATLAS} from '../worldtree-environment-data.js';
import {DEPTH_BACKING_BYTES} from '../worldtree-room-backdrop.js';
import {ENV_TILE_BACKING_BYTES,ENV_TILE_BUDGET} from '../worldtree-environment-tiles.js';
import {ENV_GROVE_BACKING_BYTES,environmentSprite} from '../worldtree-environment-art.js';

test('generated environment layouts match their unchanged production originals and all visible sprite crops fit',async()=>{
 for(const [name,atlas,source]of [['forest',FOREST_ATLAS,'forest-first'],['terrain',TERRAIN_ATLAS,'material-second'],['architecture',ARCHITECTURE_ATLAS,'architecture-first'],['props',PROPS_ATLAS,'props-first'],['regional',REGIONAL_ATLAS,'regional-first'],['heritage',HERITAGE_ATLAS,'heritage-first']]){
  const data=await readFile(new URL('../assets/worldtree-environment/'+name+'318.png',import.meta.url));
  assert.equal(data.subarray(1,4).toString(),'PNG');assert.equal(data.readUInt32BE(16),atlas.width);assert.equal(data.readUInt32BE(20),atlas.height);
  assert.equal(createHash('sha256').update(data).digest('hex'),atlas.sha256);
  assert.deepEqual(data,await readFile(new URL('../assets/worldtree-environment/source/'+source+'.png',import.meta.url)));
  for(const [id,frame]of Object.entries(atlas.frames??{})){
   const [x,y,w,h]=frame.source,[px,py]=frame.pivot;
   assert.ok(x>=0&&y>=0&&w>0&&h>0&&x+w<=atlas.width&&y+h<=atlas.height,name+'/'+id+' crop');
   assert.ok(px>=0&&px<=w&&py>=0&&py<=h,name+'/'+id+' planted pivot');
  }
 }
});
test('complete environment sprites keep a uniform scale and their planted pivot without modifying the artwork',()=>{
 const image={naturalWidth:FOREST_ATLAS.width},calls=[],c={imageSmoothingEnabled:true,drawImage:(...args)=>calls.push(args)};
 const art={forest318:image};
 assert.equal(environmentSprite(c,art,'forest','oak',317,201,1),true);
 const [sheet,sx,sy,sw,sh,x,y,w,h]=calls[0],frame=FOREST_ATLAS.frames.oak,k=w/sw;
 assert.equal(sheet,image);assert.deepEqual([sx,sy,sw,sh],frame.source);assert.ok(Math.abs(w/sw-h/sh)<1e-12);
 assert.ok(Math.abs(x+frame.pivot[0]*k-317)<=.5);assert.ok(Math.abs(y+frame.pivot[1]*k-201)<=.5);assert.equal(c.imageSmoothingEnabled,true);
 assert.equal(environmentSprite(c,{},'forest','oak',317,201),false);assert.equal(environmentSprite(c,art,'forest','missing',317,201),false);assert.equal(calls.length,1);
});
test('all material variants and the connected canopy have a finite shared backing-store allowance',()=>{
 assert.ok(ENV_TILE_BACKING_BYTES>0&&ENV_TILE_BACKING_BYTES<=ENV_TILE_BUDGET);
 assert.ok(ENV_TILE_BACKING_BYTES+ENV_GROVE_BACKING_BYTES+DEPTH_BACKING_BYTES<=1536*1024);
});
