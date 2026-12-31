import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile,readdir} from 'node:fs/promises';
import {createHash} from 'node:crypto';
import {gArtPaths} from '../worldtree-art-library.js';
import {castLayout,castSource,expandedCast,highResolutionCast,registerCastSheet,paintCast} from '../worldtree-cast-sheet.js?v=cast381';
import {NPC_ROWS,conversationCel,npcFrame,residentStride,queenCel,greetingCarryScale,residentDepth} from '../worldtree-npc-art.js';
import {speakerCell,paintSpeaker,speakerPortrait} from '../worldtree-speaker-portrait.js';
import {NATIVE_NPC} from '../worldtree-actor-density.js';
import {drawActorFrame} from '../worldtree-actor-ink.js';
import {fitBubble,speechActor,speechLine} from '../worldtree-speech.js';
import {game} from '../worldtree-journey.js';
import score from '../tools/cast381/score.cjs';

const folder=new URL('../assets/worldtree-plush/cast381/',import.meta.url);
const src=new URL('../tools/cast381/',import.meta.url);
const {sheets,sources,remote}=JSON.parse(await readFile(new URL('atlas.json',folder)));
const hash=b=>createHash('sha256').update(b).digest('hex');
const cast=new Set(Object.values(sheets).flatMap(v=>v.cast));
const directions=['down','left','right','up'];

test('a horizontal greeting clears both profiles over the last step, even before the first line',()=>{
 const p={x:7,y:11};
 for(const kind of [...Object.keys(NPC_ROWS),'erpin','royalErpin','wardPosher','aidCart']){
  for(const dx of [1,-1]){
   const person={kind,x:p.x+dx,y:p.y},cart=kind==='aidCart';
   const at=(x,y=p.y,face=dx===1?'right':'left')=>greetingCarryScale(cart?[]:[person],cart?person:null,{x,y},face);
   const approach=[1,.75,.5,.25,0].map(d=>at(p.x-d*dx));
   assert.deepEqual(approach,[1,.84375,.5,.15625,0]);
   assert.equal(at(p.x,p.y,dx===1?'left':'right'),1);
   assert.equal(at(p.x,p.y+1),1);
   assert.equal(at(p.x,p.y,'up'),1);
   assert.equal(at(p.x,p.y,'down'),1);
  }
 }
 const props=[{kind:'courtRose',x:8,y:11},{kind:'sari',x:10,y:10}];
 assert.equal(greetingCarryScale(props,null,p,'right'),1);
 assert.equal(greetingCarryScale([],null,p,'right'),1);
});

test('a resting staff passes behind faces at the player’s shoulder without moving either actor',()=>{
 const p={x:12,y:4};
 for(const kind of [...Object.keys(NPC_ROWS),'erpin','royalErpin','wardPosher']){
  for(const dx of [-1,1]){
   const o=Object.freeze({kind,x:p.x+dx,y:4});
   for(const y of [3.75,4,4.25,4.5])assert.ok(residentDepth(o,{...p,y})>y);
   assert.equal(residentDepth(o,{...p,y:5}),o.y);
   assert.equal(residentDepth(o,{x:p.x-dx,y:4}),o.y);
  }
 }
 for(const kind of ['sign','grass','breadCart','courtRose'])assert.equal(residentDepth({kind,x:13,y:4},p),4);
});

function load(name){
 const {cell,cols,rows}=sheets[name];
 const image={name,naturalWidth:cell*cols,naturalHeight:cell*rows};
 registerCastSheet(image,name);
 return image;
}
function stage(){
 const calls=[];
 const context={
  imageSmoothingEnabled:false,imageSmoothingQuality:'low',
  drawImage(...args){calls.push(args);},beginPath(){},save(){},restore(){},ellipse(){},fill(){},
  clearRect(){},translate(){},rect(){},rotate(){},scale(){},clip(){}
 };
 const canvas={width:164,height:164,hidden:true,getContext:()=>context};
 const art={actorClock:1,actorQuiet:false,npcLayout:NATIVE_NPC,npcs:load('npcs'),queenHome:load('erpin'),
  staff:{},relicCast:load('relic'),uros:load('uros'),walkPosher:load('walk-posher')};
 return {art,context,canvas,calls};
}

