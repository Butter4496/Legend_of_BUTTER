import test from 'node:test';
import assert from 'node:assert/strict';
import {readdir,readFile} from 'node:fs/promises';
import {createHash} from 'node:crypto';
import {gArtPaths} from '../worldtree-art-library.js';
import {NPC_ROWS} from '../worldtree-npc-art.js';
import {airborneFork,frontierFrame} from '../worldtree-frontier-art.js';
import {groundPixel} from '../worldtree-patrol.js';
import {bossScale} from '../worldtree-boss-feedback.js';
import {DIRECTIONS} from '../worldtree-world.js';
import {forkPosition} from '../worldtree-thorn.js';
import {recordingCanvas} from '../tools/worldtree-vigor-fixtures.mjs';

const folder=new URL('../assets/worldtree-plush/cast375/',import.meta.url);
const sourcesDir=new URL('../tools/cast375/',import.meta.url);
const {sheets,sources}=JSON.parse(await readFile(new URL('atlas.json',folder)));
const digest=bytes=>createHash('sha256').update(bytes).digest('hex');

test('all drawings and shared grip marks match the inputs to the packaged sheets',async()=>{
 const files=(await readdir(sourcesDir)).filter(f=>f.endsWith('.cjs'));
 files.push('../../worldtree-cast-grips.js');
 assert.deepEqual(Object.keys(sources).sort(),files.sort());
 for(const name of files)assert.equal(digest(await readFile(new URL(name,sourcesDir))),sources[name],name);
});

test('G retains the 374 layout and keeps all 496 previous 375 cells available for comparison',async()=>{
 const prior=JSON.parse(await readFile(new URL('../cast374/atlas.json',folder))).sheets;
 const paths=gArtPaths().filter(p=>p.startsWith('worldtree-plush/cast'));
 assert.deepEqual(paths.sort(),Object.keys(prior).map(name=>'worldtree-plush/cast'+(['pass','field','patrol'].includes(name)?378:381)+'/'+name+'.webp').concat('worldtree-plush/cast381/voice.webp').sort());
 assert.deepEqual(Object.keys(sheets).sort(),Object.keys(prior).sort());
 const actors=new Set(),foes=new Set();
 let humanCells=0,enemyCells=0;
 for(const [name,{sha256,cast,...layout}] of Object.entries(sheets)){
  const {sha256:oldHash,...oldLayout}=prior[name];
  const {cell,rows,cols}=layout;
  assert.deepEqual(layout,oldLayout,name);
  assert.notEqual(sha256,oldHash,name);
  const bytes=await readFile(new URL(name+'.webp',folder));
  assert.equal(digest(bytes),sha256,name);
  assert.equal(bytes.toString('ascii',8,16),'WEBPVP8L');
  assert.equal(bytes[20],0x2f);
  const bits=bytes.readUInt32LE(21);
  assert.deepEqual([1+(bits&16383),1+((bits>>>14)&16383)],[cols*cell,rows*cell],name);
  assert.equal(rows%cast.length,0,name);
  if(cols===4){humanCells+=rows*cols;cast.forEach(id=>actors.add(id));}
  else{enemyCells+=rows*cols;cast.forEach(id=>foes.add(id));}
 }
 for(const [id,row] of Object.entries(NPC_ROWS))assert.equal(sheets.npcs.cast[row/3],id);
 assert.deepEqual(sheets.relic.cast,['neti','shady']);
 assert.deepEqual([...foes],['fork','raccoon','stone','pumpkin','bear','drop','drone','guard','wizard','raider']);
 assert.deepEqual([actors.size,humanCells,foes.size,enemyCells],[14,316,10,180]);
});

function pathStub(t){
 const original=globalThis.Path2D;
 globalThis.Path2D=class {};
 t.after(()=>{if(original===undefined)delete globalThis.Path2D;else globalThis.Path2D=original;});
}
const origin={x:12,y:6},zero=groundPixel(origin),scale=bossScale('uros');
function flight(face,distance,phase,clock,quiet){
 const [dx,dy]=DIRECTIONS[face];
 const at={x:origin.x+distance*dx,y:origin.y+distance*dy};
 const s={clock,uros:{phase,since:0,until:1,face,pin:{origin,at}}};
 const before=structuredClone(s),c=recordingCanvas();
 airborneFork(c.context,s,{},null,quiet);
 assert.deepEqual(s,before);
 const ring=c.calls.find(call=>call[0]==='ellipse'),p=groundPixel(forkPosition(s));
 assert.deepEqual(ring.slice(1,3),[p.x,p.y]);
 const [,x,y]=c.calls.find(call=>call[0]==='translate');
 const [,angle]=c.calls.find(call=>call[0]==='rotate');
 return {x,y,angle};
}

test('the near throw and return stay outside the eyes while the floor mark follows the actual pin',t=>{
 pathStub(t);
 for(const quiet of [false,true])for(const phase of ['forkAir','forkBack']){
  for(let i=0;i<=30;i++){
   const {x,y,angle}=flight('down',1,phase,i/30,quiet);
   // Local grip (46,64), end of the stalk (44,86). The eye line is
   // above the last 47 world pixels of the face-on pose.
   const endY=y+(-2*Math.sin(angle)+22*Math.cos(angle))*64*scale/96;
   assert.ok(x<zero.x&&Math.min(y,endY)>zero.y-47,[phase,quiet,i,x,y,endY]);
  }
 }
});

test('all four directions meet the drawn hands on release and catch and share one landing point',t=>{
 pathStub(t);
 const art={uros:{traceName:'uros',naturalWidth:640,naturalHeight:960}};
 for(const face of Object.keys(DIRECTIONS))for(const quiet of [false,true]){
  for(const [phase,clock,pose,throwing] of [['forkAir',0,6,true],['forkBack',1,0,false]]){
   const c=recordingCanvas(),bob=quiet?0:Math.sin(clock*2.4)*1.5;
   frontierFrame(c.context,art,zero.x,zero.y+bob-6,83,face,pose,{throwing,quiet,clock});
   const [,palmX,palmY]=c.calls.find(call=>call[0]==='translate');
   const [,tilt]=c.calls.find(call=>call[0]==='rotate');
   for(const span of [1,2,5]){
    const {x,y,angle}=flight(face,span,phase,clock,quiet);
    assert.ok(Math.abs(x-zero.x-(palmX-zero.x)*scale)<1);
    assert.ok(Math.abs(y-zero.y-(palmY-zero.y)*scale)<1);
    assert.ok(Math.abs(angle-tilt)<1e-8);
    const land=flight(face,span,phase,1-clock,quiet),rest=flight(face,span,'forkGround',0,quiet);
    assert.ok(Math.hypot(land.x-rest.x,land.y-rest.y)<1e-8);
    assert.ok(Math.abs(Math.cos(land.angle-rest.angle)-1)<1e-8);
   }
  }
 }
});
