import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile,readdir} from 'node:fs/promises';
import {createHash} from 'node:crypto';
import {gArtPaths} from '../worldtree-art-library.js';
import {NPC_ROWS} from '../worldtree-npc-art.js';
import {FOE_COLUMNS} from '../worldtree-monster-frame.js';
import actors from '../tools/cast377/actor.cjs';
import enemies from '../tools/cast377/foes.cjs';

const art=new URL('../assets/worldtree-plush/cast377/',import.meta.url);
const src=new URL('../tools/cast377/',import.meta.url);
const atlas=async name=>JSON.parse(await readFile(new URL('../'+name+'/atlas.json',art)));
const {sheets,sources}=await atlas('cast377');
const hash=value=>createHash('sha256').update(value).digest('hex');

test('G uses the full 377 pack with the same actors, direction columns and foot anchors as before',async()=>{
 const prior=(await atlas('cast375')).sheets;
 const original=(await atlas('cast374')).sheets;
 assert.deepEqual(Object.keys(sheets).sort(),Object.keys(original).sort());
 const files=Object.keys(sheets).map(name=>'worldtree-plush/cast377/'+name+'.webp');
 assert.deepEqual(gArtPaths().filter(url=>url.startsWith('worldtree-plush/cast')).sort(),files.sort());
 assert.equal(files.length,14);
 const ids=new Set(),kinds=new Set();
 let people=0,foes=0;
 for(const [name,{sha256,...layout}] of Object.entries(sheets)){
  const {sha256:old,...oldLayout}=prior[name];
  assert.deepEqual(layout,oldLayout,name);
  assert.notEqual(sha256,old);
  assert.notEqual(sha256,original[name].sha256);
  const {cell,cols,rows,cast}=layout;
  const data=await readFile(new URL(name+'.webp',art));
  assert.equal(hash(data),sha256,name);
  assert.equal(data.toString('ascii',8,16),'WEBPVP8L');
  assert.equal(data[20],0x2f);
  const dims=data.readUInt32LE(21);
  assert.deepEqual([(dims&16383)+1,((dims>>>14)&16383)+1],[cell*cols,cell*rows],name);
  if(cols===4){people+=cols*rows;cast.forEach(id=>ids.add(id));}
  else{assert.equal(cols,FOE_COLUMNS);foes+=cols*rows;cast.forEach(id=>kinds.add(id));}
 }
 assert.deepEqual([people,foes,ids.size,kinds.size],[316,180,14,10]);
 assert.deepEqual([...kinds],enemies.field);
 assert.deepEqual(actors.residents,sheets.npcs.cast);
 for(const [id,base]of Object.entries(NPC_ROWS))assert.equal(sheets.npcs.cast[base/3],id);
});

test('every drawing and the marks shared with the live effects are pinned in the atlas', async()=>{
 const files=(await readdir(src)).filter(name=>name.endsWith('.cjs'));
 files.push('../../worldtree-cast-grips.js');
 assert.deepEqual(Object.keys(sources).sort(),files.sort());
 for(const key of files)assert.equal(hash(await readFile(new URL(key,src))),sources[key],key);
});

test('each facing has a full set of distinct finite poses, including both steps and the rear view',()=>{
 let n=0;
 for(const [name,{cast,cols,rows}] of Object.entries(sheets)){
  const field=cols===FOE_COLUMNS,poses=field?cols/3:rows/cast.length;
  for(const id of cast)for(let dir=0;dir<(field?3:4);dir++){
   const keys=new Set();
   for(let pose=0;pose<poses;pose++){
    const data=field?enemies.foe(id,dir,pose):actors.body(id,dir,name,pose);
    assert.match(data,/<path /);
    assert.doesNotMatch(data,/NaN|Infinity|undefined/);
    keys.add(hash(data));n++;
   }
   assert.equal(keys.size,poses,[name,id,dir].join(' '));
  }
 }
 assert.equal(n,496);
});