test('G381 has one complete illustration source per actor and immutable inputs for all eleven atlases',async()=>{
 assert.deepEqual(Object.keys(sheets).sort(),Object.keys(score.repertory).sort());
 assert.equal(cast.size,14);
 const live=gArtPaths().filter(f=>f.includes('/cast381/')).sort();
 assert.deepEqual(live,[]);
 assert.deepEqual((await readdir(folder)).filter(f=>f.endsWith('.webp')).sort(),[...Object.keys(sheets),'voice'].map(k=>k+'.webp').sort());
 assert.deepEqual((await readdir(new URL('ink/',src))).sort(),[...cast].map(id=>id+'.cjs').sort());
 const modules=(await readdir(src,{recursive:true})).filter(p=>p.endsWith('.cjs'));
 const external=['../../worldtree-cast-grips.js','../../worldtree-resident-hands.js','../../worldtree-cast-sheet.js','../cast378/silhouette.cjs'];
 assert.deepEqual(Object.keys(sources).sort(),[...modules,...external].sort());
 for(const [file,digest] of Object.entries(sources)){
  const bytes=await readFile(new URL(file,src));
  assert.equal(hash(bytes),digest,file);
  if(file.startsWith('ink/'))assert.doesNotMatch(bytes.toString(),/cast3\d\d|actor\.cjs|outfit\.cjs|<image|scale\(/,file);
 }
 let count=0;
 for(const [name,record] of Object.entries(sheets)){
  const {cell,cols,rows,unit,columns}=castLayout(name);
  const [actors,,foot]=score.repertory[name];
  assert.deepEqual(record.cast,actors);
  assert.deepEqual([cell,cols,rows,2*foot],[record.cell,record.cols,record.rows,record.foot]);
  assert.equal(cell,2*unit);
  const bytes=await readFile(new URL(name+'.webp',folder));
  assert.equal(hash(bytes),record.sha256,name);
  assert.equal(bytes.toString('ascii',8,16),'WEBPVP8L');
  const wh=bytes.readUInt32LE(21);
  assert.deepEqual([1+(wh&16383),1+(wh>>>14&16383)],[cell*cols,cell*rows]);
  assert.ok(cell*Math.max(rows,cols)<=4096);
  const layout=castLayout(name),points=new Set(),bodies=new Set();
  for(let n=0;n<cols*rows;n++){
   const col=n%columns,row=Math.floor(n/columns),[x,y]=castSource(layout,col,row);
   assert.ok(x>=0&&y>=0&&x+cell<=cell*cols&&y+cell<=cell*rows);
   points.add(x+'-'+y);
   const actor=score.actor(name,col,row);
   assert.ok(actors.includes(actor.id));
   assert.equal(actor.reversed,col%4===2);
   assert.doesNotMatch(actor.paths,/NaN|Infinity|undefined/);
   bodies.add(hash(actor.paths));
  }
  assert.equal(points.size,cols*rows,name+' logical address collisions');
  assert.equal(bodies.size,cols*rows,name+' reused pose');
  count+=points.size;
 }
 assert.equal(count,468);
});

test('an unrelated or unregistered image never uses packed coordinates, even with a matching width',()=>{
 const old={naturalWidth:1024,naturalHeight:4096};
 assert.equal(expandedCast(old),true);
 assert.equal(highResolutionCast(old),false);
 assert.throws(()=>registerCastSheet(old,'npcs'),/Invalid cast sheet/);
 assert.equal(paintCast({},old,0,0,0,0,128,128),false);
 assert.equal(highResolutionCast({naturalWidth:4096,naturalHeight:4096}),false);
});

test('every G381 cell is drawn once at its logical bounds with smoothing restored',()=>{
 const {calls,context}=stage();
 for(const name of Object.keys(sheets)){
  const image=load(name),layout=castLayout(name);
  const {unit,cell,cols,rows,columns}=layout;
  for(let n=0;n<cols*rows;n++){
   const col=n%columns,row=Math.floor(n/columns);
   drawActorFrame(context,image,col*unit,row*unit,unit,unit,6,8,52,52,{clock:9,quiet:false});
   assert.deepEqual(calls.splice(0),[[image,n%cols*cell,Math.floor(n/cols)*cell,cell,cell,6,8,52,52]]);
   assert.equal(context.imageSmoothingEnabled,false);
   assert.equal(context.imageSmoothingQuality,'low');
  }
 }
});

test('the field and portrait use one speaking pose, four directions and a stable unmodified game state',()=>{
 const {art,context,calls,canvas}=stage();
 const s=game();
 const before=structuredClone(s);
 for(const name of Object.keys(NPC_ROWS)){
  art.conversation={id:name,at:s.clock};
  for(const [t,pose] of [[0,4],[.09,5],[.28,2],[1.09,5],[1.17,4],[1.23,0],[1.46,1],[2.17,3]]){
   const now={...s,clock:s.clock+t};
   assert.equal(conversationCel(art,name,now.clock),pose);
   assert.equal(conversationCel(art,'nobody',now.clock),null);
   const cell=speakerCell(name,now,art);
   assert.equal(cell.row,NPC_ROWS[name]+pose%3);
   assert.equal(cell.col,pose>=3?4:0);
   assert.equal(paintSpeaker(canvas,cell),true);
   const portrait=calls.pop();
   for(const [index,dir] of directions.entries()){
    npcFrame(context,art,name,50,100,dir,null,46,now.clock);
    const field=calls.pop();
    assert.equal(field[0],cell.sheet);
    assert.equal(field[1],portrait[1]+index*256);
    assert.deepEqual(field.slice(2,5),portrait.slice(2,5));
    assert.equal(field[6]+Math.round(field[8]*118/128),100);
   }
  }
  // A fixed, scripted reaction supersedes the greeting in the field.
  npcFrame(context,art,name,0,0,'left',1,46,s.clock+.27);
  assert.deepEqual(calls.pop().slice(1,3),castSource(castLayout('npcs'),1,NPC_ROWS[name]+1));
 }
 assert.deepEqual(s,before);
 art.actorQuiet=true;art.conversation={id:'sari',at:9};
 assert.equal(conversationCel(art,'sari',8),null);
 assert.equal(conversationCel(art,'sari',9),2);
 assert.equal(conversationCel(art,'sari',11),0);
});

test('the portrait keeps the exact crown state, including a blink during handover, and handles the three duel casts',()=>{
 const {art,canvas,calls}=stage();
 const s={clock:1,calm:.79,scene:'throneHall',owned:[]};
 art.conversation={id:'erpin',at:.67};
 assert.equal(speakerCell('erpin',s,art).row,3);
 assert.equal(speakerCell('erpin',{...s,clock:2.12},art).row,7);
 assert.equal(speakerCell('erpin',{...s,owned:['crown']},art).row,6);
 assert.equal(speakerCell('erpin',{...s,scene:'hub'},art).row,4);
 for(const pose of [0,1,2]){
  assert.equal(queenCel('home',0,pose),[2,5,6][pose]);
  assert.equal(queenCel('worn',0,pose),[0,1,4][pose]);
 }
 for(const [name,sheet,y] of [['neti',art.relicCast,0],['shady',art.relicCast,960],['uros',art.uros,0]]){
  const cell=speakerCell(name,s,art);
  assert.equal(paintSpeaker(canvas,cell),true);
  assert.deepEqual(calls.pop().slice(0,5),[sheet,0,y,320,320]);
 }
 assert.equal(speakerCell('unknown',s,art),null);
});

test('retained bubbles repaint only after a pose or actor change, then clear the speaking state',()=>{
 const {art,canvas,calls}=stage();
 const present=speakerPortrait(canvas,art,{'포셔':['posher']});
 const s={clock:3},phrase=speechLine('포셔　“잠깐만.”');
 assert.ok(present(s,phrase));assert.equal(canvas.hidden,false);
 assert.equal(present({...s,clock:3.02},phrase),false);
 assert.equal(calls.length,1);
 present({...s,clock:3.61},phrase);
 assert.equal(calls.length,2);
 assert.equal(present(s,null),true);
 assert.equal(canvas.hidden,true);assert.equal(art.conversation,null);
 const saved=art.npcs;art.npcs=null;
 present(s,phrase);assert.equal(canvas.hidden,true);
 art.npcs=saved;present(s,phrase);
 assert.equal(canvas.hidden,false);
 assert.equal(calls.length,3);
});

test('a field bubble reserves the displayed height of a resident and the enlarged queen',()=>{
 for(const [scene,name] of [['bakery','에슈르'],['hub','에르핀']]){
  const s=game({v:1,scene,p:scene==='hub'?{x:13,y:5}:{x:10,y:7},owned:['staff'],intro:3});
  assert.equal(s.scene,scene);
  const actor=speechActor(s,{name});
  assert.ok(actor&&!actor.remote);
  assert.ok(actor.height>1.45&&actor.height<1.7);
 }
});

test('the medicine cart and staff retain separate banks for every hand, step and facing',()=>{
 const {context,art,calls}=stage();
 for(const [i,face] of directions.entries())for(let k=0;k<4;k++){
  residentStride(context,art,art.walkPosher,40,90,face,k,46,true);
  const stride=calls.pop();
  assert.deepEqual(stride.slice(1,5),[(4+i)*320,k*320,320,320]);
  npcFrame(context,art,'mistletoe',40,90,face,[0,1,2,4][k],47,0,true);
  const staff=calls.pop(),hand=calls.pop();
  assert.equal(staff[0],art.staff);
  assert.deepEqual(hand.slice(1,3),castSource(castLayout('npcs'),i+(k>=2?4:0),30+k%2));
 }
});

test('remote lines can use six small forward poses on cold start, then reuse the field atlas',async()=>{
 const {art,canvas,calls}=stage();
 const field=art.npcs,strip={naturalWidth:remote.cols*remote.cell,naturalHeight:remote.rows*remote.cell};
 assert.equal(hash(await readFile(new URL('voice.webp',folder))),remote.sha256);
 registerCastSheet(strip,'voice');art.winterVoice=strip;
 art.conversation={id:'mistletoe',at:0};
 for(const [clock,cel] of [[0,4],[.09,5],[.27,2],[1.23,0],[1.47,1],[2.28,3]]){
  art.npcs=undefined;
  const small=speakerCell('mistletoe',{clock},art);
  assert.equal(paintSpeaker(canvas,small),true);
  const cropped=calls.pop();
  assert.deepEqual(cropped.slice(0,3),[strip,cel%3*256,cel>=3?256:0]);
  assert.equal(paintSpeaker(canvas,speakerCell('naia',{clock},art)),false);
  art.npcs=field;
  const full=speakerCell('mistletoe',{clock},art);
  assert.equal(paintSpeaker(canvas,full),true);
  const regular=calls.pop();
  assert.equal(regular[0],field);
  assert.deepEqual(cropped.slice(3),regular.slice(3));
 }
});

test('a portrait on a 568 by 320 field can use the gap between controls without clipping a word',()=>{
 const bounds={w:544,h:296};
 const controls=[
  {x:4,y:4,w:210,h:102,fixed:true},{x:467,y:4,w:76,h:48,fixed:true},
  {x:4,y:151,w:144,h:145,fixed:true},{x:380,y:152,w:160,h:144,fixed:true},
  {x:185,y:246,w:171,h:48,fixed:true}
 ];
 const speaker={x:272,top:97,bottom:149,half:21};
 const at=fitBubble(speaker,{w:320,h:90},bounds,controls,w=>({w,h:w>=236?90:151}));
 assert.ok(at.w>=236&&at.w<320);
 assert.equal(at.h,90);
 for(const r of controls)assert.ok(r.x+r.w<=at.x||r.x>=at.x+at.w||r.y+r.h<=at.y||r.y>=at.y+at.h);
 assert.equal(at.blocked,0);
});
