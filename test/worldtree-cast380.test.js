import test from 'node:test';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {readFile,readdir} from 'node:fs/promises';
import {NPC_ROWS,npcFrame,residentCel,residentPose,residentStride} from '../worldtree-npc-art.js';
import {facingColumn} from '../worldtree-facing.js';
import {NATIVE_NPC} from '../worldtree-actor-density.js';
import {gArtPaths} from '../worldtree-art-library.js';
import {recordingCanvas} from '../tools/worldtree-vigor-fixtures.mjs';
import {mistletoe} from '../worldtree-journey-scenery.js';
import {STAFF_ROW,STAFF_POSES,staffPalm} from '../worldtree-resident-hands.js';
import actors from '../tools/cast380/actor.cjs';

const src=new URL('../tools/cast380/',import.meta.url);
const folder=new URL('../assets/worldtree-plush/cast380/',import.meta.url);
const {sheets,sources}=JSON.parse(await readFile(new URL('atlas.json',folder)));
const prior=JSON.parse(await readFile(new URL('../cast378/atlas.json',folder))).sheets;
const hash=data=>createHash('sha256').update(data).digest('hex');

test('G 380 delivers 14 characters and keeps the three existing monster sheets',async()=>{
 const creatures=['pass','patrol','field'];
 assert.deepEqual(Object.keys(sheets),Object.keys(prior).filter(name=>!creatures.includes(name)));
 assert.equal(new Set(Object.values(sheets).flatMap(record=>record.cast)).size,14);
 const paths=gArtPaths();
 for(const name of creatures)assert.ok(paths.includes('worldtree-plush/cast378/'+name+'.webp'));
 let count=0;
 for(const [name,record] of Object.entries(sheets)){
  const cols=name==='npcs'||name==='walk-posher'?8:4;
  const {sha256,...layout}=record;
  const {sha256:old,...oldLayout}=prior[name];
  assert.deepEqual(layout,{...oldLayout,cols,rows:name==='npcs'?32:oldLayout.rows},name);
  assert.notEqual(sha256,old,name);
  assert.ok(!paths.includes('worldtree-plush/cast380/'+name+'.webp'),name);
  const data=await readFile(new URL(name+'.webp',folder));
  assert.equal(hash(data),sha256,name);
  assert.equal(data.toString('ascii',8,16),'WEBPVP8L');
  assert.equal(data[20],47);
  const header=data.readUInt32LE(21);
  assert.deepEqual([1+(header&16383),1+((header>>>14)&16383)],[cols*layout.cell,layout.rows*layout.cell]);
  count+=cols*layout.rows;
 }
 assert.equal(count,468);
});

test('G 380 pins the sprite sources, shared brush, grip coordinates and geometry checks',async()=>{
 const modules=(await readdir(src)).filter(f=>f.endsWith('.cjs'));
 const shared=['actor','brush','build','outfit','silhouette'].map(f=>'../cast378/'+f+'.cjs');
 assert.deepEqual(Object.keys(sources).sort(),[...modules,...shared,'../../worldtree-cast-grips.js','../../worldtree-resident-hands.js'].sort());
 for(const [file,expected] of Object.entries(sources))assert.equal(hash(await readFile(new URL(file,src))),expected,file);
 for(const [sheet,{cast,cols,rows}] of Object.entries(sheets)){
  for(const id of cast)for(let dir=0;dir<4;dir++){
   const poses=new Set();
   for(let col=dir;col<cols;col+=4)for(let row=0;row<Math.floor(rows/cast.length);row++){
    const art=actors.body(id,col,sheet,row);
    const key=hash(art);
    assert.doesNotMatch(art,/undefined|NaN|Infinity/);
    assert.ok(!poses.has(key),[sheet,id,col,row].join(' '));
    poses.add(key);
   }
  }
 }
});

function painted(name,face,clock,override=null,actorQuiet=false,cols=8){
 const art={npcs:{traceName:'npcs',naturalWidth:128*cols},npcLayout:NATIVE_NPC,actorClock:clock,actorQuiet};
 const c=recordingCanvas();
 npcFrame(c.context,art,name,91,144,face,override);
 const [sheet,x,y,w,h,left,top,width,height]=c.images.at(-1).args;
 assert.deepEqual([sheet,w,h],['npcs',128,128]);
 assert.equal(x/128%4,facingColumn[face]);
 assert.ok(Math.abs(top+height*118/128-144)<=.5);
 assert.ok(Math.abs(left+width/2-91)<=.5);
 const row=y/128-NPC_ROWS[name];
 assert.ok(row>=0&&row<3,name+' read a neighbour');
 return row+(x>=512?3:0);
}

test('G 380 all ten residents pass through both new poses in both directions without leaving their row',()=>{
 for(const [name,base] of Object.entries(NPC_ROWS)){
  assert.equal(sheets.npcs.cast[base/3],name);
  const seen=new Map(),sequence=[];
  for(let i=0;i<660;i++){
   const clock=i/100,cel=residentCel(name,clock);
   if(!seen.has(cel))seen.set(cel,clock);
   if(sequence.at(-1)!==cel)sequence.push(cel);
   const pose=residentPose(name,clock);
   assert.equal(cel<3?cel:0,pose);
  }
  assert.deepEqual([...seen.keys()].sort(),[0,1,2,3,4,5],name);
  assert.match(sequence.join(''),/45254/,name);
  for(const face of Object.keys(facingColumn))for(const [cel,clock] of seen){
   assert.equal(painted(name,face,clock),cel);
   for(const pose of [0,1,2])assert.equal(painted(name,face,clock,pose),pose);
   for(const [quiet,cols] of [[true,8],[false,4]]){
    assert.equal(painted(name,face,clock,null,quiet,cols),residentPose(name,clock));
   }
  }
 }
});

test('G 380 the opening and field use the same hand contacts before the staff is handed off',()=>{
 const art={npcs:{traceName:'npcs',naturalWidth:1024},npcLayout:NATIVE_NPC,actorQuiet:false,staff:{traceName:'staff'}};
 assert.equal(STAFF_ROW,30);
 for(const [face,col] of Object.entries(facingColumn)){
  const cells=new Set();
  for(const size of [47,52,56])for(const time of [0,1.22,2.68,2.78,2.94,5.39]){
   const c=recordingCanvas(),pose=STAFF_POSES[residentCel('mistletoe',time)];
   mistletoe(c.context,art,111.25,172.13,size,face,time,true);
   const [name,sx,sy,,,x,y,w,h]=c.images[0].args;
   assert.equal(name,'npcs');
   assert.equal(sx/128,col+(pose>=2?4:0));
   assert.equal(sy/128,STAFF_ROW+pose%2);
   const [,ax,ay]=c.calls.find(([cmd])=>cmd==='translate');
   const p=staffPalm(face,pose);
   assert.ok(Math.abs(x+(64+p.x*actors.scaleFor('npcs'))*w/128-ax)<.001);
   assert.ok(Math.abs(y+(118+(p.y-120)*actors.scaleFor('npcs'))*h/128-ay)<.001);
   assert.deepEqual(c.calls.filter(([cmd])=>cmd==='drawImage').map(call=>call[1]),['staff','npcs']);
   cells.add(hash(actors.body('mistletoe',col,'npcs',pose,true)));
   const after=recordingCanvas();
   mistletoe(after.context,art,111.25,172.13,size,face,time,false);
   assert.equal(after.calls.filter(([cmd])=>cmd==='drawImage').length,1);
   assert.ok(after.images[0].args[2]/128<STAFF_ROW);
  }
  assert.equal(cells.size,4);
 }
});

test('G 380 Posher runs free in the opening and holds the handle on every cart step',()=>{
 const sheet={naturalWidth:1280,traceName:'walk-posher'};
 for(const [face,col] of Object.entries(facingColumn))for(let step=0;step<4;step++){
  const origin=[];
  for(const pushing of [false,true]){
   const c=recordingCanvas();
   residentStride(c.context,{actorQuiet:true},sheet,72,88,face,step,46,pushing);
   const args=c.images[0].args;
   assert.deepEqual(args.slice(0,5),['walk-posher',(col+(pushing?4:0))*160,step*160,160,160]);
   origin.push(args.slice(5));
  }
  assert.deepEqual(origin[0],origin[1]);
 }
});
